/* arci landing page: interactions.
 *
 * CONFIG is the only thing to edit. Everything a visitor reads that has a unit
 * or a price comes from here.
 */
import {
  KITCHEN_DONE, KITCHEN_START, axo, axoBox, cutList, diffCount, elevation, kitchen, mirrorDesign,
  sheetCover, sheetCutList, sheetElevation, sheetLayout, sheetPlan,
} from "./draw.js";
import { dim, isIn, len, onUnits, room, setUnits, size, units, word } from "./units.js";

const CONFIG = {
  // What visitors see first: "in" or "cm". They can switch with the in/cm toggle;
  // a link with ?units=cm opens in cm (for a UK or EU campaign).
  units: "in",
  // Any ISO 4217 code: "USD", "GBP", "EUR", "CAD", "AUD"... The browser supplies
  // the symbol and where it goes. Set the prices below in that currency.
  currency: "USD",
  locale: "en-US",
  prices: { pack: 79, packLater: 129, shop: 39, shopLater: 69 },
  // 1 US dollar in that currency (1 for USD). Only converts the sourced US price
  // comparisons under each card, which are shown as "about".
  usdRate: 1,
  // Where signups and priced-button presses go. main.py serves both. Set
  // formEndpoint to "" for preview mode (kept in this browser only).
  formEndpoint: "/api/signup",
  trackEndpoint: "/api/event",
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const debounce = (fn, ms = 120) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const onView = (el, fn, opts = { threshold: 0.35 }) => {
  if (!el) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); fn(); } }), opts);
  io.observe(el);
};

/* ------------------------------------------------------------------ role */

function setRole(role, { fromUser = false } = {}) {
  const r = role === "maker" ? "maker" : "home";
  document.body.dataset.role = r;
  $$("[data-for]").forEach((el) => { el.hidden = el.dataset.for !== r; });
  if (fromUser || role !== "other") {
    $$(`.signup input[name="role"][value="${role}"]`).forEach((i) => { i.checked = true; i.closest("form").classList.add("has-role"); });
  }
}
const qs = new URLSearchParams(location.search);
if (qs.get("for") === "maker") setRole("maker");

/* ---------------------------------------------------------------- units */

const UNITS_KEY = "arci-units";
const saved = (() => { try { return localStorage.getItem(UNITS_KEY); } catch { return null; } })();
setUnits(qs.get("units") || saved || CONFIG.units);

const KINDS = {
  dim, len, room,
  size: (v) => { const [w, h] = v.split("x").map(Number); return size(w, h); },
  big: (v) => (isIn() ? room(v) : String(Math.round(v))),   // photo overlays: bare in cm, feet in inches
  small: (v) => (isIn() ? len(v) : String(Math.round(v))),
};
function paintUnits() {
  $$("[data-u]").forEach((el) => {
    const [k, v] = el.dataset.u.split(":");
    el.textContent = KINDS[k](k === "size" ? v : Number(v));
  });
  $$("[data-typed]").forEach((el) => { if (el.dataset.done) el.textContent = isIn() ? el.dataset.typedIn : el.dataset.typed; });
  $$(".units-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.units === units.sys)));
  document.documentElement.dataset.units = units.sys;
}
onUnits(paintUnits);
$$(".units-btn").forEach((b) => b.addEventListener("click", () => {
  if (b.dataset.units === units.sys) return;
  setUnits(b.dataset.units);
  try { localStorage.setItem(UNITS_KEY, units.sys); } catch {}
  track("units", { to: units.sys });
}));

/* ---------------------------------------------------------------- money */

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const curFmt = new Intl.NumberFormat(CONFIG.locale, { style: "currency", currency: CONFIG.currency, minimumFractionDigits: 0, maximumFractionDigits: 0 });
const nice = (n) => { const step = n < 100 ? 5 : n < 1000 ? 10 : 100; return Math.max(step, Math.round(n / step) * step); };
function money(n, big = false) {
  return curFmt.formatToParts(n).map((p) => (p.type === "currency" && big ? `<span class="mono cur">${esc(p.value)}</span>` : esc(p.value))).join("");
}
function usd(v) {
  const usdOnly = CONFIG.currency === "USD";
  const nums = v.split("-").map((n) => (usdOnly ? Number(n) : nice(Number(n) * CONFIG.usdRate)));
  const prefix = curFmt.formatToParts(1)[0].type === "currency";
  const txt = nums.length === 1 ? money(nums[0])
    : prefix ? `${money(nums[0])}–${new Intl.NumberFormat(CONFIG.locale).format(nums[1])}` : `${money(nums[0])}–${money(nums[1])}`;
  return usdOnly ? txt : `about ${txt}`;
}
$$("[data-amount]").forEach((el) => (el.innerHTML = money(CONFIG.prices[el.dataset.amount], true)));
$$("[data-money]").forEach((el) => (el.innerHTML = money(CONFIG.prices[el.dataset.money])));
$$("[data-usd]").forEach((el) => (el.innerHTML = usd(el.dataset.usd)));

/* ------------------------------------------------------------------ nav */

const nav = $(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });

