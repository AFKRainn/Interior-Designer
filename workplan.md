# Work plan: build 3, run by a swarm

Created 2026-12-15. This is the checklist from `product.md`, split into **work packages (WPs)** that agents can run in parallel without touching the same files. `product.md` is the *why*. This file is the *what* and the *who owns which file*.

**Status: not started.** Nothing runs until you say go (gate G0).

**Baseline, measured 2026-12-15 on `main` at `1922465`:** `pytest` 229 passed · `vitest` 97 passed (9 files) · `tsc --noEmit` clean. Every agent's report compares against these numbers.

---

## 0. How the swarm works

### 0.1 The shape: contract first, then fan out

Every wave that changes the spec starts with **one** agent writing the contract: the Python model, the ops, the TypeScript mirror and the fixtures. Only then do agents fan out, each owning a separate set of files. Two agents never write the same file in the same wave.

```
Wave A  (sequential)   WP-00 test hygiene  →  WP-01 spec contract  →  WP-02 model-space layout
Wave B  (parallel)     WP-03 elevation | WP-04 plan | WP-05 3D | WP-06 editor | WP-07 agents+eval | WP-08 pilot kit
Wave C  (integrator)   WP-10 integrate, verify, demo      →  WP-11 priced pages (validation)
── gate G1: pilot result ───────────────────────────────────────────────────────
Wave D  (contract, then 2 parallel rounds)   room, inside, corners, check, constraints, clashes
Wave E  (paid artifact)                      fabrication, Maker Pack, AR, photoreal, picture→buildable
── gate G2: priced pages result ──────────────────────────────────────────────
Wave F  SaaS and money            ── gate G3: shops paying ──   Wave G  marketplace
```

Waves A–C don't depend on any test result. They are needed whichever payer wins, so they can start as soon as you say go. The carpenter pilot (WP-08 kit, run by you) happens alongside them.

### 0.2 Rules for every agent

Give every agent this section plus its own WP section.

1. **Read first:** `plan.txt` section 2 (the rule) and section 3 (why build 1 failed), then your WP, then the `product.md` items it cites.
2. **Code owns geometry.** No model computes a coordinate. The LLM picks named operations; it never writes layout arithmetic or markup.
3. **One layout engine.** Sizes come from `distribute()` and the opening tree. Elevation, plan and 3D consume solver output; none of them re-derives layout. A second layout pass is build-1 bug 3.5.
4. **Every change to a design is a named op** that validates, applies, re-checks invariants and appears in the ghost preview. No endpoint accepts a whole spec.
5. **Write only the files your WP owns.** If you need another file, stop and report it. Don't work around it.
6. **Never edit** `package.json`, `package-lock.json` or `requirements.txt`. The integrator installs a wave's dependencies before the wave starts.
7. **Never edit** `plan.txt`, `progress.txt`, `product.md` or `workplan.md`. Report decisions instead; the integrator writes them.
8. **Numbers need a basis.** A clearance, height or size either cites a source (one from `product.md` or a new one you found and report), or goes into `assumptions[]` with a rationale. Never invent a figure.
9. **Tests:** `python -m pytest tests -q`, `cd web && npm test`, and `cd web && npm run typecheck` all pass when you finish. New behaviour lands with new tests.
10. **Isolation:** work in your own git worktree and branch. Nothing lands on `main` without the integrator's merge and your OK.
11. **Report back** in this shape:
    - files changed
    - tests run, with counts before and after
    - decisions in `WHAT / WHY / REJECTED / REVISIT IF` form
    - open questions
    - anything not done

### 0.3 The integrator

That's me (the main session) unless you say otherwise. It:
- installs a wave's dependencies before the wave starts
- launches the WPs
- merges the branches and runs every test suite
- checks the scenarios in a real browser
- writes the agents' decisions into `progress.txt` and the architecture into `plan.txt`
- ticks this checklist.

Before each later wave, it re-reads the code and fixes that wave's file ownership, because the files will have changed by then.

### 0.4 Gates

| Gate | Opens | Condition |
| --- | --- | --- |
| G0 | Waves A–C | You say go |
| G1 | Wave D (recommended), Wave E scope | Carpenter pilot result (`product.md` 9.1). STOP means rethink before D |
| G2 | Wave F | Priced pages result (`product.md` 9.2) |
| G3 | Wave G | At least `[set]` shops paying |

---

## 1. Your track (not agents)

