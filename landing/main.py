"""arci landing page server: the page, signups, and privacy-friendly counts.

Run locally:  python landing/main.py          -> http://127.0.0.1:5173
On Railway:   Railpack sees fastapi + uvicorn in requirements.txt and starts
              `uvicorn main:app --host 0.0.0.0 --port $PORT` by itself.

Environment (all optional):
  RAILWAY_VOLUME_MOUNT_PATH  set by Railway when a volume is attached. Signups live there.
  DATA_DIR                   use this folder instead (default: ./data next to this file).
  ADMIN_PASSWORD             turns on /admin (HTTP Basic, any user name). Unset: /admin is off.
  CANONICAL_HOST             your domain, e.g. example.com. Any other host (www, *.up.railway.app)
                             redirects there, and links in the page use it. Set it once the domain works.
  CONTACT_EMAIL              the address in the footer and privacy page. Unset: the page shows none
                             and /admin warns. Use an inbox you read.

What is stored: the signup form's fields, priced-button presses, and page loads
per day by source. No IP addresses, no user agents, no cookies.
"""
from __future__ import annotations

import base64
import csv
import io
import json
import mimetypes
import os
import re
import secrets
import sqlite3
import threading
import time
from collections import defaultdict, deque
from datetime import datetime, timedelta, timezone
from html import escape
from pathlib import Path
from urllib.parse import urlparse

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, JSONResponse, PlainTextResponse, RedirectResponse, Response
from fastapi.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parent
# Windows can map .js to text/plain; browsers refuse modules served that way.
for ext, kind in ((".js", "text/javascript"), (".avif", "image/avif"), (".webp", "image/webp"), (".svg", "image/svg+xml")):
    mimetypes.add_type(kind, ext)

# Only these are ever served. Everything else in this folder (tools, docs, data) is not.
PUBLIC = {"index.html", "privacy.html", "styles.css", "main.js", "draw.js", "units.js", "designs.json", "robots.txt"}

ON_RAILWAY = any(k.startswith("RAILWAY_") for k in os.environ)
DATA = Path(os.environ.get("RAILWAY_VOLUME_MOUNT_PATH") or os.environ.get("DATA_DIR") or ROOT / "data")
DATA.mkdir(parents=True, exist_ok=True)
ON_VOLUME = bool(os.environ.get("RAILWAY_VOLUME_MOUNT_PATH"))
CANONICAL = os.environ.get("CANONICAL_HOST", "").strip().lower()
CONTACT = os.environ.get("CONTACT_EMAIL", "").strip()

# ------------------------------------------------------------------ storage

_db = sqlite3.connect(DATA / "signups.db", check_same_thread=False)
_db.execute("PRAGMA journal_mode=WAL")
_db.executescript(
    """
    CREATE TABLE IF NOT EXISTS signups (
      id INTEGER PRIMARY KEY, at TEXT, email TEXT, role TEXT, intent TEXT, form TEXT, page TEXT,
      units TEXT, currency TEXT, source TEXT, utm_source TEXT, utm_medium TEXT, utm_campaign TEXT,
      ref TEXT, referrer TEXT, piece TEXT);
    CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY, at TEXT, event TEXT, detail TEXT, page TEXT);
    CREATE TABLE IF NOT EXISTS visits (
      day TEXT, source TEXT, campaign TEXT, page TEXT, units TEXT, n INTEGER,
      PRIMARY KEY (day, source, campaign, page, units));
    """
)
_lock = threading.Lock()


def _q(sql: str, args: tuple = ()) -> list[tuple]:
    with _lock:
        cur = _db.execute(sql, args)
        rows = cur.fetchall()
        _db.commit()
        return rows


def _now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _clip(v, n: int = 120) -> str:
    return str(v or "").strip()[:n]


def _source(utm: str, ref: str, referrer: str) -> str:
    """One label per visit or signup: campaign tag first, then ?ref=, then the referring site."""
    return (utm or ref or referrer or "direct").lower()[:80]


# --------------------------------------------------------------- rate limit

_hits: dict[str, deque] = defaultdict(deque)


def _limited(request: Request, bucket: str, most: int, per_s: int = 600) -> bool:
    """A soft limit per address, kept in memory only and never written down."""
    ip = request.headers.get("x-real-ip") or (request.headers.get("x-forwarded-for") or "").split(",")[0].strip()
    key = f"{bucket}:{ip or (request.client.host if request.client else '?')}"
    q, now = _hits[key], time.monotonic()
    while q and now - q[0] > per_s:
        q.popleft()
    if len(q) >= most:
        return True
    q.append(now)
    return False


