# Prompt for Claude Code: build "final-1"

Paste everything below the line into Claude Code in VS Code (opened in `Documents/Massivue codebase`).

---

You are working on the MASSIVUE Academy website in this repo. Read `CLAUDE.md` first and follow it exactly: mobile first, no small label text above headings, no purple, never "campus", follow the copy guardrails. Load the `massivue-copy` skill before changing any text. Load the `mobile-check` skill before saying anything is done. Load the `ship-version` skill for the deploy.

This brief comes from four meetings: Thursday 17 Dec (2-hour strategy call with Sandeep, plus two calls with Sahil) and Friday 18 Dec (website review with Sandeep, Harsh and Ahemad). Do every item below. Do not ask me questions unless a step is blocked.

## 0. Branch setup

| Step | Action |
|---|---|
| 1 | `git status`. If there are uncommitted changes, stop and tell me |
| 2 | Find which branch the live site `massivue-academy-final.vercel.app` is built from (most likely `v13`, the current branch). Base the work on that branch |
| 3 | `git checkout -b final-1` from it. Never change old branches |
| 4 | `npm install`, then `npm run dev` |

## 1. One source for all numbers (Sandeep: "change it in one place, it changes everywhere")

| Step | Action |
|---|---|
| 1 | In `lib/site.js`, add `export const NUM = { trained: "5,000+", courses: 32, certifications: 14, awards: 3 }` and `export const STATS = [...]` built from `NUM` |
| 2 | `lib/home.ts` STATS → import from `lib/site.js` instead of hard-coding |
| 3 | Replace every hard-coded "32" with `NUM.courses`: `components/ui.js` (gate title, BrowseBtn label and default), `components/Sections.js`, `components/v13/Themes.tsx`, `app/courses/Catalogue.js` (h1 + button), `app/courses/page.js` metadata, `app/why-massivue/page.js` |
| 4 | Same for 5,000+, 14 and 3 everywhere they appear (`grep -rn "5,000\|14 cert\|\b14\b\|\b3\b industry"`) |
| 5 | Test: change `courses` to 30 locally, check that every page shows 30, then set it back to 32 |

## 2. Main page (`app/page.js` and `components/v13/*`)

Sandeep said the main page is close. Only these changes:

| Where | Now | Change to |
|---|---|---|
| Hero | "AI is reshaping how work gets done. / We train you to do it better." | Keep |
| Hero sub-line | "Short courses, real projects, verified badges." | Keep |
| Course → certification flow (`CourseFlow.tsx`, home set) | Each step has a title, a line and a grey detail line ("About 80 minutes per course" etc.) | **Remove the grey detail line** (`.v13-step-detail`) for the home set. Keep only the title and one line |
| Same flow, visual | Badge stack shows only at the last step | Step 3 "Verified badge": show **one badge** icon. Step 4 "Certification": show **three small badges** that merge into one certification seal with a **tick**, animated as the step becomes active. Use the existing `.v13-stack` as the base. Green `#2F8559` tick, navy badges. Must fit at 320 px |
| Browse button (`Themes.tsx`) | "Browse all 32 micro-credentials?" | Remove the "?". Label: `Browse all ${NUM.courses} micro-credentials` |
| Browse button effect | Light pulse | Make it pop more: a soft glow ring that pulses every ~2.5 s, an arrow that nudges right on hover, and a small lift on hover. Respect `prefers-reduced-motion` |
| Levels heading (`Levels.tsx`) | "Four levels, from everyday use to leading AI." | **"A learning path for everyone, / wherever you are in your career."** (2nd line in the `.soft` italic) |
| Levels sub-line (new, one line under heading) | — | "Whether you are new to AI, a practitioner, a specialist or a leader, there is a course for you." |
| Level cards (`lib/home.ts` LEVELS) | Associate / Practitioner / Specialist / Enterprise Leader + lines | Keep names (they match the certifications). Lines: Associate "Use AI in everyday work, faster and safely." · Practitioner "Build AI into real workflows and projects." · Specialist "Go deep in one field, such as HR, banking, ESG risk or net zero." · Enterprise Leader "Lead AI strategy and governance across your organisation." |
| Org section heading | "With organisations" | **"Training for organisations"** |
| University card title | "Universities & colleges" | **"Universities & institutions"** |
| University card line | "Upskill your faculty. Give your students real industry projects." | **"Upskill your faculty. Give your students exposure to industry AI courses."** (Sandeep: "exposure" is the right word; never "real industry projects" or "hands-on") |
| Enterprise card | "Upskill your teams to do the work better and faster." | Keep |
| FAQ: "Can my company or university arrange training?" | — | "Can my company or institution arrange training?" Answer: "Yes. We run programmes for enterprise teams and for universities and institutions. Book a call and we will look at what fits." |
| FAQ: course definition | "…teaches one skill in about 80 minutes" | Keep (the FAQ can hold detail) |
| Footer (`components/Footer.js`) | "For teams" | **"For enterprises"**. Also "For universities" → "For universities & institutions" if it fits on one line at 320 px, else keep "For universities" |
| Scroll animations | Harsh and Ahemad saw issues on phones | Test every scroll animation (CourseFlow, Levels trail, Themes, Stats) at 375 px in a real mobile viewport. If something janks, overlaps or hides content, simplify it on mobile (fade-up only) |

