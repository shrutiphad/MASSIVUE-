# Gap section, version 3: "from tangled to one stream" (enterprises + universities, final-1)

Status: BUILT on 22 Dec 2026 in `GapSection.tsx`, `GapThreads.tsx`, `lib/gaps.ts` and the last block of `app/v13.css`.
Use this file two ways: to change the section later without losing the idea, or to rebuild it from zero.
If the files already match this spec, do not rebuild. Change only what is asked.

Load skills first: `responsive-split`, `mobile-check`, `massivue-website-strategist`, `massivue-copy`.

---

## 1. The idea in one line
A field of loose, tangled threads (how people use AI today) is pulled through one point, MASSIVUE Academy, and leaves as one clean stream.
The picture and the words must always say the same thing at the same moment. If a change breaks that, do not make it.

| Statement | The words say | The threads show |
|---|---|---|
| 1. The gap | Everyone does it differently / few have done it on real work | Many colours, crossing, moving in their own directions; some stop short and end in a dot |
| 2. Why now, what we do | Let's teach them the right way | Every thread is pulled into order through the MASSIVUE Academy label, from left to right |
| 3. Why us | People who have done this inside companies | Navy opens from the label; the stream glows, small lights run along it towards the right |

## 2. Position
Third section on both pages: Hero → Stats + offer (photo) → **this** → Four steps → Learning path → FAQ → Call → Newsletter.
It enters light after the dark photo and leaves navy, straight into the navy four-step section. No seam.

## 3. Copy (final, chosen by Shruti; do not rewrite)
First part in ink, second part in blue on its own lines. On navy: white and light blue.

**Enterprises**
1. Everyone on your team might use AI differently, / but nobody knows which way works.
2. AI is already changing how your teams should work. / Let's teach them the right way on their real work.
3. You don't need another tool or AI course. / You need people who have done this inside companies.
Ends: "AI tools" (left), "Daily work" (right)

**Universities**
1. Your students use AI every day. / Very few have used it on real work.
2. This batch graduates with an old syllabus that hasn't caught up with AI. / Let's train them and your faculty with one industry-led course at a time.
3. Anyone can teach AI theoretically. / We teach what we see inside companies.
Ends: "Syllabus" (left), "Industry" (right)

No button, no label above the statement, no statistics, no extra text.

## 4. Structure
```
section.gap-sec  (tall; data-set = ent | uni; data-step = 0 | 1 | 2)
└ .gap-pin       (sticky under the 69px header, one screen tall, overflow hidden)
  ├ .gap-wash    navy layer, opens as a circle from the label
  ├ canvas.gap-threads
  ├ .gap-knot    the "MASSIVUE Academy" pill, exactly where the threads meet
  ├ .gap-end.l / .gap-end.r
  └ .gap-say     three .gap-beat blocks stacked in one grid cell, one visible at a time
```
`--low` = distance from the bottom of the screen to the pill. The threads, the pill and the navy circle all use this one point, so they can never drift apart. The canvas reads the pill's real position.

## 5. Scroll map (0 = section reaches the header, 1 = section ends)
| Scroll | What moves | Driven by |
|---|---|---|
| 0 – 0.30 | Statement 1. Threads drift | Clock |
| 0.27 – 0.52 | Threads are pulled into order. Order travels left to right, so the left is tidy while the right is still loose | **Scroll**, softened by a spring (stiffness 80, damping 24) |
| 0.30 | Statement 1 flies apart, statement 2 enters, pill pops in | Clock |
| 0.64 | Navy opens, statement 3 enters, lights start | Clock |
| 1 | Next section follows | – |

Why both: threads follow the finger, which feels alive. Words play on their own clock, so wherever a visitor stops, the sentence is complete. Never tie word opacity to scroll. Scrolling back plays everything in reverse.

## 6. Words: each statement enters in its own way
| Statement | Start state of each word | Feeling | Leaves |
|---|---|---|---|
| 1 | Thrown up to 90px sideways, −70 to +100px vertically, turned up to 22°, 5px blur. Offsets are fixed per word (same on server and browser) | Scattered, then settles | Flies up and apart |
| 2 | 70px to the left (34px on phones) | Falls into line, like the threads | Drops 60px towards the pill |
| 3 | 1.5× size, 12px blur | Comes forward out of the dark | – |

- Enter: opacity 0.5s; movement 0.85s `cubic-bezier(.16,1,.3,1)`; blur 0.6s.
- One word after another: 38ms apart on laptop, 30ms on phones.
- Second part starts 0.25s after the first.
- Statement 3 waits 0.55s, until navy is behind it. White words must never sit on the light background.
- Leave: 0.28s, all words together.

