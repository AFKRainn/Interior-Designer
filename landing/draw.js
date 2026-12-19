/* Every drawing on the page comes from measured numbers, never from a picture.
 *
 *   kitchen(p)        the kitchen as numbers, for any wall length / gap / depth / tall / corner
 *   elevation(d, o)   front elevation, ISO-style line weights, dimension chains
 *   axo(d, o)         flat-shaded cabinet-oblique 3D view of the same parts
 *   planView / sheets the Maker Pack sample sheets, cut list and sheet nesting included
 *
 * Units are cm unless a name says mm. Y is up from the floor; SVG y is -Y.
 * Line weights are given in screen px and divided by the scale (`u` = cm per px).
 * Every label goes through units.js, so one toggle switches cm and inches.
 */

import { dim, isIn, mm, size, stock } from "./units.js";

const r2 = (n) => Math.round(n * 100) / 100;
let uid = 0;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/* ------------------------------------------------------------------ model */

export const KITCHEN_START = { W: 300, gap: 0, depth: 60, tall: 0, corner: 0 };
export const KITCHEN_DONE = { W: 300, gap: 54, depth: 35, tall: 60, corner: 0 };

/** The kitchen from the hero, as a function of the things a person asks for.
 *  Fixed bays keep their size; flexible bays share what is left (the product's
 *  own distribute() rule). Upper divisions line up with the base below. */
export function kitchen(p) {
  const W = p.W, H = 220, PL = 10, WT = 88, TH = 6, TOP = WT + TH;
  const tw = p.tall > 0.5 ? p.tall : 0;
  const parts = [];
  if (tw) {
    parts.push({
      id: "tall", label: "Tall unit", x: 0, y: 0, z: 0, w: tw, h: H, d: 60, fronts: [
        { t: "plinth", x: 0, y: 0, w: tw, h: PL },
        { t: "door", x: 0, y: PL, w: tw, h: 150, handle: "right" },
        { t: "door", x: 0, y: 160, w: tw, h: 60, handle: "right" },
      ],
    });
  }
  const x0 = tw, run = W - x0, rem = Math.max(0, run - 140);
  const bw = [60, 80, rem * 0.6, rem * 0.4];
  const bx = [x0];
  for (let i = 0; i < 3; i++) bx.push(bx[i] + bw[i]);

  const base = [{ t: "plinth", x: x0, y: 0, w: run, h: PL }];
  [[10, 31], [41, 25], [66, 22]].forEach(([y, h]) => base.push({ t: "drawer", x: bx[0], y, w: bw[0], h }));
  base.push({ t: "door", x: bx[1], y: PL, w: 40, h: 78, handle: "right" });
  base.push({ t: "door", x: bx[1] + 40, y: PL, w: 40, h: 78, handle: "left" });
  if (bw[2] > 1) [[10, 39], [49, 39]].forEach(([y, h]) => base.push({ t: "drawer", x: bx[2], y, w: bw[2], h }));
  pushDoors(base, bx[3], PL, bw[3], 78, "left");
  parts.push({ id: "base", label: "Base run", x: x0, y: 0, z: 0, w: run, h: WT, d: 60, fronts: base });
  parts.push({ id: "worktop", label: "Worktop", x: x0, y: WT, z: 0, w: run, h: TH, d: 62, fronts: [{ t: "worktop", x: x0, y: WT, w: run, h: TH }] });

  const uy = TOP + p.gap, uh = H - uy;
  const up = [];
  up.push({ t: "door", x: bx[0], y: uy, w: bw[0], h: uh, handle: "right", handleAt: "bottom" });
  up.push({ t: "open", x: bx[1], y: uy, w: bw[1], h: uh, shelves: [uy + uh / 3, uy + (2 * uh) / 3] });
  pushDoors(up, bx[2], uy, bw[2], uh, "left", "bottom");
  pushDoors(up, bx[3], uy, bw[3], uh, "left", "bottom");
  parts.push({ id: "upper", label: "Wall units", x: x0, y: uy, z: 0, w: run, h: uh, d: p.depth, fronts: up });

  const L = p.corner > 0.5 ? p.corner : 0;
  if (L) {
    const half = L / 2;
    const rf = [{ t: "plinth", z: 60, y: 0, w: L, h: PL }];
    [[10, 31], [41, 25], [66, 22]].forEach(([y, h]) => rf.push({ t: "drawer", z: 60, y, w: half, h }));
    rf.push({ t: "door", z: 60 + half, y: PL, w: half, h: 78, handle: "left" });
    parts.push({ id: "ret", label: "Return", face: "x-", x: W - 60, y: 0, z: 60, w: 60, h: WT, d: L, fronts: rf });
    parts.push({ id: "ret-top", label: "Return worktop", face: "x-", x: W - 62, y: WT, z: 62, w: 62, h: TH, d: L, fronts: [{ t: "worktop" }] });
  }

  const hx = [0, ...(tw ? [tw] : []), ...bx.slice(1), W].filter((v, i, a) => i === 0 || v - a[i - 1] > 0.5);
  const v = [[0, PL], [PL, TOP], ...(p.gap > 1 ? [[TOP, uy]] : []), [uy, H]];
  return {
    W, wall: { w: W, h: 250 }, parts,
    dims: { h: hx.slice(1).map((x, i) => [hx[i], x]), hTotal: [0, W], v, vTotal: [0, H], gap: p.gap > 1 ? [TOP, uy] : null },
  };
}