- [ ] **H1** Agree or change the position (`product.md` 1)
- [ ] **H2** Confirm the riskiest assumption, or name a different one
- [ ] **H3** Set the pass/fail numbers in `product.md` 9.1 and 9.2 *before* anything runs. Proposed in `marketing-strategy.md` §9: confirm or change
- [ ] **H4** Tell me your country/region. WP-09 and WP-11 are blocked on it. *Target market decided 2026-12-19: US first (inches, USD). Still open: the country you sell from, which decides payment providers*
- [ ] **H5** Run the carpenter pilot with the WP-08 kit
- [ ] **H6** Choose the prices for the two priced pages. Proposed in `marketing-strategy.md` §5: Maker Pack $79 once (then $129), Shop plan $39/mo (then $69)
- [ ] **H7** OK the API spend: a live eval run is one max-effort call per case: 21 cases today, about 57 once WP-07 adds the 36 scenarios. Renders cost credits
- [ ] **H8** OK each merge to `main`

---

## 2. Wave A: the contract (sequential, one agent at a time)

### WP-00 · Test hygiene (integrator, before wave A)

**Found 2026-12-15:** one `pytest` run wrote 46 untracked files into the real `data/sessions/`, because `app/editor/session.py:28-30` resolves `DATA_DIR / "sessions"` from `config.py`. With parallel agents, every test run would litter the checkout and could collide.

- [ ] Point the session store at a pytest `tmp_path` for the whole test suite (a fixture in `tests/conftest.py` that patches the data directory). Don't change runtime behaviour.
- [ ] **Acceptance:** after `python -m pytest tests -q`, `git status` shows no new files under `data/`; still 229 passed.

### WP-01 · Spec v3: depth, empty space, everyday ops

**Goal:** make scenarios S1–S7, S21 and S24 expressible. **Basis:** `product.md` A2, A3, A8; `plan.txt` 5; progress D10 (readable errors) and D19 (wide op record).

**Owns:**
- `app/models/spec.py`, `app/models/ops.py`, `app/models/paths.py`, `app/models/diff.py`
- `app/agents/schemas.py` (`OP_KINDS`, front types, wide DTO fields)
- `web/src/solver/spec.ts`
- `tests/v2_factory.py`, `tests/export_fixtures.py`, `tests/golden/specs/` (new fixture)
- `tests/test_spec_depth.py` (new), `tests/test_ops.py`
- `app/api/main.py`, the `demo_session` function only

**The contract:**
- `Opening.depth_cm: float | null`, default null. Null inherits the parent's effective depth; a bay's parent is its wall (`DesignWall.depth`). Every carcass is **back-aligned** to the wall, so a shallower part's front sits recessed by `wall.depth − depth`.
- **New invariant I9:** when set, `0 < depth_cm ≤ wall.depth`. `DesignWall.depth` becomes the default *and* the maximum. The error message follows D10's readable style.
- **`FrontType.VOID = "void"`**, leaves only. It means no carcass and no front: the wall is visible. Its effective depth is 0.
  - A void leaf with `depth_cm` set raises `SpecError` ("an empty-space opening has no depth").
  - `count > 1` on a void raises `SpecError`.
- **New ops** (each validates, applies, re-checks invariants, and is logged):
  - `set_depth(path, depth_cm | null)`: null returns the part to inheriting.
  - `mirror(path)`: `path` is a wall id or a node path. Reverses the children of every cols split below it (and the bays, for a wall). Swaps hinges left↔right. For a whole wall, also swaps `side_columns` left/right. Row order and corner modes don't change.
  - `duplicate(path, index?)`: deep copy into the same parent, new id from the existing `_next_id`, placed right after the original by default. Rejected with a clear message if the parent's fixed sizes would overflow (I3); the message suggests making one part flexible.
  - `move(path, index)`: reorder within the same parent.
  - `swap(path, path_b)`: both parts must share a parent (v1).
  - `equalize(path)`: a wall id or split node. Every child becomes `flex: 1` with `size_cm` cleared.
- **Wide DTO** (D19): add nullable `depth_cm` and `path_b`. `index` and `wall_id` already exist.
- **`paths.NodeRef`** carries the effective depth. **`diff.py`** reports depth changes as `changed`, with before and after values.
- **TS mirror:** `FrontType` gains `"void"`; `Opening.depth_cm: number | null`; add a pure helper `effectiveDepth(...)`.
- **Fixture `zoned_kitchen`** in `tests/v2_factory.py`, exported to `tests/golden/specs/zoned_kitchen.json`. It's one 300 cm wall, 230 high, 60 deep:
  - a 60 cm tall unit (appliance with a door above)
  - a flexible run split into rows:
    - upper: 72 cm, depth 35, three doors
    - void: 55 cm
    - base: flexible, depth 60, with sink doors, a 3-drawer stack and a dishwasher
