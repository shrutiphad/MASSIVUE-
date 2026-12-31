# MASSIVUE Academy website

Marketing site for MASSIVUE Academy, the learning arm of MASSIVUE (AI and sustainability consulting, Singapore, since 2020).
Owner: Shruti Phad (AI Business Developer). Final public deploy is done by MASSIVUE's own developer; this repo holds design versions.

## Stack
| Item | Value |
|---|---|
| Framework | Next.js 15 (App Router), React 19, Framer Motion |
| Styles | One file: `app/globals.css` (no Tailwind). Later blocks override earlier ones (`/* ===== V10 ===== */`, `V11` …) |
| Fonts | Inter (all text), Fraunces italic (second line of key headings, class `.l2` / `.soft`) |
| Hosting | Vercel, one project per version (`massivue-academy-v11`, `-v12` …). Pushing a branch does NOT redeploy |
| Versions | Each version is a git branch: v3 … v12. Never rewrite an old branch; new work = new branch |

## Commands
| Task | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` → http://localhost:3000 |
| Build check (run before every commit) | `npm run build` |

## Where things are
| Page / part | File |
|---|---|
| Main page | `app/page.js` |
| For enterprises | `app/academy/enterprises/page.js` |
| For universities | `app/academy/universities/page.js` |
| Explore courses, and phone rules for all five pages | `app/courses/Catalogue.js`, `courses.css`, `lib/paths.js` (check with `node scripts/check-paths.mjs`). Spec: `EXPLORE-COURSES-V5-PROMPT.md` |
| Why MASSIVUE | `app/why-massivue/page.js`, `why.css`, `components/v13/why/WhyParts.tsx`. Spec: `WHY-COURSES-V3-PROMPT.md` |
| Nav, buttons, Reveal/Stagger animations, email gate, newsletter, FAQ | `components/ui.js` |
| Numbers section, breadcrumb | `components/Sections.js` |
| Icons (inline SVG) | `components/Icons.js` |
| 32 courses + search scoring | `lib/courses.js` |
| Calendly link, AI test link, course → certification map | `lib/site.js` |

## Non-negotiables (from Shruti, Sandeep and Harsh)
1. **Mobile first.** Most visitors are on phones. Every change must look right at 320, 375, 390 and 430 px with no sideways scroll. If something can't fit on mobile, remove it.
2. **No small label text** above headings (no "WHAT YOU GET", "FOR ORGANISATIONS" eyebrows) and no filler captions. It must read like a website, not a presentation.
3. **Hierarchy (Sahil's rule):** the biggest thing on screen is the main message; the CTA is the highlight; nothing animated in the hero competes with the headline.
4. **Lead captures stay:** Take the free AI fluency test · Browse all 32 (opens /courses directly; 4 courses open, then the email box on that page opens the rest) · Book a call (Calendly) · Subscribe.
5. **Colours:** MASSIVUE navy (`--deep #0E1F2F`, `--deep2 #16324D`, text `--ink #0E2A47`), blue `#1F6FA8`. Accents only: green `#2F8559`, amber `#C2811F`, coral `#D65A3A`. **No purple** (one exception: the AI fluency test in `assessment/`, where purple is a skill colour; no pink there either, Shruti 31 Dec). No bright blue text on blue backgrounds.
6. **"AI" must be visible** in the main message (Sandeep's feedback).
7. Never use the word "campus".
8. Mobile check with a real browser before saying a change is done (see the `mobile-check` skill).
9. **Laptop and phone are separate designs.** Laptop (≥960px) big, phone (≤959px) compact. A phone fix never changes laptop, and the reverse. Follow the `responsive-split` skill on every visual change.

## Copy guardrails (never on the site, not even as a denial)
| Never say or imply |
|---|
| Guaranteed jobs, placements, pay rises or promotions |
| Replacing faculty |
| Fixed productivity, revenue or ROI gains |
| The "78% got a bigger role" survey figure |
| Faculty sessions "in the subjects they already teach" (we teach AI in general) |

Approved numbers: 5,000+ professionals trained · 32 micro-credentials · 14 certifications · 3 industry awards (Singapore Business Awards 2026; CorporateLiveWire 2024/25; Carbon Management Supplier, The Matcha Initiative). Logo trail on Why MASSIVUE: always headed "Partners and platforms we work with" (massivue.com wording), never "clients". Education partners: NTUC LearningHub, Asia e University, TÜV NORD, NOCN Group.

## How to think about every change (Shruti's brief, 21 Dec)
Load the `massivue-website-strategist` skill for any website task. In short:
| Rule | Detail |
|---|---|
| Evaluate before building | Business problem → audience → what they should think, feel, do → friction → strongest option → then code |
| Push back | Challenge weak or confusing ideas and offer a stronger one; improve good ideas, don't change them for show |
| Recommendation format | What → why → behaviour or outcome it improves → how to execute |
| Evidence | Never invent data, insights or competitor findings; mark evidence vs hypothesis |
| Two journeys | B2B enquiry (enterprise, university) and individual course purchase are separate funnels with separate CTAs |
| Design | Clarity first, purposeful CTAs, no generic AI look, no extra sections or decorative motion |

## How Shruti likes answers
Tables and short lines, plain English, no paragraphs. Ask the open questions first, then build.