function pushDoors(list, x, y, w, h, handle, handleAt) {
  if (w < 8) return;
  if (w > 62) {
    list.push({ t: "door", x, y, w: w / 2, h, handle: "right", handleAt });
    list.push({ t: "door", x: x + w / 2, y, w: w / 2, h, handle: "left", handleAt });
  } else list.push({ t: "door", x, y, w, h, handle, handleAt });
}

/** Mirror left to right. Hinges swap; heights and the corner unit stay put. */
export function mirrorDesign(d) {
  const W = d.wall.w;
  const flipH = (h) => (h === "left" ? "right" : h === "right" ? "left" : h);
  const parts = d.parts.map((p) => ({
    ...p,
    x: W - p.x - p.w,
    fronts: p.fronts.map((f) => (f.x === undefined ? { ...f, handle: flipH(f.handle) } : { ...f, x: W - f.x - f.w, handle: flipH(f.handle) })),
  }));
  const dims = { ...d.dims, h: d.dims.h.map(([a, b]) => [W - b, W - a]).reverse() };
  return { ...d, parts, dims, mirrored: true };
}

/** Compare two designs front by front: how many pieces changed? */
export function diffCount(a, b) {
  const key = (d) => {
    const m = new Map();
    d.parts.forEach((p) => p.fronts.forEach((f, i) => m.set(`${p.id}:${i}:${f.t}`,
      [f.x ?? f.z, f.y, f.w, f.h, p.d].map((n) => Math.round(n ?? 0)).join(","))));
    return m;
  };
  const A = key(a), B = key(b);
  let changed = 0;
  const ids = new Set();
  B.forEach((v, k) => { if (A.get(k) !== v) { changed++; ids.add(k.split(":")[0]); } });
  A.forEach((v, k) => { if (!B.has(k)) { changed++; ids.add(k.split(":")[0]); } });
  return { changed, total: B.size, ids };
}

/* -------------------------------------------------------------- elevation */

const R = (x, y, w, h, cls, extra = "") =>
  `<rect x="${r2(x)}" y="${r2(-(y + h))}" width="${r2(Math.max(0, w))}" height="${r2(Math.max(0, h))}" class="${cls}" ${extra}/>`;
const Ln = (x1, y1, x2, y2, cls, extra = "") =>
  `<line x1="${r2(x1)}" y1="${r2(-y1)}" x2="${r2(x2)}" y2="${r2(-y2)}" class="${cls}" ${extra}/>`;
