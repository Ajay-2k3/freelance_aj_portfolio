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

## Lighthouse 13.4.1

Successful audits used the same production build, a separate test browser profile, and Lighthouse's mobile and desktop presets. Both reports have no runtime errors or run warnings.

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