async def _json(request: Request) -> dict | None:
    if int(request.headers.get("content-length") or 0) > 8192:
        return None
    try:
        body = json.loads(await request.body() or b"{}")  # sendBeacon posts text/plain; parse it all the same
        return body if isinstance(body, dict) else None
    except (ValueError, UnicodeDecodeError):
        return None


# --------------------------------------------------------------------- app

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
EMAIL = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")
ROLES = {"home", "maker", "other"}
INTENTS = {"signup", "reserve-home", "reserve-maker", "profile"}
PIECES = {"wardrobe", "kitchen", "tv-wall", "other"}
BOTS = re.compile(r"bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|monitor|curl|wget|python|headless", re.I)

CSP = ("default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; "
       "connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'")


@app.middleware("http")
async def site_rules(request: Request, call_next):
    host = (request.headers.get("host") or "").split(":")[0].lower()
    if CANONICAL and host and host != CANONICAL and request.url.path != "/healthz":
        return RedirectResponse(f"https://{CANONICAL}{request.url.path}" + (f"?{request.url.query}" if request.url.query else ""), 301)
    if request.method == "GET" and request.url.path in ("/", "/index.html"):
        _count_visit(request, host)
    resp: Response = await call_next(request)
    path = request.url.path
    if path.startswith(("/api/", "/admin")):
        resp.headers["Cache-Control"] = "no-store"
    elif path.startswith("/assets/"):
        resp.headers["Cache-Control"] = "public, max-age=604800"
    else:
        resp.headers["Cache-Control"] = "no-cache"  # always revalidate: an edit shows up on the next load
    resp.headers["X-Content-Type-Options"] = "nosniff"
    resp.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    resp.headers["Content-Security-Policy"] = CSP
    resp.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    return resp


def _count_visit(request: Request, host: str) -> None:
    ua = request.headers.get("user-agent", "")
    if not ua or BOTS.search(ua) or "prefetch" in (request.headers.get("sec-purpose") or request.headers.get("purpose") or ""):
        return
    qp = request.query_params
    ref_host = urlparse(request.headers.get("referer") or "").hostname or ""
    if ref_host.removeprefix("www.") == host.removeprefix("www."):
        ref_host = ""
    src = _source(_clip(qp.get("utm_source"), 60), _clip(qp.get("ref"), 60), ref_host.removeprefix("www."))
    page = "maker" if qp.get("for") == "maker" else "home"
    units = qp.get("units") if qp.get("units") in ("cm", "in") else ""
    day = datetime.now(timezone.utc).date().isoformat()
    _q("INSERT INTO visits VALUES (?,?,?,?,?,1) ON CONFLICT(day,source,campaign,page,units) DO UPDATE SET n=n+1",
       (day, src, _clip(qp.get("utm_campaign"), 60), page, units))


@app.get("/healthz")
def healthz():
    return {"ok": True}


@app.post("/api/signup")
async def signup(request: Request):
    if _limited(request, "signup", 8):
        return JSONResponse({"ok": False, "error": "slow down"}, 429)
    b = await _json(request)
    if b is None:
        return JSONResponse({"ok": False, "error": "bad request"}, 400)
    if b.get("company"):  # the hidden field: only bots fill it. Say yes, keep nothing.
        return {"ok": True}
    email = _clip(b.get("email"), 254).lower()
    if not EMAIL.match(email):
        return JSONResponse({"ok": False, "error": "email"}, 422)
    intent = b.get("intent") if b.get("intent") in INTENTS else "signup"
    if intent == "profile":
        piece = b.get("piece") if b.get("piece") in PIECES else ""
        _q("UPDATE signups SET piece=? WHERE id=(SELECT MAX(id) FROM signups WHERE email=?)", (piece, email))
        return {"ok": True}
    utm_s, ref, referrer = _clip(b.get("utm_source"), 60), _clip(b.get("ref"), 60), _clip(b.get("referrer"), 80)
    _q("INSERT INTO signups (at,email,role,intent,form,page,units,currency,source,utm_source,utm_medium,utm_campaign,ref,referrer,piece) "
       "VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,'')",
       (_now(), email, b.get("role") if b.get("role") in ROLES else "", intent, _clip(b.get("form"), 12),
        "maker" if b.get("page") == "maker" else "home", "cm" if b.get("units") == "cm" else "in",
        _clip(b.get("currency"), 3).upper(), _source(utm_s, ref, referrer.removeprefix("www.")), utm_s,
        _clip(b.get("utm_medium"), 60), _clip(b.get("utm_campaign"), 60), ref, referrer))
    return {"ok": True}


