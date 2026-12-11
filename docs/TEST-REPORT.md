# Test report (Phase 1) — only what was executed
Playwright/Chromium, local server, concept pages a/b/c:
- Widths tested: 1440, 768, 390, 320. **Not tested:** 375, 430, 1024, 1280, 1920.
- Horizontal overflow: found on A at 320px (grid min-width); fixed; re-run → none at all 12 combinations.
- JS console/page errors: none in all 12 loads.
- **Not executed:** keyboard/screen-reader testing, contrast audit, mobile-menu interaction, Lighthouse/Core Web Vitals, cross-browser (Chromium only), dark/light modes. No results are claimed for these.
Screenshots: `/screenshots/`.

## Phase 2 site (Next.js, production build) — executed
- `tsc --noEmit`, `eslint`, `next build`: pass (93 static pages).
- Playwright/Chromium vs `next start`: `/`, `/pricing`, `/company`, `/services`, `/services/seo` at 1440, 390, 320px → no horizontal overflow, no console errors (after fixing: custom `.btn` unlayered CSS overrode Tailwind `hidden`, causing mobile overflow).
- Desktop mega-menu opens and closes with Escape; mobile menu opens; package finder returns a recommendation.
- `robots.txt` = `Disallow: /` and all pages `noindex` while `NEXT_PUBLIC_ALLOW_INDEXING` ≠ true; sitemap lists only published pages (14 URLs).
- Standalone server output boots and serves the home page (the artifact deploy.sh uses).
- **Not executed:** accessibility audit, contrast audit, Lighthouse/Core Web Vitals, cross-browser, remaining widths, any deployment to the VPS.
