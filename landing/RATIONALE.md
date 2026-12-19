# The landing page: what I built, and why

Written 2026-12-18, updated 2026-12-19 (US first, the name arci, a server for Railway: §7). The page is in `landing/`. It runs locally (see `README.md`) and has not been published anywhere yet.

Sizes below are written in cm, the unit the design is stored in. Visitors see inches first.

Each decision below follows one shape: **decision → why → evidence → where it is on the page**. The research behind it is in `research/landing-design.md`, `research/marketing-competition.md` and `research/marketing-channels.md`. **[J]** marks my judgement where no study exists.

---

## 1. The vision the page has to carry

From `product.md`, in one line: **a picture goes in, and a measured design a carpenter can build from comes out.** Every size is checked. Change one thing and only that thing changes.

The words alone can't prove that, since every AI tool claims it. So I set three rules for the page:

1. **Show, don't claim.** Every promise has a working picture on the same screen: the reveal, the demo, the sheets. Visitors don't read; the research puts about 57% of viewing time above the fold ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)) and judges visual appeal in about 50 ms ([Lindgaard et al. 2006](https://tandfonline.com/doi/abs/10.1080/01449290500330448)).
2. **Every drawing is computed, never painted.** The page holds the kitchen, wardrobe and media wall as measured numbers (`designs.json`). `draw.js` turns those numbers into elevations, 3D, plans, a cut list and sheet layouts. No drawing on the page is an image file. The product's own promise ("numbers you can trust") had to hold for its own marketing.
3. **Nothing fake.** No user counts, logos or testimonials. "Coming" tags on anything not built. Renders are labelled renders. Price anchors carry footnotes. The trust job falls to design quality, disclosure and specific content, which are NN/g's trust factors ([NN/g](https://nngroup.com/articles/trustworthy-design/)).

---

## 2. Section by section

The page has nine sections. The order puts the strongest items first (hero) and last (price + form), because people recall the ends of a series best ([serial-position effect](https://en.wikipedia.org/wiki/Serial-position_effect)). The problem section sits right under the fold, where the second-biggest share of attention lands ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)).

### 2.1 Hero: the picture becomes the plan

- **Decision:** One image does the whole pitch: a photo of a kitchen with a handle you drag to reveal its measured drawing.
  - **Why:** It shows the product's input and output in one frame, with no reading. Of the 10 pages in the teardown, none combines photo → drawing in the hero (`landing-design.md` §E). That makes it ownable.
  - **The overlay is exact.** The photo was generated from the drawing, then re-measured edge by edge (x edges at 144 / 335 / 527 / 655 / 781 / 974 / 1100 px = 0 / 60 / 120 / 160 / 200 / 260 / 300 cm). The drawing is mapped onto the photo's measured frame, and lines land within 1-2 px. If the two halves disagreed, the reveal would be exactly the lie the product exists to catch (`landing-design.md` §F1).
  - **Where:** `#reveal`; the mapping is `photoFrame` in `designs.json`.
- **Decision:** On load, the handle sweeps once from "all picture" to about the middle (1.5 s), then waits for the visitor. Dimension lines draw in as it moves.
  - **Why:** The only motion above the fold *is* the message. Motion catches the eye even when it doesn't matter, and motion that doesn't matter hurts comprehension, so nothing else moves ([review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9453061/)). After the sweep the visitor drives: drag, arrow keys, Home/End.
- **Decision:** The eye path is (1) the reveal, (2) the H1, (3) the two role chips.
  - **Why:**
    - The reveal is the largest, highest-contrast, only moving thing, so it wins the first look ([visual hierarchy](https://en.wikipedia.org/wiki/Visual_hierarchy); the evidence is general and weak).
    - The H1 starts the F-pattern's top bar ([NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)).
    - The chips sit on the F's left edge.
  - **Desktop:** text takes 5 of 12 columns; the image takes 7 and bleeds off the right edge.
  - **Phone:** headline → reveal → lead → chips. The picture comes straight after the headline, so it's on the first screen.
- **Decision:** The kicker is "ChatGPT makes the picture." and the H1 is "We make it buildable."
  - **Why:** The research warned that leading with ChatGPT lets a free tool speak first (`marketing-competition.md` §3d). Splitting the line keeps the contrast (it is the positioning in `product.md`, and it is clear) and gives *our* claim the big type. The image right beside it is the proof of "buildable".
  - **Maker version:** `?for=maker` swaps in "Clients bring you AI pictures. / Make them buildable."
- **Decision:** The "Picture" and "Plan" tags ride with the handle at mid-height. The caption sits under the image.
  - **Why:** In a corner, the "Plan" tag covered the dimension chain. Mid-height on both sides is bare wall: the tiled gap. The caption carries the honesty line ("The photo is a render made from this drawing") and must stay readable whichever side is showing.

### 2.2 The gap: "A picture can't answer these."

- **Decision:** The same kitchen from an angle, with four numbered questions: How deep are these? How big is this gap? Will it fit my wall? What will it cost? Once the image is in view, the dots turn from rust to blue and the answers replace the questions: 35 cm (base 60), 54 cm, 300 cm, cut list + sheets.
  - **Why:**
    - It makes the problem *felt* in the buyer's own questions. Those are the questions a carpenter asks first.
    - Rust means problem and blue means measured. That is the only colour code on the page, and the numbers carry it too, so colour is never the only cue.
    - The research suggested marking up flaws in an AI picture. I asked questions instead: our own render has no flaws to mark, and mocking ChatGPT pictures turns off the homeowners who like them ([Tom's Guide](https://www.tomsguide.com/ai/chatgpt/i-thought-ai-interior-design-was-a-gimmick-until-chatgpt-fixed-my-living-rooms-awkward-corner)).
  - **Phone:** four bubbles can't fit on a 343 px photo without overlapping. The photo keeps only the numbered dots, and the questions and answers list underneath.
  - **Where:** `#pins`.

### 2.3 How it works: four frames

- **Decision:** Describe it → See it measured → Stand it in your room (coming) → Hand it over. Each frame is a picture first, then a 3-word title and one line.
  - **Why:** H2s and titles are full claims, so scanning the headings alone tells the story. That is the "layer-cake" pattern ([NN/g](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/)).
    - Frame 1 types a real request letter by letter, the input-to-output idea Framer uses (`landing-design.md` §E).
    - Frame 2 is a live elevation of the hero kitchen.
    - Frame 3 is tagged "coming", because AR is untested (`product.md` §13).

### 2.4 Try it: "Say it. Only that changes."

- **Decision:** A working demo. The visitor clicks sentences in their own words ("Leave a gap between the top and bottom cabinets", "Make the top cabinets shallower", "Add a tall unit at the end", "Add a corner here", "Mirror it") or drags "My wall is 300 cm".
  - The 3D view and the front elevation update together.
  - Changed pieces flash blue.
  - A log names the measured edit (`set_size gap → 54`) and counts what changed: "6 pieces changed · 11 untouched".
  - **Why:**
    - This is the product's whole difference from ChatGPT: an edit changes *one thing*, and you can see it didn't touch the rest. The counter makes "only that changes" checkable.
    - The sentences are the scenarios from your first brief ("empty space between the lower and upper part", "shallower to feel built in", "add a corner here").
    - People value what they helped make, but only when the task succeeds ([IKEA effect, Norton et al. 2012](https://dash.harvard.edu/handle/1/12136084)). So every click lands on a valid, good-looking kitchen.
    - The demo sits before the price, so the visitor has built something before being asked to commit.
  - **Model:** fixed bays (60 drawers, 80 sink) keep their size; flexible bays share the rest, which is the product's own `distribute()` rule. Doors over 62 cm split in two. Mirror swaps the hinges.
  - **Honesty line under it:** "A demo of how edits work, running in your browser. Mixed depths, gaps and corners are coming to the app."
  - **Where:** `#try`.

### 2.5 The range: "Kitchens. Wardrobes. TV walls. Anything fitted."

- **Decision:** Three large photos (wardrobe with desk, walnut media wall, the kitchen). White dimension lines draw onto each as it scrolls into view.
  - **Why:** Looks sell fitted storage. Trade press calls custom storage "visual" ([Woodworking Network](https://woodworkingnetwork.com/closets/how-leverage-social-media-growth)). "Anything fitted" uses the buyer's word, not ours.
  - **Honesty:** for the wardrobe and media wall, the image model added side panels the drawing didn't have, even after a strict retry. So those two get **no** x-ray overlay. Each shows only dimensions measured on its own photo (e.g. wardrobe 142 → 1103 px = 300 cm; desk top at 556 px = 75 cm). Only the kitchen matches its drawing closely enough for the full overlay. Fine print: "Photos are renders made from measured drawings. Every size shown is measured on the picture."

### 2.6 The Maker Pack: "Hand your carpenter this, not a screenshot."

- **Decision:** A fanned stack of five A3 sheets: cover + sign-off, plan at 1:10, front elevation at 1:20, cut list, sheet layout. Tap one to read it full size.
  - **Why:**
    - The pack is what people pay for, so it is shown as an *object*, not a feature list (`landing-design.md` §F3).
    - All five sheets are **computed in the browser from the kitchen in the demo**: 42 cut-list lines in 18 mm board, and boards nested with guillotine cuts (2800 × 2070, 4 mm kerf), with board counts and yield.
    - The same sheets are the material for the five shop interviews (`marketing-strategy.md` §1).
  - Items not built yet ("price range", "AR link") carry "coming" tags.
  - **Where:** `#pack`. The sheet code is in `draw.js` (`sheet*`, `cutList`, `nest`).

### 2.7 For makers: "Stop drawing for free."

- **Decision:** One dark band on a light page. It has the shop pitch and a phone showing the planned client link: their logo, the 3D view, dimensions and cut list locked "after deposit", and an "Accept quote · pay deposit" button.
  - **Why:**
    - Shops say clients shop their drawings around: "I was used as a price check and free design" ([WoodWeb](https://woodweb.com/knowledge_base/Whether_to_Give_Clients_your_Drawings.html), 2010). Their own fix is to send 3D without dimensions until the deposit.
    - The research's best shop line was "Stop drawing for free" (`marketing-competition.md` §3d).
    - A single dark band marks a change of audience without splitting the page, which the research suggested as a hybrid (`landing-design.md` §A7).
  - Labelled "Illustration of the planned client link."

### 2.8 Price + signup: "Founding price. No payment today."

- **Decision:** Two price cards (Maker Pack $79 once; Shop plan $39 a month), each with a footnoted anchor and a "Reserve my founding price" button. The button pre-selects the role, scrolls to the form, flashes it and focuses the email field.
  - **Why:**
    - Email alone tests liking; a press on a priced button tests buying (`marketing-channels.md` §4.6). The press is recorded separately from the signup.
    - Hidden prices make buyers leave ([NN/g](https://www.nngroup.com/articles/show-price/)).
    - Round prices, because charm pricing's effect is small (g = 0.13) ([Troll et al. 2023](https://universaar.uni-saarland.de/bitstream/20.500.11880/37531/2/J%20Consum%20Psychol%20-%202023%20-%20Troll%20-%20A%20meta%e2%80%90analysis%20on%20the%20effects%20of%20just%e2%80%90below%20versus%20round%20prices.pdf)).
    - Anchors are real alternatives, never a fake "was" price.
- **Decision:** The form asks for two things: a role chip, then email. After signup, an optional question ("Wardrobe / Kitchen / TV wall / Something else") and a "Copy a link for them" for a carpenter.
  - **Why:**
    - Fewer fields convert better ([HubSpot](https://blog.hubspot.com/blog/tabid/6307/bid/6746/which-types-of-form-fields-lower-landing-page-conversions.aspx) [V]).
    - A chip is a tap, not typing.
    - Optional questions come *after* the email is safe (progressive disclosure, [NN/g](https://nngroup.com/articles/4-principles-reduce-cognitive-load)).
    - The share link tests the shop channel without cold outreach (`?for=maker&ref=share`).
  - **Hero version:** the email field slides in only after a chip is chosen, so the first screen asks one easy question: two choices, not a form (Hick's law, [Laws of UX](https://lawsofux.com/hicks-law/), a heuristic).
- **Decision:** One button label everywhere: "Get early access". It becomes "Reserve my founding price" where a price is in view. Blue is kept for the action and for measured numbers; nothing else on the page is blue.
  - **Why:** A single repeated action. The one distinct element gets noticed (Von Restorff, [Laws of UX](https://lawsofux.com/von-restorff-effect/)). First-person "my" is a vendor-tested hypothesis ([ClickZ](https://clickz.com/me-vs-you-how-pronouns-affect-click-conversion-rates/32596/)), still to be tested on this page.
- **Phone:** a sticky "Get early access" bar appears once the hero form scrolls away and hides when the price section is on screen. The thumb sits at the bottom of the phone ([Hoober, UXmatters 2013](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php), dated).

### 2.9 FAQ

Six honest answers, collapsed:
- "Is this another AI room designer?"
- "What works today, and what's coming?" I checked this answer against the API: brief with images, spec build, ops preview, edit by chat, render.
- "Are the photos real?" No: renders made from measured drawings.

---

## 3. The visual system

**Palette: "Drafting table".** Ink on warm paper, because the product's real output is ink-on-paper drawings, and white and oak interiors sit naturally on warm paper. Contrast was computed with the WCAG formula (`landing-design.md` §A7):

| Role | Hex | Contrast |
|---|---|---|
| Paper | `#F5F2EB` | — |
| Ink | `#16181B` | 15.9 : 1 on paper |
| Muted text | `#5B5F66` | 5.7 : 1 |
| Blue (measured, actionable) | `#1D4ED8` | 6.0 : 1; white on blue 6.7 : 1 |
| Rust (questions, problems) | `#B4501F` | 4.6 : 1 (AA, just) |
| Makers band | `#0D1013`, cyan `#6FB1FF` | cyan 8.6 : 1 |

**Type: system fonts only.**
- A grotesque for text, plus a monospace for every number, dimension and sheet label, so numbers look like drawing annotations. Spline, Shapr3D and Polycam pair the same way (`landing-design.md` §E).
- I didn't load Inter or Geist as the brief suggested. The system stack costs 0 KB and can't flash.
- Scale: display 76 / h2 56 / body 18 px, tabular numerals in the mono.

**Spacing:** an 8-point scale (4 … 160). Sections are 160 px apart on desktop and 96 on tablets. Items within a group sit 16 px apart or less; groups 48 px or more. Proximity groups things more strongly than colour ([NN/g](https://www.nngroup.com/articles/gestalt-proximity/)).

**Drawing style:**
- One ink colour, one accent.
- Heavy carcass lines, light fronts, dashed door-swing chevrons pointing at the hinge, a hatched plinth and floor.
- Blue dimension chains, with the one dimension that matters (the 54 cm gap) drawn heavier and larger.
- A mono title block.
- Line weights are set in *screen* pixels and divided by the drawing's scale, so a line is the same weight on a phone and on a 27" screen.
- The brief suggested showing only three dimensions. I kept the full chains, with one key dimension emphasised, because a professional-looking drawing *is* the proof here. It is still about a dozen labels, not forty.

**No faces or stock people.** Users ignore decorative people and examine product images ([NN/g](https://www.nngroup.com/articles/photos-as-web-content/)).

---

## 4. The images

| Image | How it was made | Check |
|---|---|---|
| Kitchen, front (hero, range) | Drew the measured design as a line drawing, then asked the project's image model to photograph exactly that drawing. Used the project's own `OpenRouterClient` and `google/gemini-nano-banana-3` (`tools/make_images.py`). | Re-measured edge by edge, and `designs.json` updated to match the photo (worktop 88-94, shelves at 170.5 / 193.5). Overlay error 1-2 px |
| Kitchen, angle (the gap) | Same model, asked for a 3/4 view of the existing photo | Shows the 35 vs 60 depth the first pin asks about |
| Wardrobe, media wall | Same method | v1 of each added parts; moved to `tools/raw/rejected/` and regenerated. v2 still adds side panels, so **dimensions only, no overlay** |
| Share card `og.jpg`, 1200 × 630 | Built with PIL from the kitchen photo and the same measured drawing: the hero split, the H1, the key 54 cm dimension | Checked at feed size |

- Spend: about **$0.25** (six calls at about $0.04).
- Delivered as AVIF (q64) with a WebP fallback (q84), resized and never cropped, so the photo-to-drawing mapping holds.
- The hero image is preloaded with `fetchpriority="high"`.

---

## 5. Measured, not claimed

| Budget (`landing-design.md` §A13) | Target | This page |
|---|---|---|
| Initial JS | ≤ 100 KB gzip | **20 KB** (main.js 8.4 + draw.js 10.4 + units.js 1.4), no framework |
| Hero image | ≤ 120 KB AVIF | **18 KB** (1248 w), 10 KB (800 w) |
| Fonts | ≤ 80 KB | **0 KB** (system) |
| CSS / HTML | — | 8.9 KB / 7.1 KB gzip |
| Third-party scripts | ≤ 1 | **0** |
| Words visible outside the FAQ | brief: about 330 | **about 590**, of which buttons, chips, prices and dimension labels are a large share. Every section opens with a picture; prose is ≤ 25 words per block |

**Accessibility:**
- One H1 and ordered headings, plus a skip link.
- The reveal is a real `role="slider"` with arrow keys, Home/End, `aria-valuenow` and `aria-valuetext`.
- The demo's result is announced in a live region.
- Form errors are in text, `aria-invalid` is set, and focus moves to the success message.
- Colour is never the only cue (pins carry numbers).
- Tap targets are 36-48 px; WCAG 2.2 AA needs 24 ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)). The smallest is the phone Picture/Plan toggle.
- `prefers-reduced-motion` turns off the sweep, draw-ins and reveal-on-scroll; the slider rests at 50%.

---

## 6. Verified, and not

**Checked in the browser pane** (local server, 2026-12-18):
- Desktop 1440 × 900 and phone 375 × 812, no console errors.
- The hero sweep, drag and overlay alignment.
- All five demo sentences, the wall slider, Reset, and the changed-piece counts.
- All five sample sheets open and read correctly. I fixed the cut-list layout and enlarged the plan to 1:10 along the way.
- The price button → role → form flash → focus flow.
- An invalid email shows an error. A valid test address lands in preview storage (then deleted) with `intent: reserve-home`.
- The `?for=maker` hero.
- The phone pin legend and the sticky bar showing and hiding.

**Not checked:**
- Reduced motion in a real browser (only the code path was read).
- Safari and Firefox.
- A screen reader.
- 320 px width.
- Real-network load times (LCP/INP). The numbers above are file sizes, not field data.

---

## 7. Added 2026-12-19: US first, the name arci, ready for Railway

### 7.1 Inches and dollars first, cm one tap away

- **Decision:** Visitors see inches and US dollars first. A small `in | cm` toggle in the nav switches every size on the page at once: the hero drawing, the pins, the demo, its log, the gallery overlays and all five sample sheets. The choice is remembered, and `?units=cm` in a link opens in cm.
  - **Why:** Rane chose the US as the first market: English-speaking, and more open to this kind of tool. A US homeowner reading "60 cm" has to convert before they can picture it, and the page is built so people don't have to read.
  - **How:** The design stays in cm, so the photo overlay is untouched. Only the labels change, through one module (`units.js`).
    - Drawings show inches to the eighth (23⅝), as US shop drawings do.
    - Walls show feet and inches (9′ 10″).
    - The cut list shows sixteenths (82 11/16), as cut-list software prints them.
  - **Inches also switch the sample construction to US stock:** ¾″ plywood, ⅛″ reveals and 4 × 8 ft boards (6 + 2 boards instead of 3 + 1). An imperial cut list in 18 mm board on 2800 × 2070 sheets would be wrong for a US shop, not just labelled differently. Scales follow US practice: ½″ = 1′-0″ for the elevation, 1″ = 1′-0″ for the plan.
  - **Honest limit:** The showcase pieces were designed in metric. In inches the base units read 23⅝″ deep, where a US cabinet is usually 24″. That's true to the picture. New showcase pieces for the US should be designed in US sizes.
  - **Why the toggle sits in the nav:** It's always within reach and states the current unit. It's small, mono and grey, so the hero still wins the first look.
- **Currency** is one line in `CONFIG`. The browser formats it (`Intl.NumberFormat`), so £, € or any other symbol lands in the right place. Prices are set per currency, never auto-converted: a price of £61.62 would look like a conversion, not a price. The sourced US comparisons are converted with `usdRate` and marked "about", because they are US facts.

### 7.2 The name: arci

- Rane's decision; Rane owns arci.com. The mark stays: Rane likes it, and the joint still says "cut to fit exactly".
- Changed: page title, nav, footer, share card, sample-sheet title blocks and `og:url`. The old footer line explaining "tenon" is gone.
- A trademark search for "arci" is still open (`marketing-strategy.md` §6).

### 7.3 A server, so the page can go on Railway

- **Decision:** A small FastAPI server (`main.py`) serves the page and keeps signups, priced-button presses and page loads by source in one SQLite file on a Railway volume. `/admin` (password from a Railway variable) shows the numbers the go/stop thresholds need (`marketing-strategy.md` §9), plus a CSV export.
  - **Why not a form service:** Formspree's free plan stops at 50 signups a month ([Formspree](https://www.formspree.io/plans)), and analytics would have meant a third-party script. Railway runs a Python service anyway. Owning the list costs one file.
  - **Why it's safe to deploy from this repo:** Railway builds only the `landing` folder (Root Directory). The server answers only for an allowlist of page files plus `assets/`. Tested: `main.py`, `README.md`, `tools/`, `data/` and `../` paths all return 404.
  - **Privacy by construction:** It stores no IP addresses, no user agents and no cookies, and runs no third-party scripts. A strict Content Security Policy allows only this site's own scripts and requests. Rate limits are kept in memory only. A hidden spam-trap field drops bot signups.
  - **What the page now says:** "We keep your email, your answers and the link that brought you, nothing else." That's exact, because the link's campaign tag is stored. `privacy.html` lists every field and is linked from the form and the footer. California's CalOPPA requires a posted privacy policy for any commercial site that collects email from California residents ([§22575](https://law.justia.com/codes/california/code-bpc/division-8/chapter-22/section-22575/)).
  - **The success message changed** from "Check your inbox to confirm" to "We'll email you when it's ready", because nothing sends a confirmation email.
- **Fixed along the way:** dragging the wall slider while a sentence was still animating let the animation finish on the old wall length. The slider now stops the animation and snaps to the new length.

### 7.4 Verified on 2026-12-19

- **In the browser (local server):**
  - Inches by default; the toggle switches every label both ways, and the choice is remembered.
  - The demo log relabels in place.
  - All three sheets checked in inches: cut list (¾ ply, sixteenths, columns fit), sheet layout (4 × 8 boards) and plan (1″ = 1′-0″).
  - With `GBP` set, prices read £79 / £129 / £39 / £69 and the comparisons read "about £160–270". Then set back to USD.
  - Phone 375 px: the nav fits with the toggle, and nothing overflows.
  - One signup through the page reached the server, with its price press and answer. The test data was deleted afterwards.
  - No console errors.
- **Against the server:**
  - Page files serve with correct types; everything else returns 404.
  - Signup, bad email (422), bad JSON (400), the spam trap and beacon events all behave.
  - Admin: off without a password, 401 on a wrong one, figures and CSV correct.
  - Source attribution works for utm tags, `?ref=` and referrers. Bots are not counted.
- **Not verified:** an actual Railway deploy (it's yours to run), the custom domain, Safari, Firefox, screen readers.

---

## 8. Before marketing starts

1. Deploy on Railway with a volume and `ADMIN_PASSWORD` (`README.md`). Check `/admin` after one test signup.
2. Point arci.com at it, then set `CANONICAL_HOST`.
3. Make `hello@arci.com` receive mail.
4. Run the USPTO search for "arci".
5. Re-check every "works today" FAQ item on launch day.
6. Run a 5-second test with three strangers ("what does this sell?").
7. Tag every link you post (`?utm_source=…&utm_campaign=…`), or `/admin` can't tell channels apart.
