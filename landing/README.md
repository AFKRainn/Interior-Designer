# arci landing page

The page is static HTML, CSS and three ES modules, with no build step and no framework. A small FastAPI server (`main.py`) serves it and keeps signups. Why it looks the way it does: `RATIONALE.md`. How to market it: `../marketing-strategy.md`.

## Run it locally

```powershell
python landing/main.py
```

Then open http://127.0.0.1:5173. Signups go to `landing/data/signups.db`, which git ignores. Opening `index.html` as a file won't work, because browsers block module scripts on `file://`.

## Change units or currency

Everything is at the top of `main.js`, in `CONFIG`:

| Setting | Now | To change |
|---|---|---|
| `units` | `"in"` | What visitors see first. They switch with the in/cm toggle, and their choice is remembered. A link with `?units=cm` opens in cm, e.g. for a UK ad |
| `currency`, `locale` | `"USD"`, `"en-US"` | Any ISO code, e.g. `"GBP"` + `"en-GB"`, or `"EUR"` + `"de-DE"`. The browser places the symbol |
| `prices` | 79 / 129 / 39 / 69 | In that currency |
| `usdRate` | `1` | 1 US dollar in your currency. It converts only the sourced US price comparisons, which then read "about £160–270" |

Inches also switch the sample cut list to US stock: ¾″ plywood, 4 × 8 ft boards, sizes in sixteenths. The design itself stays in cm, so the drawings and the photo still line up.

## Put it on Railway

What's already set up: Railway's builder sees `fastapi` and `uvicorn` in `requirements.txt` and starts `uvicorn main:app` on Railway's port by itself ([Railpack, Python](https://railpack.com/languages/python)). There is no `railway.json`, because Railway's docs mark config-as-code as deprecated.

1. **Commit and push** the repo with `landing/` in it. Keep the GitHub repo private: it holds the app. (Or skip GitHub: `railway up` from inside `landing/` uploads just this folder.)
2. In Railway: **New project → Deploy from GitHub repo**, pick this repo.
3. Service **Settings → Root Directory: `landing`**. Railway then pulls only that folder ([Railway, monorepos](https://docs.railway.com/guides/monorepo)), so the app is never built or served.
4. **Add a volume** to the service (any mount path, e.g. `/data`). Railway sets `RAILWAY_VOLUME_MOUNT_PATH` and the server stores signups there ([Railway, volumes](https://docs.railway.com/guides/volumes)). **Without a volume, every signup is lost at the next deploy.** `/admin` warns you if it's missing.
5. **Variables:** set `ADMIN_PASSWORD` to a long password you choose. It turns on `/admin`.
6. Deploy, then open the `*.up.railway.app` address and check: the page loads, the in/cm toggle works, a test signup shows up in `/admin`.
7. **Domain:** service **Settings → Networking → Custom Domain**, add your domain and its `www`. Railway gives you a CNAME target and a TXT record for verification. For the bare domain, your DNS host must support CNAME flattening or ALIAS records. Cloudflare and Namecheap do; if yours doesn't, move DNS to Cloudflare ([Railway, domains](https://docs.railway.com/networking/domains/working-with-domains)).
8. Once `https://<your domain>` works, set `CANONICAL_HOST` to it (no `https://`). `www` and the Railway address then redirect to it, so all links and counts land on one address.
9. Make an inbox on your domain receive mail (forwarding is fine) and set `CONTACT_EMAIL` to it. The footer and privacy page show it; until it's set they show no address and `/admin` warns.

The page has no domain written into it. The canonical link, share-card address and contact address come from `CANONICAL_HOST` and `CONTACT_EMAIL`, so changing domain is two variables, not an edit.

## Reading the numbers

`https://<your domain>/admin` (any user name, your `ADMIN_PASSWORD`) shows:
- page loads, signups, priced-button presses and founding-price reservations;
- each of those by source and by day;
- a CSV download of every signup.

Sources come from `utm_source` and `?ref=` in the link, else the referring site. So tag every link you post, e.g. `https://<your domain>/?utm_source=pinterest&utm_campaign=closet-pin-1`.

What the server stores is listed in `privacy.html`. It keeps no IP addresses, no user agents and no cookies. Page loads include reloads; known bots are filtered.

## Files

| File | What it is |
|---|---|
| `index.html` | All copy and structure. Home and maker variants are `data-for="home"` / `"maker"`; `?for=maker` switches them |
| `privacy.html` | The privacy policy (CalOPPA needs one posted) |
| `styles.css` | Tokens at the top: palette, type scale, 8-pt spacing |
| `main.js` | Interactions, units, prices, forms. **`CONFIG` at the top** |
| `units.js` | Every size label: cm or inches, plus the sample construction per unit system |
| `draw.js` | Every drawing, computed from numbers: elevation, 3D, plan, cut list, sheet nesting, sample sheets |
| `designs.json` | The measured showcase pieces in cm, including `photoFrame`, the measured mapping from drawing to hero photo |
| `main.py` | The server: serves only the files above plus `assets/`, takes signups at `/api/signup` and presses at `/api/event`, `/admin` |
| `assets/` | AVIF + WebP photos, `og.jpg` share card, `mark.svg` favicon |
| `tools/make_images.py` | Image pipeline (below). Not served |

## Images

```powershell
python landing/tools/make_images.py lines          # free: line drawings from designs.json into tools/ref/
python landing/tools/make_images.py photo kitchen  # paid (~$0.04): the image model photographs the drawing
python landing/tools/make_images.py angle kitchen  # paid: 3/4 view of an existing photo
python landing/tools/make_images.py web            # tools/raw/*.png -> assets/*.avif + *.webp (resize, never crop)
python landing/tools/make_images.py og             # free: assets/og.jpg share card, in inches (add "cm" for cm)
```

- Uses the project's `OpenRouterClient` and needs `OPENROUTER_API_KEY`.
- Raw outputs and prompts go to `tools/raw/`, which is git-ignored.
- After a new photo, **re-measure it** and update that design in `designs.json`. The model drifts by a few cm, and the overlay is only honest if the numbers match the picture.