/* --------------------------------------------------------------- designs */

const designs = await fetch("designs.json").then((r) => r.json());
const K = designs.kitchen;

/* ----------------------------------------------------------- 1 · reveal */

function initReveal() {
  const fig = $("#reveal"), frame = $(".reveal-frame", fig), handle = $(".reveal-handle", fig), host = $('[data-drawing="hero"]', fig);
  let pos = 100, intro = null, drawn = false;

  const render = () => {
    const w = host.clientWidth || frame.clientWidth || 800;
    const F = K.photoFrame, u = (F.x1 - F.x0) / w;
    host.innerHTML = elevation(K, {
      frame: F, u, stretch: true, dims: "hero", animate: !reduce && !drawn, label: "Measured front elevation of the kitchen wall",
      title: u < 0.75 ? ["KITCHEN WALL", "ELEV. A", `DIMS · ${word()}`, "REV 3"] : null, titleAt: { x: -41, y: 206 }, titleW: 37,
    });
  };
  render();
  new ResizeObserver(debounce(render)).observe(frame);
  onUnits(render);

  const set = (p) => {
    pos = clamp(p, 0, 100);
    fig.style.setProperty("--pos", `${pos}%`);
    handle.setAttribute("aria-valuenow", Math.round(pos));
    handle.setAttribute("aria-valuetext", pos > 92 ? "Showing the picture" : pos < 8 ? "Showing the plan" : "Picture on the left, plan on the right");
    fig.dataset.near = pos < 14 ? "left" : pos > 86 ? "right" : "";
  };
  const draw = () => { if (!drawn) { drawn = true; $("svg", host)?.classList.add("drawn"); } };
  const stopIntro = () => { if (intro) { cancelAnimationFrame(intro); intro = null; } draw(); };

  const fromEvent = (e) => { const r = frame.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * 100; };
  frame.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    stopIntro();
    fig.classList.add("dragging");
    handle.setPointerCapture?.(e.pointerId);
    set(fromEvent(e));
    const move = (ev) => set(fromEvent(ev));
    const up = () => { fig.classList.remove("dragging"); removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
  });
  handle.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 20 : 5;
    const k = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step }[e.key];
    if (k) { e.preventDefault(); stopIntro(); set(pos + k); }
    if (e.key === "Home") { e.preventDefault(); stopIntro(); set(0); }
    if (e.key === "End") { e.preventDefault(); stopIntro(); set(100); }
  });

  if (reduce) { set(50); draw(); return; }
  set(100);
  // one sweep: the picture turns into the plan, then the visitor drives
  setTimeout(() => {
    const t0 = performance.now(), from = 100, to = 46, dur = 1500;
    draw();
    const tick = (t) => {
      const k = clamp((t - t0) / dur, 0, 1);
      set(from + (to - from) * ease(k));
      intro = k < 1 ? requestAnimationFrame(tick) : null;
    };
    intro = requestAnimationFrame(tick);
  }, 650);
}
initReveal();

