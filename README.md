# Mohalla — the street is the first community

> A hyperlocal neighbourhood platform for six lanes in Kothrud, Pune — notices, events, a lending shelf and trusted help, run by residents.

**Status:** project spine / README-first. The site is not built yet; this document is the brief.
**Repo:** `temp6` · **Demo org:** Mohalla Collective (fictional) · **Pages:** 7

---

## 1. Concept

Most "community" websites are either society-management software, classifieds boards, or an NGO asking for money. Mohalla is none of those. It is a **public street noticeboard with a memory**: the place a lane puts a lost-dog note, lends a drill, announces a water cut, recommends a plumber, and organises a Sunday cleanup.

The site should feel like walking past the compound wall of a well-kept building — taped paper, stamped notices, handwriting, a chalkboard — translated into a fast, warm, mobile-first web experience.

**One-line pitch:** Your street already has everything. Start with hello.

## 2. Name & meaning

**Mohalla** (मोहल्ला) — a neighbourhood, quarter, or lane-level community. Chosen because it is intimate, everyday, and belongs to everyone on the street, not to an institution.

- Wordmark treatment: `MOHALLA` in a stamped serif, with a small marigold dot over the O.
- Secondary line: *Kothrud, Pune · since 2019*

## 3. Place & community

- **Place:** six adjoining lanes in Kothrud, Pune.
- **Scale:** ~1,200 households, 40 active volunteers, 260 notes shared, 6 lane captains.
- **Made of:** families, students, shopkeepers, retirees, pet owners, delivery workers who pass through daily.
- **Founded:** 2019, after a water tanker dispute turned into a WhatsApp group that actually worked.
- **Funding:** free to join, no ads, no paid listings; small annual chai-fund contribution.

## 4. Who it serves

Residents who want to borrow before buying, newcomers who know nobody, seniors who need a reliable number, and shopkeepers who want to be known as neighbours rather than vendors.

## 5. Positioning & principles

1. **Neighbours, not vendors.** The directory carries endorsements, not ads.
2. **Ask first.** Every page invites a small, concrete action — post, lend, join, show up.
3. **Low-tech friendly.** Works on a cheap phone, readable in sunlight, no login wall to read.
4. **Accountable.** Notes have names and lane numbers. Anonymity is the exception, not the default.

## 6. The seven pages

| # | Page | File | Job |
|---|---|---|---|
| 1 | Home | `index.html` | Explain the idea in one scroll; show what's happening this week |
| 2 | Noticeboard | `noticeboard.html` | Browse and filter pinned notes |
| 3 | Events | `events.html` | This week, recurring clubs, host one |
| 4 | Help Exchange | `help.html` | Ask for / offer help, explain the trust model |
| 5 | Local Directory | `directory.html` | Trusted shops and services, neighbour-endorsed |
| 6 | About | `about.html` | Story, values, lane captains, governance |
| 7 | Join | `join.html` | Membership form, code of conduct, volunteer roles |

### 6.1 Home — `index.html`

**Purpose:** make a stranger smile, then show proof the street is alive.

