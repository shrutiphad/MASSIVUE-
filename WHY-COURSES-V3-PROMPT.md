# Why MASSIVUE + Explore courses, version 3 (23 Dec 2026, final-1)

**Already built.** If the files below match this spec, do not redesign anything. Do only section 0.

## 0. Run this
1. Read this file. Load skills: `responsive-split`, `mobile-check`, `massivue-website-strategist`, `massivue-copy`.
2. Run `npm run build` once.
3. Open `/why-massivue` and `/courses` at 1440 and 390 only. Compare with sections 3 and 4. Fix only what is broken (max 2 fixes).
4. Do not touch `app/page.js`, `app/academy/*` or any `.v13-`, `.gap-`, `.call-` style.
5. Commit everything as `final-1: why massivue and explore courses v3` and push to `final-1`.

| File | Holds |
|---|---|
| `app/why-massivue/page.js` | Order and headings |
| `components/v13/why/WhyParts.tsx` | All parts and their motion |
| `app/why-massivue/why.css` | Styles for this page only |
| `app/courses/Catalogue.js` | Sentence, path, search, email box |
| `app/courses/courses.css` | Styles for this page only |
| `lib/paths.js` | 10 fields, 4 courses each; 3 stages |
| `public/img/logos/` | 11 logos |

## 1. Rules
- Every section has its own form. **Never a row of equal cards.**
- The team's notes on why AI programmes fail are context for the copy. Never print them as a list.
- One idea per section, one main thing on screen.
- Cards are only as big as their content. One lead card may be bigger; the rest stay small.
- Laptop (≥960px) and phone (≤959px) are separate blocks in each CSS file.
- Gold (`#D9A94E`, `#F3D998`) is used only for awards and the education partner dots.

## 2. Copy guardrails
| Do | Never |
|---|---|
| "Partners and platforms we work with" | "Our clients" above the logos |
| "The experience our consultants bring" for 30+ transformations | "Since 2020" next to 30+ (it is combined experience) |
| "Figures from MASSIVUE case studies, shown without client names" | Naming a client next to a result |
| Say what we do | "Better than" other companies; the 2x / 3x / 5x participant figures |

## 3. Why MASSIVUE (updated 23 Dec, second round)
Order: Hero (paper) → Logos (white) → Awards + education partners (navy) → Results (white) → The idea in three scenes (navy) → Three doors (paper) → footer.
Headings on light sections are blue (`#1D4F7A`, second line `#4C97CC`), not near-black. No "Book a call" in the hero.

### 3.1 Hero: two things only
| Line | Copy | Laptop | Phone |
|---|---|---|---|
| Promise | "We teach what we do *for clients.*" First part blue `#1F6FA8`, "for clients." italic light blue `#4C97CC` | One line, up to 5.2rem | Two lines, up to 2.75rem |
| Who we are | "MASSIVUE is an **award-winning AI** and **sustainability** consulting firm, founded in **Singapore** in 2020." Grey `#54677B`, key words blue | Up to 1.65rem, two lines | About 18px, three lines |

- Enters once: first part, "for clients.", then the sentence (0.9s each, 0.22s apart).
- The hero leaves room so the logos always sit on the first screen.
- Never make the MASSIVUE sentence as big as the promise. Never go back to a four-line bold hero.

### 3.2 Logos: "Partners and platforms we work with"
Two rows moving in opposite directions, 60s laptop, 44s phone. Edges fade. Pauses on hover.

### 3.3 Awards: "Don't take our word for it."
- One wide lead plaque (Singapore Business Awards 2026) and three small ones. All fit one screen.
- Gold laurel grows leaf by leaf, star pops, one shine crosses each plaque, one after another.
- Laptop: heading left, plaques right. Phone: lead plaque, then three slim rows (44px laurel).
- Below: education partners as a moving line, 2.3rem laptop, 1.45rem phone.

