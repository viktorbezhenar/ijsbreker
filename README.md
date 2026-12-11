# IJsbreker

A pocket deck of conversation openers. Static PWA: no backend, no build step, no external calls, works offline.

Live: https://ijsbreker.viktorbezhenar.in.ua

## Deploy (Cloudflare Pages)

Workers & Pages > Create > Pages > Import an existing Git repository > this repo.

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Build command | (empty) |
| Build output directory | `app` |

Custom domain: in the Pages project, Custom domains > `ijsbreker.viktorbezhenar.in.ua`.

Security headers (strict CSP and friends) live in `app/_headers`. The CSP allows no inline script or style, so keep CSS in `app.css` and JS in `app.js`, and use classes instead of `style="..."`.

## Release

Push to `main`. Bump `CACHE` in `app/sw.js` whenever files change, so installed phones pick up the new version.

## Local check

```bash
cd app && python3 -m http.server 8765
```