const T = (x, y, s, cls, size, anchor = "middle", extra = "") =>
  `<text x="${r2(x)}" y="${r2(-y)}" class="${cls}" font-size="${r2(size)}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const len = (n) => `style="--len:${r2(n + 2)}"`;
/** Room for a label along a span? Mono digits are about 0.62 em wide. */
const fits = (label, span, sz, k) => span >= Math.max(sz * k, String(label).length * sz * 0.62 + sz * 0.5);

function dimChainH(segs, y, fromY, u, opt = {}) {
  let s = `<g class="dims">`;
  const xs = [segs[0][0], ...segs.map((g) => g[1])];
  const tick = 3.5 * u, ext = 4 * u, sz = (opt.size || 11) * u;
  xs.forEach((x) => {
    s += Ln(x, fromY + ext * Math.sign(y - fromY), x, y + ext * Math.sign(y - fromY), "dimext draw", len(Math.abs(y - fromY)));
    s += Ln(x - tick, y - tick, x + tick, y + tick, "dimline");
  });
  s += Ln(xs[0], y, xs[xs.length - 1], y, "dimline draw", len(xs[xs.length - 1] - xs[0]));
  segs.forEach(([a, b]) => {
    const v = dim(b - a);
    if (!fits(v, b - a, sz, 1.2)) return;
    s += T((a + b) / 2, y + 2.6 * u, v, "dimtext fade", sz);
  });
  return s + `</g>`;
}

function dimChainV(segs, x, fromX, u, opt = {}) {
  let s = `<g class="dims">`;
  const ys = [segs[0][0], ...segs.map((g) => g[1])];
  const tick = 3.5 * u, ext = 4 * u, sz = (opt.size || 11) * u;
  ys.forEach((y) => {
    s += Ln(fromX + ext, y, x + ext, y, "dimext draw", len(x - fromX));
    s += Ln(x - tick, y - tick, x + tick, y + tick, "dimline");
  });
  s += Ln(x, ys[0], x, ys[ys.length - 1], "dimline draw", len(ys[ys.length - 1] - ys[0]));
  segs.forEach(([a, b]) => {
    const v = dim(b - a);
    const key0 = opt.key && Math.abs(a - opt.key[0]) < 0.5 && Math.abs(b - opt.key[1]) < 0.5;
    if (!fits(v, b - a, key0 ? sz * 1.35 : sz, 1.4)) return;
    const key = opt.key && Math.abs(a - opt.key[0]) < 0.5 && Math.abs(b - opt.key[1]) < 0.5;
    const tx = x + 3 * u + sz * 0.78, ty = (a + b) / 2;
    if (key) s += `<g class="dimkey">` + Ln(x, a, x, b, "dimline") + `</g>`;
    s += `<text x="${r2(tx)}" y="${r2(-ty)}" class="dimtext fade${key ? " dimkey-t" : ""}" font-size="${r2(key ? sz * 1.35 : sz)}" text-anchor="middle" transform="rotate(-90 ${r2(tx)} ${r2(-ty)})"${key ? ' font-weight="700"' : ""}>${v}</text>`;
  });
  return s + `</g>`;
}

/** Front elevation. o = { frame, u, stretch, dims: "hero"|"below"|"none", title, notes, ghost } */
export function elevation(d, o) {
  const F = o.frame, u = o.u, id = `e${++uid}`;
  const W = d.wall.w;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" class="dwg${o.animate ? "" : " drawn"}" viewBox="${r2(F.x0)} ${r2(-F.y1)} ${r2(F.x1 - F.x0)} ${r2(F.y1 - F.y0)}" preserveAspectRatio="${o.stretch ? "none" : "xMidYMid meet"}" style="--u:${u}" role="img" aria-label="${esc(o.label || "Front elevation")}">`;
  s += `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" width="${r2(5 * u)}" height="${r2(5 * u)}" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${r2(5 * u)}" stroke="#16181B" stroke-width="${r2(0.8 * u)}"/></pattern></defs>`;

  // floor, ground hatch, wall ends
  s += Ln(Math.min(F.x0, -60), 0, Math.max(F.x1, W + 60), 0, "floor");
  for (let x = Math.ceil(F.x0 / 6) * 6; x < F.x1; x += 6) s += Ln(x, 0, x - 4, -4, "hatch");
  const wt = o.wallTop ?? d.wall.h;
  if (o.wallEnds !== false) { s += Ln(0, 0, 0, wt, "wall"); s += Ln(W, 0, W, wt, "wall"); }

  const front = d.parts.filter((p) => !p.face);
  const ends = d.parts.filter((p) => p.face);
  for (const p of front) {
    for (const f of p.fronts) s += frontEl(f, u, id);
    if (p.id !== "worktop") s += R(p.x, p.y, p.w, p.h, "carcass");
  }
  // a return run is seen end-on: its end panel hides what's behind it
  for (const p of ends) {
    s += R(p.x, p.y, p.w, p.h, "carcass", `fill="#FBFAF6"`);
    if (p.id === "ret") s += T(p.x + p.w / 2, p.y + p.h / 2 - 2 * u, `RETURN ${dim(p.d)}`, "note", 9 * u);
  }

  if (o.notes !== false) {
    for (const p of front) {
      if (p.id === "worktop" || p.w < 30) continue;
      const pl = p.fronts.find((f) => f.t === "plinth");
      const ny = (pl ? pl.h : 0) + p.y + 3 * u;
      s += T(p.x + 4 * u, ny, `D ${dim(p.d)}`, "note", 9.5 * u, "start", `font-weight="600"`);
    }
  }

  const D = d.dims;
  if (o.dims === "hero") {
    const top = D.vTotal[1];
    s += dimChainH(D.h, top + 11, top, u, { size: 11 });
    s += dimChainH([D.hTotal], top + 22.5, top + 11, u, { size: 12 });
    s += dimChainV(D.v, W + 17, W, u, { key: D.gap, size: 11 });
    s += dimChainV([D.vTotal], W + 32, W + 17, u, { size: 12 });
  } else if (o.dims === "below") {
    s += dimChainH(D.h, -14, 0, u, { size: o.dimSize || 11 });
    s += dimChainH([D.hTotal], -27, -14, u, { size: (o.dimSize || 11) + 1 });
    s += dimChainV(D.v, W + 15, W, u, { key: D.gap, size: o.dimSize || 11 });
    s += dimChainV([D.vTotal], W + 29, W + 15, u, { size: (o.dimSize || 11) + 1 });
  }

  if (o.title) {
    const lh = 13 * u, x = o.titleAt ? o.titleAt.x : F.x0 + 9 * u, y0 = o.titleAt ? o.titleAt.y : F.y1 - 14 * u;
    s += Ln(x, y0 + 9 * u, x + (o.titleW || 92 * u), y0 + 9 * u, "tb-line");
    o.title.forEach((t, i) => (s += T(x, y0 - i * lh, t, "tb", (i ? 9.5 : 11) * u, "start", i ? "" : `font-weight="700"`)));
  }
  return s + `</svg>`;
}

function frontEl(f, u, hatchId) {
  const rv = 0.3;
  if (f.t === "plinth") return R(f.x, f.y, f.w, f.h, "plinth", `fill="url(#${hatchId})"`);
  if (f.t === "worktop") return R(f.x, f.y, f.w, f.h, "top");
  if (f.t === "open") {
    let s = R(f.x + rv, f.y + rv, f.w - 2 * rv, f.h - 2 * rv, "open");
    (f.shelves || []).forEach((y) => (s += R(f.x + 1.8, y - 0.9, f.w - 3.6, 1.8, "top")));
    return s;
  }
  let s = R(f.x + rv, f.y + rv, f.w - 2 * rv, f.h - 2 * rv, "front");
  if (f.t === "drawer" && f.handle !== "none") {
    const hw = Math.min(14, f.w * 0.4);
    s += R(f.x + f.w / 2 - hw / 2, f.y + f.h - 5.6, hw, 1.2, "handle");
  } else if (f.t === "door" && (f.handle === "left" || f.handle === "right")) {
    const hx = f.handle === "left" ? f.x + 3.5 : f.x + f.w - 4.5;
    const hy = f.handleAt === "bottom" ? f.y + 4 : f.handleAt === "middle" ? f.y + f.h / 2 - 9 : f.y + f.h - 22;
    s += R(hx, hy, 1, Math.min(18, f.h * 0.3), "handle");
    // swing: the point of the V sits on the hinge side
    const hingeX = f.handle === "left" ? f.x + f.w - rv : f.x + rv;
    const openX = f.handle === "left" ? f.x + rv : f.x + f.w - rv;
    s += `<polyline class="swing" points="${r2(openX)},${r2(-(f.y + rv))} ${r2(hingeX)},${r2(-(f.y + f.h / 2))} ${r2(openX)},${r2(-(f.y + f.h - rv))}"/>`;
  }
  return s;
}

