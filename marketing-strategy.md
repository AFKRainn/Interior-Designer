# arci: initial marketing strategy

Written 2026-12-18. Pre-launch. The app stays private; this plan markets the landing page (`landing/`) while the build continues.

Each point follows the format agreed in `product.md`: **idea → verdict → evidence → what we do**.

Evidence comes from three research files written on 2026-12-17:
- `research/marketing-competition.md`: 18 competitors, positioning, pricing display, a name check.
- `research/marketing-channels.md`: channels, community rules, content formats, tools, paid benchmarks, a six-week plan.
- `research/landing-design.md`: page psychology, layout, and a teardown of 10 pages.

Read their "limits" notes before quoting anything. Reddit was blocked to the research agents, and many benchmarks come from vendors.

Tags:
- **[J]** = my judgement, a hypothesis to test.
- **[V]** = the source has something to sell.

---

## 0. The strategy in one paragraph

Sell to the homeowner first, and reach carpenters through them. Lead every channel with one picture: an AI-style photo turning into a measured drawing. The landing page's hero does exactly this, and it is also our main piece of content.

Show the price on the page. The test is not whether people like the idea. It is whether they press a priced button and leave an email.

Run six weeks, starting the week of 2026-12-21, with 5-8 hours a week and about $225 of ads in weeks 4-5. Decide go / rework / stop on **2027-01-31** against numbers written down now (section 9). Nothing in this plan takes money, and nothing exposes the app.

---

## 1. What this marketing has to prove