/* ------------------------------------------------------------- 2 · pins */

(() => {
  const fig = $("#pins");
  let touched = false;
  // phones list the questions under the photo instead of in bubbles on it
  const legend = document.createElement("ol");
  legend.className = "pin-legend"; legend.setAttribute("aria-hidden", "true");
  $$(".pin", fig).forEach((p) => { const li = document.createElement("li"); li.innerHTML = p.innerHTML; legend.appendChild(li); });
  fig.after(legend);
  const show = (state) => {
    fig.dataset.state = state;
    legend.dataset.state = state;
    $$(".toggle-btn", fig).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.show === state)));
  };
  show("picture");
  $$(".toggle-btn", fig).forEach((b) => b.addEventListener("click", () => { touched = true; show(b.dataset.show); }));
  onView(fig, () => setTimeout(() => { if (!touched) show("plan"); }, reduce ? 0 : 1400), { threshold: 0.55 });
})();

/* -------------------------------------------------------------- 3 · how */

(() => {
  const el = $(".typed");
  const full = () => (isIn() ? el.dataset.typedIn : el.dataset.typed);
  if (reduce) { el.dataset.done = "1"; el.textContent = full(); }
  else onView(el, () => {
    let i = 0;
    const tick = () => {
      el.textContent = full().slice(0, ++i);
      if (i < full().length) setTimeout(tick, 26 + Math.random() * 40); else el.dataset.done = "1";
    };
    tick();
  }, { threshold: 0.8 });

  const host = $('[data-drawing="mini"]');
  const render = () => {
    const F = { x0: -18, x1: 352, y0: -36, y1: 236 };
    const w = host.clientWidth || 280;
    const u = Math.max((F.x1 - F.x0) / w, (F.y1 - F.y0) / (host.clientHeight || 210));
    host.innerHTML = elevation(K, { frame: F, u, dims: "below", notes: false, dimSize: 10, label: "Front elevation with dimensions" });
  };
  render();
  new ResizeObserver(debounce(render)).observe(host);
  onUnits(render);
})();

/* ------------------------------------------------------------- 4 · try it */

