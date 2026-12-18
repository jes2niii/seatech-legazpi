# SEATECH Maritime Training — GitHub Pages edition

A **standalone, no-build static website** for SEATECH Maritime Training & Assessment Center, Inc., ready to be published with [GitHub Pages](https://pages.github.com/).

This version is derived from the compiled output of `seatech-webste-version2`. All HTML, CSS, and JavaScript are already built and committed — **no Node, npm, or PHP is needed** to publish it. Just push the files.

- **Live domain:** https://seatechlegazpi.com
- **Pages included:** Home, About, Courses, Course Detail, Calendar, Facilities, News, News Detail, Contact, Verify Certificate

## What's in this folder

| File / folder | Purpose |
| --- | --- |
| `*.html` | The ten public pages, with all asset paths made relative and canonical URLs pointing to `seatechlegazpi.com` |
| `assets/app.css` | Compiled Tailwind CSS (production build) |
| `assets/app.js` | Compiled Alpine.js bundle (mobile menu and interactions) |
| `assets/logo.webp`, `assets/icon-*.png` | Brand assets |
| `images/` | PWA icons |
| `manifest.json`, `sw.js`, `offline.html` | Installable PWA + offline fallback (paths fixed for `.html` pages) |
| `CNAME` | Tells GitHub Pages to serve the site at `seatechlegazpi.com` |
| `.nojekyll` | Prevents Jekyll from stripping files that start with `.` |
| `404.html` | Branded custom error page |
| `robots.txt`, `sitemap.xml` | Search-engine discovery |
| `.github/workflows/deploy.yml` | Optional GitHub Actions deployment (no build step) |

## Publish with GitHub Actions (recommended)

1. Make **this folder the root of a new GitHub repository** (e.g. `seatechlegazpi.com`). If you keep it inside the existing monorepo, change `path: .` in `.github/workflows/deploy.yml` to `path: seatech-website-github`.
2. Push to `main` (or `master`).
3. In the repository, go to **Settings → Pages → Build and deployment**.
4. Set **Source** to **GitHub Actions**.
5. The workflow publishes the site on every push. Watch **Actions** for progress.

## Publish from a branch instead (no Actions)

1. Make this folder the repository root and push to `main`.
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**, then select **main / (root)** and save.
4. If your repository also holds other projects, put these files in a `docs/` folder and select **main / docs** instead.

## Connect the custom domain

1. Add the `CNAME` file above to the repository (already included).
2. In **Settings → Pages → Custom domain**, enter `seatechlegazpi.com` and save. GitHub usually fills in the `CNAME` file for you if it is missing.
3. Tick **Enforce HTTPS** once DNS has propagated.
4. At your DNS provider, point the domain to GitHub Pages:

   | Type | Name | Value |
   | --- | --- | --- |
   | `A` | `@` | `185.199.108.153` |
   | `A` | `@` | `185.199.109.153` |
   | `A` | `@` | `185.199.110.153` |
   | `A` | `@` | `185.199.111.153` |
   | `AAAA` (optional) | `@` | `2606:50c0:8000::153` through `2606:50c0:8003::153` |
   | `CNAME` | `www` | `<username>.github.io` |

   For a domain you already host elsewhere, add a single `CNAME` record for `www` and keep the apex `A` records above.

> Note: a `CNAME` record cannot coexist with other records on the same apex name. Use `A` records for the root domain and a `CNAME` only for subdomains such as `www`.

## Preview locally

Any static file server works:

```powershell
# Python (if installed)
python -m http.server 8000

# or with Node/npx
npx serve .
```

Then open http://localhost:8000. For a faithful custom-domain preview, update `/etc/hosts` (or `C:\Windows\System32\drivers\etc\hosts`) to point `seatechlegazpi.com` at `127.0.0.1`.

## Editing content

- Text, course lists, and announcements live directly in the `.html` files.
- Do **not** edit `assets/app.css` or `assets/app.js` by hand — they are compiled bundles. To restyle, edit the Tailwind source in `seatech-webste-version2`, run `npm run build`, and copy the newly generated `dist` files here (remember to rename the hashed filenames to `app.css` / `app.js` and re-run the canonical/asset path replacements).
- After changing page names or adding pages, update `sitemap.xml` and `robots.txt`.
- Bump the cache name in `sw.js` (e.g. `seatech-gh-v2`) after a content update so returning visitors get the new version.

## Notes

- All internal links use `.html` URLs (e.g. `/about.html`), which is how GitHub Pages serves static files without a build step.
- If you later want clean URLs like `/about`, enable Jekyll permalinks or add a rewrite; the current setup favours simplicity and reliability.
- The site uses Google/Bunny Fonts for Inter; it still renders with a system font fallback offline.
