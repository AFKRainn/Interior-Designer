"""Landing-page imagery, made the way the product makes its renders.

Each showcase piece is measured once, in ../designs.json. This script draws
that design as a plain line drawing, then asks the project's image model
(through the project's own OpenRouter client) to photograph exactly that
drawing. The page lays the same measured drawing over the photo, so the
x-ray view lines up because both come from one set of numbers.

    python landing/tools/make_images.py lines             # line drawings only, free
    python landing/tools/make_images.py photo kitchen     # one photo (paid call)
    python landing/tools/make_images.py angle kitchen     # 3/4 view of an existing photo (paid)
    python landing/tools/make_images.py web               # raw PNGs -> sized AVIF/WebP in assets/
    python landing/tools/make_images.py og                # 1200x630 share card (og.jpg) in inches, free
    python landing/tools/make_images.py og cm             # the same card in cm

Needs OPENROUTER_API_KEY in the environment or .env. Raw outputs land in
tools/raw/ (git-ignored); the page only uses the WebP files in assets/.
"""
from __future__ import annotations

import asyncio
import base64
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
LANDING = HERE.parent
REPO = LANDING.parent
REF = HERE / "ref"
RAW = HERE / "raw"
ASSETS = LANDING / "assets"

MODEL = "google/gemini-nano-banana-3"
W, H = 1536, 1024  # 3:2, same as every design's frame

STYLE = (
    "Architectural interior photograph for a design magazine. Straight-on "
    "frontal view: the camera is centred, level, at 120 cm height and "
    "perpendicular to the wall, with corrected verticals, so the photo reads "
    "like an elevation drawing. Soft natural daylight from a window out of "
    "frame on the left, gentle shadows, warm white wall, pale oak floorboards. "
    "Calm, quiet styling with very few objects. No people, no text, no logos, "
    "no watermark."
)

GEOMETRY_RULE = (
    "The attached line drawing is the exact construction drawing of this "
    "piece. Keep every cabinet, door, drawer, shelf and empty gap exactly "
    "where the drawing puts it: same outline, same widths and heights, the "
    "same number of doors and drawers, the same divisions, the same position "
    "in the frame. Do not add or remove any cabinet, door, drawer or shelf. "
    "Where the drawing shows nothing, show the wall."
)


def load_designs() -> dict:
    data = json.loads((LANDING / "designs.json").read_text(encoding="utf-8"))
    return {k: v for k, v in data.items() if not k.startswith("_")}


# -------------------------------------------------------------------- drawing

def line_drawing(design: dict) -> Image.Image:
    f = design["frame"]
    sx = W / (f["x1"] - f["x0"])
    sy = H / (f["y1"] - f["y0"])

    def px(x: float) -> float:
        return (x - f["x0"]) * sx

    def py(y: float) -> float:
        return H - (y - f["y0"]) * sy

    def rect(x, y, w, h):
        return [px(x), py(y + h), px(x + w), py(y)]

    img = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(img)

    # floor and the wall's ends
    d.line([0, py(0), W, py(0)], fill="black", width=4)
    wall = design["wall"]
    for x in (0, wall["w"]):
        d.line([px(x), py(0), px(x), 0], fill=(150, 150, 150), width=2)

    for part in design["parts"]:
        for fr in part["fronts"]:
            box = rect(fr["x"], fr["y"], fr["w"], fr["h"])
            t = fr["t"]
            if t == "plinth":
                inset = rect(fr["x"], fr["y"], fr["w"], fr["h"])
                d.rectangle(inset, fill=(70, 70, 70))
                continue
            if t == "worktop":
                d.rectangle(box, fill=(120, 120, 120), outline="black", width=3)
                continue
            if t == "open":
                d.rectangle(box, fill=(235, 235, 235), outline="black", width=3)
                for s in fr.get("shelves", []):
                    d.rectangle(rect(fr["x"], s - 1, fr["w"], 2), fill="black")
                continue
            # door / drawer / panel: 3 mm reveal around each front
            r = 0.3
            d.rectangle(rect(fr["x"] + r, fr["y"] + r, fr["w"] - 2 * r, fr["h"] - 2 * r),
                        fill="white", outline="black", width=3)
            handle = fr.get("handle", "bar")
            if t == "drawer" and handle != "none":
                cx = fr["x"] + fr["w"] / 2
                hy = fr["y"] + fr["h"] - 5
                d.rectangle(rect(cx - 7, hy - 0.6, 14, 1.2), fill="black")
            elif t == "door" and handle in ("left", "right"):
                hx = fr["x"] + 4 if handle == "left" else fr["x"] + fr["w"] - 5
                at = fr.get("handleAt", "top")
                if at == "bottom":
                    hy0 = fr["y"] + 5
                elif at == "middle":
                    hy0 = fr["y"] + fr["h"] / 2 - 10
                else:
                    hy0 = fr["y"] + fr["h"] - 20
                d.rectangle(rect(hx, hy0, 1, 15), fill="black")
        # carcass outline, heavier
        d.rectangle(rect(part["x"], part["y"], part["w"], part["h"]), outline="black", width=5)
    return img