- **Demo:** `POST /api/session/demo?name=zoned` loads it. The default demo is unchanged.

**Acceptance:**
- All existing tests pass unchanged (229 Python / 97 TS).
- Existing saved sessions load without migration, since the new field defaults to null.
- New tests cover I9, void rules, inheritance, each new op's apply and reject paths, ghost diff of a depth change, and that `test_fixtures_current` passes with the new fixture.

**Not in scope:** any drawing, any UI, any prompt.

### WP-02 · One model-space layout (TypeScript)

**Goal:** a single pure function produces every part's position in real centimetres. Elevation, plan and 3D all project it, so 3D can never disagree with the drawings. **Basis:** `product.md` C1; progress D11, D12, D17; plan 3.5.

**Owns:**
- `web/src/solver/model.ts` (new), `elevation.ts`, `plan.ts`, `sheet.ts`, `dividers.ts`, `index.ts`
- `web/src/solver/__tests__/model.test.ts` (new), `fixtures.ts`
- `web/src/render/ElevationDOM.tsx`, `PlanSVG.tsx`, `SheetSVG.ts`, `sheet.css`

**The contract:**
- `solveWallParts(spec, wallId) → Part[]`. This is THE tree walk.
  - Each `Part` has: `path`, `kind` (bay | opening | leaf | plinth | cornice | side-column), `front`, `hinge`, `u` (cm along the run), `v` (cm up from the floor), `w`, `h`, and `depth` (effective cm, 0 for void).
  - Axes and origin are documented in the file.
- `wallFrame(spec, wallId) → { origin, dir, inward, startOffset }`, extracted from `plan.ts` placement so plan and 3D share it.
- `elevation.ts` projects `solveWallParts` to paper and `plan.ts` uses `wallFrame`. Their own recursion and placement code are deleted.
- New `BoxKind`s and their styling in all three renderers plus `sheet.css`:
  - `"void"`: thin dashed outline, no fill, still a hit target so it can be selected
  - `"overhead"`: dashed outline, for plan parts with nothing under them.

**Acceptance:**
- All 97 existing TS tests pass **without changing their expectations**.
- Elevation and plan output for every existing fixture is identical before and after; compare the preview SVGs.
- New property tests over all fixtures plus the random-spec generator in `properties.test.ts`:
  - parts tile their parents
  - every part lies inside its wall envelope
  - `depth ≤ wall.depth`, and void depth is 0
  - every elevation hit has a part with the same path.

**Not in scope:** emitting void or overhead boxes. WP-03 and WP-04 do that.

---

## 3. Wave B: fan out (parallel, after A)

**Before the wave**, the integrator installs `three` and its types.

**Ownership in this wave** (no overlaps):

| WP | Owns |
| --- | --- |
| WP-03 | `solver/elevation.ts`, `render/ElevationDOM.tsx`, `render/Annotations.tsx`, `solver/__tests__/elevation.test.ts`, `render/__tests__/renderers.test.tsx` |
| WP-04 | `solver/plan.ts`, `render/PlanSVG.tsx`, `solver/__tests__/plan.test.ts` |
| WP-05 | `web/src/render3d/**` (new), `editor/Editor.tsx` |
| WP-06 | `editor/Inspector.tsx`, `editor/inspectorOps.ts` (new), `App.tsx`, `App.css`, `api.ts` |
| WP-07 | `app/prompts/**`, `app/agents/structure.py`, `app/agents/intake.py`, `app/typology/profiles.py`, `app/render/packets.py`, `tests/eval/**`, `scripts/run_edit_eval.py`, `tests/test_agents.py`, `tests/test_edit_eval.py` |
| WP-08 | `pilot/**` (new) |
| WP-09 | `research/**` (new). Blocked on H4 |

`sheet.ts`, `SheetSVG.ts`, `sheet.css`, `model.ts` and `spec.ts` are **frozen** in wave B. If a WP needs a change in them, it reports it.

### WP-03 · Elevation shows the new shapes