/* -------------------------------------------------------------------- axo */

const KC = 0.5 * Math.cos((35 * Math.PI) / 180);
const KS = 0.5 * Math.sin((35 * Math.PI) / 180);
const P = (X, Y, Z) => [X + Z * KC, -Y + Z * KS];
const poly = (pts, cls, extra = "") => `<path d="M${pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join("L")}Z" class="${cls}" ${extra}/>`;

/** The axo view box for the largest kitchen the widget allows, so the scale never jumps. */
export function axoBox(W, Zmax, margin = 34) {
  const w = 380 + 180 * KC + 2 * margin, h = 220 + 180 * KS + 2 * margin;
  const cx = (W + Zmax * KC) / 2, cy = (-220 + Zmax * KS) / 2;
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}

/** Cabinet-oblique 3D: fronts true to size, depth at half scale, 35 degrees. */
export function axo(d, o) {
  const u = o.u, box = o.box, hot = o.hot || new Set(), id = `a${++uid}`;
  const W = d.wall.w;
  const solids = [];
  for (const p of d.parts) {
    const pl = p.fronts.find((f) => f.t === "plinth");
    const isTop = p.id.includes("top");
    if (pl) {
      if (p.face) solids.push({ id: p.id, x: p.x + 5, y: 0, z: p.z, w: p.w - 5, h: pl.h, d: p.d, mat: "dark" });
      else solids.push({ id: p.id, x: p.x, y: 0, z: 0, w: p.w, h: pl.h, d: p.d - 5, mat: "dark" });
    }
    const y0 = pl ? pl.h : p.y;
    solids.push({ id: p.id, x: p.x, y: y0, z: p.z || 0, w: p.w, h: p.y + p.h - y0, d: p.d, mat: isTop ? "oak" : "sage", part: p });
  }
  const far = (A, B) => {
    if (A.x >= B.x + B.w - 0.01) return true;
    if (B.x >= A.x + A.w - 0.01) return false;
    if (A.y + A.h <= B.y + 0.01) return true;
    if (B.y + B.h <= A.y + 0.01) return false;
    if (A.z + A.d <= B.z + 0.01) return true;
    return false;
  };
  const order = [], left = solids.slice();
  while (left.length) {
    let i = left.findIndex((A) => !left.some((B) => B !== A && far(B, A)));
    if (i < 0) i = 0;
    order.push(left.splice(i, 1)[0]);
  }

  let s = `<svg xmlns="http://www.w3.org/2000/svg" class="axo" viewBox="${r2(box.x)} ${r2(box.y)} ${r2(box.w)} ${r2(box.h)}" preserveAspectRatio="xMidYMid meet" style="--u:${u}">`;
  s += `<defs><filter id="${id}b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${r2(4)}"/></filter><clipPath id="${id}c"><rect x="${r2(box.x)}" y="${r2(box.y)}" width="${r2(box.w)}" height="${r2(box.h)}"/></clipPath></defs>`;
  s += `<g ${o.mirror ? `transform="translate(${r2(2 * (box.x + box.w / 2))} 0) scale(-1 1)"` : ""}>`;
  const Zf = 260, xa = -60, xb = W + 80;
  s += poly([P(xa, 0, 0), P(xb, 0, 0), P(xb, 0, Zf), P(xa, 0, Zf)], "floor-face");
  s += poly([P(xa, 0, 0), P(xb, 0, 0), P(xb, 250, 0), P(xa, 250, 0)], "wall-face");
  if (d.parts.some((p) => p.face)) s += poly([P(W, 0, 0), P(W, 0, Zf), P(W, 250, Zf), P(W, 250, 0)], "wall-face", `style="fill:#E3DDD1"`);
  // contact shadow
  const mainW = d.parts.filter((p) => !p.face);
  if (mainW.length) {
    const x1 = Math.min(...mainW.map((p) => p.x)), x2 = Math.max(...mainW.map((p) => p.x + p.w));
    s += poly([P(x1, 0, 0), P(x2, 0, 0), P(x2, 0, 66), P(x1, 0, 66)], "shadow", `filter="url(#${id}b)"`);
  }
  for (const b of order) s += solid(b, hot.has(b.id), id);
  s += `</g></svg>`;
  return s;
}

