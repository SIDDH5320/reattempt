# Reattempt: context for Claude Code

A practice website for Indian SSB aspirants. Students sit a timed test, mark their own answers, then write them again.
Owner: Siddh, solo full-stack developer, runs @pr0teenn. "Reattempt" is a placeholder name (domain and trademark not checked).

Read before larger work:
- `docs/product.md`: test formats, plans, mistake labels, messages, privacy rules
- `docs/technical-plan.md`: database, routes, timer, autosave, payments, build order
- `docs/design/*.png`: approved screens. Open the matching image before building a screen

## Status
Built: landing, `/try` (one word, works fully), `/drill` (the free set: TAT, WAT, SRT and PPDT all work; `/drill/?test=srt` starts one test alone), `/tests`, `/piq` (PIQ practice, free until plans open, questions in `config/piq.ts`), `/news` (weekly news, free until plans open, notes in `config/news.ts`, Siddh approves each week), `/prep` ("My Prep": daily record, streak, plans with calendar alerts, topics to tick, notes; kept only in the browser; for all three paid plans, open to everyone until plans open), `/plans` (information only), `/qualities` ("Motivation" in the menu: photos of NDA, IMA and OTA, the Chetwode motto, quotes and the 15 OLQs, reading only), `/privacy`, 404, four themes.
Not built: login, database, admin, full tests, saved test answers, payments, docs, user guide.

**Current scope: only the public website.** Do not add login, database or payment until Siddh asks. He has no test content yet and will supply it.

## Commands
Needs Node 22.17 or newer. Windows computer.
- `npm run dev`: http://localhost:5173
- `npm run check`: must show 0 errors and 0 warnings
- `npm run test`: clock tests
- `npm run build`: plain files in `build`, runs on any hosting

Run check, test and build after every change.

## Stack
- Now: SvelteKit 3, Svelte 5 (runes only), TypeScript strict, Tailwind 4, adapter-static, Vitest.
- Agreed for later: Bits UI, Valibot, Drizzle, MySQL, adapter-node, Google sign-in, Razorpay one-time orders. Install each only when it is needed.
- Never React, Next.js or Laravel. Siddh rejected them.

## Where things live
| Path | Holds |
|---|---|
| `src/app.css` | all colour tokens, 4 themes, fonts, shared classes |
| `src/app.html` | sets the saved theme before first paint |
| `src/lib/config/` | name and links, trial words, tests, plans, mistake labels |
| `src/lib/config/folders.ts` | what each plan holds, counted for the folders on Home (`ui/Folders.svelte`) |
| `src/lib/config/why.ts` | why use this site when free material exists, and what paid plans are for (`ui/Why.svelte` on Home). True today only |
| `src/lib/config/samples.ts` | the one sample shown inside each folder |
| `src/lib/config/qualities.ts`, `quotes.ts` | the 15 OLQs in our own words, and quotes. English only. Every quote needs a source page you opened |
| `src/lib/config/academies.ts` | the photos on `/qualities`, each with its credit. Siddh found the first text sizes there too big (2027-01-02), so that page has its own smaller headings |
| `src/lib/messages/` | messages for `/try` and the 404 page |
| `src/lib/test-engine/` | the clock with pause, and the count of free tries (`freeTries` in `config/drill.ts`), with tests |
| `src/lib/prep/` | what My Prep remembers in the browser, the streak and the calendar links, with tests. Topics are in `config/prep.ts` |
| `src/lib/theme/` | theme list and the liquid theme change |
| `src/lib/ui/` | shared components |
| `src/routes/` | pages |

## Code rules
1. Everything is global: one set of tokens, components, messages and validation rules. Reuse before creating.
2. Use tokens such as `var(--ink)`. No raw colours in components. A theme changes colours, the landing picture and what falls behind the page only.
3. Every change must work in all four themes.
4. No timing, price, plan name or site name inside a page. Put it in `src/lib/config`.
5. A clock works from a fixed start time through `runner()`, never by counting ticks. Only its `pause()` stops it.
6. Internal links: `resolve('plans/')` from `$app/paths`, no slash at the start, one at the end. Home is `resolve('/')`.
7. Imports use `#lib/...js`, not `$lib`.
8. Use `class={[...]}` or `class={{...}}`, not the `class:` directive.
9. If you change a theme's background, change it in `app.css`, `theme/index.ts` and `app.html`.
10. Landing page script stays under 100 KB compressed (about 64 KB now). Ask before adding a package.