## 7. Threads (canvas)
| | Laptop | Phone |
|---|---|---|
| Threads | 44 | 15 |
| Points per thread | 72 | 64 |
| Line width | 1.9 → 1.5px | 1px hairline, fading out at both screen edges |
| Loose height | 28% of the screen, max 240px | 14%, max 84px |
| Fan at the left / right when in order | ±84 / ±52px | ±30 / ±15px, meeting in one point |

- Loose: each thread = two slow sine waves with its own frequency, start and direction. Quieter on the left, wilder on the right.
- Colours when loose: navy `#0E2A47`, blue `#1F6FA8`, amber `#C2811F`, coral `#D65A3A`, green `#2F8559`. In order: all blue. On navy: light blue `#8DB8DD`, every fourth white. No purple.
- **Enterprises ("tangled")**: about half reach the right side, the rest stop at 38–98%.
- **Universities ("short")**: almost all stop at 20–62%; only every eleventh reaches the right. That is "very few have used it on real work".
- A thread that stops short ends in a dot. Dots shrink away as order arrives.
- In order: threads narrow to 6px at the pill, then open into evenly spaced parallel lines.
- Lights: one on every second thread, moving left to right, fading in and out.
- The canvas fades out upward (CSS mask, 36% to 68% of the height) so threads never compete with the words. Loose threads stay above the two end labels.

## 8. Pill and navy
- Pill: hidden in statement 1. Pops from 40% size with a slight overshoot (0.8s). Navy with white text; on navy it turns white with navy text and a soft light-blue glow.
- Navy: circle from the pill, 0 to 150%, 1.1s `cubic-bezier(.6,0,.2,1)`. A soft blue light sits behind the pill.

## 9. Laptop and phone are two designs
| | Laptop (≥960px) | Phone (≤959px) |
|---|---|---|
| Section height | 310vh | 280svh |
| Statement size | 2.7–4.2rem, max 16.5em wide | about 34px at 390px wide |
| Universities statement 2 (longest) | 2.4–3.7rem | about 30px |
| Pill distance from bottom | 20vh (130–178px) | 104px; 80px on short phones |
| End labels | 1.1rem, on the page grid | 14px (13px under 360px wide), 20px gutters |

Phone rules sit only in `@media (max-width:959px)`. Use `svh`, never `vh`, on phones, so the iPhone address bar does not cut it.

**Phone bottom area (redesigned 23 Dec: the pill version looked clumsy)**
- No pill on phones. A 9px point sits where the lines meet: navy with a soft blue ring, white with a glow on navy.
- One quiet row underneath, all on one line: left end, **MASSIVUE Academy**, right end. The ends are lighter in weight and colour.
- Lines use one blue family only (navy, blue, light blue). No amber, coral or green on phones.
- Longer, calmer waves. They come into order faster: scroll 0.27 – 0.44.
- Enterprises: no dots. Universities: tiny 1.8px dots, and the two lines that reach "Industry" are darker and 1.5px.
- On navy: five soft streaks of light instead of round dots.
- Never bring the pill, thicker lines or extra colours back on phones.

## 10. Performance and access
- Draw only while the section is on screen (IntersectionObserver). Stop completely outside it.
- Canvas sharpness capped at 2×. Resize with ResizeObserver.
- Animate only transform, opacity, filter and clip-path. No layout changes.
- Canvas, pill and end labels are `aria-hidden`. The three statements are real `h2` text.
- Reduced motion, no JS or a screen under 480px tall: no pinning and no canvas. The three statements stand under each other.

## 11. Do not
- Add cards, icons, numbers, buttons or a second typeface.
- Add a library (no GSAP, no Three.js). Framer Motion and plain canvas are enough.
- Touch other sections or shared classes. Everything here starts with `.gap-`.

## 12. Checks before done
| Check | How |
|---|---|
| Sizes | 1440×900, 1280×680, 1000×700, 430×800, 390×664, 375×560, 320×500 |
| Text | Nothing cut off; at least 8px between statement and pill; no sideways scroll |
| Pill | Sits exactly where the threads meet, at every size |
| Stops | Stop at 12%, 50% and 90%: a finished statement each time |
| Back | Scroll up: navy closes, threads tangle again |
| Joins | Photo section above and four steps below: no gap, no jump |
| Reduced motion | Three still statements, no canvas |
| Build | `npm run build` passes once |
| Real iPhone | Shruti checks before going live |