## 3. Enterprise page (`app/academy/enterprises/page.js`, `components/v13/ent/*`, `lib/enterprise.ts`)

Sandeep's main point: **"Your teams have AI tools" is the wrong first statement** (some teams don't have tools). The biggest line must say directly what we do, like the main page does. AI must be visible.

### 3a. Hero (`RotatingHero.tsx`)

| Part | Now | Change to |
|---|---|---|
| Line 1 (big, navy) | "Your teams have AI tools." | **"Get your teams working better and faster with AI."** |
| Line 2 (italic, rotating word) | "Make them work better and faster across [sales]." | **"Role-based AI training for [sales.]"** cycling: sales · finance · HR · operations · leadership |
| Rotating word style | Same colour as the line, flat (Sandeep: "too monochrome, doesn't pop") | Give each word its own accent colour in order: blue `#1F6FA8`, green `#2F8559`, amber `#C2811F`, coral `#D65A3A`, deep navy `#16324D`. Make the word slightly bolder, and add a thin underline in the same colour that draws in left to right as each word lands. Interval 2600 ms. With reduced motion: no slide, just swap |
| Hierarchy (Sahil) | — | Line 1 must stay the biggest thing. Line 2 smaller than line 1. Nothing else animates in the hero |
| Screen-reader text | Old sentence | "Get your teams working better and faster with AI. Role-based AI training for sales, finance, HR, operations and leadership." |
| Sub-line | "Upskill every department with real-world AI workflows and certified training." | **"Domain-specific AI workflows and certified courses, built around the work each team already does."** |
| CTA | "Take your team's free AI fluency test" | Keep |
| Back link | None | Add a small "← MASSIVUE Academy" link above the h1 that goes to `/` (Sahil: sub-pages must show their parent). Use the existing `Crumb` from `components/Sections.js` if it fits the style |

Mobile: line 1 must not break into more than 3 lines at 320 px. The rotating slot must not cause layout shift or sideways scroll.

### 3b. "How we train your teams" (`Offer.tsx`)

Sandeep: the three points are right, the cards are boring. Keep the stats row above.

| Card | Title (keep) | Add one line under | Icon (lucide) |
|---|---|---|---|
| 1 | Courses by role and level | "Self-paced micro-credentials, each with a capstone on your team's own work." | BookOpen |
| 2 | Live workshops and masterclasses | "Hands-on sessions on the AI tools your teams already use." | Presentation |
| 3 | Advisory for leaders | "Help department heads decide where AI fits and how to roll it out." | Compass |

Design: icon in a soft tinted circle (blue, green, amber tints, one per card), white card, 1 px border, hover lift. Stagger-in animation as on the main page. One column on mobile, three on desktop.

### 3c. "Start with one team. Expand when it works." (`CourseFlow` with `set="ent"`)

Sandeep: the approach is right, the wording needs work. Use the same pattern and animation as the main page flow, **without** the grey detail line (same rule as main page).

| Step | Title | Line |
|---|---|---|
| 1 | Diagnose | "A free AI fluency check on one team." |
| 2 | Pilot | "Ten people, one workflow, trained on your own tools." |
| 3 | Measure | "Time and quality, before and after." |
| 4 | Expand | "Team by team, with advisory for leaders." |

