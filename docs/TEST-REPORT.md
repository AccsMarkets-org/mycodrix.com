# Test report (Phase 1) — only what was executed
Playwright/Chromium, local server, concept pages a/b/c:
- Widths tested: 1440, 768, 390, 320. **Not tested:** 375, 430, 1024, 1280, 1920.
- Horizontal overflow: found on A at 320px (grid min-width); fixed; re-run → none at all 12 combinations.
- JS console/page errors: none in all 12 loads.
- **Not executed:** keyboard/screen-reader testing, contrast audit, mobile-menu interaction, Lighthouse/Core Web Vitals, cross-browser (Chromium only), dark/light modes. No results are claimed for these.
Screenshots: `/screenshots/`.