- Void leaves emit `"void"` boxes: bare wall, label kept, no front.
- Vertical dimensions for the rows of a section (e.g. upper 72 / gap 55 / base 91), using the ISO 128 / 3098 rules `plan.txt` 6 already uses.
- A small depth tag ("D35") on any part whose depth differs from the wall's.
- A depth change in the ghost preview is called out as "depth 60 → 45".
- **Acceptance:** `zoned_kitchen` draws with a visible gap and correct dimensions; L-kitchen output unchanged; renderer tests cover void and the depth tag.

### WP-04 · Plan shows depth

- A stepped floor footprint: along the run, the maximum depth of non-void parts that reach the floor.
- Parts with empty space or nothing below them drawn as `"overhead"` (dashed) at their own depth.
- The corner square keeps using `wall.depth` (progress D6).
- **Acceptance:** `zoned_kitchen`'s plan shows a 60 cm base, a 35 cm dashed upper and the tall unit; the L-kitchen plan is unchanged; camera shading (D23) still works.

### WP-05 · 3D view (three.js)

**Builds:**
- `render3d/build.ts`: pure. Turns `solveWallParts` + `wallFrame` into mesh descriptors (box size, position, rotation, material key, path). Unit-tested without WebGL.
- `render3d/Scene3D.tsx`:
  - floor and wall planes, so a void shows wall
  - orbit controls, plus a person-height camera preset
  - a click picks a part and calls the editor's existing selection with its path
  - "open all" animates doors (hinge side from `front.hinge`) and drawers (slide out)
- **Materials:** a small preset palette (white, oak, walnut, black, grey) mapped from `spec.materials`. Swapping issues a `set_materials` op, so it's recorded, instant and free.
- **`Editor.tsx`:** a "3D" tab beside the wall tabs and the plan tab.

**Rule:** no layout arithmetic in `render3d`. Every number comes from `solveWallParts` / `wallFrame`.

**Acceptance:**
- `build.ts` tests: every part maps to exactly one mesh, void parts produce no mesh, a mesh's world bounds match the part plus the wall frame, and the L-kitchen corner isn't double-occupied (bug 3.4).
- Typecheck passes; the bundle builds.

### WP-06 · Editor controls

- In the Inspector:
  - a **Depth** field with an "inherit" toggle → `set_depth`
  - **Empty space** in the front-type picker → `set_front void`
  - buttons for **Mirror**, **Duplicate**, **Move left / right** and **Make equal** (split nodes and walls).
  - `swap` stays chat-only for now.
- Build ops in a pure `inspectorOps.ts` and unit-test it.
- A **"Demo: zoned kitchen"** button on the first screen.
- **Acceptance:** `inspectorOps` tests produce the exact op shapes WP-01 defined; typecheck passes.

### WP-07 · Agents and eval learn the new words

- **`structure_prompts.py`:** teach `depth_cm`, `void` and the five new ops, with the user's own vocabulary mapped to them:
  - "feel inside / built-in / recessed" → `set_depth`
  - "gap / breathing room / leave it open to the wall" → `void`
  - "float / off the floor" → a void row at the bottom
  - "same width" → `equalize`
  - "flip / other way round" → `mirror`
- **`structure.py` `_inventory`:** show each part's effective depth and void parts.
- **`profiles.py` (kitchen):** add `wall_units` (depth, height and the gap above the worktop, or none). This changes the completeness gate, so test it.
- **`packets.py`:** describe void as "open wall, no cabinet", and give each section's depth in the wall block.
- **Eval:** add `tests/eval/edit_cases_zoned.json` on the zoned spec. S1–S7, S21 and S24 expect ops. Every scenario the spec still can't express (S8–S18, S22, S23, S26–S36) expects **clarify**, because the agent must not fake a capability. Extend the harness and runner to load both files.
- **Acceptance:** pytest passes. The harness scores both files with the scripted fake model. A live run waits for your OK (H7).

### WP-08 · Pilot kit (documents only)

- `pilot/README.md`: how to run one session in 30 minutes.
- `pilot/interview.md`, using the "ask, don't pitch" rule from `product.md` 9.1:
  - "Walk me through the last job you quoted."
  - "Could you price this from these sheets? What would you redraw?"
  - "What do you charge for design? How long does a quote take?"
- `pilot/record.md`: a sheet per carpenter covering whether they could quote from it, whether they had to redraw, a "missing information" list, hours per quote and their design fee.
- `pilot/print.md`: how to make the wardrobe sheets with today's app (single depth, so no wave A/B features needed) and print them A3.
- The pass/fail thresholds from `product.md` 9.1, left blank where you haven't set them yet.
- Written plainly enough to translate.

