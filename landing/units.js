/* Units for everything a visitor reads. The model is always in cm; only the
 * labels change. "in" also switches the sample construction to US stock
 * (3/4" plywood, 4 x 8 ft boards), because a US cut list in 18 mm board would
 * be wrong, not just differently labelled.
 *
 *   dim(cm)    drawing label, no unit mark:   60 | 23⅝
 *   len(cm)    with its unit:                 60 cm | 23⅝″
 *   room(cm)   walls and overall sizes:       300 cm | 9′ 10″
 *   size(w,h)  overall:                       300 × 220 cm | 9′ 10″ × 7′ 3″
 *   mm(v)      cut-list value from mm:        2100 | 82 11/16
 */

export const units = { sys: "in" };
const listeners = new Set();

export function setUnits(sys) {
  units.sys = sys === "cm" ? "cm" : "in";
  listeners.forEach((fn) => fn(units.sys));
}
export const onUnits = (fn) => listeners.add(fn);
export const isIn = () => units.sys === "in";

const GLYPH = { 1: "⅛", 2: "¼", 3: "⅜", 4: "½", 5: "⅝", 6: "¾", 7: "⅞" };

/** Inches to the nearest eighth, as drawings show them: 23⅝ */
function eighths(inches) {
  const n = Math.round(inches * 8);
  const whole = Math.floor(n / 8), f = n % 8;
  if (!f) return String(whole);
  return `${whole || ""}${GLYPH[f]}`;
}

/** Inches to the nearest sixteenth, as cut lists print them: 82 11/16 */
function sixteenths(inches) {
  let n = Math.round(inches * 16);
  const whole = Math.floor(n / 16);
  let num = n % 16, den = 16;
  while (num && num % 2 === 0) { num /= 2; den /= 2; }
  return num ? `${whole ? whole + " " : ""}${num}/${den}` : String(whole);
}

export const dim = (cm) => (isIn() ? eighths(cm / 2.54) : String(Math.round(cm)));
export const len = (cm) => (isIn() ? `${eighths(cm / 2.54)}″` : `${Math.round(cm)} cm`);
export function room(cm) {
  if (!isIn()) return `${Math.round(cm)} cm`;
  const total = Math.round(cm / 2.54), ft = Math.floor(total / 12), inch = total % 12;
  return inch ? `${ft}′ ${inch}″` : `${ft}′`;
}
export const size = (w, h) => (isIn() ? `${room(w)} × ${room(h)}` : `${Math.round(w)} × ${Math.round(h)} cm`);
export const mm = (v) => (isIn() ? sixteenths(v / 25.4) : String(Math.round(v)));
export const word = () => (isIn() ? "INCHES" : "CM");

/** The sample construction for the Maker Pack, per unit system. Sizes in mm. */
export function stock() {
  return isIn()
    ? {
        t: 19.05, back: 6.35, reveal: 3.175, rail: 101.6, sheet: { L: 2438.4, W: 1219.2, kerf: 3.175 },
        round: (v) => Math.round(v / 1.5875) * 1.5875,
        names: { carcass: "3/4 ply", back: "1/4 back", front: "3/4 MDF", top: "Oak top" },
        boardText: "Boards 4 × 8 ft, 1/8\" kerf, guillotine cuts. Numbers match the cut list.",
        boxText: "Frameless boxes, 3/4\" plywood, 1/8\" reveals. Length × width in inches. Sample construction.",
      }
    : {
        t: 18, back: 6, reveal: 3, rail: 100, sheet: { L: 2800, W: 2070, kerf: 4 },
        round: (v) => Math.round(v),
        names: { carcass: "Carcass 18", back: "Back 6", front: "Front MDF 18", top: "Oak 60" },
        boardText: "Boards 2800 × 2070 mm, 4 mm kerf, guillotine cuts. Numbers match the cut list.",
        boxText: "Frameless boxes, 18 mm board, 3 mm reveals. Length × width in mm. Sample construction.",
      };
}