@app.post("/api/event")
async def event(request: Request):
    if _limited(request, "event", 60):
        return Response(status_code=204)
    b = await _json(request) or {}
    name = b.get("event")
    if name == "price_click":
        detail = b.get("plan") if b.get("plan") in ("home", "maker") else ""
    elif name == "units":
        detail = b.get("to") if b.get("to") in ("cm", "in") else ""
    else:
        return Response(status_code=204)
    _q("INSERT INTO events (at,event,detail,page) VALUES (?,?,?,?)", (_now(), name, detail, "maker" if b.get("page") == "maker" else "home"))
    return Response(status_code=204)


# -------------------------------------------------------------------- admin

def _admin_ok(request: Request) -> Response | None:
    pw = os.environ.get("ADMIN_PASSWORD", "")
    if not pw:
        return PlainTextResponse("Not found", 404)
    if _limited(request, "admin", 30):
        return PlainTextResponse("Too many tries. Wait ten minutes.", 429)
    auth = request.headers.get("authorization", "")
    if auth.startswith("Basic "):
        try:
            given = base64.b64decode(auth[6:]).decode("utf-8").split(":", 1)[1]
        except (ValueError, IndexError, UnicodeDecodeError):
            given = ""
        if secrets.compare_digest(given.encode(), pw.encode()):
            return None
    return PlainTextResponse("Sign in", 401, headers={"WWW-Authenticate": 'Basic realm="arci admin"'})


def _table(head: list[str], rows: list[tuple]) -> str:
    th = "".join(f"<th>{escape(h)}</th>" for h in head)
    tr = "".join("<tr>" + "".join(f"<td>{escape(str(c))}</td>" for c in r) + "</tr>" for r in rows) or f'<tr><td colspan="{len(head)}">Nothing yet.</td></tr>'
    return f"<table><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table>"


def _pct(a: int, b: int) -> str:
    return f"{100 * a / b:.1f}%" if b else "–"


@app.get("/admin", response_class=HTMLResponse)
def admin(request: Request):
    if (deny := _admin_ok(request)) is not None:
        return deny
    loads = _q("SELECT COALESCE(SUM(n),0) FROM visits")[0][0]
    since = (datetime.now(timezone.utc).date() - timedelta(days=6)).isoformat()
    loads7 = _q("SELECT COALESCE(SUM(n),0) FROM visits WHERE day>=?", (since,))[0][0]
    people = _q("SELECT COUNT(DISTINCT email) FROM signups")[0][0]
    presses = dict(_q("SELECT detail, COUNT(*) FROM events WHERE event='price_click' GROUP BY detail"))
    press_all = sum(presses.values())
    reserved = _q("SELECT COUNT(DISTINCT email) FROM signups WHERE intent LIKE 'reserve-%'")[0][0]
    by_role = _q("SELECT COALESCE(NULLIF(role,''),'?'), COUNT(DISTINCT email) FROM signups GROUP BY 1 ORDER BY 2 DESC")
    by_src = _q(
        "SELECT s, SUM(l), SUM(p) FROM ("
        " SELECT source s, SUM(n) l, 0 p FROM visits GROUP BY source"
        " UNION ALL SELECT source, 0, COUNT(DISTINCT email) FROM signups GROUP BY source"
        ") GROUP BY s ORDER BY 2 DESC, 3 DESC LIMIT 40")
    by_day = _q(
        "SELECT d, SUM(l), SUM(p), SUM(c) FROM ("
        " SELECT day d, SUM(n) l, 0 p, 0 c FROM visits GROUP BY day"
        " UNION ALL SELECT substr(at,1,10), 0, COUNT(DISTINCT email), 0 FROM signups GROUP BY 1"
        " UNION ALL SELECT substr(at,1,10), 0, 0, COUNT(*) FROM events WHERE event='price_click' GROUP BY 1"
        ") GROUP BY d ORDER BY d DESC LIMIT 21")
    by_units = _q("SELECT units, currency, COUNT(DISTINCT email) FROM signups GROUP BY 1,2 ORDER BY 3 DESC")
    pieces = _q("SELECT piece, COUNT(*) FROM signups WHERE piece<>'' GROUP BY 1 ORDER BY 2 DESC")
    warn = ""
    if ON_RAILWAY and not ON_VOLUME:
        warn += '<p class="warn">No volume attached: signups are lost at the next deploy. Add a volume to this service (any mount path).</p>'
    if not CONTACT:
        warn += '<p class="warn">CONTACT_EMAIL is not set: the page and privacy policy show no contact address.</p>'
    html = f"""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>arci · signups</title>
<style>body{{font:15px/1.5 system-ui,sans-serif;max-width:980px;margin:32px auto;padding:0 20px;color:#16181B;background:#F5F2EB}}
h1{{font-size:24px}}h2{{font-size:16px;margin-top:28px}}table{{border-collapse:collapse;width:100%;background:#fff}}
td,th{{border:1px solid #ddd;padding:6px 10px;text-align:left;font-variant-numeric:tabular-nums}}th{{background:#EEE9DD}}
.cards{{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}}.card{{background:#fff;border:1px solid #ddd;padding:12px 14px}}
.card b{{display:block;font-size:26px}}.warn{{background:#FDE8DC;border:1px solid #B4501F;padding:10px 14px}}small{{color:#5B5F66}}</style>
<h1>arci · early access</h1>{warn}
<div class="cards">
<div class="card"><b>{loads}</b>page loads <small>({loads7} in 7 days)</small></div>
<div class="card"><b>{people}</b>people signed up <small>({_pct(people, loads)} of loads)</small></div>
<div class="card"><b>{press_all}</b>priced-button presses <small>home {presses.get('home', 0)} · shop {presses.get('maker', 0)} · {_pct(press_all, loads)}</small></div>
<div class="card"><b>{reserved}</b>reserved a founding price <small>signed up after a press</small></div>
</div>
<p><a href="/admin/signups.csv">Download all signups (CSV)</a> · <small>Page loads are counted on the server: no cookies, bots filtered, reloads count.</small></p>
<h2>By source</h2>{_table(["Source", "Page loads", "Signed up"], [(s, l, f"{p} ({_pct(p, l)})") for s, l, p in by_src])}
<h2>By day (UTC)</h2>{_table(["Day", "Page loads", "Signed up", "Priced presses"], by_day)}
<h2>Who</h2>{_table(["Role", "People"], by_role)}
<h2>Units and currency at signup</h2>{_table(["Units", "Currency", "People"], by_units)}
<h2>What they're planning</h2>{_table(["Piece", "Answers"], pieces)}
<p><small>Data folder: {escape(str(DATA))}</small></p></html>"""
    return HTMLResponse(html)


