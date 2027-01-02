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
The site is set up for GitHub Pages at https://siddh5320.github.io/reattempt/. Every push to `main` checks, tests, builds and publishes it (`.github/workflows/deploy.yml`). Pushes to `siddh` do not publish.
In the repo's Settings > Pages, the source must be "GitHub Actions".

After you add your own domain there, remove `BASE_PATH` from `deploy.yml`, because the site then sits in the main folder.

For other hosting, run `npm run build` and upload everything inside `build` (also the hidden `.htaccess`) to the main folder, usually `public_html`. For a subfolder, set `BASE_PATH` to it, such as `/reattempt`, before you build.

## What to change, and where
| Change | File |
|---|---|
| Name, domain, Instagram link | `src/lib/config/site.ts` |
| Trial words, seconds | `src/lib/config/trial.ts` |
| Plans, prices | `src/lib/config/plans.ts` |
| Tests and timings shown | `src/lib/config/tests.ts` |
| Mistake names and jokes | `src/lib/config/labels.ts` |
| Topics on My Prep | `src/lib/config/prep.ts` |
| Messages | `src/lib/messages/index.ts` |
| Colours and themes | `src/app.css`, `src/lib/theme/index.ts`, `src/app.html` |

After you buy a domain, set `url` in `site.ts` and build again. This turns on the Google sitemap and the share picture. If the name changes, replace `static/share.png` too.