### WP-09 · Market and payments research (blocked on H4)

- In your region:
  - where renovating homeowners and small makers spend attention
  - the words they search with
  - how local shops market today
  - which payment providers serve your country (merchant-of-record services vs direct processors)
  - typical sheet-material prices, to seed the price book.
- Output: `research/market.md`, every claim sourced, using the same `product.md` discipline.
- Partly covered, without a region, by `research/marketing-competition.md` and `research/marketing-channels.md` (2026-12-17). WP-09 adds the region-specific parts and payments.

---

## 4. Wave C: integrate and prove it

### WP-10 · Integration, verification, demo (integrator)

- [ ] Merge the WP-00 to WP-08 branches; run pytest, vitest and typecheck; build the bundle.
- [ ] In a real browser:
  - build S1–S7, S21 and S24, through the Inspector and through chat
  - check the gap, recess, tall unit and float in elevation, plan and 3D
  - check that clicking in 3D selects the same path as the elevation
  - screenshot each.
- [ ] Write agents' decisions into `progress.txt` (D25 onwards). Update `plan.txt` sections 5 (spec v3), 7 (model space), 8 (3D as the fourth renderer) and 15 (BASIS).
- [ ] Write `demo/script.md`: the 60-second demo (zoned kitchen → gap → recess → mirror → 3D → open doors → swap to walnut).
- [ ] Tick this file. Propose the merge to `main` (H8).

### WP-11 · Priced pages (validation; blocked on H3, H4, H6 and WP-10)

**Pulled forward 2026-12-18:** built as one page with a role switch (`?for=maker`), in `landing/`, not `site/`. Why: `landing/RATIONALE.md`. Not published. The demo is a computed widget, not a video. **2026-12-19:** renamed arci; US-first units and currency; `landing/main.py` stores signups and counts visits (no third-party analytics); hosting is Railway (`landing/README.md`). What is left: the deploy itself, the interview link, and the decisions in `marketing-strategy.md` §11.

- [ ] `site/`: a homeowner page and a shop page, each with a price and the demo video. The priced button leads to "launching soon, leave your email".
- [ ] Privacy-friendly analytics.
- [ ] A link to book a 15-minute interview.
- [ ] Decide hosting.
- [ ] Run to the thresholds set in H3; interview everyone who presses within 48 hours.

---

## 5. Wave D: the room, the inside, corners, and the check (after G1, recommended)

File ownership is fixed by the integrator at wave start.

**D1 · contract**
- [ ] **WP-20** Spec v4, using the same contract-first pattern as WP-01:
  - `wall.features[]`: window, door, socket, pipe, radiator, beam, slope; with keep-out margins (A4)
  - `Opening.internals`: shelves, rails, pull-outs (A5)
  - worktop, plinth per section, and fillers (A6)
  - corner-square types and free-end types (A7)
  - their ops, the TS mirror, and fixtures: an attic wardrobe with a slope, shelves and rails; a kitchen with a window and sockets; an L-kitchen with a carousel corner
  - wardrobe defaults from the hanging-height sources, recorded as assumptions
  - read the Blum manual before writing any drawer or runner number.

**D2 · views + check** (parallel, split by layer so no two agents share a file)
- [ ] **WP-21** Elevation: features drawn hatched, internals shown on open parts and with a "fronts off" toggle, worktop and fillers, end treatments.
- [ ] **WP-22** Plan: the same features in plan, the corner-unit symbols, and the worktop outline.
- [ ] **WP-23** 3D: features (a window cut-out, a slope plane), internals visible when doors open, worktop, corner units.
- [ ] **WP-24** Agents and eval:
  - "add a corner here" answered with three drawn options (return the run / rounded end shelves / corner unit)
  - room features and internals vocabulary
  - S8–S18 move from clarify to ops
- [ ] **WP-25** Design check (B1), in `web/src/check/`:
  - a rule registry, one file per source (NKBA with a pinned edition, US accessibility reach, cabinet standards, wardrobe heights, room keep-outs)
  - each finding carries its path, source and a fix op shown as a ghost
  - a check panel in the editor
  - S28 and S29 pass.

**D3** (parallel)
- [ ] **WP-26** Constraints (B2): kiwi.js, installed by the integrator. Align drawer lines, shared worktop datum, symmetry, equal widths. **Emits `set_size` ops only.** An "align with neighbours" toggle in the Inspector. S22 and S23 pass.
- [ ] **WP-27** Clashes (B3): door arcs, drawer pull-outs and appliance doors in plan, fed into the check registry. S26 and S27 pass.
- [ ] **WP-28** 3D gestures (C2): push/pull a face → `set_depth`; drag a line → `set_size`; "+" at a run end; right-click verbs.
- [ ] **WP-29** Command bar (D3): a grammar → ops with no model call; the model only when parsing fails.