## Design rules
- Bold, flat colour fields, very large type, one big photo of a real vehicle, liquid motion. Never quiet, off-white and serif: Siddh rejected that as boring and not premium.
- Themes: Blood orange (main), Blueberry, Lemon, Violet.
- The landing picture changes with the theme: Rafale (orange), INS Kolkata (blueberry), Arjun tank (lemon), DRDO SWiFT drone (violet). Every vehicle must be one India uses or makes, and the drone must be Indian-made. Use an Indian source for the photo where one exists, except INS Kolkata, where the earlier photo was brought back. Hovering or tapping it shows its specs (`VehicleStage.svelte`, facts in `config/vehicles.ts` from official pages only). The Specs button shows only on keyboard focus: Siddh does not want it on phones (2026-12-30) or with a mouse. The vehicle drifts with the mouse but never tilts. Siddh wants real photos, not drawings, and nothing pointing down. `docs/design/01` and `02` still show the old stopwatch.
- Use only photos whose licence allows a paid site. Paint out flags, roundels, crests and unit marks. Record each one in `src/lib/assets/PHOTOS.md` and the footer credit.
- Type on phones: Siddh found the old sizes too big (2026-12-29). Use `text-note`, `text-text`, `text-lead`, `text-intro`, `text-title`, `display-xl` and `display-l` from `app.css`. On phones the home name is one line, page headings are about 34px and body text is 16px. Typing boxes stay at 16px or more, or iPhones zoom in.
- Fonts: Anek (by Ek Type, OFL licence, chosen by Siddh on 2026-12-29, heaviest weight 800) for everything, Kalam only for the student's handwriting. They are cut down to English letters and the rupee sign, so other characters need a new font file.
- Cards, papers and the red stamp are all straight. Nothing like a label or card tilts.
- Corrections are always `--mark` (#b8200f) on a pale card.
- During a test show only the prompt, the clock, the answer, and Pause and Quit (`TestBar.svelte`, `Hold.svelte`). Only the clock and the change of word may move.
- Motion: liquid, stamp, rise and the falling background only, using the `--t-*` times in `app.css`. Vehicles move the way their nose points (`--go`). Use `seen()` with a `stay` time for anything that repaints, so fast scrolling stays smooth.
- Something light falls behind every page (Siddh, 2026-12-31): feathers (orange), snow (blueberry), leaves (lemon), rain (violet). Faded, never bright. `Falling.svelte`, with the pictures in `--flake` in `app.css`. Always behind the text, never during a test, on Privacy, or when the phone asks for less motion. Few and small: a first version with full-screen sheets made phones lag.
- Phones change pages at once. The liquid page change is for laptops only, because it lagged on phones (`+layout.svelte`).
- Every main page is in the menu (Siddh, 2026-12-31): the list is `config/menu.ts`. Phones open it from the side with the button at the top left (`SideMenu.svelte`); Siddh does not want a bar at the bottom. Free set and theme stay at the top. Laptops have it all at the top. The top bar scrolls away and comes back on scrolling up (`Header.svelte`). A test hides it. On phones the theme button is only the coloured circle. It opens a small pop-up that closes when a theme is picked, with no Done button (Siddh, 2026-12-31).
- One page edge (Siddh, 2027-01-02: text must not shift between pages): every screen with the menu starts at `--edge` in `app.css`, through `.wrap`. For a narrow page use `wrap column`, which limits the width but keeps the edge. Only screens without the menu (a running test, the PIQ form) are centred, with `mid`.
- Mobile first: check 360x640, 390x700 (Instagram's browser), 390x844, 1366x650 and 1440x900. The main button must be on the first screen, with no sideways scroll.
- Touch targets at least 44px, visible focus, and `prefers-reduced-motion` respected.

## Writing rules
- Simple English with a pinch of Hinglish. Polite, frank, funny, slightly sarcastic, like an officer with Gen Z humour.
- Every message: the issue first in bold, then one joke, then the exact fix.
- Joke about the situation, never the student. Say only what the app can really know.
- No jokes or jargon on payment, refund, deletion, privacy, parent consent or support screens.
- Plain words. Siddh rejected plan names like RECCE and SORTIE because people don't know them.

## Never
- OLQ marks, official scores, selection chances or a promise of recommendation.
- Army, SSB or DIPR emblems, crests or insignia, or anything that suggests an official link. Keep the independence disclaimer visible.
- Fake testimonials, user counts, discounts, countdown offers or "most popular".
- A ready-made answer. Ask a question that helps the student write their own.
- Content copied from books, coaching material or competitors.
- Calling Siddh a guide, mentor, psychologist or officer. He is a fellow aspirant with 10 SSB attempts and 7 conferences.
- Claims on the site that are not true today. If something isn't ready, say so. If you add saving, tracking or cookies, update `/privacy` in the same change.

## Working with Siddh
- Give one clear recommendation with the reason. Disagree when he is wrong.
- Build one feature at a time. For a new feature, say what you will build and wait for his yes.
- Afterwards list what you tested and what you did not.
- If a law, price or fact may have changed, look it up. If you can't verify it, say so.

## Still open
- Domain: `url` in `src/lib/config/site.ts` is empty. Setting it turns on the canonical link, sitemap and share picture.
- The five trial words, the free set's words and situations, the folder samples and the four TAT and PPDT pictures were written by Claude and are placeholders.
- Plan names are placeholders. Prices and limits are approved.
- `npm install` inside OneDrive can fail with EPERM or EBUSY. Pause OneDrive syncing and retry.