function solid(b, hot, id) {
  const { x, y, z, w, h, d } = b;
  const zf = z + d, yt = y + h;
  const m = b.mat === "dark" ? ["f-dark", "f-dark", "f-dark"] : b.mat === "oak" ? ["f-oak-front", "f-oak-top", "f-oak-side"] : ["f-front", "f-top", "f-side"];
  const hc = hot ? " hot" : "";
  let s = `<g>`;
  s += poly([P(x, y, z), P(x, y, zf), P(x, yt, zf), P(x, yt, z)], m[2] + hc);           // left side
  s += poly([P(x, yt, z), P(x + w, yt, z), P(x + w, yt, zf), P(x, yt, zf)], m[1] + hc); // top
  s += poly([P(x, y, zf), P(x + w, y, zf), P(x + w, yt, zf), P(x, yt, zf)], m[0] + hc); // front
  if (b.part && b.mat === "sage") {
    for (const f of b.part.fronts) {
      if (f.t === "plinth") continue;
      s += b.part.face ? sideFront(f, b) : faceFront(f, b, id);
    }
  }
  return s + `</g>`;
}

function faceFront(f, b, id) {
  const zf = b.z + b.d, rv = 0.35;
  const q = (x, y, w, h, Z = zf) => [P(x, y, Z), P(x + w, y, Z), P(x + w, y + h, Z), P(x, y + h, Z)];
  if (f.t === "open") {
    const cid = `${id}o${Math.round(f.x)}`;
    const zb = b.z + 1.8, x1 = f.x + 1.8, x2 = f.x + f.w - 1.8, y1 = f.y + 1.8, y2 = f.y + f.h - 1.8;
    let s = `<clipPath id="${cid}"><path d="M${q(x1, y1, x2 - x1, y2 - y1).map((p) => `${r2(p[0])} ${r2(p[1])}`).join("L")}Z"/></clipPath><g clip-path="url(#${cid})">`;
    s += poly(q(x1 - 20, y1, x2 - x1 + 40, y2 - y1 + 20, zb), "f-oak-side");
    s += poly([P(x2, y1, zb), P(x2, y1, zf), P(x2, y2, zf), P(x2, y2, zb)], "f-oak-front");
    s += poly([P(x1, y1, zb), P(x2, y1, zb), P(x2, y1, zf), P(x1, y1, zf)], "f-oak-top");
    for (const sy of f.shelves || []) {
      s += poly([P(x1, sy + 0.9, zb), P(x2, sy + 0.9, zb), P(x2, sy + 0.9, zf - 1), P(x1, sy + 0.9, zf - 1)], "f-oak-top");
      s += poly(q(x1, sy - 0.9, x2 - x1, 1.8, zf - 1), "f-oak-front");
    }
    return s + `</g>`;
  }
  let s = poly(q(f.x + rv, f.y + rv, f.w - 2 * rv, f.h - 2 * rv), "gl");
  if (f.t === "drawer") {
    const hw = Math.min(14, f.w * 0.4);
    s += poly(q(f.x + f.w / 2 - hw / 2, f.y + f.h - 5.6, hw, 1.2, zf + 0.5), "hdl");
  } else if (f.handle === "left" || f.handle === "right") {
    const hx = f.handle === "left" ? f.x + 3.5 : f.x + f.w - 4.5;
    const hy = f.handleAt === "bottom" ? f.y + 4 : f.y + f.h - 22;
    s += poly(q(hx, hy, 1, Math.min(18, f.h * 0.3), zf + 0.5), "hdl");
  }
  return s;
}

function sideFront(f, b) {
  const X = b.x, rv = 0.35;
  const q = (zz, y, w, h) => [P(X, y, zz), P(X, y, zz + w), P(X, y + h, zz + w), P(X, y + h, zz)];
  if (f.t === "worktop") return "";
  let s = poly(q(f.z + rv, f.y + rv, f.w - 2 * rv, f.h - 2 * rv), "gl");
  if (f.t === "drawer") s += poly(q(f.z + f.w / 2 - 6, f.y + f.h - 5.6, 12, 1.2), "hdl");
  else s += poly(q(f.z + 3.5, f.y + f.h - 22, 1, 16), "hdl");
  return s;
}

/* ------------------------------------------------------------- cut list */

/** Panels for frameless boxes: 18 mm board, or 3/4" plywood in inches.
 *  A sample construction: real makers differ, which is why the pack lists its
 *  assumptions. Values are mm; `mat` is a key into stock().names. */
export function cutList(d) {
  const S = stock(), rows = [];
  const add = (part, name, qty, L, Wd, mat) => {
    const [a, b] = [S.round(L), S.round(Wd)].sort((m, n) => n - m);
    const hit = rows.find((r) => r.name === name && r.L === a && r.W === b && r.mat === mat && r.part === part);
    if (hit) hit.qty += qty; else rows.push({ part, name, qty, L: a, W: b, mat });
  };
  for (const p of d.parts) {
    if (p.face) continue;
    if (p.id === "worktop") { add(p.label, "Worktop", 1, p.w * 10, p.d * 10, "top"); continue; }
    const pl = p.fronts.find((f) => f.t === "plinth");
    const carcH = (p.h - (pl ? pl.h : 0)) * 10, cd = p.d * 10 - 20;
    const cols = [];
    for (const f of p.fronts) {
      if (f.t === "plinth") continue;
      let c = cols.find((k) => Math.abs(k.x - f.x) < 0.5 && Math.abs(k.w - f.w) < 0.5);
      if (!c) {
        const twin = cols.find((k) => f.t === "door" && k.t === "door" && Math.abs(k.x + k.w - f.x) < 0.5 && Math.abs(k.w - f.w) < 0.5 && k.w < 45);
        if (twin) { twin.w += f.w; twin.pair = true; c = twin; } else { c = { x: f.x, w: f.w, t: f.t, n: 0, shelves: f.shelves }; cols.push(c); }
      }
      c.n++;
    }
    for (const c of cols) {
      const inner = c.w * 10 - 2 * S.t;
      add(p.label, "Side", 2, carcH, cd, "carcass");
      add(p.label, "Bottom", 1, inner, cd, "carcass");
      if (p.id === "base") add(p.label, "Top rail", 2, inner, S.rail, "carcass");
      else add(p.label, "Top", 1, inner, cd, "carcass");
      const sh = p.id === "tall" ? 4 : c.t === "open" ? (c.shelves || []).length : c.t === "door" ? 1 : 0;
      if (sh) add(p.label, "Shelf", sh, inner - 2, cd - 20, "carcass");
      add(p.label, "Back", 1, c.w * 10 - 2, carcH - 2, "back");
    }
    for (const f of p.fronts) {
      if (f.t === "door" || f.t === "drawer") add(p.label, f.t === "door" ? "Door" : "Drawer front", 1, f.h * 10 - S.reveal, f.w * 10 - S.reveal, "front");
    }
    if (pl) {
      let Lk = p.w * 10;
      const n = Math.ceil(Lk / (S.sheet.L - 20));
      add(p.label, "Plinth", n, Lk / n, pl.h * 10 - S.reveal, "carcass");
    }
  }
  return rows;
}

