# Landing page design brief: "ChatGPT makes the picture. We make it buildable."

Researched 2026-12-17. Brief first (section A), evidence after (B to E). Every factual claim has a URL. Anything marked **(J)** is my judgement, an unsourced hypothesis to test. Vendor claims are marked **(vendor)**.

**Limits you should know before building from this:**
- Page fetches in this session were text-only. I could read copy and section order, and I read fonts and `theme-color` from page source, but I could not see rendered spacing, colour or motion. Spacing rhythm and palette for the teardowns are therefore mostly **not measured**; open each page once and eyeball it before borrowing.
- Tylko blocked automated fetches (HTTP 403). Superfront returned only its page title. Both rows are thin.
- No source I found tests "email field vs role-chip-first" on a waitlist, or a photo-to-drawing slider's effect on signups. Those are **(J)** and should be A/B tested.
- Nothing here needs fake proof. The page must not show testimonials, user counts, logos, or "as seen in" until they are real.

---

# A. THE BRIEF

## A1. The one idea the page must land in 3 seconds

A picture goes in; a measured, buildable design comes out. The hero visual itself must show that, with almost no reading. **(J)** The eye should learn "this turns a nice picture into drawings a carpenter can build from" from the image alone; the words confirm it.

Evidence behind designing for the first glance: visual appeal is judged within about 50 ms ([Lindgaard et al. 2006](https://tandfonline.com/doi/abs/10.1080/01449290500330448); [Nature coverage](https://www.nature.com/news/2006/060109/full/news060109-13.html)); content above the fold gets about 57% of viewing time, the second screenful about 17% ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)). The hero and the first scroll must carry the whole story.

## A2. Section order, purpose, first-hit

One primary action on the whole page: **join the waitlist with a role**. Everything else supports it. Same CTA label every time it appears.

| # | Section | Single purpose | What the eye hits first | Words (max) |
| --- | --- | --- | --- | --- |
| 0 | Nav (sticky, minimal) | Wordmark, one text link "For makers", one small button | Wordmark | 4 |
| 1 | **Hero** | Show picture -> buildable in one image; start the signup | The picture/drawing reveal, then H1, then the two role chips | 35 |
| 2 | **The gap** ("A picture isn't a plan") | Make the problem felt: the same AI kitchen, marked up with what can't be built | The red callout markers on the picture | 45 |
| 3 | **How it works** (4 frames) | Describe it, see it measured, stand it in your room, hand it over | Frame 1's big numeral and image | 50 |
| 4 | **Try it** (live mini-widget) | Let the visitor change one dimension and watch everything update | The draggable handle | 20 |
| 5 | **The Maker Pack** (object) | Show what you walk away with, as a physical thing | The stacked sheets | 45 |
| 6 | **For makers too** | Say the same engine serves carpenters, without splitting the page | The cut-list sheet on top of the stack | 40 |
| 7 | **Founding price + form** | Show price, collect role + email | The price figure, then the form | 45 |
| 8 | FAQ (accordion) | Honest answers, closes objections | Question list | 200 (collapsed) |
| 9 | Footer | Contact, privacy line, one-line data promise | n/a | 30 |

**Total visible copy outside the FAQ is about 330 words**, where most headings carry the message. **(J)** Rationale: readers scan headings in the layer-cake pattern ([NN/g](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/)), so each H2 is a complete claim, not a label.

Why this order **(J)**: the strongest items sit first (hero) and last (price + form), because the first and last items in a series are remembered best ([serial-position effect](https://en.wikipedia.org/wiki/Serial-position_effect)). The problem section comes straight after the fold because that is where the second-biggest slice of attention lands ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)). The interactive widget sits mid-page, before the price, so the visitor has "built" something before being asked to commit ([IKEA effect, Norton, Mochon, Ariely 2012](https://dash.harvard.edu/handle/1/12136084)).

## A3. Hero composition and eye path

**Desktop (1440 x 900 reference):**

```
+----------------------------------------------------------------------+
| mark                                         For makers   [Get access]|
|                                                                      |
|  ChatGPT makes the picture.        +-------------------------------+ |
|  We make it buildable.             |   PHOTO  |||  DRAWING         | |
|                                    |   (left)  |||  (right)        | |
|  Photo in. Measured design out:    |   draggable divider          | |
|  plan, elevations, cut list,       |   dimension lines draw in    | |
|  and price.                        |   as the divider moves       | |
|                                    +-------------------------------+ |
|  [ I'm planning a piece ]  [ I build for clients ]                   |
|  No payment. Founding price below.         caption: sample design    |
+----------------------------------------------------------------------+
```

- Visual block: right 7 of 12 columns, about 60% of hero area, full-bleed to the right edge. Text block: left 5 columns.
- **Eye path (J):** (1) the visual, because it is the largest element, highest in contrast, and the only thing moving on load (size and contrast pull the first fixation; the evidence is weak and general, [visual hierarchy](https://en.wikipedia.org/wiki/Visual_hierarchy), and a small 2025 study found saturated red captured first fixations fastest, [par.nsf.gov](https://par.nsf.gov/servlets/purl/10618779); so do not rely on it alone); (2) H1 at left, the start of the F-pattern's top bar ([NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)); (3) down the left edge to the two chips, which sit on the F's vertical bar.
- On load, a thin scan line sweeps once (about 900 ms) from left to right, revealing the drawing under the photo, then rests at about 55% and becomes a draggable handle. Motion is allowed to draw the eye here because it is relevant to the message; irrelevant motion distracts ([review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9453061/)).
- Faces: none in the hero. NN/g found real people and product photos get scrutinised while generic stock people are ignored ([NN/g](https://www.nngroup.com/articles/photos-as-web-content/)). I found no field evidence on gaze-direction cues for landing pages, so do not plan around them.

**Mobile (390 x 844):** H1 (2 lines), then the visual at 4:5, then the chips, in that order. A sticky bottom bar with the single CTA appears once the hero chips scroll out of view. Divider handle is at least 44 px wide.

## A4. Word budget (as in the table), headline copy suggestions

All copy is **(J)** and for the founder to approve. No numbers on the page may be invented; use "sample" labels on any illustrative figure.

- H1: "ChatGPT makes the picture. We make it buildable." (8 words)
- Sub: "Upload a picture or describe a piece. Get a design with real measurements, a cut list, and a price a carpenter can use." (about 24 words; trim to 20 if the hero feels crowded)
- H2s as complete claims: "A picture isn't a plan." / "From a sentence to a drawing a carpenter can build from." / "Change one number. Everything follows." / "Hand your carpenter this, not a screenshot." / "Built for the people who build it." / "Founding price, no payment today."

## A5. Type

Two families maximum. Evidence for a technical feel: Spline uses Geist and Geist Mono, Shapr3D uses PP Fraktion Sans and Mono, per font-family strings in their page source (checked 2026-12-17); Polycam uses GT Planar. **(J)** Recommendation: a clean grotesque for text and a monospaced face for dimensions and sheet labels, so numbers look like drawing annotations.

- Text: Inter or Geist (both free). Display: same family, weight 500, tracking -0.02em. **(J)**
- Mono: Geist Mono or JetBrains Mono, for dimension text, sheet title blocks, price figures. Use tabular numerals.

Scale (modular, ratio about 1.333 on desktop; mobile steps closer together). Material's own type scale is not a single ratio ([Material](https://material.io/design/typography/understanding-typography.html)), so this ratio choice is **(J)**:

| Token | Desktop px / line-height | Mobile px / line-height | Use |
| --- | --- | --- | --- |
| display | 76 / 80 | 44 / 48 | H1 only |
| h2 | 56 / 60 (clamp 44 to 56) | 34 / 40 | Section claims |
| h3 | 32 / 40 | 24 / 32 | Frame titles |
| lead | 24 / 36 | 20 / 30 | Sub under H1 |
| body | 18 / 28 | 17 / 26 | Paragraphs (never below 16 on mobile) |
| small | 14 / 20 | 14 / 20 | Captions, microcopy, FAQ meta |
| mono-label | 13 / 16, uppercase, +0.06em | 12 / 16 | Sheet labels, dimension tags |

Line length: body max-width 62ch (about 620 px at 18 px). Baymard recommends 50 to 75 characters ([Baymard](https://baymard.com/blog/line-length-readability)). Headlines can run wider but max 14 words.

## A6. Spacing, grid, widths

- 8-point scale. Material's baseline is an 8 dp grid with type on a 4 dp grid ([Material](https://material.io/design/layout/spacing-methods.html)). Tokens: 4, 8, 16, 24, 32, 48, 64, 96, 128, 192. **(J)**
- Section vertical padding: 160 desktop, 96 tablet, 72 mobile. Heading to content: 48 / 32. Card inner padding: 32 / 20.
- Proximity rule: items of one group sit at most 16 px apart; groups sit at least 48 px apart. Proximity can override colour and shape similarity as a grouping cue ([NN/g](https://www.nngroup.com/articles/gestalt-proximity/)). Use a region (card or panel) only where grouping is not already clear; overuse adds clutter ([NN/g](https://www.nngroup.com/articles/common-region/)).
- Grid: 12 columns, 24 px gutters; container max 1280, hero visual may bleed to the viewport edge; text column max 640. Page margins 24 desktop, 16 mobile. **(J)**
- Whitespace is a feature: no more than one idea per viewport on mobile.

## A7. Palette options (contrast checked)

Ratios computed with the WCAG relative-luminance formula. AA needs 4.5:1 for normal text and 3:1 for large text ([W3C 1.4.3](https://www.w3.org/wai/wcag22/understanding/contrast-minimum.html)).

**Option 1: "Drafting table" (light). Recommended default. (J)**

| Role | Hex | Check |
| --- | --- | --- |
| Paper (page) | `#F5F2EB` | n/a |
| Ink (text, lines) | `#16181B` | 15.91 on paper |
| Muted text | `#5B5F66` | 5.74 on paper |
| Blueprint blue (links, primary button fill, active dimension) | `#1D4ED8` | 5.99 on paper; white on blue 6.70 |
| Rust (the "problem" markers only) | `#B4501F` | 4.57 on paper (passes AA for normal text, barely) |
| Hairline (decorative only) | `#C9C4B8` | 1.56; decorative, never carries meaning |
| Informational line (dimension lines you must read) | `#8A867C` | 3.25 on paper (meets the 3:1 graphics bar) |
| Card | `#FFFFFF` | ink on card 17.79 |

**Option 2: "Night studio" (dark). For a moody, imagery-led page. (J)**

| Role | Hex | Check |
| --- | --- | --- |
| Background | `#0D1013` | n/a |
| Panel | `#161A1F` | n/a |
| Text | `#ECE8DF` | 15.60 on bg; 14.29 on panel |
| Muted text | `#9AA0A8` | 7.24 on bg; 6.63 on panel |
| Cyan (links, primary fill, active dimension) | `#6FB1FF` | 8.55 on bg; 7.83 on panel; dark text on cyan 8.55 |
| Amber (problem markers) | `#F0A85A` | 9.50 on bg |
| Informational line | `#6B727B` or lighter | Verify at build: `#4A5058` measures only 2.34 and fails 3:1, so use it as decoration only |

Which one? Evidence on polarity is mixed. NN/g's review found light mode read better at night, with no significant difference in daytime, and says it ran no study of its own ([NN/g](https://www.nngroup.com/articles/dark-mode/)). So readability does not decide it. **(J)** Choose light because (a) the product's real output is ink-on-paper drawings, (b) the hero's drawing reads as authentic on paper, (c) photos of white-and-oak interiors sit naturally on warm paper. Compare Linear, which ships `theme-color #08090a` (dark), Reform `#000000`, Semihandmade `#e8eee6` (light sage), from page source on 2026-12-17. A hybrid is also fine: light page, one dark band for the AR section. **(J)**

## A8. Motion rules

1. One continuously or auto-moving element above the fold: the hero scan line, plays once, then user-controlled. Motion captures attention even when task-irrelevant ([review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9453061/)), so every moving thing must be the message.
2. UI transitions 150 to 250 ms, ease-out. Reveal-on-scroll 400 to 600 ms, translate at most 16 px, once per element, no re-trigger.
3. No scroll hijacking, no parallax on text, no autoplaying video with sound. **(J)**
4. Dimension lines "draw" (stroke-dashoffset) when a frame enters view; max 1 s. This is the signature motion. **(J)**
5. Everything is scrubbed by the user (drag, arrow keys), not time-driven, wherever the content is the point.
6. `prefers-reduced-motion: reduce`: no sweep, no draw-in, no scale/translate reveal; the hero shows both states at a fixed 55% divider that the visitor can still drag; the widget still works. Baseline widely available since 2020 ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)); WCAG 2.3.3 is Level AAA, so this is above the AA floor ([W3C](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions)).
7. Never animate something that looks like an ad (banners, pulsing badges). Banner blindness: people ignore ad-like elements and the real content placed in ad-like spots ([NN/g](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/)).

## A9. Imagery list and art direction

Rule: **the drawings are real output of the product** (rendered from the solver's actual SVG sheets), never hand-faked. The photos are labelled where AI-made. No stock people.

| ID | Where | Shot | Art direction |
| --- | --- | --- | --- |
| I1 | Hero, left half of reveal | A fitted wardrobe or storage wall photo, **straight-on, eye height, camera centred**, near-orthographic | Soft daylight from the side, low contrast, warm white walls, oak and off-white fronts, one plant, no clutter. Frontal framing is mandatory so linework can overlay exactly. Mark it "AI picture" in a small caption. |
| I2 | Hero, right half | The matching **front elevation** from the tool, with dimension lines, door swings and a title block | 1 px ink linework, one accent colour for the active dimension, mono labels, paper tone. Must correspond to I1's design. |
| I3 | Gap section | A polished AI kitchen picture with 3 to 4 red/rust numbered markers | Callouts must be true for that picture (e.g. wall unit deeper than base, door that hits an appliance), verified by the tool's check; label "example". Uncomfortable-concept risk in `product.md` section 10 applies: do not mock ChatGPT, mark up the picture. |
| I4 | How it works, frame 1 | Phone typing a sentence or an uploaded picture | UI crop, no hands, warm background. |
| I5 | Frame 2 | Elevation + plan side by side | Same drawing style as I2. |
| I6 | Frame 3 | Wardrobe at true size in a real bedroom, seen on a phone | Photograph a real AR screen capture; do not composite a fake. Needs the AR work (WP-32) done and tested first, or use an honest "coming" tag. |
| I7 | Frame 4 / Maker Pack | Isometric stack of 5 sheets: cover/sign-off, plan, elevations, cut list, sheet layout | See E3. |
| I8 | Makers section | Close-up of the cut-list sheet, top of the stack, shop logo placeholder area | Real data from a generated sample, labelled "sample". |
| I9 | Widget | Live SVG/WebGL wardrobe, flat-shaded, two tones | Same palette as drawings; no textures. |
| I10 | OG / social image | I1/I2 split at 1200 x 630 with H1 | Test at small sizes: the split must read as a thumbnail. |

Formats: AVIF with WebP fallback, hero `fetchpriority="high"`, explicit width/height to avoid layout shift. Generated photos: use the project's image tooling; run each past a human for warped dimensions, a flaw the product exists to expose ([Decor Cabinets](https://decorcabinets.com/blog-ai-kitchen-design/)).

## A10. CTA and form design

**Evidence summary and what it means.** One CTA beat multiple CTAs on landing pages in an Unbounce analysis (13.5% vs 11.9% vs 10.5% conversion for one, two, three or more CTAs), reached via [MarketingProfs](https://www.marketingprofs.com/charts/2018/33935/what-converts-web-landing-page-benchmarks-and-trends-infographic) (secondary source; the widely repeated "371%" is an email figure, not landing pages); a counter-view says it is not universal ([Tinuiti](https://tinuiti.com/blog/marketing/multiple-cta-conversion-rate/)). Field count: HubSpot's 40,000-page analysis found conversion falls slightly as fields rise, with dropdowns and textareas hurting more than single-line fields ([HubSpot](https://blog.hubspot.com/blog/tabid/6307/bid/6746/which-types-of-form-fields-lower-landing-page-conversions.aspx), vendor). Baymard says field count affects usability more than step count in checkout ([Baymard](https://baymard.com/blog/checkout-flow-average-form-fields)); checkout is not a waitlist, so transfer is **(J)**.

**Design (J):**
- **Step 1 (visible in hero and again at the bottom):** two role chips as the primary control: "I'm planning a piece for my home" / "I build for clients". Choosing one reveals one email field and one button in place. That is 2 required inputs total (role, email).
- **Step 2 (after success, optional):** "Help us build the right thing" with up to 3 optional taps: what piece (wardrobe, kitchen, TV wall, other), country (a select), and for makers, "how do you draw and quote today?" (SketchUp / by hand / other software / other). Progressive profiling after the email is safe, because the email is already captured. Segmentation without a form-length penalty.
- Button label, same everywhere: **"Get early access"**, with the role-specific variant after a chip is chosen: "Reserve my founding price". First-person labels beat second-person in several vendor tests (about 24% in the often-cited one) but those are repeated in secondary posts ([ClickZ](https://clickz.com/me-vs-you-how-pronouns-affect-click-conversion-rates/32596/)); test it.
- Labels sit above fields, not as placeholders ([Baymard](https://baymard.com/blog/mobile-forms-avoid-inline-labels); [NN/g](https://www.nngroup.com/articles/form-design-placeholders/)).
- Microcopy under the button (small, muted, one line): "No payment today. One email when it's ready, and one when your price is locked. We store your email and role, nothing else." The founder must confirm that is true.
- Success state: replace the form in place with "You're in." + the optional Step 2 + a share link. Never a separate page that loses the visitor's scroll.
- Error handling: inline, plain words, keep what they typed.

## A11. Price-display pattern

NN/g's finding: B2B buyers rank price as the most needed information, hidden prices made participants leave, and frustration over missing prices tainted the whole brand; where exact prices are impractical, show typical-case prices or ranges ([NN/g](https://www.nngroup.com/articles/show-price/)). That is B2B-focused, so for homeowners it is **(J)**.

Pattern **(J)**:
- Two price rows in the final section, switched by the same role chips (not two pages):
  - Homeowner: "Maker Pack: **$X once** per piece. Design and 3D free." Founding price shown against the planned list price with the list price struck through, only if both are real.
  - Maker: "**$Y per month**, your logo, unlimited packs. Founding price locked for life." Only say "for life" if the founder commits.
- Anchor in real numbers, each sourced: a shop design fee of $200 to 350 credited to the order ([WoodWeb, forum posts 2008 to 2014](https://www.woodweb.com/knowledge_base/Whether_to_Charge_a_Design_Fee.html)), a kitchen designer's $1,500 to 7,500 for plans ([Angi](https://www.angi.com/articles/how-much-should-kitchen-design-cost.htm)), Mozaik at $125 / $225 / $325 a month ([Mozaik](https://www.mozaiksoftware.com/products)). Put at most two of these beside the price, labelled with their source and age.
- The button is "Reserve my founding price", with "no payment today" beside it. Per `product.md` section 9.2, an email signup alone tests liking, not buying, so the number of people who press the priced button is the signal. Track it separately from submits.
- The founder must **set X and Y** before launch. I have not invented them.

## A12. Mobile rules

- 49% of people hold a phone one-handed, thumb at the bottom, per field observation of about 1,300 people in 2013 ([UXmatters](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php)). Phones are larger now, so the thumb-zone drawing is a heuristic, not a measurement. **(J)**
- Primary action in the bottom third; sticky bottom CTA bar (56 px) appears after the hero chips leave the viewport and hides when the form section is visible.
- Tap targets 48 px, spacing 8 px (WCAG 2.2 AA minimum is 24 x 24 CSS px, [W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum); aim higher).
- Hero reveal uses a 44-px-wide vertical handle; swipe-safe (`touch-action: pan-y` so scrolling still works).
- Widget: horizontal drag only; add + and - buttons as the alternative.
- Body 17 px minimum; headings never wider than 8 words per line; no horizontal scroll at 320 px.
- Chips stack full width. Form field 52 px high. `inputmode="email"`, `autocomplete="email"`.

## A13. Performance budget

Why: Deloitte/55 for Google found a 0.1 s mobile speed gain raised retail conversion 8.4% and travel 10.1%, with the gain only appearing when every page in the journey improved ([web.dev](https://web.dev/case-studies/milliseconds-make-millions)). Google commissioned it, it measured retail/travel/luxury/lead-gen brands, and a pre-launch waitlist is different, so treat it as direction, not a forecast.

| Budget | Target |
| --- | --- |
| LCP (p75, mobile) | at or under 2.5 s (hard floor); aim for 1.8 s |
| INP | at or under 200 ms |
| CLS | at or under 0.1 |
| (thresholds from [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)) | |
| Above-the-fold transfer (J) | at or under 350 KB, hero image at or under 120 KB AVIF |
| Initial JS (J) | at or under 100 KB gzipped; framework-free or islands |
| Fonts (J) | 2 families, woff2 subset, at or under 80 KB total, `font-display: swap`, preload the text face |
| Widget (J) | lazy-load on first interaction or idle; 3D library never blocks first paint |
| Images (J) | each below-fold image lazy, explicit dimensions, AVIF/WebP |
| Third parties (J) | one lightweight analytics script max; no chat widget, no heatmap tool before launch |

## A14. Accessibility checklist

- [ ] Text contrast at least 4.5:1, large text 3:1 ([W3C 1.4.3](https://www.w3.org/wai/wcag22/understanding/contrast-minimum.html)); all palette ratios above were computed, recheck any new colour.
- [ ] Informational lines and UI boundaries at least 3:1 (WCAG 1.4.11 non-text contrast; not fetched this session, check [W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).
- [ ] Targets at least 24 x 24 CSS px; aim 44 ([W3C 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)).
- [ ] Reveal slider is a real `role="slider"` with arrow-key control, `aria-valuenow`, visible focus ring.
- [ ] Reduced motion honoured (A8 point 6).
- [ ] Every drawing has alt text stating what it shows ("front elevation, 240 cm wide, 3 bays") plus long description in the FAQ or a details toggle.
- [ ] Never colour alone to mark problems: the numbered rust markers also carry numbers and a list.
- [ ] Labels visible, errors in text, focus moves to the success message.
- [ ] Works at 200% zoom and 320 px reflow; headings in order; one H1.
- [ ] Skip link, `lang`, meaningful link text, no autoplay with sound.
- [ ] Test with keyboard only and a screen reader on the form and slider before launch.

---

# B. EVIDENCE 1: ATTENTION AND PERCEPTION

| Topic | Finding | Source | Use here |
| --- | --- | --- | --- |
| First impression timing | Participants rated visual appeal after 50 ms exposure, and ratings correlated r = .97 with 500 ms ratings. It concerns visual appeal, not usability or conversion. | [Lindgaard et al. 2006](https://tandfonline.com/doi/abs/10.1080/01449290500330448); [Nature news](https://www.nature.com/news/2006/060109/full/news060109-13.html) | Hero must look right before it says anything. |
| Aesthetic-usability effect | Attractive designs are rated easier to use even without measured advantage; effect first studied 1995. NN/g notes it can mask real usability problems in testing. | [NN/g](https://www.nngroup.com/articles/aesthetic-usability-effect/) | Beauty buys patience; it does not replace a clear message. |
| F-pattern | Default scanning shape when nothing guides the eye: top bar, shorter second bar, vertical stripe down the left. | [NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/) | Left-align text; put chips on the left edge. |
| Layer-cake | Fixations land mostly on headings and subheadings; NN/g calls it the most effective pattern and the one to encourage. | [NN/g](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/) | H2s are complete claims. |
| Spotted pattern | Eyes jump to specific words, numbers, links. | [NN/g](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/) | Numerals and bold dimension values are scan targets. |
| What draws the first look | Size, contrast, isolation are the general factors; evidence I found is thin (an encyclopedia entry and one small 2025 eye-tracking study with 34 participants and unfamiliar symbols: [par.nsf.gov](https://par.nsf.gov/servlets/purl/10618779)). The first fixation is more driven by bottom-up properties like size and contrast than later fixations, per a VR saliency study. | [Visual hierarchy](https://en.wikipedia.org/wiki/Visual_hierarchy) | Largest, highest-contrast element = the reveal. Weak evidence; test with a 5-second test. |
| Faces / real images | Users scrutinise information-carrying images, real staff portraits and product photos; they ignore generic stock people and decorative filler. | [NN/g](https://www.nngroup.com/articles/photos-as-web-content/) | No stock faces; show the product's real output. |
| Banner blindness | People skip what looks like an ad, including real content in ad-like places. | [NN/g](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/) | No pulsing badges, no ad-shaped strips. |
| Scrolling and the fold | Above the fold: about 57% of viewing time (80% in 2010); second screenful about 17%; the 100 px just above the fold were viewed 102% more than the 100 px just below. | [NN/g](https://www.nngroup.com/articles/scrolling-and-attention/) | The page is not "everything above the fold", but the hero must work alone. |
| Hick's law | Decision time grows with the number and complexity of choices. Some studies found no relationship, so treat it as a heuristic. | [Laws of UX](https://lawsofux.com/hicks-law/); [Wikipedia caveat](https://en.wikipedia.org/wiki/Hick%27s_law) | Two chips, one CTA. |
| Cognitive load / progressive disclosure | Present only what each step needs. | [NN/g](https://nngroup.com/articles/4-principles-reduce-cognitive-load) | Optional questions come after the email. |
| Von Restorff | The distinct item is remembered; use emphasis sparingly; do not use colour alone; motion contrast must be used with care. | [Laws of UX](https://lawsofux.com/von-restorff-effect/) | The one blue button on a paper page. |
| Gestalt: proximity, common region | Proximity can override colour/shape similarity; a boundary overrides proximity and similarity; overuse clutters. | [NN/g proximity](https://www.nngroup.com/articles/gestalt-proximity/); [NN/g common region](https://www.nngroup.com/articles/common-region/) | Spacing rules in A6. |
| Serial position | First and last items in a series are recalled best. | [Wikipedia](https://en.wikipedia.org/wiki/Serial-position_effect) | Hero first, price+form last. |
| Motion and attention | Dynamic change captures attention even when irrelevant; irrelevant moving elements can hurt comprehension; relevant ones can help or are neutral. | [systematic review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9453061/) | Motion only for the message. |
| `prefers-reduced-motion` | Users can request less motion; value is `reduce`; baseline since 2020. | [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion); [W3C C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39) | A8 point 6. |

# C. EVIDENCE 2: CONVERSION MECHANICS

- **One primary CTA.** See A10. Unbounce data via MarketingProfs, secondary; counter-view from Tinuiti. Not an NN/g or Baymard finding.
- **CTA copy.** First-person labels reported to beat second-person by about 24% in a much-repeated test; it is vendor testing, copied around, so it is a hypothesis ([ClickZ](https://clickz.com/me-vs-you-how-pronouns-affect-click-conversion-rates/32596/)).
- **Form field count.** HubSpot (vendor): conversion falls modestly as fields increase; field type matters more than count ([HubSpot](https://blog.hubspot.com/blog/tabid/6307/bid/6746/which-types-of-form-fields-lower-landing-page-conversions.aspx)). Baymard: average checkout 11.3 fields, most need about 8; 26% abandoned a purchase in one study because checkout was too long or complex ([Baymard](https://baymard.com/blog/checkout-flow-average-form-fields)). Multi-step is not always better; very short forms often do not need it (secondary sources, [HubSpot multi-step](https://blog.hubspot.com/marketing/multi-step-forms)). Our form is 2 inputs, so stay single-step.
- **Waitlist segmentation questions.** I found no primary source testing role-first vs email-first. The role chip is cheap (a tap, not typing), and it is needed for the founder's segmentation. **(J)**. Test it against email-only.
- **Page speed.** See A13. Deloitte/55 for Google, 8.4% retail, 0.1 s ([web.dev](https://web.dev/case-studies/milliseconds-make-millions)).
- **Mobile thumb zones.** Hoober 2013: 49% one-handed, 36% cradled, 15% two thumbs ([UXmatters](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php)). Dated.
- **Trust with no social proof.** NN/g's four factors still hold: design quality, up-front disclosure, comprehensive and current content, connections to the rest of the web ([NN/g](https://nngroup.com/articles/trustworthy-design/)). Applied **(J)**: (1) design quality is the hero itself; (2) disclosure means a visible "What works today / what's coming" list and the price; (3) real, specific content: the sample sheets; (4) real links: a human contact address, a changelog or build log, the standards the checks cite (NKBA, US Access Board, from `product.md`). If the founder is willing, one short signed note ("I'm building this because...") is allowed if true; it must not imply an audience that does not exist. No fake counts: do not show "join 2,000 others".
- **Interactive demos and "try it" widgets.** Vendor benchmarks only. Navattic reports that about 56% of top demos get users past step one, and 24% for ungated embedded demos ([Navattic 2026](https://navattic.com/report/state-of-the-interactive-product-demo-2026), vendor). HockeyStack found demo viewers converted at 1.8% vs a 1.1% baseline for B2B SaaS, but visitors who engage are self-selected ([HockeyStack](https://hockeystack.com/lab-blog-posts/do-interactive-demos-work), vendor). I found no randomised test. Treat as plausible, not proven.
- **IKEA effect.** Self-assembled products are valued more, even by amateurs; the effect appears when the task is completed and vanishes when it fails or is abandoned ([Norton, Mochon, Ariely, 2012](https://dash.harvard.edu/handle/1/12136084)). Implication **(J)**: the widget must be impossible to fail. Every drag lands on a valid, good-looking result. It is an "I made it" moment; a half-finished state defeats it.
- **Showing price pre-launch.** NN/g show-price (A11). No pre-launch-specific study found.

# D. EVIDENCE 3: READABILITY AND LAYOUT

- **Line length:** 50 to 75 characters for body text; a 560 px container at their font gave about 72 characters ([Baymard](https://baymard.com/blog/line-length-readability)). Shorter mobile line lengths (30 to 50) appear only in secondary guides, not Baymard.
- **Type scale:** modular scales are common practice; I found no empirical study on ratio choice. Ratios and sizes in A5 are **(J)**.
- **Spacing:** 8 dp baseline, 4 dp for type ([Material](https://material.io/design/layout/spacing-methods.html)). Convention, not an evidence-based result.
- **Max width:** no peer-reviewed standard; 1280 container and 640 text are **(J)**.
- **Contrast:** WCAG 2.2 AA 4.5:1 normal text, 3:1 large text (18 pt / 24 px) ([W3C](https://www.w3.org/wai/wcag22/understanding/contrast-minimum.html)).
- **Target size:** 24 x 24 CSS px minimum, with a spacing exception ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)).
- **Dark vs light:** mixed; light better at night in the study NN/g reviews, no significant difference in daytime; some people with cataracts do better in dark; one small 2018 study linked light mode to myopia risk ([NN/g](https://www.nngroup.com/articles/dark-mode/)). A student project preferred dark for mobile news reading ([AAU](https://projekter.aau.dk/dark-mode-user-friendliness-in-mobile-news-reading-applications-d6109b46.html)); weak. Material found no significant readability difference at default settings ([Material](https://material.io/blog/readability-research)). For an imagery-heavy page, I found no study; the choice is aesthetic **(J)**.

# E. TEARDOWN: 10 PAGES (checked 2026-12-17)

Method: text fetch of each page, plus `font-family` strings and `theme-color` from page source via curl. Palette, spacing and motion are mostly not observable this way and are marked "not measured". Section order and above-the-fold word counts are as extracted and approximate.

| Site | URL | Section order | Hero | Words above fold | Type (from source) | Palette | Motion / interactivity | Imagery | Borrow |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tylko | [tylko.com](https://tylko.com) | **Fetch blocked (403).** Not verified. | Not verified | n/a | System font stack only in fetched shell | Not measured | Real-time 3D configurator: change row height, doors, open shelves; loads fast; shows dimensions and a human figure for scale, per a [Commerce-UI review](https://commerce-ui.com/insights/5-best-product-configurator-experiences-with-examples); AR is app-only | Rendered furniture | The idea of dimensions + a scale figure inside the configurator; their mission page and FAQ are real sources. Tylko builds designs into CNC production files ([TechCrunch 2017](https://techcrunch.com/2017/03/07/tylko-bags-3-1m-to-size-up-a-bespoke-furniture-business/)). |
| Superfront | [superfront.com](https://superfront.com) | **Not retrievable**; title only: "IKEA Kitchen Fronts & Parts for METOD & PAX" | n/a | n/a | Euclid Flex | Not measured | n/a | n/a | Their category (fronts for IKEA carcasses) is the nearest competitor to idea A9 in `product.md`; review it by eye. |
| Reform | [reformcph.com](https://www.reformcph.com) | Nav -> hero -> 4 collection cards -> "OUTLINE" sketch + price-estimate promo -> user photo CTA -> newsletter -> footer | "A new perspective on kitchens" + two text-and-button blocks (no single CTA) | about 50 to 60, mostly nav | Calibre | `theme-color #000000`; rest not measured | A "Try it now" configurator promo gives "a sketch and a price estimate"; mega menu | Product and lifestyle photography | An **instant sketch plus price estimate** as the main interactive hook, close to our promise. Note the page is nav-heavy, a cautionary pattern. |
| Semihandmade | [semihandmade.com](https://www.semihandmade.com) | Promo bar ("Pro drawings for $349") -> nav -> hero -> 2 solution cards -> press logo strip (about 23 logos) -> 6 popular styles -> How it works (Plan, Design, Order) -> shop by system -> pricing estimator -> gallery -> 3 get-started options | "Cabinet Doors for 50K+ IKEA Projects", subline on lead time, single "Get Started" | 15 to 25 (plus promo bar) | Domaine Sans Text, GT America | `theme-color #e8eee6` (light sage) | Drawer-style cart, standard shop UI | Real project photos, swatches | A **single** hero button; plain 3-step explainer; a real number from real work. We cannot copy the logo strip or "50K+" (no proof yet). |
| Polycam | [poly.cam](https://poly.cam) | Promo bar -> nav -> hero -> "trusted by" logo strip -> stats -> globe collage -> 4-step how it works -> industry cards -> floor plan feature -> measurements -> sharing -> **interactive 3D demo ("Try it")** -> capture modes -> enterprise CTA -> footer with app QR | "Scan the room. Get everything you need from it." plus app-store buttons | about 10 headline words, 30 to 50 incl. nav | GT Planar | Not measured; stylised illustrations suggest dark base with bright accents (inferred) | Looping scan video; an embedded **click-and-drag 3D model** | Phone mockups, floor-plan UI, 3D scans | A "Try it" 3D section at about 70% depth; floor-plan and measurement UI shown as the payoff. Its trust strip and stats are the part we cannot copy. |
| Spline | [spline.design](https://spline.design) | Announcement -> hero -> 4-step flow -> showcase card -> editor features -> collaboration -> publish -> 3 testimonials -> closing CTA -> footer | "The 3D design tool for your team and agents"; "Get started for free" + "Set up agent" | about 30 to 35 | Geist, Geist Mono, Brockmann | Not measured | Interactive 3D scenes on linked showcase pages | Product UI; 3D scenes | Pairing a clean grotesque with a mono face; a four-step "prompt to production" strip. |
| Shapr3D | [shapr3d.com](https://www.shapr3d.com) | Nav -> hero -> trust line -> feature blocks -> collaboration -> XR -> pain points -> in action -> closing CTA -> FAQ (10) -> footer | "Go from idea to 3D model in minutes"; "Download for free"; tags: "Learn in 15 minutes" | about 50 to 70 | PP Fraktion Sans, PP Fraktion Mono, Inter, GT Walsheim | Not measured; has light and dark asset variants | Mega menus, tabbed feature blocks | Product renders, UI screenshots, photography of stylus and tablet | A technical tool that still talks to beginners: "simple for beginners, capable for engineers" mirrors our two audiences. FAQ near the end. A mono face for specs. |
| Linear | [linear.app](https://linear.app) | Hero -> 4-step flow -> AI -> review -> automation -> platform -> social proof -> closing CTA | "Where your teams plan, build, and review software"; "Get started" + "Request a demo" | about 25 | Not captured (CSS variables) | `theme-color #08090a` | Not verified from text | Product UI | Very low word count, headline then product. (The page also carries a banner addressed to AI agents; ignored as page content.) Do not copy its proof sections. |
| Framer | [framer.com](https://www.framer.com) | Hero with video -> 3-step block -> agent showcase -> article cards -> CMS/code/MCP blocks -> platform mosaic -> sites gallery -> customer list -> marketplace -> closing CTA | "Framer is the pro website builder with a world-class design agent"; "Get started for free" | about 50 plus an 18-word prompt demo | Inter, Inter Display, Inter Variable | Not measured | Autoplay hero video/animation; simulated prompt chat | Product UI mockups | A **simulated prompt typing into the product** shows the input-to-output idea without reading. A single typeface family can carry a whole page. |
| Arc | [arc.net](https://arc.net) | Now a farewell page: hero, letter, timeline, feature blocks, FAQ, closing CTA | "A farewell to Arc"; Arc shut down on December 22, 2026 per its own page | about 35 to 40 | Not captured | Not measured | Anchor links, UI mocks | Product UI mockups | Not useful as a landing teardown now; skip. Listed because it was in the brief. |

**What the teardown says, and where it is weak:**
- Hero word counts of the heroes I could read sit around 10 to 35, with nav adding more. Our 35-word hero is in range. **(J)** from a sample of 8 pages that sell different things.
- Pages with a clear tool-style product (Polycam, Shapr3D, Framer, Spline) pair a grotesque with a mono face or use one family. That fits the "dimension text in mono" idea. **(J)**
- The only pages in this furniture category with an interactive hook near the top are Reform (OUTLINE promo) and Tylko (configurator, per the review). None of what I could fetch combined "photo to drawing" in the hero. That space looks open, but I only checked 10 pages. **(J)**
- Proof sections (logo strips, stats, testimonials) recur on Polycam, Spline, Linear, Semihandmade. We have none, so the "trust" job falls to the sample sheets, the price, and disclosure.

# F. PRODUCT-SPECIFIC DESIGN QUESTIONS

## F1. Showing "picture -> buildable" in one visual

Options, ranked **(J)**:

1. **Photo-to-drawing reveal slider (recommended).** Same framing; the left is the picture, the right is the elevation with dimensions. The scan line sweeps once, then the visitor drags. Why: it is one image, needs no copy, and the interaction is the proof. Requires frontal I1 and a matching I2.
2. **X-ray hover.** The cursor is a lens that shows the drawing underneath. Fun on desktop, useless on touch. Use as a secondary effect only.
3. **Photo dissolve on scroll.** Photo cross-fades to the drawing as you scroll. Cheap, but not user-controlled and fragile under reduced motion; avoid in the hero. Usable in "How it works" frame 2.
4. **Side by side, static.** Safe fallback for no-JS and reduced motion.

Pitfall: the two halves must be the same design, or the reveal becomes a lie, which is the exact failure the product exists to catch. Generate the design with the tool first, then derive both images.

## F2. Making technical drawings beautiful, not intimidating **(J)**

Evidence for the style is trend commentary only: the blueprint look comes from engineering and architectural drafts and works with clear margins, uniform stroke weights and aligned labels ([Kittl, a design-tool vendor](https://www.kittl.com/blogs/blueprint-graphic-design-trend-stl/)). Spline and Shapr3D use mono fonts on a technical-product site (source strings above). Rules:
- One ink colour on paper, one accent for the "active" dimension; all else hairline.
- 1 px lines (0.75 px for dimension lines), round caps off, consistent arrowheads.
- **Show less:** at first view, show only 3 key dimensions (overall width, height, one bay). Reveal the rest on hover/tap, or as the visitor drags. A drawing with 40 labels reads as homework.
- A title block in a corner (project, scale, sheet number, revision) makes the drawing feel like a professional object, not a diagram.
- Generous margin around the drawing; paper tone slightly warm; no grid background behind text.
- Dimension text in mono at 13 px minimum; never rotated beyond 90 degrees.
- Pair every drawing with a plain-language caption: "240 cm wide. 3 bays. 2 drawers."

## F3. The Maker Pack as an object

Treat it as a thing you can hold, not a feature list **(J)**:
- An isometric stack of 5 sheets, slightly fanned, each sheet titled in mono: Cover and sign-off, Plan, Elevations, Cut list, Sheet layout (all in `product.md` section 4 E).
- Hover/tap lifts a sheet and shows a legible crop. Keyboard: arrow keys flip. Reduced motion: static fan, click to enlarge.
- Beside it, three short lines only: "PDF. AR link and QR. Price range with its assumptions." Do not claim features that do not yet exist; mark unbuilt sheets "coming" with a small tag. This follows the NN/g disclosure factor ([NN/g](https://nngroup.com/articles/trustworthy-design/)).
- Label the data "sample" and make it from a real tool run.

## F4. Signalling "for carpenters too" without splitting the page

**(J)** Same page, same hero, same visual. Three light signals:
1. Nav link "For makers" (text, not a button) scrolls to section 6.
2. The role chip "I build for clients" in the hero and the form.
3. Section 6 reuses the Maker Pack: the cut-list sheet comes to the top of the stack, with a "Your logo here" slot, and one line: "Same engine. Your logo, your price book, a client link that shows 3D without dimensions until the deposit." (From `product.md` section 3; confirm it is still the plan.)

The relevant fact for makers, from `product.md`: clients take free drawings to cheaper shops, and shops send "3-D view, very basic without dimensions" ([WoodWeb](https://woodweb.com/knowledge_base/Whether_to_Give_Clients_your_Drawings.html)). That is the maker's hook, so let the line say it.

---

# G. OPEN QUESTIONS FOR THE FOUNDER

1. Set the price numbers X and Y, and decide whether "locked for life" is a real promise.
2. Is the data promise in the microcopy true (what is stored, for how long)?
3. Which "what works today / coming" items go on the disclosure list (AR is untested on devices per `product.md` section 13)?
4. Photoreal hero: are you comfortable labelling it "AI picture"? I recommend it; it fits the positioning.
5. Willing to put a real, signed founder note on the page? It is the cheapest honest trust signal.

# H. WHAT I DID NOT FIND

- A primary study on role-first vs email-first waitlist forms.
- Any randomised test of photo-to-drawing sliders or interactive widgets on signup rate (vendor data only).
- Evidence that gaze-direction cues improve landing-page conversion outside lab studies.
- Rendered spacing and colour for the 10 teardown pages (text-only fetch).
- Tylko and Superfront homepage details.
