# Verification record

Verified on 13 September 2026 against the production Next.js build on localhost. No public deployment or real email delivery was performed.

## Build and source checks

| Check                                | Result                                                         |
| ------------------------------------ | -------------------------------------------------------------- |
| Production build                     | Passed; all eight public URLs generated or served successfully |
| TypeScript (`npm.cmd run typecheck`) | Passed                                                         |
| ESLint (`npm.cmd run lint`)          | Passed                                                         |
| Prettier                             | Passed                                                         |
| Git whitespace check                 | Passed                                                         |

## Automated browser and API checks

Fifteen distinct automated tests passed. The final full production run passed fourteen tests. Its remaining failure was an ambiguous test selector that matched both the form alert and Next.js's route announcer. The selector was scoped to the form, and that test passed on its focused rerun. No successful checks were removed or assertions weakened.

| Coverage                      | Evidence                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Routes and navigation         | All eight public URLs and internal destinations return 200; unknown project and generic paths return 404            |
| Case studies                  | All three generated pages contain their 18 sections and concept disclosure                                          |
| Metadata                      | Unique titles, descriptions, Open Graph titles, robots, and sitemap responses checked                               |
| Responsive layout             | Every public route tested at 390px, 768px, and 1440px; no document overflow or offscreen primary controls/headings  |
| Project filters               | AI filtering, all-studies reset, and the honest performance empty state                                             |
| Mobile menu                   | Dialog focus wrapping, Escape, trigger-focus restoration, and navigation                                            |
| Theme and motion              | System preference, persisted override, reload, reduced-motion packet removal, and pausing                           |
| Architecture and capabilities | Keyboard node descriptions and expanded engineering details                                                         |
| Email-draft contact mode      | Validation, focus on errors, service preset, retained fields, download, and explicit unsent state                   |
| Direct contact mode           | Mocked pending, failed, retry, received, and clean new-enquiry states                                               |
| Contact API                   | Invalid inputs, honeypot, cross-origin request, oversized body, and unconfigured delivery are rejected              |
| Provider boundary             | Mocked acceptance, error response, missing provider ID, and timeout; success requires an acceptance ID              |
| Accessibility                 | No axe WCAG A/AA violations on home, work, services, about, contact, and clinic study in both light and dark themes |
| Without JavaScript            | Homepage content and contact navigation remain visible                                                              |

The direct-mode browser test used an isolated local server with deliberately invalid dummy mail settings. The browser intercepted the contact endpoint. The provider-boundary test mocked `fetch`. No real email was sent.

## Visual review

Headless Chromium screenshots were inspected for the desktop and mobile homepage, tablet hero, and mobile contact flow. Full-page screenshots were captured for home, work, contact, and the clinic study at all three viewport sizes, plus both themes. Artifacts are in the gitignored `qa-artifacts/` directory.

This is browser-based automated and screenshot evidence. Physical devices, Safari, Firefox, screen-reader interaction, and a real user's end-to-end mail application were not tested. Automated axe results do not establish complete WCAG conformance.

## Lighthouse 13.4.1 (before the typography and scroll update)

These historical audits predate the typography and scroll update; Lighthouse has not been rerun for that update. Successful audits used the original production build, a separate test browser profile, and Lighthouse's mobile and desktop presets. Both reports have no runtime errors or run warnings.

| Metric                   | Mobile | Desktop |
| ------------------------ | -----: | ------: |
| Performance              |     92 |     100 |
| Accessibility            |    100 |     100 |
| Best practices           |    100 |     100 |
| SEO                      |     63 |      63 |
| First contentful paint   |  1.1 s |   0.3 s |
| Largest contentful paint |  3.1 s |   0.8 s |
| Total blocking time      | 140 ms |   30 ms |
| Cumulative layout shift  |      0 |       0 |

The SEO deduction is solely the intentional indexing block: the robots meta tag and robots.txt prevent indexing until a real `NEXT_PUBLIC_SITE_URL` is configured. Canonicals and sitemap entries never fabricate a domain. Mobile lab LCP remains above the 2.5-second good threshold; these localhost measurements are not production field Core Web Vitals.

Reports: `qa-artifacts/lighthouse-mobile.report.html` and `qa-artifacts/lighthouse-desktop.report.html`, with adjacent JSON files. Earlier failed Lighthouse attempts were invalid because the resumed session's local server had stopped; a Windows temporary-profile cleanup error also occurred. The successful reports replace those invalid outputs.

The reproducible audit script is `scripts/audit-performance.mjs`. It accepts `TEST_BASE_URL` and `CHROME_PATH`, writes only to the task's ignored artifact directory, and uses an isolated browser profile.

## Remaining publication limits

- Projects are concept studies, not verified shipped work. No client results, metrics, or unprovided project links are asserted.
- Direct mail delivery requires provider credentials and a verified sender. Actual inbox delivery remains untested.
- A public domain, hosting deployment, and shared edge abuse controls are not configured.
- The available Sites host requires Worker/static output. This project preserves the requested native Next.js server architecture, so it was not published through that host.
- No resume, booking URL, testimonials, client logos, or additional personal facts were invented.

Implementation and local verification are complete. Production publication is not complete.

## Typography and scroll update - 2026-09-13

Added staggered word reveals to the hero, shared page intros, home section headings, and contact CTA. Project interface previews move within stationary frames as visitors scroll. The process line fills vertically below 480px and horizontally above 900px; the intermediate tablet grid retains its static layout.