@app.get("/admin/signups.csv")
def admin_csv(request: Request):
    if (deny := _admin_ok(request)) is not None:
        return deny
    cols = ["at", "email", "role", "intent", "piece", "page", "units", "currency", "source", "utm_source", "utm_medium", "utm_campaign", "ref", "referrer"]
    out = io.StringIO()
    w = csv.writer(out)
    w.writerow(cols)
    for row in _q(f"SELECT {','.join(cols)} FROM signups ORDER BY id"):
        # a leading = + - @ would run as a formula in a spreadsheet
        w.writerow(["'" + c if isinstance(c, str) and c and c[0] in "=+-@" else c for c in row])
    return Response(out.getvalue(), media_type="text/csv",
                    headers={"Content-Disposition": f'attachment; filename="arci-signups-{datetime.now(timezone.utc):%Y%m%d}.csv"'})


# ------------------------------------------------------------------- files

PAGES = {"": "index.html", "index.html": "index.html", "privacy.html": "privacy.html"}


def _fill(html: str, request_host: str) -> str:
    """The pages carry {{SITE}} and contact tokens, so the domain and inbox are
    Railway variables, not edits: nothing points at a domain we don't own."""
    site = f"https://{CANONICAL or request_host}"
    mail = escape(CONTACT, quote=True)
    link = f' · <a href="mailto:{mail}">{mail}</a>' if CONTACT else ""
    sentence = f'write to <a href="mailto:{mail}">{mail}</a>' if CONTACT else "reply to any email we send you"
    return (html.replace("{{SITE}}", site).replace("{{CONTACT_LINK}}", link)
            .replace("{{CONTACT_SENTENCE}}", sentence))


class Site(StaticFiles):
    """Serves the allowlist above and assets/, nothing else."""

    async def get_response(self, path: str, scope):
        p = path.replace("\\", "/").lstrip("./") if path not in (".", "") else ""
        if p and p not in PUBLIC and not (p.startswith("assets/") and ".." not in p):
            return PlainTextResponse("Not found", 404)
        if p in PAGES:
            host = next((v.decode() for k, v in scope.get("headers", []) if k == b"host"), "localhost").split(",")[0]
            html = (ROOT / PAGES[p]).read_text(encoding="utf-8")
            return HTMLResponse(_fill(html, host))
        return await super().get_response(path, scope)


app.mount("/", Site(directory=ROOT, html=True), name="site")


if __name__ == "__main__":
    import uvicorn

    port = int(os.environ.get("PORT", "5173"))
    host = os.environ.get("HOST") or ("0.0.0.0" if os.environ.get("PORT") else "127.0.0.1")
    uvicorn.run(app, host=host, port=port)
