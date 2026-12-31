> Old brief, kept for history. How the test works now: README.md

# Build the MASSIVUE AI fluency test

> **Changed on 29 Dec (version 2). Where this box and the text below differ, this box wins.**
> | Part | Now |
> |---|---|
> | Details | Name and email only. The role is saved as the designation |
> | Questions | A tap on an answer moves on by itself. Keyboard users and the last question use the button |
> | Scores | Never show "/8" or "/40". One score out of 100, and words for each area: Strong, Getting there, Work on this |
> | Result | AI type, the bloom (five petals, one per area), what you do well, what could trip you up, five skills, four-week plan, courses, share picture |
> | Removed | "Answers worth another look", the radar chart |
> | Files | Types, risks and plan: `lib/profile.js`. Bloom: `components/Bloom.js`. Share picture: `lib/share.js`. Result styles: `app/result.css` |
> | Questions (31 Dec) | 139 in total. 8 of 10 are for the role and 2 for the stream or field; field questions differ for people who do the work and people who lead it. Every answer is mixed. Every question has a `why`, shown on the result |
> | Scoring (31 Dec) | 0, 1, 5 or 10 points an answer, total out of 100. `npm run check` fails if guessing ever averages 35 or more |
> | Leads (31 Dec) | HubSpot form through `HUBSPOT_FORM_ID` in Vercel. Form fields: email, firstname, lastname, jobtitle, message |
> | Book a call (31 Dec) | MASSIVUE's HubSpot booking page |
> | Going live | Branch `assessment-live` holds only this folder and is what Vercel builds |

Build a small, separate website in this folder (`assessment/`). A visitor picks a role, gets 10 questions written for that role, and sees a result that tells them where they stand in AI, what to fix first and which courses fit.

Before you start, read `../CLAUDE.md` and load these skills: `massivue-website-strategist`, `massivue-copy`, `responsive-split`, `mobile-check`.

Work in one go. Don't stop to ask me about design choices; this file decides them. Only stop if you need a login. Build once, check once, then fix what the check finds.

---

## 1. What is already in this folder

| File | What it is | Rule |
|---|---|---|
| `AI fluency questions - for review.docx` | The approved draft of all questions, scores and courses | Reference only. Don't parse it again |
| `lib/content.json` | Everything from that file as data: 10 roles, 8 student streams, 11 work fields, all questions, answers and scores, levels, advice, courses with links | **Never change or rewrite a question, answer or score** |
| `lib/engine.js` | Picks the 10 questions, mixes the answers, scores, chooses the advice and three courses | Use it as it is. No scoring logic in the pages |
| `scripts/check.mjs` | Tests every role and field | Must print "All good" |

What `engine.js` gives you:

| Function | Use |
|---|---|
| `ROLES`, `roleOf(key)` | The role buttons: `name`, `hint`, `group`, `journey`, `ask` |
| `ownList(role)` | Streams (students), fields (employee, senior, team leader, head of department) or `null` |
| `questionsFor(role, own)` | The 10 questions, two for each of the five areas |
| `mixAnswers(questions)` | Call once when the test starts, keep the result in state |
| `getResult({ role, own, questions, answers })` | `total`, `level`, `areas`, `lowest`, `strongAll`, `review`, `courses`, `certification`, `journey`. `answers` is `{ questionId: score }` |

---

## 2. Set-up

| Item | Do this |
|---|---|
| Framework | Its own Next.js app in this folder, same versions as `../package.json` (Next 15.5, React 19, framer-motion, lucide-react). `"type": "module"`, scripts `dev`, `build`, `start`, `check` (`node scripts/check.mjs`) |
| Separate from the Academy site | Add `"assessment"` to `exclude` in `../tsconfig.json`. Change nothing else outside this folder |
| Files | `app/layout.js`, `app/page.js`, `app/test.css`, `app/api/lead/route.js`, `components/` (one file per screen, one for the radar chart) |
| Look | Copy the colours, Inter + Fraunces fonts, button and card style from the Academy site (`../app/globals.css`, `../app/v13.css`). Copy only the rules you need, not the whole files. Copy the logos into `public/` |
| Address | It must work at the root of its own link now, and at `massivue.com/assessment` later. Set `basePath` from an env variable `NEXT_PUBLIC_BASE_PATH` (empty by default) and use it for images and the API call too |
| Search engines | `noindex` for now. This is a review version |
| Git | Add `.DS_Store`, `*.docx`, `node_modules`, `.next`, `.env*`, `.vercel` to `assessment/.gitignore` |