/** Guillotine shelf packing: every cut runs edge to edge, as a panel saw needs. */
export function nest(rows, mat) {
  const SHEET = stock().sheet, pieces = [];
  rows.forEach((r, i) => { if (r.mat === mat) for (let k = 0; k < r.qty; k++) pieces.push({ L: r.L, W: r.W, ref: i + 1 }); });
  pieces.sort((a, b) => b.W - a.W || b.L - a.L);
  const sheets = [];
  for (const pc of pieces) {
    let placed = false;
    for (const sh of sheets) {
      for (const st of sh.strips) {
        if (pc.W <= st.h && st.used + pc.L <= SHEET.L) { sh.parts.push({ x: st.used, y: st.y, ...pc }); st.used += pc.L + SHEET.kerf; placed = true; break; }
      }
      if (placed) break;
      if (sh.top + pc.W <= SHEET.W) {
        const st = { y: sh.top, h: pc.W, used: pc.L + SHEET.kerf };
        sh.strips.push(st); sh.parts.push({ x: 0, y: sh.top, ...pc }); sh.top += pc.W + SHEET.kerf; placed = true; break;
      }
    }
    if (!placed) {
      const sh = { strips: [{ y: 0, h: pc.W, used: pc.L + SHEET.kerf }], parts: [{ x: 0, y: 0, ...pc }], top: pc.W + SHEET.kerf };
      sheets.push(sh);
    }
  }
  const area = pieces.reduce((a, p) => a + p.L * p.W, 0);
  return { sheets, pieces: pieces.length, yieldPct: sheets.length ? Math.round((100 * area) / (sheets.length * SHEET.L * SHEET.W)) : 0 };
}

/* ---------------------------------------------------------------- sheets */

const SW = 420, SH = 297;
const st = (x, y, s, size = 3.2, anchor = "start", extra = "") =>
  `<text x="${r2(x)}" y="${r2(y)}" font-size="${size}" text-anchor="${anchor}" font-family="ui-monospace, SFMono-Regular, Consolas, monospace" fill="#16181B" ${extra}>${esc(s)}</text>`;

function frame(title, no, scale, body) {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SW} ${SH}" role="img" aria-label="${esc(title)}" style="background:#fff">`;
  s += `<rect x="0" y="0" width="${SW}" height="${SH}" fill="#fff"/>`;
  s += `<rect x="10" y="10" width="${SW - 20}" height="${SH - 20}" fill="none" stroke="#16181B" stroke-width="0.7"/>`;
  s += body;
  const bx = SW - 10 - 150, by = SH - 10 - 30;
  s += `<g><rect x="${bx}" y="${by}" width="150" height="30" fill="#fff" stroke="#16181B" stroke-width="0.5"/>`;
  s += `<line x1="${bx}" y1="${by + 12}" x2="${bx + 150}" y2="${by + 12}" stroke="#16181B" stroke-width="0.35"/>`;
  s += `<line x1="${bx + 100}" y1="${by + 12}" x2="${bx + 100}" y2="${by + 30}" stroke="#16181B" stroke-width="0.35"/>`;
  s += st(bx + 4, by + 8.2, "ARCI · MAKER PACK · SAMPLE", 3.6, "start", `font-weight="700"`);
  s += st(bx + 4, by + 19, title.toUpperCase(), 3.2);
  s += st(bx + 4, by + 26, `KITCHEN WALL · REV 3`, 2.6, "start", `fill="#5B5F66"`);
  s += st(bx + 104, by + 19, `SHEET ${no}/5`, 3);
  s += st(bx + 104, by + 26, scale, 2.6, "start", `fill="#5B5F66"`);
  return s + `</g></svg>`;
}