Update `ENT_STEPS` in `lib/enterprise.ts`. Keep the detail strings out of the UI.

### 3d. Replace the "Most teams already have AI…" section (`GapLine.tsx`)

Sandeep wasn't sure about this section, and it repeats the hero. **Remove `GapLine` from the page** (keep the file). In its place, add a new section, `components/v13/ent/Departments.tsx`:

- Heading: **"AI in the work each team already does."**
- Four cards, one per department, colours matching the hero words:

| Card | Title | Line |
|---|---|---|
| 1 | Sales | "Research accounts and draft outreach in less time." |
| 2 | Finance | "Summarise reports and check figures faster." |
| 3 | HR | "Draft policies, job posts and onboarding material." |
| 4 | Operations | "Document processes and turn updates into clear reports." |

- Under the cards, one line: "Trained on the tools you already use: Microsoft Copilot, ChatGPT Enterprise, Claude, Gemini and your approved internal tools." (plain text, no logos)
- Then the Browse button (same pop effect as the main page).
- Mobile: 1 column at 320–390 px, 2×2 from 430 px up, 4 across on desktop. Slide-in from the left on scroll (Sahil asked for this on "who is it for"), fade-only on mobile if it janks.
- No outcome promises: "in less time" / "faster" are fine; no percentages.

### 3e. Levels on the enterprise page

Use the same `Levels` component. Add a `heading` prop so the enterprise page shows: **"A learning path for every role, / from new joiners to leaders."** Main page keeps its own heading (section 2).

### 3f. Call block and rest

| Part | Now | Change to |
|---|---|---|
| Call heading | "Let's look at one team and one workflow at a time." | **"Let's start with one team / and one workflow."** (2nd line italic) |
| Call button | Book a call | Keep (Calendly, `CAL + "enterprise"`) |
| FAQ | 5 questions | Keep all |
| Newsletter | Keep | Keep |
| Metadata title | "AI training for teams" | "AI training for enterprise teams \| MASSIVUE Academy" |

Final enterprise order: Hero → Stats + How we train → Start with one team → Departments (+ Browse) → Learning path → Call → FAQ + newsletter.

## 4. University page: rebuild in the V13 style (`app/academy/universities/page.js`)

This page is still the old V8 layout. Rebuild it to match the enterprise page's look and components. Remove `Proof` (it shows "0+ / 0 / 0 / 0" before the script runs) and use the same stats row as the enterprise page (`CountUp`, which renders the real value first).

Rules: never "campus", "classroom", "placement", "job-ready" or "industry-ready". Never "real industry projects" or "hands-on projects" for students; the word is **exposure**. Faculty sessions are general AI, **not** "in the subjects they already teach". Never imply replacing faculty.

### 4a. Hero

| Part | Text |
|---|---|
| Back link | "← MASSIVUE Academy" |
| Line 1 (big, navy) | **"Bring industry-led AI expertise"** |
| Line 2 (italic, blue `.l2`) | **"to your institution."** |
| Sub-line | **"Upskill your faculty and give your students exposure to industry AI courses."** |
| CTA | "Take the free AI fluency test" (keep `TEST`) |

### 4b. Stats row

Same component as enterprise (`STATS` from `lib/site.js`).

### 4c. Three ways to work with us (replaces "Two groups. One partner." tabs)

Sandeep (Thursday): three doors: faculty, students, curriculum. Show them as **three cards**, not tabs, so all three are visible at once.

- Heading: **"Three ways to work with us"**

| Card | Title | Line | Formats (short list, max 4) |
|---|---|---|---|
| 1 (blue) | Upskill your faculty | "Live sessions that help faculty use AI well in teaching, research and everyday work." | Monthly masterclass series · Department sprint · Multi-day bootcamp · Train-the-trainer |
| 2 (green) | Upskill your students | "Industry-led AI courses that give students exposure to how AI is used at work." | Course access for a batch · Masterclasses alongside your programme · Short bootcamp · Credit course, where your rules allow |
| 3 (amber) | Refresh your curriculum | "Add industry AI tracks to your programmes without building them from scratch." | Co-branded tracks · Licence under your brand · Referral |