---

## 3. The flow

```
Choose your role  →  Choose your stream or field  →  Your details  →  10 questions  →  Result
                     (only if ownList is not null)
```

- One page, one screen at a time. The browser's Back button goes one screen back; it never leaves the test by surprise.
- Keep progress in `sessionStorage` (wrapped in try/catch) so a refresh doesn't lose answers. Clear it on "Take the test again".
- A link can choose the role: `?role=faculty` skips the first screen. We will use this in outreach emails. An unknown role shows the first screen.
- Never put a name, email or score in the address bar.

---

## 4. Screen by screen

### Screen 1: choose a role
| Part | Content |
|---|---|
| Heading | How fluent are you *in AI?* (second part in Fraunces italic) |
| Line under it | 10 questions about your own work or studies. It takes about 4 minutes. |
| Instruction | **Choose the one that fits you best.** |
| Group 1, "In education" | Student, Faculty member, Dean or head of department, Head of institution |
| Group 2, "At work" | Employee early career, Senior professional, Team leader or manager, Head of department, Founder or business owner, CEO or senior executive |
| Each button | Role name in bold, `hint` under it in grey. The whole card is the button. A tap goes straight to the next screen |

- Laptop: both groups visible together without scrolling at 1440 x 900.
- Phone: single column of compact rows (name and hint, small arrow at the right). Not big cards.

### Screen 2: stream or field (only for students, employees, seniors, team leaders, heads of department)
- Heading for students: **What do you study?** For the others: **What do you work in?** Line under it: Choose one. We'll ask about this in the test.
- Pill buttons, same style as `/courses` on the Academy site. A tap goes to the next screen.

### Screen 3: details
| Part | Content |
|---|---|
| Heading | A few details, then we start |
| Fields | Name, Email, Designation. For students the third one is "Course and year" |
| Button | Start the test |
| Small line | MASSIVUE may email you about your result and our courses. Link: Privacy (`https://massivue.com/privacy-policy`) |

- All three required. Real labels above the fields, correct `autocomplete`, 16px text so iPhones don't zoom. Friendly errors under the field, for example "Please check this email address."

### Screen 4: the questions
Same pattern as the current test at massivue.com/assessment, made cleaner:

| Part | Content |
|---|---|
| Top row | Area name on the left ("Checking AI Output"), "3 of 10" on the right, progress bar under it |
| Card | The question, then four full-width answers with a radio circle |
| Buttons | Back and Next. Next is off until an answer is chosen. On the last question it says "See my result" |

- Never show the score of an answer, and never say whether a question is "habit" or "situation".
- Going Back shows the answer already chosen, in the same order.
- Real radio buttons in a `fieldset`: arrow keys, Enter and screen readers work. Move focus to the question when it changes.
- Motion: question fades and slides 12px, 0.25s. Nothing else moves.
- Phone: Back and Next stay fixed at the bottom, above the safe area. Question and all four answers fit on one screen at 390 x 844 for most questions. Answers at least 52px tall.

### Screen 5: the result
Same order as the current result page, with more useful content:

| # | Section | Content |
|---|---|---|
| 1 | Level | Heading "Your AI fluency result". A navy card: `level.name` large, `total`/40 at the right, `level.text` under it. Add a thin four-part scale (Explorer, Practitioner, Accelerator, Native) with a marker showing where they are |
| 2 | Score by area | Five areas, each out of 8. Laptop: radar chart on the left (own SVG, no chart library), bars with numbers on the right. Phone: bars only |
| 3 | Fix this first | `lowest.name` and score, `lowest.meaning`, then `lowest.next` as the one thing to do this week. If `strongAll` is true, the heading is "Your next step" and there is no word about weakness |
| 4 | All five areas | For each: name, score, `meaning`, and `next` marked "Try this". Laptop: rows. Phone: accordion, lowest area open |
| 5 | Answers worth another look | From `review`: the question, then "A stronger answer:" and `best`. Hide the section when the list is empty |
| 6 | Courses for you | Three course cards: `why` ("For your level", "For your field" ...), name, minutes, text, "View course" to `url` in a new tab. Under them one line: "Certification to aim for: ..." |
| 7 | Next step | See the table below |
| 8 | Small actions | "Save as PDF" (`window.print()` with a clean print style) and "Take the test again" |

| `journey` | Main button | Second link |
|---|---|---|
| `individual` (student, faculty, employee, senior) | See all 32 courses → `https://massivue-academy-final-version.vercel.app/courses` | none |
| `organisation` (team leader, dean, heads, founder, CEO) | Heading: "Want to know how your team would score?" Button: Book a call → the `CAL` link in `../lib/site.js` + `fluency-test` | See all 32 courses |