const studio = (() => {
  const root = $("#studio");
  const axoHost = $('[data-view="axo"]', root), elevHost = $('[data-view="elev"]', root);
  const toggles = { gap: false, shallow: false, tall: false, corner: false, mirror: false };
  let W = 300;
  const target = () => ({ W, gap: toggles.gap ? 54 : 0, depth: toggles.shallow ? 35 : 60, tall: toggles.tall ? 60 : 0, corner: toggles.corner ? 120 : 0 });
  let cur = { ...KITCHEN_START }, anim = null, hot = new Set(), hotTimer = null;
  const keys = Object.keys(KITCHEN_START);

  const render = () => {
    const d = kitchen(cur);
    const aw = axoHost.clientWidth || 600, ah = axoHost.clientHeight || 340;
    const box = axoBox(cur.W, 60 + cur.corner);
    const ua = Math.max(box.w / aw, box.h / ah);
    axoHost.innerHTML = axo(d, { u: ua, box, hot, mirror: toggles.mirror });
    const ed = toggles.mirror ? mirrorDesign(d) : d;
    const ew = elevHost.clientWidth || 600, eh = elevHost.clientHeight || 260;
    const span = Math.max(440, cur.W + 90), cx = (cur.W + 30) / 2;
    // headroom for the view's label, so it never sits on the drawing
    const F = { x0: cx - span / 2, x1: cx + span / 2, y0: -40, y1: 222 + 28 * Math.max(1, 420 / ew) };
    const ue = Math.max((F.x1 - F.x0) / ew, (F.y1 - F.y0) / eh);
    elevHost.innerHTML = elevation(ed, { frame: F, u: ue, dims: "below", dimSize: 11, wallTop: 228, label: "Front elevation" });
    elevHost.dataset.unit = isIn() ? "inches" : "cm";
  };

  const go = () => {
    const from = { ...cur }, to = target(), t0 = performance.now(), dur = reduce ? 1 : 650;
    cancelAnimationFrame(anim);
    const tick = (t) => {
      const k = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
      keys.forEach((n) => (cur[n] = from[n] + (to[n] - from[n]) * e));
      render();
      if (k < 1) anim = requestAnimationFrame(tick);
    };
    anim = requestAnimationFrame(tick);
  };

  // labels are functions so the in/cm toggle can relabel the last edit in place
  const OPS = {
    gap: [(on) => (on ? `set_size gap → ${dim(54)} · front: void` : "set_size gap → 0"), (on) => (on ? `A ${len(54)} gap. The wall cabinets moved up.` : "Gap closed. Cabinets meet the worktop.")],
    shallow: [(on) => `set_depth wall units → ${dim(on ? 35 : 60)}`, (on) => (on ? `Wall cabinets now ${len(35)} deep. The base stays ${len(60)}.` : `Wall cabinets back to ${len(60)} deep.`)],
    tall: [(on) => (on ? `insert_bay tall · ${len(60)} wide · at the end` : "delete tall unit"), (on) => (on ? `A tall unit, ${len(60)} wide. The flexible bays made room.` : "Tall unit removed. The run took the space back.")],
    corner: [(on) => (on ? `set_corner right → L · return ${dim(120)}` : "set_corner right → none"), (on) => (on ? `An L: a ${len(120)} return around the corner.` : "Back to one straight run.")],
    mirror: [() => "mirror", (on) => (on ? "Flipped left to right. Doors swing the other way." : "Flipped back.")],
  };
  let relabel = () => {};

  const log = (opF, sayF, before, after) => {
    const name = $("#op-name");
    relabel = () => { name.textContent = opF(); $("#op-say").textContent = sayF(); };
    relabel();
    name.classList.remove("bump"); void name.offsetWidth; name.classList.add("bump");
    const { changed, total, ids } = diffCount(before, after);
    $("#op-count").textContent = changed ? `${changed} piece${changed > 1 ? "s" : ""} changed · ${Math.max(0, total - changed)} untouched` : "";
    $("#studio-desc").textContent = `${sayF()} ${changed} pieces changed.`;
    hot = ids;
    clearTimeout(hotTimer);
    hotTimer = setTimeout(() => { hot = new Set(); render(); }, 1400);
  };

  $$(".say[data-op]", root).forEach((b) => b.addEventListener("click", () => {
    const op = b.dataset.op;
    const before = kitchen(target());
    toggles[op] = !toggles[op];
    b.setAttribute("aria-pressed", String(toggles[op]));
    const after = kitchen(target());
    const on = toggles[op], opF = () => OPS[op][0](on), sayF = () => OPS[op][1](on);
    if (op === "mirror") {
      axoHost.classList.remove("flip"); void axoHost.offsetWidth; axoHost.classList.add("flip");
      setTimeout(render, reduce ? 0 : 250);
      log(opF, sayF, before, mirrorDesign(after));
    } else { log(opF, sayF, before, after); go(); }
  }));

  // the slider moves in the visitor's unit: 5 cm steps, or whole inches
  const range = $("#wall"), out = $("#wall-out");
  const setRange = () => {
    if (isIn()) { range.min = 110; range.max = 150; range.step = 1; range.value = Math.round(W / 2.54); range.setAttribute("aria-label", "Wall length in inches"); }
    else { range.min = 280; range.max = 380; range.step = 5; range.value = Math.round(W / 5) * 5; range.setAttribute("aria-label", "Wall length in centimetres"); }
    out.textContent = room(W);
  };
  let rangeBefore = null;
  range.addEventListener("pointerdown", () => (rangeBefore = kitchen(target())));
  range.addEventListener("input", () => {
    const before = rangeBefore || kitchen(target());
    W = isIn() ? Number(range.value) * 2.54 : Number(range.value); out.textContent = room(W);
    // a sentence's tween may still be running: stop it, or it would finish on the old wall length
    cancelAnimationFrame(anim); Object.assign(cur, target()); render();
    log(() => `set_wall length → ${dim(W)}`, () => "The flexible bays took the difference. Fixed sizes held.", before, kitchen(target()));
  });
  range.addEventListener("change", () => (rangeBefore = null));

  const start = () => {
    relabel = () => {
      $("#op-name").textContent = `start · plain run, ${size(300, 220)}`;
      $("#op-say").textContent = `A wall of ${len(60)} boxes. Pick a sentence.`;
    };
    relabel();
  };
  $("#studio-reset").addEventListener("click", () => {
    Object.keys(toggles).forEach((k) => (toggles[k] = false));
    $$(".say[data-op]", root).forEach((b) => b.setAttribute("aria-pressed", "false"));
    W = 300; setRange(); start();
    $("#op-count").textContent = "";
    go();
  });

  setRange(); start();
  render();
  new ResizeObserver(debounce(render, 60)).observe(axoHost);
  onUnits(() => { setRange(); relabel(); render(); });
  return { render };
})();