- **Hero:** headline, subline, two CTAs (*Post a note* / *See what's on*), a photo of a real Pune lane.
- **Live notice strip:** horizontally scrolling latest 4 notes with lane tags (marquee, pause on hover).
- **This week:** 3 event cards with day, time, lane, and a one-line invite.
- **Three pillars:** *Ask for what you need · Offer what you have · Know who's nearby* — each links to a page.
- **Lane numbers:** 1,200 households · 40 volunteers · 260 notes · 6 lanes (animated counters).
- **One voice:** full-width quote from a resident.
- **Closing CTA:** "Your lane is one hello away." → Join.

**Primary CTA:** Join your lane. **Secondary:** Post a note (demo).

### 6.2 Noticeboard — `noticeboard.html`

**Purpose:** the heart of the site — a believable, browsable board.

- **Filter chips:** All · Lost & Found · Lend & Borrow · Civic Alerts · Recommendations · Just Because.
- **Masonry board:** 9–12 notes styled as taped/tacked paper, each with lane number, author first name, relative time, category stamp.
- **Featured note:** a large pinned card (e.g. "Mochi the beagle, found in 40 minutes").
- **How posting works:** 3 steps, one line each.
- **CTA:** Post a note (opens a demo modal — no data sent).

**Micro-copy ideas:** "Borrowed: one drill. Returned: one drill and two samosas." · "Water cut in lane 4, 10am–2pm. Tanker arranged."

### 6.3 Events — `events.html`

**Purpose:** turn a board into a calendar of small, low-pressure gatherings.

- **This week:** 3–4 cards (morning walk, chess under the peepal, terrace gardening, Sunday cleanup).
- **Recurring clubs:** 4 compact cards with day/time and "just show up" note.
- **Past highlights:** photo strip with captions.
- **Host an event:** 3-step explainer + demo form.
- **CTA:** Put your event on the board.

### 6.4 Help Exchange — `help.html`

**Purpose:** make asking for help normal.

- **Two columns:** *Needs* and *Offers*, 4 cards each ("Need: a ladder for 2 hours, lane 3" / "Offer: can teach Class 10 maths, weekends").
- **How it works:** Ask → Match → Return the favour (time-bank explainer, no money).
- **Trust rules:** real names, lane numbers, no cash deals, report a problem.
- **FAQ:** Is it free? What if something breaks? Can I offer a service for money? (No.)
- **CTA:** Post a need / an offer (demo).

### 6.5 Local Directory — `directory.html`

**Purpose:** a neighbour's little black book.

- **Category chips:** Food · Repairs · Health · Tuition · Home help · Pets.
- **Listing cards:** name, lane, what they do, 2–3 neighbour endorsements, "known to 14 neighbours".
- **Editorial note:** *Nobody pays to be here.*
- **Recommend someone:** demo form.
- **CTA:** Add a trusted name.

### 6.6 About — `about.html`

**Purpose:** earn trust with a real story and visible governance.

- **Story:** the tanker dispute → WhatsApp group → collective, in 3 beats.
- **Values:** 4 short cards (Show up · Share · Keep it local · Say it kindly).
- **Lane captains:** 6 small profile cards (name, lane, what they handle).
- **Governance:** how decisions are made, how money is handled, monthly open meeting.
- **Timeline:** 2019 → 2026, 5 milestones.
- **FAQ:** 5 questions (Is it a WhatsApp group? Who owns it? What data is public? How are disputes handled? Can I start one in my lane?).

### 6.7 Join — `join.html`

**Purpose:** one clear, friendly conversion page.

- **What you get:** 4 bullets (the board, the shelf, the calendar, the directory).
- **Membership form (demo):** name, lane, email/phone, what you can offer.
- **Code of conduct:** 4 short rules, written like a neighbour, not a lawyer.
- **Volunteer roles:** lane captain, note moderator, event host, directory keeper.
- **Contact block:** a real-feeling email and a chai meetup time.

## 7. Content spine (copy deck)

**Hero**
- H1: *Your street already has everything. Start with hello.*
- Sub: *Mohalla is the noticeboard, lending shelf and helping hand for six lanes in Kothrud, Pune.*
- CTAs: *Join your lane* · *See what's on*

**Stats:** 1,200 households · 40 volunteers · 260 notes shared · 6 lanes

**Pillars:** Ask for what you need · Offer what you have · Know who's nearby

**Testimonials**
- "I borrowed a drill and made a friend." — Rohan, lane 3
- "The lost-dog post found Mochi in 40 minutes." — Asha, lane 5
- "I've lived here 11 years. This is the first time I knew my neighbours' names." — Meera, lane 1

**FAQ themes:** free? who can join? what's public? disputes? is this just WhatsApp?

## 8. Design direction

**Feeling:** civic, warm, handmade, trustworthy. A well-kept noticeboard, not a startup dashboard.

| Token | Hex | Use |
|---|---|---|
| Ink blue | `#1F3A5F` | Headlines, nav, primary text |
| Marigold | `#E9A23B` | Accents, highlights, stamps |
| Paper | `#F6F1E7` | Page background |
| Chalk | `#FFFFFF` | Cards |
| Stamp red | `#C44536` | Alerts, featured note, small marks |
| Graphite | `#2B2B2B` | Body text |

- **Type:** Fraunces (display, slightly soft serif) + Inter (UI/body). Headlines can use italic for emphasis.
- **Layout:** masonry noticeboard, 12-column base, generous margins, cards with visible tape strips and slight rotations (−2° to +2°).
- **Motifs:** rubber-stamp category labels, dashed lane lines, handwritten annotations, graph-paper section backgrounds.
- **Imagery:** real Pune lanes, noticeboards, doorways, chai, hands exchanging objects. Warm grade, slight grain.

## 9. Motion signature

1. **Pin-drop cards** — notes settle into place with a tiny rotate + scale on load (60–120ms stagger, once).
2. **Tape peel** — hover lifts a card 4px and straightens its rotation.
3. **Live notice ticker** — slow marquee of latest notes; pauses on hover/focus.
4. **Filter flip** — chips snap, cards fade/slide 8px, no layout jump.

All motion respects `prefers-reduced-motion`, runs on transform/opacity only, and stays under 400ms.

## 10. Image shot list

- Pune lane at golden hour, scooters, balconies, rangoli.
- Close-up of a real community noticeboard with layered paper.
- Hands taping a note to a wall.
- A drill / ladder being handed over a gate.
- Morning walkers under a peepal tree.
- Small shopfront with owner in the doorway.
- Chai glasses on a parapet, four people talking.

## 11. Build notes

- Static HTML/CSS/JS, shared `styles.css` + `main.js`, no framework, no build step.
- Mobile-first; test at 360px, 768px, 1280px.
- Accessibility: semantic landmarks, visible focus, 4.5:1 contrast, keyboard-operable filters and modal, alt text on every image.
- SEO: descriptive titles, meta descriptions, Open Graph image, JSON-LD `Organization` + `Event`.
- Performance: system-font fallback, lazy-load below-fold images, no animation on first paint, target < 150KB CSS+JS.

## 12. Demo notice

This is a **design demo**. Mohalla Collective is fictional. Forms do not submit, no payments are processed, and no personal data is collected or stored. Names, quotes and statistics are illustrative.

## 13. Build order

1. Tokens + type + shared layout (`styles.css`)
2. Home (hero, ticker, pillars, stats)
3. Noticeboard (cards + filters)
4. Events + Help Exchange
5. Directory
6. About + Join
7. Motion pass, responsive pass, a11y pass, meta/OG