**Mistakes on the current result page. Don't repeat them:** white text on a card that fades to white, so the score can't be read; a chart label cut to "in the SDLC"; the same advice for everyone; no courses.

Never write "We have emailed your result". We don't send one.

---

## 5. Saving the leads

- `POST /api/lead` twice with the same random `id`: once at "Start the test" (`stage: "start"`), once at the result (`stage: "done"`). So we also keep people who don't finish.
- Fields: `id, stage, name, email, designation, role, own, total, level, areas, lowest, courses, page, time`.
- The route checks the fields on the server, uses one hidden trap field against bots, and forwards the JSON to `LEAD_WEBHOOK_URL` (Ahemad will connect HubSpot or a sheet).
- If `LEAD_WEBHOOK_URL` is missing or fails: the visitor carries on normally, and the server logs "LEAD NOT SAVED" without the person's details. Tell me clearly in your report that leads are not being saved yet.
- Never log names or emails. No keys in the code.

---

## 6. Design rules

| Rule | Detail |
|---|---|
| Colours | Navy `#0E1F2F` / `#16324D`, text `#0E2A47`, headings `#1D4F7A`, blue `#1F6FA8`, light blue `#4C97CC`. Green, amber and coral only inside result bars. No purple, no gradients behind text |
| Header | Logo and "Academy" only, linked to the Academy site. No menu during the test: every link is a way out. Small footer: © 2026 MASSIVUE, Privacy |
| Type | Inter. Body 16px or more, nothing under 14px. No small label text above headings |
| Laptop and phone | Two separate designs, split at 960px. Laptop uses the width; phone is compact |
| Wording | Use the text in this file and in `content.json`. Plain English. Never promise jobs, pay or results. Never use the word "campus" |
| Calm | It should feel like a clear, friendly check, not an exam. No timer, no red crosses, no confetti |
| Access | Contrast 4.5:1, visible focus, works with keyboard only, works with reduced motion |

---

## 7. Check before you say it is done

- [ ] `npm run check` prints "All good" and `npm run build` passes
- [ ] In a real browser, finish the test as: a law student, a faculty member, an HR team leader, a founder and a CEO. The questions are different each time
- [ ] One run with all best answers (40/40, AI Native, "Your next step", no review section) and one with all lowest (10/40, AI Explorer)
- [ ] Add up the areas by hand for one run: they equal the total
- [ ] All three course links open a real page
- [ ] 320, 360, 375, 390, 430 wide: no sideways scroll, no cut text, the fixed buttons never cover an answer
- [ ] 1280 and 1440 wide: nothing stretched or lost in empty space
- [ ] Refresh in the middle, browser Back, `?role=faculty`, `?role=xyz`
- [ ] Keyboard only, from the first screen to the result
- [ ] The Academy site in the parent folder still builds
- [ ] Use test details only (`test@example.com`) and delete your screenshots

---

## 8. Put it online

1. Commit on `final-1`: `assessment: AI fluency test, first version`, and push.
2. New Vercel project **`massivue-assessment`**, with **Root Directory = `assessment`**. From this folder, `npx vercel --prod` works too. If a login is needed, stop and tell me the one command to run.
3. Open the live link on a phone size and finish one full test there.
4. **Don't** change the "Take the free AI fluency test" button on the Academy site yet, and don't touch the live Academy project. Sandeep reviews the test link first.

## 9. Report back

A short table: live link, what works, what doesn't, what you need from me or Ahemad. No long text.

---

## 11. Changes on 31 Dec, after the 9:15 team call

| Part | Now |
|---|---|
| First screen | One box: type a job title or open the list. `lib/titles.js` turns the title into a role and field ("HR manager" = Team leader, HR). Plain matching, no AI call. An unknown title shows the full list |
| Personal result | Student, faculty, employee, senior professional: unchanged (`components/ResultScreen.js`) |
| Organisation result | Dean, head of institution, team leader, head of department, founder, CEO: `components/OrgResult.js`, words in `lib/org.js`. Speaks about the team, company or institution. First 90 days and an example training plan by group. No course cards, no AI type, no share picture |
| Shared pieces | `components/ResultParts.js` |
| Lead | The typed job title goes to HubSpot as `jobtitle`. Suggested courses still go in `message`, for the sales call only |
| Honest limit | One leader's answers are "your view", not a measurement of the whole organisation. The page says so |