export function sheetCover(d, img) {
  let b = st(24, 40, "KITCHEN WALL", 13, "start", `font-weight="700" letter-spacing="-0.4" font-family="Segoe UI, -apple-system, Helvetica, Arial, sans-serif"`);
  b += st(24, 52, `Maker Pack · version 3 · ${size(d.wall.w, d.dims.vTotal[1])}`, 4.2, "start", `fill="#5B5F66"`);
  b += `<image href="${img}" x="200" y="24" width="196" height="130.7" preserveAspectRatio="xMidYMid slice"/>`;
  b += `<rect x="200" y="24" width="196" height="130.7" fill="none" stroke="#16181B" stroke-width="0.35"/>`;
  b += st(200, 160, "Render made from the drawings in this pack", 2.6, "start", `fill="#5B5F66"`);
  const items = ["1  Cover and sign-off", "2  Plan", "3  Front elevation", "4  Cut list", "5  Sheet layout"];
  items.forEach((t, i) => (b += st(24, 78 + i * 9, t, 4)));
  b += st(24, 132, "Not yet in this sample:", 3, "start", `fill="#5B5F66"`);
  b += st(24, 139, "price range · design check · AR link", 3, "start", `fill="#5B5F66"`);
  b += `<rect x="24" y="182" width="170" height="70" fill="none" stroke="#16181B" stroke-width="0.5"/>`;
  b += st(30, 192, "CLIENT SIGN-OFF", 3.4, "start", `font-weight="700"`);
  b += st(30, 205, "I approve version 3 of this design.", 3.2);
  b += `<line x1="30" y1="230" x2="120" y2="230" stroke="#16181B" stroke-width="0.35"/>`;
  b += st(30, 236, "Signature", 2.6, "start", `fill="#5B5F66"`);
  b += `<line x1="130" y1="230" x2="186" y2="230" stroke="#16181B" stroke-width="0.35"/>`;
  b += st(130, 236, "Date", 2.6, "start", `fill="#5B5F66"`);
  return frame("Cover and sign-off", 1, "—", b);
}

export function sheetElevation(d) {
  // 1:20 → 0.5 mm per cm (or 1/2" = 1'-0", i.e. 1:24); the nested svg maps cm straight onto the sheet
  const fx0 = -30, fx1 = 340, fy0 = -40, fy1 = 240;
  const mmPerCm = isIn() ? 10 / 24 : 0.5, w = (fx1 - fx0) * mmPerCm, h = (fy1 - fy0) * mmPerCm;
  const u = 1 / (2.6 * mmPerCm);
  const inner = elevation(d, { frame: { x0: fx0, x1: fx1, y0: fy0, y1: fy1 }, u, dims: "below", dimSize: 10, wallEnds: true })
    .replace("<svg ", `<svg x="${r2((SW - w) / 2)}" y="30" width="${r2(w)}" height="${r2(h)}" `);
  return frame("Front elevation", 3, isIn() ? `SCALE 1/2" = 1'-0" · IN` : "SCALE 1:20 · CM", inner);
}

export function sheetPlan(d) {
  const s = isIn() ? 10 / 12 : 1; // 1:10 (1 mm on the sheet per cm), or 1" = 1'-0" (1:12)
  const ox = 52, oy = 78;
  const X = (x) => ox + x * s, Y = (z) => oy + z * s;
  let b = `<defs><pattern id="pw" patternUnits="userSpaceOnUse" width="2" height="2" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2" stroke="#16181B" stroke-width="0.25"/></pattern></defs>`;
  b += `<rect x="${X(-20)}" y="${Y(-12)}" width="${(d.wall.w + 40) * s}" height="${12 * s}" fill="url(#pw)" stroke="#16181B" stroke-width="0.5"/>`;
  for (const p of d.parts) {
    if (p.face) continue;
    if (p.id === "upper") { b += `<rect x="${X(p.x)}" y="${Y(0)}" width="${p.w * s}" height="${p.d * s}" fill="none" stroke="#16181B" stroke-width="0.35" stroke-dasharray="2 1.4"/>`; continue; }
    if (p.id === "worktop") { b += `<rect x="${X(p.x)}" y="${Y(0)}" width="${p.w * s}" height="${p.d * s}" fill="none" stroke="#16181B" stroke-width="0.3"/>`; continue; }
    b += `<rect x="${X(p.x)}" y="${Y(0)}" width="${p.w * s}" height="${p.d * s}" fill="rgba(22,24,27,0.04)" stroke="#16181B" stroke-width="0.7"/>`;
    if (p.id === "base") {
      const xs = [...new Set(p.fronts.filter((f) => f.t !== "plinth").map((f) => Math.round(f.x)))].filter((x) => x > p.x + 1);
      xs.forEach((x) => (b += `<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(60)}" stroke="#16181B" stroke-width="0.3"/>`));
    }
    if (p.id === "tall") { b += `<line x1="${X(p.x)}" y1="${Y(0)}" x2="${X(p.x + p.w)}" y2="${Y(p.d)}" stroke="#16181B" stroke-width="0.25"/><line x1="${X(p.x + p.w)}" y1="${Y(0)}" x2="${X(p.x)}" y2="${Y(p.d)}" stroke="#16181B" stroke-width="0.25"/>`; }
  }
  const blue = `stroke="#1D4ED8" stroke-width="0.4"`;
  const chain = (segs, z) => {
    let o = "";
    const xs = [segs[0][0], ...segs.map((g) => g[1])];
    o += `<line x1="${X(xs[0])}" y1="${Y(z)}" x2="${X(xs[xs.length - 1])}" y2="${Y(z)}" ${blue}/>`;
    xs.forEach((x) => (o += `<line x1="${X(x) - 1.2}" y1="${Y(z) + 1.2}" x2="${X(x) + 1.2}" y2="${Y(z) - 1.2}" ${blue}/><line x1="${X(x)}" y1="${Y(z) - 2}" x2="${X(x)}" y2="${Y(64)}" stroke="#1D4ED8" stroke-width="0.2"/>`));
    segs.forEach(([a, c]) => (o += st((X(a) + X(c)) / 2, Y(z) - 1.6, dim(c - a), 3.6, "middle", `fill="#1D4ED8" font-weight="600"`)));
    return o;
  };
  b += chain(d.dims.h, 76);
  b += chain([d.dims.hTotal], 90);
  const up = d.parts.find((p) => p.id === "upper");
  const dz = (z1, z2, x, label) => `<line x1="${X(x)}" y1="${Y(z1)}" x2="${X(x)}" y2="${Y(z2)}" ${blue}/>` +
    `<line x1="${X(x) - 1.2}" y1="${Y(z1)}" x2="${X(x) + 1.2}" y2="${Y(z1)}" ${blue}/><line x1="${X(x) - 1.2}" y1="${Y(z2)}" x2="${X(x) + 1.2}" y2="${Y(z2)}" ${blue}/>` +
    st(X(x) + 2, (Y(z1) + Y(z2)) / 2 + 1.2, label, 3.6, "start", `fill="#1D4ED8" font-weight="600"`);
  b += dz(0, 60, d.wall.w + 10, dim(60));
  if (up) b += dz(0, up.d, d.wall.w + 30, dim(up.d));
  b += st(X(0), Y(-15), "WALL", 3, "start", `fill="#5B5F66"`);
  b += st(X(0), Y(110), `Solid: floor units, ${dim(60)} deep.  Dashed: wall units above.  Crossed: tall unit.`, 3, "start", `fill="#5B5F66"`);
  return frame("Plan", 2, isIn() ? `SCALE 1" = 1'-0" · IN` : "SCALE 1:10 · CM", b);
}