/* ------------------------------------------------------- 7 · client link */

(() => {
  const host = $('[data-view="client"]');
  const render = () => {
    const d = kitchen(KITCHEN_DONE);
    const box = axoBox(300, 62, 14);
    const w = host.clientWidth || 280, h = host.clientHeight || 300;
    host.innerHTML = axo(d, { u: Math.max(box.w / w, box.h / h), box });
  };
  render();
  new ResizeObserver(debounce(render)).observe(host);
})();

/* ------------------------------------------------------------- 5 · range */

$$(".shot").forEach((s) => onView(s, () => s.classList.add("in"), { threshold: 0.5 }));

/* -------------------------------------------------------------- 6 · pack */

(() => {
  const stack = $("#stack"), dlg = $("#sheet-dialog"), body = $(".sheet-dialog-body", dlg);
  let built = false, sheets = [], openAt = -1;
  const build = () => {
    built = true;
    const d = kitchen(KITCHEN_DONE);
    const rows = cutList(d);
    sheets = [
      ["Sheet layout", sheetLayout(rows)],
      ["Cut list", sheetCutList(rows)],
      ["Front elevation", sheetElevation(d)],
      ["Plan", sheetPlan(d)],
      ["Cover and sign-off", sheetCover(d, "assets/kitchen-800.webp")],
    ];
    stack.innerHTML = "";
    sheets.forEach(([name, svg], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "sheet"; b.setAttribute("role", "listitem");
      b.style.setProperty("--i", i);
      b.setAttribute("aria-label", `Open sample sheet: ${name}`);
      b.innerHTML = `<span class="sheet-label">${name}</span>${svg}`;
      b.addEventListener("click", () => { openAt = i; body.innerHTML = sheets[i][1]; dlg.showModal(); });
      stack.appendChild(b);
    });
    if (dlg.open && openAt >= 0) body.innerHTML = sheets[openAt][1];
  };
  onView(stack, build, { rootMargin: "600px" });
  onUnits(() => { if (built) build(); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
})();

/* ------------------------------------------------------------- 8 · forms */

const track = (event, data = {}) => {
  if (!CONFIG.trackEndpoint) return;
  try { navigator.sendBeacon(CONFIG.trackEndpoint, JSON.stringify({ event, ...data, page: document.body.dataset.role, t: Date.now() })); } catch {}
};
const source = () => ({
  utm_source: qs.get("utm_source") || "", utm_medium: qs.get("utm_medium") || "", utm_campaign: qs.get("utm_campaign") || "",
  ref: qs.get("ref") || "", referrer: document.referrer ? new URL(document.referrer).hostname : "",
});
let lastEmail = "";

async function send(payload) {
  if (!CONFIG.formEndpoint) {
    const all = JSON.parse(localStorage.getItem("arci-preview-signups") || "[]");
    all.push(payload); localStorage.setItem("arci-preview-signups", JSON.stringify(all));
    console.info("[preview] signup kept in this browser only:", payload);
    return { preview: true };
  }
  const res = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return { preview: false };
}

$$(".signup").forEach((form) => {
  const status = $(".form-status", form), email = $('input[type="email"]', form);
  $$('input[name="role"]', form).forEach((r) => r.addEventListener("change", () => {
    form.classList.add("has-role");
    if (r.value !== "other") setRole(r.value, { fromUser: true });
    if (form.dataset.form === "hero") setTimeout(() => email.focus({ preventScroll: true }), 220);
  }));
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status"; status.textContent = "";
    const role = $('input[name="role"]:checked', form)?.value || (form.dataset.form === "final" ? document.body.dataset.role : "");
    if (!role) { status.className = "form-status error"; status.textContent = "Pick one first: planning a piece, or building for clients."; return; }
    const v = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      email.setAttribute("aria-invalid", "true"); status.className = "form-status error";
      status.textContent = "That email doesn't look right. Check it and try again."; email.focus(); return;
    }
    email.removeAttribute("aria-invalid");
    const btn = $('button[type="submit"]', form); btn.disabled = true;
    try {
      const r = await send({
        email: v, role, intent: form.dataset.intent || "signup", form: form.dataset.form, ...source(),
        units: units.sys, currency: CONFIG.currency, page: document.body.dataset.role,
        company: form.elements.company?.value || "", at: new Date().toISOString(),
      });
      lastEmail = v;
      if (form.dataset.form === "final") {
        form.hidden = true;
        const after = $("#after"); after.hidden = false; after.focus();
        if (r.preview) $(".after-title", after).textContent = "You're in (preview mode: nothing was sent).";
      } else {
        status.className = "form-status ok";
        status.textContent = r.preview ? "You're in. (Preview mode: nothing was sent.)" : "You're in. We'll email you when it's ready.";
      }
    } catch {
      status.className = "form-status error"; status.textContent = "Couldn't send that. Please try again in a moment.";
    } finally { btn.disabled = false; }
  });
});