def make_lines(designs: dict) -> None:
    REF.mkdir(parents=True, exist_ok=True)
    for key, design in designs.items():
        out = REF / f"{key}-lines.png"
        line_drawing(design).save(out)
        print("wrote", out.relative_to(REPO))


# --------------------------------------------------------------------- model

async def call_model(prompt: str, ref_png: Path) -> bytes:
    sys.path.insert(0, str(REPO))
    from app.services.openrouter import OpenRouterClient  # project's own client

    client = OpenRouterClient()
    b64 = base64.b64encode(ref_png.read_bytes()).decode()
    payload = {
        "model": MODEL,
        "messages": [{
            "role": "user",
            "content": [
                {"type": "text", "text": prompt},
                {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{b64}"}},
            ],
        }],
        "modalities": ["image", "text"],
        "image_config": {"aspect_ratio": "3:2"},
    }
    response = await client._make_request(payload)
    parsed = client._parse_image_response(response)
    if not parsed["images"]:
        raise SystemExit(f"no image returned. text: {parsed['text'][:400]}")
    usage = response.get("usage", {})
    print("usage:", {k: usage.get(k) for k in ("prompt_tokens", "completion_tokens", "cost")})
    return base64.b64decode(parsed["images"][0]["data"])


def photo(designs: dict, key: str, extra: str = "") -> None:
    design = designs[key]
    ref = REF / f"{key}-lines.png"
    if not ref.exists():
        make_lines({key: design})
    prompt = (
        f"Turn this line drawing into a photograph of the finished, built piece: "
        f"a fitted {design['name'].lower()}. Materials: {design['palette']}. "
        f"{GEOMETRY_RULE} {STYLE} {extra}"
    ).strip()
    RAW.mkdir(parents=True, exist_ok=True)
    data = asyncio.run(call_model(prompt, ref))
    out = RAW / f"{key}.png"
    out.write_bytes(data)
    (RAW / f"{key}.prompt.txt").write_text(prompt, encoding="utf-8")
    print("wrote", out.relative_to(REPO), Image.open(out).size)


def angle(designs: dict, key: str) -> None:
    src = RAW / f"{key}.png"
    prompt = (
        "Show this exact same built piece, same room, same materials, same "
        "light, photographed from a three-quarter angle from the front right, "
        "about 35 degrees off-axis, eye level, so the depths are visible: the "
        "wall units are clearly shallower than the base units and the tall "
        "unit, and the empty space between worktop and wall units is clear. "
        "Keep every door, drawer and shelf the same. Architectural interior "
        "photograph, natural daylight. No people, no text, no logos."
    )
    data = asyncio.run(call_model(prompt, src))
    out = RAW / f"{key}-angle.png"
    out.write_bytes(data)
    (RAW / f"{key}-angle.prompt.txt").write_text(prompt, encoding="utf-8")
    print("wrote", out.relative_to(REPO), Image.open(out).size)


# ----------------------------------------------------------------------- web

def web() -> None:
    """Raw PNG -> exact 3:2 AVIF and WebP at the model's native width and a
    small width. Plain resize, never a crop, so the photo-to-drawing mapping
    in designs.json still holds. Never upscales."""
    ASSETS.mkdir(parents=True, exist_ok=True)
    for src in sorted(RAW.glob("*.png")):
        img = Image.open(src).convert("RGB")
        for width in (img.width, 800):
            sized = img.resize((width, round(width * 2 / 3)), Image.LANCZOS)
            for fmt, ext, kw in (("AVIF", "avif", {"quality": 64}),
                                 ("WEBP", "webp", {"quality": 84, "method": 6})):
                out = ASSETS / f"{src.stem}-{width}.{ext}"
                sized.save(out, fmt, **kw)
                print("wrote", out.relative_to(REPO), f"{out.stat().st_size // 1024} KB")


# ------------------------------------------------------------------------ og

FONTS = Path("C:/Windows/Fonts")
PAPER, INK, MUTED, BLUE = (245, 242, 235), (22, 24, 27), (91, 95, 102), (29, 78, 216)


def _font(name: str, size: int):
    from PIL import ImageFont
    for cand in (FONTS / name, Path("/System/Library/Fonts/Helvetica.ttc")):
        if cand.exists():
            return ImageFont.truetype(str(cand), size)
    return ImageFont.load_default()


_EIGHTHS = {1: "⅛", 2: "¼", 3: "⅜", 4: "½", 5: "⅝", 6: "¾", 7: "⅞"}


def _label(cm: float, units: str) -> str:
    """The page's drawing labels (units.js dim): whole cm, or inches to the eighth."""
    if units == "cm":
        return str(round(cm))
    n = round(cm / 2.54 * 8)
    whole, f = divmod(n, 8)
    return f"{whole or ''}{_EIGHTHS[f]}" if f else str(whole)


def og(designs: dict, units: str = "in") -> None:
    """1200x630 share card: the hero's picture-to-plan split, drawn from the
    same measured kitchen, at the same photo mapping the page uses."""
    k = designs["kitchen"]
    pf = k["photoFrame"]
    photo = Image.open(RAW / "kitchen.png").convert("RGB")
    S = 2  # draw at 2x, then downsample for clean lines
    PW, PH = photo.width * S, photo.height * S

    def px(x):
        return (x - pf["x0"]) / (pf["x1"] - pf["x0"]) * PW

    def py(y):
        return PH - (y - pf["y0"]) / (pf["y1"] - pf["y0"]) * PH

    def rect(x, y, w, h):
        return [px(x), py(y + h), px(x + w), py(y)]

    plan = photo.resize((PW, PH), Image.LANCZOS)
    plan = Image.blend(plan, Image.new("RGB", plan.size, PAPER), 0.86)
    d = ImageDraw.Draw(plan)
    lw = 2 * S
    d.line([0, py(0), PW, py(0)], fill=INK, width=3 * S)
    for part in k["parts"]:
        for fr in part["fronts"]:
            t = fr["t"]
            if t == "plinth":
                d.rectangle(rect(fr["x"], fr["y"], fr["w"], fr["h"]), fill=(120, 120, 118))
                continue
            if t == "worktop":
                d.rectangle(rect(fr["x"], fr["y"], fr["w"], fr["h"]), fill=(205, 202, 194), outline=INK, width=lw)
                continue
            if t == "open":
                d.rectangle(rect(fr["x"], fr["y"], fr["w"], fr["h"]), outline=INK, width=lw)
                for s in fr.get("shelves", []):
                    d.rectangle(rect(fr["x"] + 1.5, s - 0.9, fr["w"] - 3, 1.8), fill=INK)
                continue
            d.rectangle(rect(fr["x"] + 0.4, fr["y"] + 0.4, fr["w"] - 0.8, fr["h"] - 0.8), outline=INK, width=lw)
            if t == "drawer":
                cx = fr["x"] + fr["w"] / 2
                d.rectangle(rect(cx - 7, fr["y"] + fr["h"] - 5.6, 14, 1.2), fill=INK)
            elif fr.get("handle") in ("left", "right"):
                hx = fr["x"] + 3.5 if fr["handle"] == "left" else fr["x"] + fr["w"] - 4.5
                hy = fr["y"] + 4 if fr.get("handleAt") == "bottom" else fr["y"] + fr["h"] - 22
                d.rectangle(rect(hx, hy, 1, 16), fill=INK)
        d.rectangle(rect(part["x"], part["y"], part["w"], part["h"]), outline=INK, width=int(3.2 * S))

    mono = _font("consolab.ttf", 22 * S)
    mono_key = _font("consolab.ttf", 34 * S)
    tick = 5 * S

    def chain_h(xs, y):
        d.line([px(xs[0]), py(y), px(xs[-1]), py(y)], fill=BLUE, width=lw)
        for x in xs:
            d.line([px(x), py(y) - tick, px(x), py(y) + tick], fill=BLUE, width=lw)
        for a, b in zip(xs, xs[1:]):
            d.text(((px(a) + px(b)) / 2, py(y) - 5 * S), _label(b - a, units), font=mono, fill=BLUE, anchor="mb")

    def chain_v(ys, x, key=None):
        d.line([px(x), py(ys[0]), px(x), py(ys[-1])], fill=BLUE, width=lw)
        for y in ys:
            d.line([px(x) - tick, py(y), px(x) + tick, py(y)], fill=BLUE, width=lw)
        for a, b in zip(ys, ys[1:]):
            heavy = key and (a, b) == tuple(key)
            if heavy:
                d.line([px(x), py(a), px(x), py(b)], fill=BLUE, width=5 * S)
            d.text((px(x) + 10 * S, (py(a) + py(b)) / 2), _label(b - a, units), font=mono_key if heavy else mono, fill=BLUE, anchor="lm")

    segs = k["dims"]["h"]
    chain_h([segs[0][0]] + [b for _, b in segs], 231)
    gap = k["dims"].get("gap")
    if gap:
        chain_v(list(gap), 282, key=gap)

    # split: left half photo, right half plan, cut at 300 px of the 720 window
    big = photo.resize((PW, PH), Image.LANCZOS)
    split = int(px(150))
    big.paste(plan.crop((split, 0, PW, PH)), (split, 0))
    bd = ImageDraw.Draw(big)
    bd.line([split, 0, split, PH], fill=(255, 255, 255), width=3 * S)
    r = 22 * S
    bd.ellipse([split - r, PH * 0.56 - r, split + r, PH * 0.56 + r], fill=(255, 255, 255), outline=(220, 216, 206), width=S)
    cy = PH * 0.56
    for sgn in (-1, 1):
        bd.line([split + sgn * 6 * S, cy - 7 * S, split + sgn * 13 * S, cy, split + sgn * 6 * S, cy + 7 * S], fill=INK, width=2 * S)

    # place into the card
    card = Image.new("RGB", (1200 * S, 630 * S), PAPER)
    WIN = 760  # the whole 300 cm run, edge to edge, plus a few cm each side
    scale = WIN * S / (px(306) - px(-6))
    sized = big.resize((round(PW * scale), round(PH * scale)), Image.LANCZOS)
    x_from, y_from = int(px(-6) * scale), max(0, (sized.height - 630 * S) // 2)
    win = sized.crop((x_from, y_from, x_from + WIN * S, y_from + 630 * S))
    card.paste(win, ((1200 - WIN) * S, 0))

    cd = ImageDraw.Draw(card)
    # brand mark (same path as assets/mark.svg), at 2x of a 32 grid
    m, ox, oy = 1.25 * S, 56 * S, 54 * S
    cd.polygon([(ox + 4 * m, oy + 6 * m), (ox + 18 * m, oy + 6 * m), (ox + 18 * m, oy + 13 * m), (ox + 28 * m, oy + 13 * m),
                (ox + 28 * m, oy + 26 * m), (ox + 4 * m, oy + 26 * m)], fill=INK)
    cd.line([(ox + 18 * m, oy + 13 * m), (ox + 13 * m, oy + 13 * m), (ox + 13 * m, oy + 19 * m), (ox + 18 * m, oy + 19 * m)], fill=PAPER, width=int(2 * m))
    cd.text((ox + 40 * m, oy + 16 * m), "arci", font=_font("segoeuib.ttf", 30 * S), fill=INK, anchor="lm")
    cd.text((56 * S, 236 * S), "ChatGPT makes the picture.", font=_font("segoeui.ttf", 28 * S), fill=MUTED)
    h1 = _font("segoeuib.ttf", 64 * S)
    cd.text((53 * S, 282 * S), "We make it", font=h1, fill=INK)
    cd.text((53 * S, 356 * S), "buildable.", font=h1, fill=INK)
    cd.text((56 * S, 540 * S), "MEASURED DRAWINGS · CUT LIST · PRICE", font=_font("consolab.ttf", 14 * S), fill=BLUE)

    out = ASSETS / "og.jpg"
    card.resize((1200, 630), Image.LANCZOS).save(out, "JPEG", quality=88, optimize=True, progressive=True)
    print("wrote", out.relative_to(REPO), f"{out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    designs = load_designs()
    cmd = sys.argv[1] if len(sys.argv) > 1 else "lines"
    if cmd == "lines":
        make_lines(designs)
    elif cmd == "photo":
        photo(designs, sys.argv[2], " ".join(sys.argv[3:]))
    elif cmd == "angle":
        angle(designs, sys.argv[2])
    elif cmd == "web":
        web()
    elif cmd == "og":
        og(designs, sys.argv[2] if len(sys.argv) > 2 else "in")
    else:
        raise SystemExit(__doc__)