export function sheetCutList(rows) {
  const S = stock();
  let b = st(24, 30, "CUT LIST", 6, "start", `font-weight="700"`);
  b += st(24, 38, S.boxText, 2.8, "start", `fill="#5B5F66"`);
  // two tables side by side, each 184 wide, inside the 400 mm drawing border
  const cols = [[0, "#"], [8, "PART"], [38, "PIECE"], [74, "QTY"], [86, "LENGTH"], [108, "WIDTH"], [128, "MATERIAL"]];
  const half = Math.ceil(rows.length / 2);
  [[20, rows.slice(0, half), 0], [214, rows.slice(half), half]].forEach(([x0, rs, off]) => {
    if (!rs.length) return;
    cols.forEach(([x, t]) => (b += st(x0 + x, 50, t, 2.4, "start", `font-weight="700"`)));
    b += `<line x1="${x0}" y1="52.5" x2="${x0 + 184}" y2="52.5" stroke="#16181B" stroke-width="0.4"/>`;
    rs.forEach((r, i) => {
      const y = 58.5 + i * 6.2;
      if (i % 2) b += `<rect x="${x0 - 1}" y="${y - 4.3}" width="186" height="6.2" fill="#F5F2EB"/>`;
      const vals = [off + i + 1, r.part, r.name, r.qty, mm(r.L), mm(r.W), S.names[r.mat]];
      vals.forEach((v, k) => (b += st(x0 + cols[k][0], y, String(v).slice(0, 18), 2.4)));
    });
  });
  return frame("Cut list", 4, `${rows.length} LINES`, b);
}

export function sheetLayout(rows) {
  const S = stock(), SHEET = S.sheet, mats = ["carcass", "front"];
  let b = st(24, 30, "SHEET LAYOUT", 6, "start", `font-weight="700"`);
  b += st(24, 38, S.boardText, 2.8, "start", `fill="#5B5F66"`);
  let x = 24, y = 48;
  const sc = 0.034;
  const summary = [];
  mats.forEach((mat) => {
    const n = nest(rows, mat);
    summary.push(`${S.names[mat]}: ${n.sheets.length} boards, ${n.pieces} pieces, ${n.yieldPct}% used`);
    n.sheets.forEach((sh, i) => {
      if (x + SHEET.L * sc > SW - 24) { x = 24; y += SHEET.W * sc + 16; }
      b += st(x, y - 2, `${S.names[mat].toUpperCase()} · ${i + 1}`, 2.4, "start", `fill="#5B5F66"`);
      b += `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(SHEET.L * sc)}" height="${r2(SHEET.W * sc)}" fill="#F5F2EB" stroke="#16181B" stroke-width="0.4"/>`;
      sh.parts.forEach((p) => {
        b += `<rect x="${r2(x + p.x * sc)}" y="${r2(y + p.y * sc)}" width="${r2(p.L * sc)}" height="${r2(p.W * sc)}" fill="${mat === "front" ? "#D9E0D2" : "#fff"}" stroke="#16181B" stroke-width="0.25"/>`;
        if (p.L * sc > 5 && p.W * sc > 3) b += st(x + (p.x + p.L / 2) * sc, y + (p.y + p.W / 2) * sc + 0.9, p.ref, 2.2, "middle");
      });
      x += SHEET.L * sc + 8;
    });
  });
  summary.forEach((t, i) => (b += st(24, SH - 32 + i * 6, t, 3, "start", `font-weight="600"`)));
  return frame("Sheet layout", 5, "NOT TO SCALE", b);
}
