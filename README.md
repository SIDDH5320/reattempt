# Reattempt (website)

SvelteKit + TypeScript + Tailwind. For now it builds into plain files, so it runs on any hosting. No database, login or payment yet.

## Run
Needs Node 22.17 or newer.

```
npm install
npm run dev        # open on your computer
npm run test       # clock tests
npm run check      # code check
npm run build      # makes the build folder
```

## Put it online
Upload everything inside `build` (also the hidden `.htaccess`) to your site's main folder, usually `public_html`.
Use the main folder of a domain or subdomain. In a subfolder, the "page not found" page will not load properly.

## What to change, and where
| Change | File |
|---|---|
| Name, domain, Instagram link | `src/lib/config/site.ts` |
| Trial words, seconds | `src/lib/config/trial.ts` |
| Plans, prices | `src/lib/config/plans.ts` |
| Tests and timings shown | `src/lib/config/tests.ts` |
| Mistake names and jokes | `src/lib/config/labels.ts` |
| Messages | `src/lib/messages/index.ts` |
| Colours and themes | `src/app.css`, `src/lib/theme/index.ts`, `src/app.html` |

After you buy a domain, set `url` in `site.ts` and build again. This turns on the Google sitemap and the share picture. If the name changes, replace `static/share.png` too.