### 3.4 Results: "30+ transformations across 8 industries."
One plain sentence each, with a small icon and a bar. **No giant numbers.**
| Sentence | Bar ends at |
|---|---|
| A global bank **cut its deployment time by 60%.** | 40% |
| An oil and gas company **cut its cycle time by 20%.** | 80% |
| A telecom company **cut its carbon emissions by 30%.** | 70% |
| A manufacturer **cut its operational waste by 35%.** | 65% |

- The bar starts full (before) and shrinks to where they are now, 1.5s. The part they removed stays striped, with "60% less" on it (label hidden under 375px).
- Helper line: "The full bar is where they started. Blue is where they are now."
- All four are reductions on massivue.com/case-studies. Only add a result here if it is also a reduction.

### 3.5 The idea in three scenes
The section holds still (270vh laptop, 250svh phone). The scroll picks the scene; the scene then plays on its own.
| Scene | Words | Drawing |
|---|---|---|
| 1 | New AI tools arrive fast. / People, habits and ways of working take longer. | A white "AI tools" line shoots up; a blue "People" line lags. The gap is shaded |
| 2 | So that is where we start: / people first, safe use from day one, real work at the end. | The blue line rises to meet it. Three points pop up on it: People, Safe use, Real work |
| 3 | The Academy is how that know-how / reaches more people. | One white dot spreads into 90 people. Under the words: "5,000+ professionals trained so far, rated 4.8 out of 5." |

- Changes at 30% and 66% of the scroll. Lines move 1.3s, words 0.9s, all `cubic-bezier(.16,1,.3,1)`. Scrolling back plays it in reverse.
- Laptop: words left, drawing right. Phone: words on top, drawing below. Three small bars show progress.
- One SVG, no library.

### 3.6 Three doors: "Where would you like to start?"
I want to learn → `/courses` · I lead a team → `/academy/enterprises` · I work at a university → `/academy/universities`.
Slim rows with thin lines (1.9rem laptop, 20px phone). On hover or tap the row fills navy. Then "Not sure yet? Book a call".

## 4. Explore courses (SUPERSEDED, 28 Dec)
**Replaced by `EXPLORE-COURSES-V4-PROMPT.md`.** Kept below only as history; do not build from it.

Idea: visitors do not want 32 courses. They want the right one.

### 4.1 One sentence
"I work in **HR** and I'm **new to AI**."
- Both blue phrases open the device's own picker (real `<select>` on top of the text).
- Fields: HR, finance, banking, sales or marketing, operations, project delivery, consulting, product or tech, sustainability, student ("I'm a student").
- Stages: new to AI (start at course 1), using AI already (2), ready to go deeper (3).

### 4.2 The path
- Four real courses, easiest first, open without an email.
- The one to start with is large and navy, with description, minutes, certification and "View course". The others stay small.
- Laptop: four columns, the start one 1.75x wider and taller. Phone: a vertical line; earlier courses shrink to one thin row so "Start here" stays high.
- Changing the field: cards rise one after another (90ms apart).
- These paths are our suggestion. Harsh or Sandeep should confirm the order in `lib/paths.js`.

### 4.3 Something specific
- Search, subject and pathway. Results are rows, not cards.
- Without an email: the best 4 are open, the rest blurred behind the email box.
- Before any search: the box says "28 more courses", because 4 are already open above.
- After the email: all 32, grouped by pathway.

## 5. Access and speed
- Reduced motion: nothing moves, all proofs and words are visible, plaques stand under each other.
- No JavaScript: both pages stay readable.
- Only transform, opacity, filter and colour are animated. No new library.

## 6. Checks (all passed on 23 Dec)
1440×900, 1280×680, 1000×700, 430×932, 390×664, 375×553, 320×568: no sideways scroll, logos on the first screen, sentence and path update, search shows 4, email opens 32.
Still open: a real iPhone, and connecting the email box to HubSpot or a sheet (today it saves nowhere).