---

## 6. Wave E: the paid artifact (scope set by G1)

The carpenters' "missing information" list from the pilot decides what goes in the pack, and in what order.

- [ ] **WP-30** Fabrication (B4): panels from the tree, cut list, edge banding, hinge counts from the hardware maker's chart, a **guillotine** nesting packer, a price book, and an estimate range with its assumptions. S31 passes.
- [ ] **WP-37** Section and detail sheets (`plan.txt` 16): through any bay, showing depth, shelves, worktop and plinth.
- [ ] **WP-31** Maker Pack PDF: everything in `product.md` E, a version number and a sign-off block. jsPDF, installed by the integrator. S32 passes.
- [ ] **WP-32** AR (C3): GLB and USDZ export in metres, model-viewer with `ar-scale="fixed"`, and a QR code from the desktop. **Tested on a real iPhone and a real Android.** S33 passes.
- [ ] **WP-33** Photoreal from 3D (C4): depth and normal passes from the 3D camera, a depth-conditioned image model, and a recorded provider decision (key decision 15).
- [ ] **WP-34** Picture → buildable (D1): vision extracts structure only, code fits it to the wall, proportions become assumptions, and the check lists what in the picture can't be built. S34 passes.
- [ ] **WP-35** Measured options (D2): 2–3 op lists, with litres, cost, sheets and findings computed by code, shown side by side as ghosts. S35 passes.
- [ ] **WP-36** Nudges (B5): "2 cm narrower saves a sheet", litres, and the transport check. S30 passes.

---

## 7. Wave F: SaaS and money (after G2)

- [ ] **WP-50** Accounts and a database, replacing JSON sessions (`plan.txt` 16). Store as little as possible.
- [ ] **WP-51** Hosting and deployment.
- [ ] **WP-52** Payments for whichever side won: a one-time Maker Pack and/or a shop subscription. The provider comes from WP-09.
- [ ] **WP-53** Shop mode: logo, price book, a client link with 3D but no dimensions, and the full pack unlocked after the deposit.

## 8. Wave G: marketplace (after G3)

- [ ] **WP-60** Opt-in shop directory with service areas.
- [ ] **WP-61** Send a pack as a lead: the user picks a city at send time and it's never stored. Shops quote against the same spec.

## 9. Unscheduled (written down so they aren't lost)

- [ ] **WP-40** Composite into the user's own photo (C5).
- [ ] **WP-41** Catalogue mode, e.g. IKEA METOD sizes (A9). Check trademark use and the size data source first.
- [ ] **WP-42** Phone-scan import (Apple RoomPlan parametric USDZ). Test it against a tape measure first.
- [ ] **ALWAYS** Every merged WP: a `plan.txt` section plus BASIS entry, and a `progress.txt` D-entry with REJECTED and REVISIT IF.
- [ ] **ALWAYS** Check maintenance and transitive licences before the integrator adds a dependency.

---

## 10. Scenario → work package map

When a WP merges, its scenarios must pass in the eval set and by hand.

| Scenarios | Closed by |
| --- | --- |
| S1–S7 (gap, recess, shallow uppers, tall unit, float, to ceiling, bench) | WP-01 to WP-07 (S5 fully with WP-20 to WP-24, which add the plinth per section) |
| S21, S24 (equal, mirror, copy) | WP-01, WP-06, WP-07 |
| S25 (walnut) | WP-05 |
| S8–S11 (corners, ends, scribe) | WP-20 to WP-24 |
| S12–S15 (window, socket, slope, radiator) | WP-20 to WP-24, WP-25 |
| S16–S18 (shelves, hanging, pot drawers) | WP-20 to WP-25 |
| S22, S23 (aligned lines, symmetry) | WP-26 |
| S26, S27 (clashes) | WP-27 |
| S28, S29 (dishwasher, reach) | WP-25 |
| S30 (transport) | WP-36 |
| S31, S32 (cost, the pack) | WP-30, WP-31, WP-37 |
| S33 (my bedroom) | WP-32 |
| S34 (ChatGPT picture) | WP-34 |
| S35 (cozier) | WP-35 |
| S36 (IKEA) | WP-41 |