- **Idea:** "Get signups before release, then go all in if it's worth it."
  - **Verdict:** Right, with one upgrade. Email signups only show interest. A press on a *priced* button shows willingness to pay. Make the price press the headline number.
  - **Evidence:** Validation ladder in `marketing-channels.md` §4.6: email → role → priced click → deposit → paid pilot ([Preuve](https://preuve.ai/blog/fake-door-test) [V], [Kromatic](https://kromatic.com/real-startup-book/2-evaluative-market-experiments/value-proposition-test/pre-sales-smoke-test/) [V]). NN/g found hidden prices made B2B buyers leave ([NN/g](https://www.nngroup.com/articles/show-price/)).
  - **What we do:** The page shows two founding prices. Each "Reserve my founding price" press is recorded as its own event (`price_click`), and the form submit carries `intent: reserve-home` or `reserve-maker`. No payment details are ever asked for.

- **Idea:** Signups will turn into buyers soon after launch.
  - **Verdict:** No. People plan this kind of furniture for months.
  - **Evidence:**
    - Houzz 2026: kitchens average 9.5 months of planning, closets 6.6 ([Houzz & Home study](https://st.hzcdn.com/static/econ/2026_U.S._Houzz_and_Home_Study_RenovationTrends.pdf)). Its 20,358 respondents are its own newsletter readers, so treat this as a ceiling [V].
  - **What we do:**
    - Email every two weeks at most, mostly pictures.
    - No referral queue (nobody planning a wardrobe in six months cares about their place in line).
    - Interviews matter more than list size.

- **Riskiest assumption:** a carpenter can price a job from our pack without redrawing it. The landing page cannot test this.
  - **What we do:** Run 5 shop interviews inside the six weeks, using the sample sheets on the page (`#pack`, generated live from the kitchen). This is the `product.md` §9.1 pilot rule: 3 of 5 shops must say yes.

---

## 2. Who we sell to first

- **Idea:** Market to homeowners and carpenters at once.
  - **Verdict:** Homeowners first. Shops come in through them.
  - **Evidence:**
    - 91% of renovating homeowners hire at least one pro. Carpenters are hired by 25%, cabinetry specialists by 13%, designers and architects by 8% each (Houzz 2026, above). Most buyers have no designer to hand a picture to, so the carpenter is the person our pack is for.
    - No survey shows where small shops spend time online (`marketing-channels.md` §2.2), so cold outreach to shops would be a guess.
  - **What we do:**
    - The page defaults to the homeowner.
    - `?for=maker` switches the hero to the maker version ("Clients bring you AI pictures. Make them buildable.").
    - After signup, "Know a carpenter? Copy a link for them" gives a `?for=maker&ref=share` link. Signups with `ref=share` measure the shop channel for free.

- **Idea:** Start with kitchens, since they're the biggest job.
  - **Verdict:** Show kitchens, and lead content with wardrobes.
  - **Evidence:** 24% of Gen Z renovators did a closet, against 12-17% of other generations (Houzz 2026). A wardrobe is one wall, simpler to trust, and cheaper to commit to [J].
  - **What we do:**
    - Hero and demo use the kitchen, because it carries the most dimensions worth showing.
    - The first content batch (week 1) is wardrobes.

---

## 3. Positioning

- **Idea:** Sell it as an AI interior designer.
  - **Verdict:** No. That category is crowded, and ChatGPT already sits in it for free.
  - **Evidence:** All six AI room tools in `marketing-competition.md` §2a lead with a styled room photo and a style name, plus user counts (2.1M, 4M, 100M+). None leads with dimensions, a drawing or a maker.
  - **What we do:**
    - Category: **measured design for fitted furniture**.
    - "AI" never appears in a headline. It is how the product works, not what it promises.

- **Idea:** Lead with "ChatGPT makes the picture. We make it buildable."
  - **Verdict:** Keep it, with ChatGPT as the setup and our claim as the headline.
  - **Evidence:**
    - The research flagged two risks: the line lets a free tool speak first, and "buildable" can't be checked by a homeowner (`marketing-competition.md` §3d).
    - The hero answers the second risk by *showing* the drawing that makes the picture buildable.
    - It answers the first by making ChatGPT the small kicker and "We make it buildable." the H1.
  - **What we do:**
    - Ship it.
    - Run one A/B test once there are 500+ sessions: H1 "Show your carpenter exactly what you want." (the research's safest alternative) against the current line.

- **Idea:** Make fun of AI pictures to make our point.
  - **Verdict:** No. Show what comes *after* the picture.
  - **Evidence:**
    - Homeowners find ChatGPT useful ([Tom's Guide](https://www.tomsguide.com/ai/chatgpt/i-thought-ai-interior-design-was-a-gimmick-until-chatgpt-fixed-my-living-rooms-awkward-corner)). A Houzz user says it "seems to be even easier" than other tools ([Houzz](https://www.houzz.com/discussions/6565872/how-much-white-is-too-much)).
    - Designers see both faster visualisation and spatial errors ([Business of Home, Jan 2026](https://businessofhome.com/articles/is-chatgpt-influencing-your-client.html)).
  - **What we do:**
    - Tone: "your picture is a great start; here's the plan".
    - The page's "A picture can't answer these" section asks questions; it does not point out flaws. Our own render has no flaws to point at.

---

## 4. The message

- **Words to use** (from WoodWeb, Houzz and trade press; Reddit is still to do):
  - fitted, built-in, carpenter, joiner, to measure, fits.
  - For shops: price check, free design, shopped around ([WoodWeb](https://woodweb.com/knowledge_base/Whether_to_Give_Clients_your_Drawings.html), 2010 threads, old).
- **Words to avoid in headlines:** AI, parametric, spec, solver, "dream room", "redesign in seconds".
- **One line per buyer:**
  - Homeowner: "ChatGPT makes the picture. We make it buildable."
  - Maker: "Stop drawing for free." The research ranked this its best shop line, and it is the makers section's H2.
- **Every claim shows its proof on the same screen** (the reveal, the sample sheets, the sourced price anchors). "Coming" features carry a "coming" tag. This follows NN/g's trust factors: design quality, up-front disclosure, specific content, real links ([NN/g](https://nngroup.com/articles/trustworthy-design/)).

**Open task (week 1, 1 hour):** read r/Carpentry, r/HomeImprovement, r/InteriorDesign and r/kitchenremodel by hand. Collect 10 real phrases for how people describe explaining a piece to a carpenter. Swap any headline word that the buyers don't use.

---

## 5. Price (decided; placeholders until you confirm)

- **Idea:** Hide the price until launch.
  - **Verdict:** Show it. The price is the test.
  - **Evidence:**
    - Fitted-joinery brands hide prices behind quotes (Plykea, Reform). Semihandmade is the exception: pro drawings for **$349, credited to the purchase** ([semihandmade.com](https://www.semihandmade.com)). That is the Maker Pack pattern.
    - Shop software shows its price: Mozaik $125 / $225 / $325 a month ([Mozaik](https://www.mozaiksoftware.com/products)).
  - **What we do:**

    | Plan | Founding price | Cap | Price after | Anchor on the page |
    |---|---|---|---|---|
    | Maker Pack (homeowner) | **$79 once, per piece** | first 100 projects | $129 | shop design fees $200-350 ([WoodWeb, 2008-14](https://www.woodweb.com/knowledge_base/Whether_to_Charge_a_Design_Fee.html)); kitchen designer $1,500-7,500 ([Angi](https://www.angi.com/articles/how-much-should-kitchen-design-cost.htm)) |
    | Shop plan | **$39 a month** | first 50 shops, locked while they stay | $69 | "Cabinet CAD starts at $125 a month" (Mozaik) |

- **Round numbers, not $79.99.**
  - **Evidence:** Charm pricing has a small effect: g = 0.13 over 69 studies ([Troll et al., 2023](https://universaar.uni-saarland.de/bitstream/20.500.11880/37531/2/J%20Consum%20Psychol%20-%202023%20-%20Troll%20-%20A%20meta%e2%80%90analysis%20on%20the%20effects%20of%20just%e2%80%90below%20versus%20round%20prices.pdf)). A large 2022 replication failed ([PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9387778/)).
  - For a trust purchase a round figure reads honest [J].
- **No fake "was" prices.** The anchors are real alternatives with sources, never a list price we never charged (`marketing-competition.md` §5b).
- **Caps must be real.** Once the counter exists it must be true. Until then the page says "first 100" with no counter.
- **Your call:** confirm $79 / $129 and $39 / $69, and whether "locked while you stay" is a promise you will keep.

---

## 6. Name

- **Decision (Rane, 2026-12-19):** the name is **arci**. Rane owns **arci.com**. The mark (the tenon-joint shape) stays.
  - **Earlier working name:** Tenon. Reveal, Datum, Kerf and Scribe all collide in or next to our space (`marketing-competition.md` §6).
  - **Still open:** **no trademark registry was searched** for "arci". Run a USPTO search (class 9 and 42 for software) before spending on ads or print.
  - **What we do:** lowercase "arci" everywhere, the same as the wordmark. The share card and the sample sheets say ARCI.

---

## 7. Channels, in order

| # | Channel | For | Why (evidence) | How |
|---|---|---|---|---|
| 1 | **Pinterest** | Homeowner | 600M monthly users ([Statista](https://www.statista.com/statistics/463353/pinterest-users-worldwide)). Pinterest says before / in-progress / finished stages perform in DIY ([Pinterest](https://create.pinterest.com/blog/diy-content-ideas-examples/)) [V]. Pins keep getting found for months; a 6-9-month planner saves them | Searchable titles ("standard wardrobe depth and hanging height"). F1 stills, F3 cheat sheets |
| 2 | **Short video** (Reels, Shorts, TikTok) | Homeowner | Under 30 s gets clicks; 1-2 min gets saves (same Pinterest source) [V]. 44% of 18-44-year-old homeowners use social for design ideas ([Domino/SoFi](https://www.domino.com/content/social-media-home-decor/), year unknown) | F1 and F2 as 15-30 s screen recordings of the landing page itself |
| 3 | **Forums: Houzz Discussions, WoodWeb, Fine Homebuilding, r/Carpentry** | Both | Where the honest, sceptical talk is. Houzz already has an AI-render thread ([Houzz](https://www.houzz.com/discussions/6569863/the-hallucination-trap-ai-renderings)); WoodWeb shops discuss exactly our pain | **Answer questions with real numbers and sources. No links in posts.** Disclose the bias in the comment |
| 4 | **Build in public** (r/SideProject, Indie Hackers) | Founders, early adopters | The most welcoming place for self-promotion ([Indie Hackers](https://www.indiehackers.com/post/what-subreddits-have-you-found-that-actually-allow-and-encourage-self-promotion-864d4da1cd)) [secondary] | F4: one decision plus one real number a week |
| 5 | **Paid: Meta $150 + Pinterest $75** | Homeowner | Meta home-improvement CPC about $0.99; Pinterest $0.10-1.50 ([WordStream via Web Tonic](https://www.webtonic.io/blog/home-renovation-retail-meta-ads-statistics), [Tailwind](https://www.tailwindapp.com/blog/how-much-does-pinterest-advertising-cost)) [V]. About 300-450 clicks in total | Weeks 4-5 only, after organic posts exist. Don't touch settings for 3 days |
| — | **Google Ads: skip** | | Home-improvement CPC about $8.33 ([SEJ summary of WordStream 2026](https://www.searchenginejournal.com/what-are-good-google-ads-benchmarks/546995/)) [V], so $225 buys about 27 clicks | Revisit after launch for "fitted wardrobe drawings"-type searches |
| — | **Shops: no ads, no cold DMs** | | No data on where they look, and cold pitches burn the forums | The share link (`ref=share`), forum answers, and 5 interviews |

**Community rules (non-negotiable):**
- One account, under your real name.
- No sockpuppets, no asking friends to upvote, no copy-pasted posts.
- Ask the mods before any "feedback wanted" post.
- r/InteriorDesign reportedly bans unauthorised promotion permanently ([mod post via mirror](https://redlib.hackliberty.org/r/InteriorDesign/comments/1qn1k2m/a_deep_dive_into_our_ruleset)). Every rule here is second-hand, so read the live sidebar first (`marketing-channels.md` §3).

---

## 8. The content engine: the landing page is the studio

- **Idea:** Content takes a designer and a video editor.
  - **Verdict:** No. Every visual on the page is computed from measured numbers, so making a post means recording a screen.
  - **What we do:** five weekly formats from `marketing-channels.md` §4.2, each produced from what's already in `landing/`:

| # | Format | Made from | Time |
|---|---|---|---|
| F1 | **"Your picture, measured."** The photo, then the drag across to the plan, ending on the key number | Hero reveal (`#reveal`): record a 10 s vertical drag. New pieces: draw a design in `designs.json`, `make_images.py photo <key>` (about $0.04 an image), then re-measure | 2 h |
| F2 | **"Say it. Only that changes."** One plain sentence, then the 3D and the elevation update | The `#try` demo: click a sentence and record it | 1 h |
| F3 | **Standard sizes cheat sheet**, every number sourced | Static infographic. Sources in `product.md` §4 | 2 h |
| F4 | **Build-in-public log**: one decision, one number | Text plus a screenshot | 1 h |
| F5 | **"Could you quote from this?"** A carpenter reacts to the sample pack (with consent) | `#pack` sheets, opened full size and printed | needs a willing maker |

**Our signature is F1 (the reveal), not "red-pen the AI picture".**
- The research proposed red-penning AI pictures as the signature (`marketing-channels.md` §1.4).
- I changed it for three reasons:
  1. Red-penning needs someone else's flawed render, and posting other people's renders is off-limits (§4.3).
  2. It slides into mocking ChatGPT users.
  3. The reveal is ownable, positive, and the same image as the page, so ad → page is seamless.
- Keep red-pen as an occasional F1 variant, only on pictures you generated yourself and label.

**Rules for all content:**
- Picture first, words second.
- Every number has a source.
- "Render" labels on generated photos.
- No testimonials until real ones exist.

---

## 9. Six weeks, and the numbers that decide it

**Measurement setup (week 1):**
- Form endpoint plus one cookieless analytics script.
- UTM on every link: `utm_source` = pinterest, instagram, tiktok, houzz, woodweb, reddit, meta. `utm_campaign` = the format and piece, e.g. `f1-wardrobe`.
- The page already stores `utm_*`, `ref`, the referrer host, role and intent with each signup, and can beacon `price_click` (set `CONFIG.trackEndpoint` in `landing/main.js`).

| Week | Do | Check |
|---|---|---|
| **1** (Dec 21) | Settle every open item in §11. Domain, form tool, double opt-in, welcome email. Page live. 3× F1 (wardrobe), 2× F2, 1× F3. Read live community rules. Search YouTube/TikTok for an existing "AI picture vs built" series | One test signup flows end to end, from the phone, on mobile data |
| **2** | Soft launch: people you know, and answers in 2-3 forum threads (no links). F1 #1 on Reels/Shorts; 3 pins | Email rate by source. If warm traffic is under 5%, fix the headline before posting more |
| **3** | Welcome email asks: "Reply with the next piece you want built. I'd like 15 minutes to hear about the last one you did." Book 4-5 homeowner calls. F2, F1 #2. Ask a real quoting question on WoodWeb | At least 3 people agree to a call |
| **4** | 4-5 homeowner and 2-3 shop calls. **Start paid** (Meta $150, Pinterest $75; creatives = F1 and F2) | No price press after 100 clicks? Change the price framing, not the audience |
| **5** | Finish interviews (8-10 homeowners, 5 shops). End paid. Biweekly email | Do 3 of 5 shops say they could quote from the sheets? |
| **6** (Jan 25) | Write up: signups by source and role, price-press rate, cost per email, interview themes | **Decide on 2027-01-31** |

**Thresholds, set before any data** (proposed in `marketing-channels.md` §4.4, §6, §7; changing them after the data arrives defeats the point):

| Measure | Go | Rework | Stop / pivot |
|---|---|---|---|
| Confirmed emails | ≥ 150 | 50-150 | < 50 with healthy traffic |
| Visitor → email, cold paid | ≥ 6% of clicks | 2-6% | < 2% after 100+ clicks, both channels |
| Visitor → email, warm (forums, friends) | 15-30% | 5-15% | < 5% |
| Priced-button press, share of sessions | ≥ 3% cold, ≥ 8% warm | 0.5-3% cold | < 0.5% cold |
| Shops who could quote from the sheets | ≥ 3 of 5 | 1-2 of 5 (fix the pack) | 0 of 5 |
| Homeowners who describe the problem unprompted | ≥ 5 of 8-10 | 2-4 | ≤ 1 |

**How to read the results:**
- "Rework" means:
  - Signups are fine but price presses are low: test a lower price or the A/B headline.
  - Shops are cold: change the maker pitch.
- Before calling "no demand", rule out three other causes, in this order:
  1. Bad traffic: clicks vs page views, load time on a phone.
  2. An unclear message: the 5-second test, where a stranger says what the page sells.
  3. Price.
- With about 150 clicks per channel, a 10% true rate shows up anywhere from 6% to 14%. The numbers can separate "broken" from "working", not 8% from 12%.
- A good waitlist is not product-market fit. It means the message works (`product.md` §9).

---

## 10. Tools and costs

| Need | Pick [J] | Why | Cost |
|---|---|---|---|
| Form backend | **The page's own server** (`landing/main.py`, changed 2026-12-19) | Formspree's free tier stops at 50 signups a month, too few for a campaign ([Formspree](https://www.formspree.io/plans)). The server stores signups, priced-button presses and page loads by source in one SQLite file on a Railway volume. `/admin` shows the §9 numbers | The Railway service only |
| Email list | **MailerLite** (or Kit) | Kit's free tier has **no automated sequences**, and we need at least a welcome email ([Kit](https://kit.com/pricing)) | MailerLite free tier: 250 subscribers ([MailerLite](https://www.mailerlite.com/pricing)) |
| EU or UK audience | Brevo or Tally (EU-hosted per their pages) | Data location | Free to start |
| Double opt-in | **Not built in** (changed 2026-12-19) | The page's server stores signups as entered and sends no email. When you pick the email tool, decide whether its first message asks people to confirm | Count entered vs confirmed if you do |
| Analytics | **None added.** The server counts page loads by source, with no cookies, no IPs and no scripts | No consent banner needed, so nothing covers the hero. Reloads count as loads | Free |
| Ads | Meta $150 + Pinterest $75 | §7 | **$225 one-off** |

Every email needs a postal address and a working unsubscribe link: US CAN-SPAM ([FTC](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)). UK PECR, Canada's CASL and Australia's Spam Act were not researched, so look up yours.

---

## 11. Open decisions for you (only you can make these)

1. **Region: decided 2026-12-19, US first.** The page opens in inches and US dollars. Visitors can switch to cm with one toggle, and `?units=cm` in a link opens in cm (for a UK or EU test). Currency is one line in `main.js` `CONFIG`.
   - Still open: the copy says "wardrobe" and "fitted". US buyers say "closet" and "built-in" (`marketing-competition.md`).
   - Still open: which country *you* sell from. That decides payment providers (workplan WP-09).
2. **Prices and caps** (§5): confirm or change $79 / $129 and $39 / $69, and "locked while you stay".
3. **Name:** arci, decided (§6). A USPTO search is still to do.
4. **Data promise:** the form now says "We keep your email, your answers and the link that brought you, nothing else", and `privacy.html` lists exactly what the server stores. California's CalOPPA requires a posted privacy policy for any commercial site that collects email from California residents ([Cal. Bus. & Prof. Code §22575](https://law.justia.com/codes/california/code-bpc/division-8/chapter-22/section-22575/)). This is orientation, not legal advice.
5. **Contact and postal address.** The page and privacy policy use `hello@arci.com`, so make that inbox exist (forwarding is fine). CAN-SPAM needs a postal address in every email, not on the page.
6. **Founder note** (optional): one signed, true paragraph on why you're building this. It's the cheapest honest trust signal we have (`landing-design.md` §C).
7. **Going public: Rane's call, on Railway** (2026-12-19). Steps are in `landing/README.md`. The app stays private either way: the page links to nothing but itself, and the server serves only an allowlist of page files.

---

## 12. What we will not do

- Fake proof: user counts, logos, testimonials, "join 2,000 others".
- Take payment before the product can deliver.
- Claim a "coming" feature as shipped: cut list, AR, price range, mixed depths, corners.
- Post links where a community bans them, use sockpuppets, or DM-pitch.
- Use other people's renders or projects without permission.
- Launch the build swarm because the waitlist looks good. That decision waits for the 2027-01-31 numbers.