Remove "pre-placement sprint" (implies placements). Remove "Each of our courses ends with a hands-on project from real industry work".

Mobile: stacked; the format list can be a short bullet list inside each card. Same tinted-icon style as enterprise "How we train" (icons: GraduationCap, Users, BookMarked).

### 4d. Why institutions work with us (restyle the "Industry moves faster than a syllabus" block)

- Heading: **"Industry moves faster / than a syllabus."** (keep, 2nd line italic)
- Three short cards, new look matching 3b:

| Title | Line |
|---|---|
| AI tools change every term | "Course approvals take much longer." |
| Faculty have little time | "Experts in their subject, with little time to learn new tools." |
| Employers look for applied skill | "They want to see AI used on real problems, not only theory." |

### 4e. Start with one department (use `CourseFlow` with a new `set="uni"`)

Add `UNI_STEPS` in a new `lib/university.ts`. Same animation as main and enterprise. No grey detail line.

| Step | Title | Line | Icon |
|---|---|---|---|
| 1 | Check | "A free AI fluency check with one department." | ScanSearch |
| 2 | Pilot | "Faculty sessions, a student batch, or both." | Users |
| 3 | Review | "Results reviewed at 30 and 60 days." | Gauge |
| 4 | Expand | "More departments, more batches, co-branded tracks." | Building2 |

Heading: **"Start with one department. / Expand when it works."**

Then the Browse button (same pop effect).

### 4f. Learning path

`Levels` with heading **"A learning path for faculty and students, / from first steps to leading AI."**

### 4g. Call, FAQ, newsletter

| Part | Text |
|---|---|
| Call block | Use the enterprise `ent-call` style. Heading **"Let's look at one department / and what a first pilot could be."** Button "Book a call" → `CAL + "university"` |
| FAQ heading | "FAQ" (same as other pages) |
| FAQ: "Which subjects does this work for?" | New answer: "Any. We teach AI in general, so every department can join. Most interest comes from computing, commerce, management and science." |
| Other FAQs | Keep |
| Newsletter | Keep text |
| Metadata title | "AI upskilling for universities and institutions \| MASSIVUE Academy" |
| Metadata description | "Industry-led AI upskilling for universities and institutions: faculty sessions, industry AI courses for students, and tracks for your curriculum." |

Final university order: Hero → Stats → Three ways → Industry moves faster → Start with one department (+ Browse) → Learning path → Call → FAQ + newsletter.

## 5. Why MASSIVUE page (`app/why-massivue/page.js`)

Sandeep agreed the cards "don't do justice". Restyle the cards in the same look as section 3b (tinted icon circle, white card, border, hover lift, stagger-in). Numbers come from `NUM`. Do not change the copy unless it breaks the guardrails.

## 6. Checks before deploy

| Check | How |
|---|---|
| Build | `npm run build`, zero errors |
| Banned words | `grep -rni "campus\|classroom\|placement\|job-ready\|industry-ready\|real industry projects\|guarantee\|78%\|purple" app components lib` → nothing on the public pages |
| "?" | No stray "?" on buttons |
| Numbers | Change `NUM.courses` to 30, check all pages show 30, set it back |
| Mobile | Run the `mobile-check` skill: every page at 320, 375, 390, 430 px, no sideways scroll, no cut-off text, hero line 1 is the biggest text |
| Animations | Scroll every page at 375 px. Nothing overlaps, nothing stays invisible, no jank. Reduced motion shows everything |
| Links | Book a call → Calendly, AI test → massivue.com/assessment, Browse → email gate → /courses, back links → / |
| Hierarchy | On each hero, the headline is the biggest thing and the CTA is the only highlight |

## 7. Commit and deploy as "final-1"

| Step | Action |
|---|---|
| 1 | Commit on `final-1`: "final-1: enterprise hero + departments, university rebuild, learning path, numbers in one file, badge visual, browse button, footer" |
| 2 | `git push -u origin final-1` (ask me before pushing) |
| 3 | Deploy to a **new** Vercel project named `massivue-academy-final-1`, so the URL is `massivue-academy-final-1.vercel.app`. Do not overwrite `massivue-academy-final` |
| 4 | Open the live URL on a 375 px viewport and check the three pages once more |
| 5 | Reply to me with: the live link, a table of what changed per page, and anything you could not do |