$$("[data-reserve]").forEach((b) => b.addEventListener("click", () => {
  const role = b.dataset.reserve;
  track("price_click", { plan: role });
  setRole(role, { fromUser: true });
  const form = $("#signup");
  form.dataset.intent = `reserve-${role}`;
  form.classList.remove("flash"); void form.offsetWidth; form.classList.add("flash");
  form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  setTimeout(() => $('input[type="email"]', form).focus({ preventScroll: true }), reduce ? 0 : 500);
}));
$$("[data-role-set]").forEach((a) => a.addEventListener("click", () => setRole(a.dataset.roleSet, { fromUser: true })));

$$(".after-q .chip-btn").forEach((b) => b.addEventListener("click", async () => {
  $$(".after-q .chip-btn").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  try { await send({ email: lastEmail, piece: b.dataset.piece, intent: "profile", at: new Date().toISOString() }); } catch {}
}));
$("#share").addEventListener("click", async () => {
  const url = `${location.origin}${location.pathname}?for=maker&ref=share${units.sys !== CONFIG.units ? `&units=${units.sys}` : ""}`;
  try { await navigator.clipboard.writeText(url); $("#share-status").textContent = "Copied"; }
  catch { $("#share-status").textContent = url; }
});

/* -------------------------------------------------------- sticky + rise */

(() => {
  const bar = $("#sticky-cta"), heroForm = $(".signup-hero"), join = $("#join");
  const small = matchMedia("(max-width: 960px)");
  let heroOut = false, joinIn = false;
  const upd = () => {
    const show = small.matches && heroOut && !joinIn;
    bar.hidden = false;
    bar.classList.toggle("show", show);
    document.body.classList.toggle("body-has-sticky", show);
  };
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }).observe(heroForm);
  new IntersectionObserver(([e]) => { joinIn = e.isIntersecting; upd(); }, { threshold: 0.05 }).observe(join);
  small.addEventListener("change", upd);
})();

if (!reduce) {
  const els = $$(".section-head, .step, .studio, .gallery .shot, .pack-copy, .stack, .makers-copy, .client-link, .price, .faq details");
  els.forEach((el) => el.classList.add("rise"));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------ first paint */

paintUnits();
