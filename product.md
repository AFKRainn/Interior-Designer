# Interior Designer: why anyone would pay for this

Created 2026-12-15. **Status: proposal.** Nothing here is decided until you agree it. When an item is agreed it moves into `plan.txt` (a section plus a BASIS entry) and `progress.txt` (a D-entry).

| File | Job |
| --- | --- |
| `plan.txt` | The architecture: how it is built |
| `progress.txt` | The log: what landed, and why |
| `product.md` | This file: what makes it worth paying for, every idea checked against real things |
| `workplan.md` | The checklist, split into work packages a swarm of agents can run |

How to read the bullets: each one is **an idea → a verdict → the evidence → what we do about it.** Evidence is a link to a real source, or a `file:line` in this repo. Anything marked *judgement* is mine and unsourced; treat it as a hypothesis to test, not a fact.

---

## 1. The short version

- **The product feels dead because the spec can't say what people ask for.** 24 of 36 ordinary requests (section 5) cannot be expressed at all, and 9 more only half-work. That is not weak AI. It is the build-1 lesson again, in `plan.txt` 3.1's own words: "No prompt fix exists for a missing degree of freedom."
- **ChatGPT's output is pixels, and pixels are the end of the line.** You can't quote them, cut them, check them, stand them in your room at true size, or hand them to a machine. This tool's output is a valid, measured spec, and a spec is where all of those start. That is the moat.
- **Position: ChatGPT makes the picture. This makes the picture buildable.** We don't fight ChatGPT. We're the step after it. People already walk into workshops holding AI pictures with [cabinet sizes, layouts and products that don't exist](https://mycountersolutions.com/2026/07/16/the-growing-role-of-ai-in-kitchen-bath-design/).
- **The fastest visible win is small.** Your two hardest example requests ("empty space between the lower and upper parts", "shallower so it feels inside") need one depth field and one "empty space" front type. The opening tree already does the rest. A 3D view built from the same solver makes it obvious on screen. That's wave A–B in `workplan.md`.
- **Riskiest assumption: a carpenter can quote and build from the pack without redrawing it.** If that's false, both the homeowner path and the shop path fail. It's testable this week, with no code, using the sheets the tool already prints (section 9).

---

## 2. What we checked, and what we found

- **"The tool is too basic."** Right, and here is exactly why. `DesignWall` has one height and one depth ([spec.py:212](app/models/spec.py:212)). `Opening` has no depth and no internals ([spec.py:83](app/models/spec.py:83)). Every plan footprint is one rectangle of that single depth ([plan.ts:111](web/src/solver/plan.ts:111)). There is no "nothing here" front: `open` draws a full-depth empty cubby (progress D15). So no gap between lower and upper units, no shallow uppers, no recess, no tall unit beside base units, no floating unit, no shelves, no windows.
- **"Why would anyone use this instead of ChatGPT?"** That's the wrong comparison for the look and the right one for building. For the look, ChatGPT wins: free, fast, good. For building, it structurally can't compete:
  - a hands-on test found AI kitchen renders with [floating cabinets, wrong proportions and vanishing appliances](https://decorcabinets.com/blog-ai-kitchen-design/), unusable as a build plan
  - general image generators give ["warped dimensions"; hand contractors the spec sheet, not the render](https://ucstrategies.com/news/the-hidden-costs-behind-free-ai-kitchen-designs/)
  - a concept image has [no exact dimensions, cabinet schedules or take-offs](https://www.renderahouse.com/tools/ai-kitchen-design) (vendor page, self-interested)
  - kitchen and bath designers report AI images showing [sizes, layouts and products that don't exist](https://mycountersolutions.com/2026/07/16/the-growing-role-of-ai-in-kitchen-bath-design/)
  - a furniture maker on WoodWeb received [a design made 100% by AI from a client](https://woodweb.com/cgi-bin/forums/business.pl?read=879529)
  - designers now add contract clauses saying [AI concepts are not deliverables](https://interiordesigncommunity.com/contractor-ai-renderings-design/)
- **"It fixes bad edits, but that's not enough."** Right. Reliable edits are table stakes. What people pay for is what happens after the picture: fit, price, build. → Every capability in section 4 produces something a picture can't.
- **"The asset is worthless."** Wrong. One validated spec, one solver, named ops with ghost previews, an assumptions list, a completeness gate, 229 Python + 97 TypeScript tests. Everything in section 4 is a new renderer or a new rule over that spec. None of it needs a new architecture. *(judgement, built on the code)*

---

## 3. Your ideas, checked against real things

- **One-time payment for normal people:** right. A one-off project wants a one-off price, and people already pay for design that way. Online design packages have sold for [$49–599](https://www.remodelai.io/blog/modsy-alternatives) (Modsy, which [closed in 2022](https://fortune.com/2022/06/29/modsy-interior-design-startup-shutting-down-design-business-splitting-with-designers/); no official reason was published). An independent kitchen designer charges [$1,500–7,500 for plans](https://www.angi.com/articles/how-much-should-kitchen-design-cost.htm). Shops charge [$200–350 design fees credited against the order](https://www.woodweb.com/knowledge_base/Whether_to_Charge_a_Design_Fee.html) (forum posts, 2008–2014). → Design and 3D are free; pay once to unlock the Maker Pack. Price it below the shop design fee, then test the number (section 9).
- **A tool for professionals too:** yes, but carpenters and small joinery shops, not architects. Architects and designers own CAD and won't switch. Many small shops don't: in one older USDA survey, [63% of wood-products firms used CAD and 54% had under 10 employees](https://research.fs.usda.gov/download/treesearch/17258.pdf). The rest don't have CAD to leave. Shops already pay [$125 / $225 / $325 a month for Mozaik](https://www.mozaiksoftware.com/products) and [$399 a year for SketchUp Pro](https://sketchup.trimble.com/plans-pricing). Their forums describe a pain we can fix directly: clients [take free drawings to a cheaper shop](https://woodweb.com/knowledge_base/Whether_to_Give_Clients_your_Drawings.html). So shops send ["a 3-D view, very basic without dimensions"](https://woodweb.com/knowledge_base/Whether_to_Give_Clients_your_Drawings.html) and release real drawings after a deposit. Quoting itself is ["one of the big dislikes" and time-consuming](https://issuu.com/joiners/docs/joiners_march_2020_for_web/s/20464984). → Shop subscription with their logo and price book, plus a client link showing 3D and renders without dimensions. The full pack unlocks after the deposit.
- **Connecting local businesses:** do it last, and only with shops that signed up. Lead platforms are paid for by the pros: Thumbtack runs [roughly $10–100+ per lead](https://www.housecallpro.com/resources/what-is-thumbtack-how-it-works/), and Houzz Pro is [$249/month plus $499+/month for ads](https://www.houzz.com/for-pros/compare-thumbtack-alternative). The loudest complaints are [shared leads and low-intent contacts](https://hookagency.com/blog/angies-list-reviews/) (from competing vendors, so biased). A lead that arrives with a finished design, sizes and an estimate answers that complaint, and the shop skips the unpaid design work. → The shops paying for the tool become the marketplace's supply. That solves the chicken-and-egg problem. *(judgement)*
- **"Enter only the country, store nothing":** keep the privacy, change the granularity. A country is too coarse to find a carpenter. → The user picks country and city from a list at send time; it's used for that one query and never saved. Shops declare their own service areas. Never pull public business listings and send them designs they didn't ask for: that's spam, and they have no reason to answer. *(judgement)* Until shops exist, the pack is portable, made to hand to any carpenter, so you can earn without a marketplace.
- **Full professional architectural drawings:** yes, as part of the pack. Sections and details are already in `plan.txt` 16. But they won't make architects switch. They make carpenters trust the pack, and that's the riskiest assumption. → Sections and details join the Maker Pack.
- **three.js for small changes:** right, and it does more than look nice. Every consumer planner ships 3D, so people expect it *(judgement; IKEA, RoomSketcher and Planner 5D all show 3D)*. Built correctly, 3D is just another view of the same solver output, so it can't disagree with the drawings. It also makes "make it shallower" a gesture: push the face in. → Capabilities C1–C3.
- **"Use math, not just an API":** right. Math is where a picture can't follow: guideline checks, clash detection, aligned lines, sheet counts, prices. The AI's job is to turn loose words into named operations and explain results. Code decides. → Capabilities B1–B5.
- **"Make it easy to add a corner, change the layout, do everything":** right, and today it's impossible, not just awkward. Corners only exist where two walls meet, and the corner square has no content (progress D6). → A7 adds corner unit types and end treatments. "Add a corner here" becomes a question with three drawn options, not a guess.
- **"A normal AI asking questions wouldn't get these requests":** right. The fix isn't a better question. It's representation plus an eval set: every odd request from section 5 becomes a test case the agent must pass (D4).

---

## 4. Our ideas, checked against real things

Every item keeps `plan.txt` section 2: code owns geometry, the model picks operations, and nothing changes without a ghost preview. Work-package IDs (`WP-nn`) point into `workplan.md`.

### A. Degrees of freedom (the spec)

- **A2 · Depth per part.** Standard practice treats base, wall and tall cabinets as separate boxes of different depth and height: base about [34.5 in high and 24 in deep, wall units about 12 in deep, mounted about 18 in above the counter, never deeper than the base below](https://bobvila.com/articles/standard-kitchen-cabinet-sizes) ([KraftMaid agrees on the mounting height](https://www.kraftmaid.com/kraftmaid/kitchen-cabinet-sizes)). The opening tree can already hold a tall section beside a section split into upper / gap / base rows. Only depth is missing. → `Opening.depth_cm`, inherited when null, back-aligned to the wall, capped at the wall's depth. **WP-01.**
- **A3 · Empty space.** → Front type `void`: no carcass, wall visible. It's the gap between lower and upper units, the space under a floating unit, a desk's knee space. With A2 it makes scenarios S1–S7 expressible using the existing sizing rule. **Highest-leverage item in this file.** **WP-01.**
- **A4 · The room.** Windows, doors, sockets, pipes, radiators, beams and sloped ceilings, as rectangles or a slope line on the wall with a keep-out margin. Typed first, later read from a phone scan. [Apple RoomPlan](https://developer.apple.com/augmented-reality/roomplan) detects walls, windows, doors and openings with LiDAR and [exports a parametric USDZ](https://developer.apple.com/documentation/roomplan/capturedroom/usdexportoptions.md), but export is [one-way](https://developer.apple.com/forums/thread/831648), it needs a LiDAR iPhone or iPad, and I found no official accuracy figure. → Test a scan against a tape measure before promising it. **WP-20 (contract), WP-21–24 (views, agents), WP-42 (scan import).**
- **A5 · What's inside.** Shelves, hanging rails and pull-outs. Default hanging heights: [short hang about 95–107 cm, long hang about 188–190 cm, wardrobe depth 600–650 mm, shelves 300–400 mm deep](https://www.houzz.com.au/magazine/an-insiders-guide-to-walk-in-wardrobe-measurements-stsetivw-vs~74725564). Drawer minimum height and runner lengths come from the [hardware catalogue](https://publications.blum.com/2022/catalogue/en/520/), but the extraction came out garbled, so read the manual before coding numbers. This fires progress D15's REVISIT trigger. **WP-20, WP-21–24.**
- **A6 · Worktop, plinth, floating, fillers.** Worktop as its own element; plinth per section instead of per wall; floating means an empty row at the bottom; scribe fillers at the ends. *(judgement)* **WP-20, WP-21–24.**
- **A7 · Corners and ends.** Corner types: blind with pull-out, L / diagonal, carousel, open shelves. End types: end panel, rounded open shelves, return. This fires progress D6's REVISIT trigger. *(judgement)* **WP-20, WP-21–24.**
- **A8 · Everyday structural moves.** Mirror, duplicate, move, swap, make equal. Pure ops, cheap, expected. *(judgement)* **WP-01.**
- **A9 · Catalogue mode.** Snap widths to a module set such as IKEA's METOD and output a parts list plus a custom-fronts list. A real niche: Semihandmade alone has made fronts for [over 20,000 IKEA kitchens](https://www.apartmenttherapy.com/semihandmade-cabinet-collection-launch-37374642). Its customers [send a kitchen rendering when they order](https://www.purewow.com/home/semihandmade-custom-ikea-door-fronts), and IKEA's own planner is [hard to use even for professionals](https://www.aol.com/news/3-downsides-getting-ikea-kitchen-015300158.html). → Later. Check trademark use and where the size data comes from first. **WP-41.**

### B. Math (what a picture can't do)

- **B1 · Design check with one-click fixes.** A linter for furniture. Each rule is code, carries its source, points at a path and offers a fix op as a ghost preview. Starter rules:
  - From the [NKBA kitchen planning guidelines](https://kb.nkba.org/uploads/2022/05/Kitchen-Planning-Guidelines.pdf): the dishwasher's nearest edge within 36 in of the sink; sink landing areas of 24 in on one side and 18 in on the other; 21 in clear between a dishwasher and a run at right angles.
  - The [US accessibility reach band of 15–48 in](https://www.access-board.gov/ada/guides/chapter-3-operable-parts/), when an accessibility flag is on.
  - Wall units not deeper than the base below, and about 18 in above the counter.
  - Hanging heights against rail positions.
  - Fronts overlapping a window or door; covered sockets.

  NKBA figures vary by edition, so each rule pins its edition. The model explains a finding in plain words; code decides it. **WP-25.**
- **B2 · Lines that stay aligned.** Align drawer lines across a run: an IKEA-focused guide recommends [divisions align across the run wherever possible](https://kitchen-fitters.pages.dev/blog/ikea-kitchen-drawer-fronts-explained). A cabinetmaker builds runs as a unit to keep [equal reveals everywhere](https://www.jlconline.com/how-to/interiors/designing-and-building-traditional-cabinets_o/). Also: symmetry about a hood or window, equal widths, one shared worktop height. Solver: [kiwi.js](https://github.com/IjzerenHein/kiwi.js), a TypeScript implementation of Cassowary, the algorithm behind Apple's Auto Layout. It has [required / strong / medium / weak strengths](https://kiwisolver.readthedocs.io/en/latest/basis/basic_systems.html). Mapping: required = fits the wall, strong = numbers the user typed, medium = alignment, weak = defaults. **Hard rule: the constraint solver emits `set_size` ops and never positions anything.** The opening tree stays the only layout engine; otherwise build-1 bug 3.5 (two layout engines) comes back. **WP-26.**
- **B3 · Clashes.** Door swing arcs, drawer pull-out rectangles and appliance doors, intersected with walls, the opposite run, and fronts in corners. It answers "will the drawer hit the oven handle?" The 3D view shows the same thing as an animation. *(judgement)* **WP-27.**
- **B4 · Cut list, sheets and estimate.** Panels derived from the tree, edge banding, hinges per door from the hardware maker's chart, sheet layouts, and a price book (sheet price, hardware, labour) giving an estimate *range* with its assumptions listed. Vendors claim optimised nesting improves yield by [10–20%](https://maxcutsoftware.com/waste-optimization); one [Fraunhofer customer reported 15% less waste](https://scai.fraunhofer.de/en/products/software-autopanelsizer.html). These are marketing claims. Panel saws need guillotine cuts, and maxrects packing isn't guillotine, so pick or write a guillotine packer. *(judgement)* **WP-30.**
- **B5 · Smart nudges.** Re-run nesting with small changes to flexible parts, for messages like "2 cm narrower on bay 3 saves one sheet". Also: storage volume in litres to compare variants, and a transport check of the largest carcass against the door or stair width the user typed. *(judgement)* **WP-36.**

### C. 3D (three.js)

- **C1 · 3D view from the same solve.** A fourth dumb renderer. Model-space parts become meshes, each carrying its path, so clicking in 3D selects the same node as the elevation. Doors and drawers animate open. Materials swap instantly with no API cost. It must consume solver output and never re-derive layout. **WP-02, WP-05.**
- **C2 · Edit by touching it.** Push or pull a face → `set_depth`. Drag a line → `set_size`. A "+" at the end of a run → add a corner, end shelf or filler. Right-click verbs: split, recess, float, make tall, shelves, duplicate, mirror. Every gesture emits the same named ops. *(judgement)* **WP-05 (picking), WP-28 (gestures).**
- **C3 · In your room, at true size.** three.js exports [GLB and USDZ](https://threejs.org/docs/pages/USDZExporter.html), shown with [model-viewer](https://modelviewer.dev/examples/augmentedreality) and `ar-scale="fixed"`. Export in metres: AR Quick Look reads [1 unit = 1 metre](https://developer.apple.com/forums/thread/709442). The desktop shows a QR code; the phone stands the wardrobe in the bedroom. → Test on a real iPhone and a real Android before promising it. **WP-32.**
- **C4 · Photoreal that keeps the geometry.** Today the image model gets flat elevations plus a plan and has to guess the perspective (`app/render/packets.py`). Instead, render the 3D camera's depth and normal passes and condition the image model on them. In [Autodesk's test](https://aps.autodesk.com/blog/do-you-still-need-controlnet-testing-next-gen-models-viewer-scenes), depth-conditioned Flux and Qwen held structure well, while Gemini's image model had no ControlNet support and [suited quick, less precise renders](https://aps.autodesk.com/node/3911). That's one vendor's test. This is the real fix for "it sometimes edits badly". It may reopen key decision 15 (all model traffic through OpenRouter), so check what OpenRouter serves first. **WP-33.**
- **C5 · Drop it into your own photo.** The user marks the wall corners on their photo; we solve the camera, place the 3D model, and an image model only matches the lighting. Later. *(judgement)* **WP-40.**

### D. AI where AI is actually good

- **D1 · Picture → buildable.** Upload a ChatGPT or Pinterest picture plus the wall size. Vision extracts *structure*: sections, rows, bay count, front types, rough proportions. Never coordinates. Code builds a spec fitted to the wall; guessed proportions become assumptions. B1 then lists what in the picture can't be built. This is the positioning as one feature. **WP-34.**
- **D2 · Vague wishes → measured options.** For "cozier", "more storage" or "add a corner", the edit agent returns 2–3 op lists instead of one. Code computes each one's litres, cost, sheet count and check findings, and shows them side by side as ghosts. It extends the existing clarify/propose contract (`plan.txt` 10.3). *(judgement)* **WP-35.**
- **D3 · Command bar, rules first.** Commands like "recess bay 2 by 10", "mirror" and "3 shelves in col-1" go through a small grammar straight to ops, with no model call. The model only runs when the grammar can't parse. Instant and free for the common case. *(judgement)* **WP-29.**
- **D4 · The eval set grows with every odd request.** `tests/eval/edit_cases.json` has 21 cases. All 36 scenarios become cases, and each capability lands with its cases passing. **WP-07.**

### E. The Maker Pack (what people pay for)

- One PDF plus links, versioned and signed off:
  - 3D views and photoreal
  - plan, elevations, sections and details
  - schedules: cabinets, fronts, hardware, cut list with edge banding, sheet layouts
  - an estimate range, with the price book and assumptions it used
  - a check report: what was verified, against which guideline
  - an AR link and QR code
  - a sign-off block ("client approved version N")
  - optionally, DXF per panel for CNC shops.

  The sheets already exist (`SheetSVG`). Nothing ChatGPT produces contains any of this. **WP-31 (pack), WP-37 (sections and details), WP-30 (cut list).**

---

## 5. Scenario catalogue: what a real user says, and the status today

OK = works now. PARTIAL = a workaround, or half of it. NO = can't be expressed. Every utterance becomes an eval case.

| # | They say | Today | Needs |
| --- | --- | --- | --- |
| S1 | "Leave empty space between the lower and upper parts." | NO. One box per wall; `open` draws a full-depth cubby | A2 A3 |
| S2 | "Make this part shallower so it feels built into the wall." | NO | A2 |
| S3 | "Uppers shallower than the bases." | NO | A2 |
| S4 | "Tall fridge unit on the left, normal height for the rest." | NO. Height is per wall | A2 A3 |
| S5 | "Make it float, 20 cm off the floor, no plinth." | NO | A3 A6 |
| S6 | "Uppers all the way to the ceiling." | PARTIAL. Only if *everything* goes up | A2 |
| S7 | "Bench seat with drawers under, lower than the rest." | NO | A2 A3 |
| S8 | "Add a corner here." (straight run) | PARTIAL. Corners only where walls meet; corner square is empty | A7 D2 |
| S9 | "Blind corner with a pull-out" / "carousel corner". | NO | A7 |
| S10 | "Rounded open shelves at the end." | NO | A7 |
| S11 | "My wall isn't straight; leave room to scribe." | PARTIAL. Side columns aren't fillers | A6 |
| S12 | "Window above the sink, 100 wide, from 110 up." | NO | A4 |
| S13 | "Don't cover the socket; pipes come out at 50 cm." | NO | A4 B1 |
| S14 | "Sloped ceiling; it's an attic wardrobe." | NO | A4 |
| S15 | "Radiator under the window." | NO | A4 |
| S16 | "Three shelves in the open bay." | NO. D15 refused to invent shelves | A5 |
| S17 | "Long hang for dresses here, double hang there." | NO | A5 |
| S18 | "Drawers deep enough for pots." | PARTIAL. Height yes, runner/depth no | A5 B1 |
| S19 | "Two doors next to each other on the top part." | OK | |
| S20 | "Make the top drawer taller." | OK | |
| S21 | "All the doors the same width." | OK (flex) | A8 makes it one op |
| S22 | "Line the drawer tops up across the run." | PARTIAL. By hand; breaks on the next edit | B2 |
| S23 | "Symmetric around the hood / window." | NO | B2 |
| S24 | "Mirror it." / "Copy bay 2 to the other end." | NO | A8 |
| S25 | "Try it in walnut instead of white." | PARTIAL. Text field; seeing it costs an image call | C1 |
| S26 | "Will this drawer hit the oven handle in the corner?" | NO | B3 |
| S27 | "Can the fridge door open fully by the wall?" | NO | B3 |
| S28 | "Is the dishwasher close enough to the sink?" | NO | B1 |
| S29 | "My mother uses a wheelchair; keep things reachable." | NO | B1 |
| S30 | "Will it fit through my door / up my stairs?" | NO | B5 |
| S31 | "Roughly how much will this cost?" | NO | B4 |
| S32 | "What do I give the carpenter?" | PARTIAL. Sheets print; no cut list or schedule | E |
| S33 | "Show it in my bedroom." | NO | C3 |
| S34 | "Here's my ChatGPT picture; make it for my 240 cm wall." | PARTIAL. Intake reads images into prose only | D1 |
| S35 | "Make it cozier." / "More storage." | PARTIAL. Can clarify, can't offer measured options | D2 |
| S36 | "IKEA carcasses, custom fronts." | NO | A9 |

**Total: OK 3 · PARTIAL 9 · NO 24.**

---

## 6. Idea brief

Tags: `[stated]` means you said it, `[inferred]` means I reasoned it, `[evidence]` means a source backs it, `[unknown]` means nobody knows yet.

- **Who** `[inferred]`: two people, one engine.
  - (a) A homeowner or renter planning *one* fitted piece (wardrobe, kitchen run, TV wall, vanity) who will hire a local maker.
  - (b) A small joinery shop that draws and quotes for every client by hand or in general CAD.
- **When** `[inferred]`:
  - (a) Wall measured and pictures saved, but no carpenter called yet.
  - (b) After the first client visit, before the quote is due.
- **What they do today** `[evidence]`:
  - (a) Pictures and a tape measure, then the maker's own sketch or a "free" design that comes with a quote. IKEA's planner for IKEA. ChatGPT for the look.
  - (b) Hand sketches, SketchUp or Mozaik. Shops that fear being shopped around send 3D without dimensions.
- **What it costs them** `[evidence + unknown]`:
  - (a) $1,500–7,500 for a designer, or a $200–350 shop fee. The cost of a miscommunicated job: `[unknown]`.
  - (b) Unpaid design for shoppers. Hours per quote: `[unknown]`; ask in the pilot.
- **Why now** `[evidence]`: clients arrive with AI pictures that can't be built. Phones show web 3D at true size with no app. Language models can map loose words to named operations, and this repo already does.
- **Promise**: turn the picture in your head, or on your phone, into a piece a carpenter can price and build, with every measurement checked.
- **Proof**: a 60-second demo (picture → your wall → 3D → your room on your phone → a pack with a cut list and price), then a real carpenter quoting from it.
- **Riskiest assumption**: a carpenter can quote and build from the pack without redrawing it.
- **Why hasn't someone shipped this?**
  - Mozaik and Cabinet Vision are built and priced for manufacturing shops.
  - IKEA's planner is locked to its own catalogue.
  - Tylko is a configurator that [turns designs into production files for its own factory](https://techcrunch.com/2017/03/07/tylko-bags-3-1m-to-size-up-a-bespoke-furniture-business/). That proves configurator-to-production works, but Tylko is a manufacturer.
  - ChatGPT is general-purpose pixels.
  - The gap: bespoke, maker-agnostic, built to measure. *(judgement)*

---

## 7. Alternatives: what they'd do if this didn't exist

| Alternative | Honestly good at | Where it breaks | What it structurally can't do |
| --- | --- | --- | --- |
| ChatGPT / Gemini images | Style, mood, speed, free | Sizes, buildability, consistency between edits | Produce a measured object: its output is pixels |
| The maker's free sketch with a quote | Free; by the person who builds it | Seen late; tied to one shop; makers resent doing it for shoppers | Let the client compare quotes on one design |
| IKEA planner | Free, real products, shopping list | [Hard to use even for pros](https://www.aol.com/news/3-downsides-getting-ikea-kitchen-015300158.html) | Bespoke sizes |
| Hired designer | Real expertise and responsibility | [$1,500–7,500 for plans](https://www.angi.com/articles/how-much-should-kitchen-design-cost.htm) | Be cheap enough for one wardrobe |
| Shop CAD (SketchUp, Polyboard, Mozaik) | Precise; manufacturing output | Learning curve, price, not built for the client meeting | Talk to the client in plain words |

**The position that survives:** the step after the picture. Keep ChatGPT as the place people get the look. Accept its picture as input (D1), fit it to the real wall, check it, and hand the maker something they can price.

---

## 8. Who pays, and how much

**Anchors (all real):**

| Who pays | What | Price |
| --- | --- | --- |
| Homeowner | Online design package | [$49–599](https://www.remodelai.io/blog/modsy-alternatives) (Modsy); Havenly [~$159–199/room](https://www.remodelai.io/blog/remodel-ai-vs-havenly) (competitor-reported) |
| Homeowner | Independent kitchen designer, plans | [$1,500–7,500](https://www.angi.com/articles/how-much-should-kitchen-design-cost.htm); [$125–150/hour typical](https://sweeten.com/blog/home-renovation-cost-guides/hiring-kitchen-designer) |
| Homeowner | Shop design fee, credited to the order | [$200–350](https://www.woodweb.com/knowledge_base/Whether_to_Charge_a_Design_Fee.html) (forums, 2008–2014) |
| Shop | Cabinet manufacturing software | [Mozaik $125 / $225 / $325 per month](https://www.mozaiksoftware.com/products) |
| Shop | General 3D CAD | [SketchUp Pro $399/year](https://sketchup.trimble.com/plans-pricing) |
| Light pro | Floor-plan software | [RoomSketcher ~$49–99/year](https://www.getapp.com/construction-software/a/roomsketcher/pricing/) |
| Shop | Leads | [Thumbtack ~$10–100+/lead](https://www.housecallpro.com/resources/what-is-thumbtack-how-it-works/); [Houzz Pro $249/mo + $499+/mo ads](https://www.houzz.com/for-pros/compare-thumbtack-alternative) |

**The model** *(judgement, built on the anchors)*:

1. **Homeowner, one-time.** Design and 3D free. Pay once to unlock the Maker Pack, AR and renders. Priced below the shop design fee.
2. **Shop, subscription.** Same engine, their logo and price book, unlimited packs. Plus the client link with 3D but no dimensions, unlocked after the deposit.
3. **Marketplace, last.** A homeowner's pack becomes a lead for opted-in shops. The shops from (2) are the supply.

**A tension to accept.** A portable pack lets a homeowner shop the design around, which is exactly what shops dislike. Inside the marketplace that flips: the shop quotes in minutes on design work it didn't have to do. Some shops won't like being compared on the same spec. Homeowners will. *(judgement)*

---

## 9. Validation (before payments or a marketplace get built)

Set every number marked `[set]` **before** a test runs. The rest are proposals you can change.

**9.1 Carpenter pilot.** This tests the riskiest assumption, and needs no code.
- 5 real makers. Use a piece the current spec *can* express: a wardrobe or storage wall at a single depth. Print today's sheets.
- Ask, don't pitch: "Walk me through the last job you quoted." Then: "Could you price this from these sheets? What would you redraw?"
- **Proceed** if at least 3 of 5 quote without redrawing, and at least 2 ask to use it with their next client.
- **Rework** otherwise: their "what's missing" list goes to the top of `workplan.md`.
- **Stop** if at most 1 of 5 can quote from it and the objection is trust, not missing information.
- Also record: hours per quote today, and what they charge for design.

**9.2 Two priced pages.** These need the demo video from wave C.
- A homeowner page ("Maker Pack, $X, one-time") and a shop page ("$Y/month"). Put a price on each page: an email signup alone tests liking, not buying.
- A few hundred sessions per page at minimum, from wherever each buyer actually spends time (see section 10).
- **Proceed** if at least `[set]`% of visitors press the priced button.
- **Stop** if under `[set]`% after `[set]` sessions, but only after ruling out bad traffic and an unclear message first.
- Interview everyone who presses within 48 hours.
- Decision date: `[set]`.

A good waitlist number is **not** product-market fit. It means the message works and people will take one step.

---

## 10. Marketing (mostly unknown; research before spending)

- **Unknown:** where renovating homeowners and small makers in *your* region spend attention (Instagram, TikTok, Facebook groups, local forums?), and the words they search with. This needs your region, then a research pass (WP-09).
- **Safe concept:** "Show your carpenter exactly what you want, with every measurement." Demo: tape measure → 3D → AR → pack.
- **Uncomfortable concept:** "Your ChatGPT kitchen can't be built." Take a polished AI kitchen picture, run the check on it, and mark it up in red: uppers 60 cm deep over the hob, a door that hits the fridge, drawers too short for runners. One button then gives the buildable version, a cut list and a price. The risk: it attacks a tool people like and can read as sour. It's also the most honest demo of the product.

---

## 11. Build vs borrow

Licences were read from npm on 2026-12-15:

| Package | Version | Licence | For |
| --- | --- | --- | --- |
| `three` | 0.187.0 | MIT | 3D view, GLB/USDZ export |
| `@google/model-viewer` | 4.4.0 | Apache-2.0 | AR on iOS and Android |
| `kiwi.js` | 1.1.3 | BSD-3-Clause | Constraints (B2) |
| `jspdf` | 4.2.1 | MIT | Maker Pack PDF |
| `@tarikjabiri/dxf` | 2.10.1 | MIT | DXF panels for CNC |
| `maxrects-packer` | 3.0.0 | MIT | Packing (not guillotine) |

All permissive; keep the notices. Maintenance and transitive licences aren't checked yet. This is orientation, not legal advice. **Build:** the spec, the rules, the solver, the ops; that's what people pay for. **Borrow:** rendering, export, constraint solving, PDF.

---

## 12. Settled decisions this would reopen

- **D15** (no invented shelves): its REVISIT trigger fires with A5.
- **D6** (corner default): its REVISIT trigger fires with A7.
- **`plan.txt` 16** (future): cut lists, PDF, DXF, section sheets and SaaS move from "not now" onto the roadmap.
- **Key decision 15** (all model traffic through OpenRouter): C4 may need a depth-conditioned model hosted elsewhere.
- **D1 / D2** (one sizing rule): kept. B2 must emit ops, never coordinates.
- **D12 / D17** (the solver lives in TypeScript): kept. 3D consumes solver output.
- **`DesignWall.depth`**: becomes the default and maximum depth, with a per-part override.
- **`plan.txt` 1** (furniture-first): kept, and sharpened to fitted, built-to-measure furniture.

---

## 13. What's weak or unverified (read before quoting any number)

- Waste-saving percentages (10–20%, 15%) are vendor claims.
- The USDA figure (63% use CAD, 54% under 10 staff) comes from a survey whose year I couldn't confirm.
- Shop design-fee figures come from forum posts dated 2008–2014.
- The Havenly price was reported by a competitor; Modsy's prices vary by year.
- The Blum drawer and runner numbers came out garbled; read the manual.
- NKBA figures differ between editions and secondary sources; pin the edition.
- AR and RoomPlan are documented but untested on devices. RoomPlan has no published accuracy figure.
- The Autodesk depth-conditioning comparison is a single vendor-run test.
- Lead-quality complaints come from vendors who sell competing lead services.
- "Consumers can't read elevations" and "every planner ships 3D" are *judgement*, not measured.
- I found no reliable figures for Tylko's revenue or for Plykea or Reform's growth.

---

## 14. Sources

**AI images vs buildable**
- [Decor Cabinets: We tried AI kitchen design](https://decorcabinets.com/blog-ai-kitchen-design/)
- [UC Strategies: hidden costs of free AI kitchen designs](https://ucstrategies.com/news/the-hidden-costs-behind-free-ai-kitchen-designs/)
- [Render a House (vendor)](https://www.renderahouse.com/tools/ai-kitchen-design)
- [WoodWeb: AI in woodworking thread](https://woodweb.com/cgi-bin/forums/business.pl?read=879529)
- [Lumbermen's: designers on AI](https://mycountersolutions.com/2026/07/16/the-growing-role-of-ai-in-kitchen-bath-design/)
- [TBBW: can AI interiors be built?](https://tbbwmag.com/2026/05/05/ai-interior-design-images/)
- [Interior Design Community: AI renders and contracts](https://interiordesigncommunity.com/contractor-ai-renderings-design/)

**How shops work**
- [WoodWeb: whether to charge a design fee](https://www.woodweb.com/knowledge_base/Whether_to_Charge_a_Design_Fee.html)
- [WoodWeb: whether to give clients your drawings](https://woodweb.com/knowledge_base/Whether_to_Give_Clients_your_Drawings.html)
- [WoodWeb: charging for design drawings](https://woodweb.com/knowledge_base/Charging_for_Design_Drawings.html)
- [Joiners magazine: quoting](https://issuu.com/joiners/docs/joiners_march_2020_for_web/s/20464984)
- [USDA survey](https://research.fs.usda.gov/download/treesearch/17258.pdf)
- [Cabentry case study](https://www.casestudies.com/company/cabentry/case-study/how-grabers-custom-woodworking-used-cabentry-to-improve-efficiency)

**Prices**
- [Mozaik](https://www.mozaiksoftware.com/products)
- [SketchUp](https://sketchup.trimble.com/plans-pricing)
- [RoomSketcher (GetApp)](https://www.getapp.com/construction-software/a/roomsketcher/pricing/)
- [Fortune on Modsy](https://fortune.com/2022/06/29/modsy-interior-design-startup-shutting-down-design-business-splitting-with-designers/)
- [Remodel AI on Modsy alternatives](https://www.remodelai.io/blog/modsy-alternatives)
- [Remodel AI vs Havenly](https://www.remodelai.io/blog/remodel-ai-vs-havenly)
- [Angi: kitchen design cost](https://www.angi.com/articles/how-much-should-kitchen-design-cost.htm)
- [Sweeten: hiring a kitchen designer](https://sweeten.com/blog/home-renovation-cost-guides/hiring-kitchen-designer)
- [Housecall Pro on Thumbtack](https://www.housecallpro.com/resources/what-is-thumbtack-how-it-works/)
- [Houzz vs Thumbtack](https://www.houzz.com/for-pros/compare-thumbtack-alternative)
- [Hook Agency on Angi](https://hookagency.com/blog/angies-list-reviews/)
- [Pipeline: lead marketplace comparison](https://pipelineon.com/blog/lead-marketplace-comparison/)

**Prior art**
- [Semihandmade (Apartment Therapy)](https://www.apartmenttherapy.com/semihandmade-cabinet-collection-launch-37374642)
- [Semihandmade ordering (PureWow)](https://www.purewow.com/home/semihandmade-custom-ikea-door-fronts)
- [IKEA downsides (House Beautiful via AOL)](https://www.aol.com/news/3-downsides-getting-ikea-kitchen-015300158.html)
- [Tylko 2017](https://techcrunch.com/2017/03/07/tylko-bags-3-1m-to-size-up-a-bespoke-furniture-business/)
- [Tylko 2021](https://techcrunch.com/2021/03/23/d2c-furniture-startups-tylko-closes-26m-series-c-growth-round-led-by-pitango-and-evli)

**Guidelines and standard sizes**
- [NKBA Kitchen Planning Guidelines](https://kb.nkba.org/uploads/2022/05/Kitchen-Planning-Guidelines.pdf)
- [US Access Board: operable parts and reach](https://www.access-board.gov/ada/guides/chapter-3-operable-parts/)
- [Bob Vila: cabinet sizes](https://bobvila.com/articles/standard-kitchen-cabinet-sizes)
- [KraftMaid: cabinet sizes](https://www.kraftmaid.com/kraftmaid/kitchen-cabinet-sizes)
- [Houzz AU: wardrobe measurements](https://www.houzz.com.au/magazine/an-insiders-guide-to-walk-in-wardrobe-measurements-stsetivw-vs~74725564)
- [IKEA drawer fronts guide](https://kitchen-fitters.pages.dev/blog/ikea-kitchen-drawer-fronts-explained)
- [JLC: traditional cabinets](https://www.jlconline.com/how-to/interiors/designing-and-building-traditional-cabinets_o/)
- [Blum catalogue p.520](https://publications.blum.com/2022/catalogue/en/520/)

**Technology**
- [kiwi.js](https://github.com/IjzerenHein/kiwi.js)
- [Cassowary theory](https://cassowary.readthedocs.io/en/latest/topics/theory.html)
- [kiwisolver strengths](https://kiwisolver.readthedocs.io/en/latest/basis/basic_systems.html)
- [three.js USDZExporter](https://threejs.org/docs/pages/USDZExporter.html)
- [model-viewer AR](https://modelviewer.dev/examples/augmentedreality)
- [Apple forum: Quick Look units](https://developer.apple.com/forums/thread/709442)
- [Autodesk: do you still need ControlNet?](https://aps.autodesk.com/blog/do-you-still-need-controlnet-testing-next-gen-models-viewer-scenes)
- [Autodesk viewer → AI render workflow](https://aps.autodesk.com/node/3911)
- [Apple RoomPlan](https://developer.apple.com/augmented-reality/roomplan)
- [RoomPlan export options](https://developer.apple.com/documentation/roomplan/capturedroom/usdexportoptions.md)
- [RoomPlan export is one-way](https://developer.apple.com/forums/thread/831648)
- [MaxCut (vendor)](https://maxcutsoftware.com/waste-optimization)
- [Fraunhofer AutoPanelSizer](https://scai.fraunhofer.de/en/products/software-autopanelsizer.html)