Final production verification:

- `npm.cmd run build`: passed, including TypeScript compilation with the configured fonts.
- `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run format:check`: passed.
- Ten targeted Playwright checks passed against the final production server: motion at 390px and 1440px, live reduced-motion preference changes, layouts across all eight routes at 390px/768px/1440px, theme behavior, both-theme axe audits, and no-JavaScript homepage content.
- Motion tests sample text translation until it settles and verify that project translation and process progress change when scrolling.
- Screenshots inspected: mobile hero and process, desktop project frame and contact CTA. The project frame stays fixed while its interface moves. No page errors were reported by the final screenshot run.

An initial development preview used fallback fonts and blocked development resources. Final evidence uses the production build. The first mobile motion test incorrectly waited for an offscreen diagram; it now scrolls the diagram into view before waiting for hydration. No application fix was needed for that test setup issue.

Lighthouse scores above are historical and were not remeasured for this update. Physical devices and browsers other than Chromium remain untested. No deployment was performed.

## Industry website demo showcase - 2026-09-13

Implemented the data-driven dental and gym showcase, alternating browser/phone previews, industry grid, industry selector, category filters, contextual service/enquiry links, and fourteen-section demo case studies. Original system concept routes and their eighteen sections remain intact.

Validation:

- Production build, lint, standalone TypeScript check, and formatting check passed.
- Twenty-two Playwright tests passed across the portfolio, new demo behavior, and existing motion tests.
- After the final small change that removed gym-specific fallback wording from the shared case renderer, the production build and all six demo tests passed again.
- All ten content routes were checked at 390px, 768px, and 1440px without horizontal overflow. Both new routes return 200; missing routes remain 404s.
- Axe WCAG A/AA scans passed in light and dark themes on the previous audit routes plus both new case studies.
- Browser tests cover server-rendered website filtering without JavaScript, correct project categories, real preview image responses, mobile keyboard device controls, future-industry enquiry states, industry context in the brief, pause/play, live reduced-motion changes, and clean reduced-motion hydration with functional theme controls.
- Headless screenshots were visually inspected for the desktop dental panel, mobile dental panel, and original captured dental/gym artwork. Additional captures include the alternating gym panel and mobile case-study intro. Artifacts are in `qa-artifacts/`.

The first iteration exposed a reduced-motion hydration mismatch and a Motion hook that did not update its stored preference. A `useSyncExternalStore` listener fixed the new journey behavior and the shared reading-progress markup. Regression coverage now checks both hydration and live preference changes.

Screenshots are lazy-loaded local images with explicit dimensions and responsive sizes. No new dependency or live-site iframe was added. Lighthouse has not been rerun for this extension; earlier scores remain historical. Physical devices, Firefox, Safari, and screen-reader interaction remain untested.

Public demo URLs are unconfigured, so demo actions open the local case-study preview. The supplied SmileCare GitHub URL is linked. Source-demo limitations and capture provenance are recorded in `docs/CONTENT.md`. No source demo, database, mail provider, or public deployment was modified.

## Five live demos and startup loader - 2026-09-14

The catalogue now includes SmileCare, Forge Fitness, Lumina Beauty Studio, Premium Plate Design and Ironpulse Prime, with five owner-supplied live website URLs. Lumina's duplicate URL was included once. Three new case studies and nine live-site screenshots were added. Each case study exposes its live website action near the top; fitness visitors can choose between the two gym builds.

Verification against the production build on `http://127.0.0.1:3100`:

- Production build, ESLint, standalone TypeScript, Prettier and Git whitespace checks passed. The first build attempt was blocked from fetching the configured Google fonts; the permitted network retry passed.
- The full suite passed 25 tests, with one direct-mail UI test skipped because its isolated mail-configured server was absent. The existing provider-boundary test still passed without sending email.
- After adding rendered-image coverage, all nine focused demo and loader checks passed. This adds one distinct passing test to the full run: every visible phone and desktop preview must decode, across all five demos.
- All thirteen content routes passed at 390px, 768px and 1440px without horizontal overflow. Internal links, metadata, missing-route 404s, category filters, industry selection, mobile navigation, theme behavior and existing motion checks passed.
- Axe WCAG A/AA scans passed in both light and dark themes on home, work, services, about, contact, the clinic system concept and all five business demo studies.
- Loader tests confirmed that content stays hidden while application scripts are held, appears after they arrive, remains accessible without JavaScript, and is revealed by the four-second fallback when application scripts fail. Reduced-motion disables the loader animation; internal navigation retains the released state.
- All five external homepages returned 200 and rendered in Chromium. No external form was submitted. Real source/demo limitations are recorded in `docs/CONTENT.md`.
- Visually inspected the loader, new desktop panels and the loaded phone previews. Images, links and content remained within the mobile viewport. Captures are in gitignored `qa-artifacts/`.

Visual QA found that the local server had stalled WebP optimization requests while the JPEG endpoint still responded. Restarting the production server cleared the stall. All three new phone previews then loaded, and the added test passed for all five demos at desktop and phone sizes. No image optimizer implementation was changed.

No portfolio deployment or real delivery test was performed. External demo forms remain simulations where documented. Chromium was tested; physical devices, Safari, Firefox and interactive screen-reader use were not tested. Earlier Lighthouse scores were not remeasured.
