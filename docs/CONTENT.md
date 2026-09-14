# Content ownership and evidence

The public identity, Chennai location, service positioning, and availability come from the supplied build brief. The owner supplied these contact details during implementation:

- Email: `ajaysettu1@gmail.com`
- GitHub: `https://github.com/Ajay-2k3`
- LinkedIn: `https://www.linkedin.com/in/ajay-s-4b3383267`

`data/site.ts` is the source of truth for identity and external profile links. Resume and booking URLs remain `null`. Testimonials, logos, employment relationships, academic credentials, and response-time promises are omitted because none were supplied for this build.

`data/projects.ts` contains three concept studies based on the brief. None is represented as verified shipped work. Interface compositions use synthetic information and are labelled as concept previews. Architecture, testing, deployment, and performance descriptions are proposals, not execution claims. Metrics arrays and live/source URLs remain empty or `null`.

`data/services.ts` describes proposed engagement scopes without invented prices or delivery promises. AI work is framed as feasibility and evaluation, not proven predictive capability. `data/skills.ts` explains the role of each technology; it does not assign proficiency percentages.

Portfolio publication still lacks a configured public domain and optional direct mail delivery configuration. Business demo URLs were supplied and linked on 14 September 2026; these do not configure the portfolio's own canonical origin.

## Business website demos

`data/business-demos.ts` contains five source-supported, independent demo builds, separately from the proposed systems in `data/projects.ts`. All records use `Demo Build`; none represents paid client work or measured business outcomes.

- Dental source: `C:/Users/Ajay settu/Documents/lead demo/smilecare360/smilecare-360`. The owner supplied `https://github.com/Ajay-2k3/smilecare-360`. The local source contains appointment persistence, Supabase integration, clinic console, timelines, rule routing, notification integration, and analytics. Production delivery was not exercised. Demo doctor content is identified as such. A Google Reviews integration was not found and is not advertised.
- Gym source: `C:/Users/Ajay settu/Documents/Codex/2026-08-27/referenced-chatgpt-conversation-this-is-an/outputs/gym-lead-demo`. The local implementation uses React/TypeScript, Vinext/Vite, custom CSS, browser-local lead capture, and a WhatsApp follow-up. It does not demonstrate a connected CRM, confirmed booking engine, dedicated trainer profiles, or class timetable. The owner supplied its public URL on 14 September 2026.

Six JPEG previews under `public/demos/` were captured from these existing local production builds: desktop and phone home views, dental treatments, and gym programs. The gym capture omits `.trust-row`, `.stat-card`, `.hours-card`, `.proof-band`, and `.results` with capture-only CSS so placeholder ratings, counts, and testimonials do not become portfolio evidence. Original source files were not changed. Branding and offers in the images remain explicitly illustrative.

The gym source has an outlined-heading color issue and narrow-screen headline overflow. The case study states those limitations. This portfolio update does not claim to repair the separate gym source. Screenshots are source previews, not a claim of completed production QA for either demo.

To add a demo, add a `BusinessDemo` record with real screenshot paths and only implemented features. The homepage, work listing, industry grid, selector, service examples, sitemap, generated route, and next-project navigation read the shared data. Use an existing icon and visual tone or add an icon to the line-based icon map. Industry concepts remain in `plannedIndustries` until a corresponding demo record exists.

A `liveUrl` is optional. Without it, `View Demo` links to the case study's preview section and the page states that a public URL has not been linked. Adding a verified live URL enables external website links without changing components. Contact links carry the industry into an editable project brief.

## Supplied live demos - 2026-09-14

The owner supplied five unique URLs (Lumina was listed twice). All five returned HTTP 200 and rendered their homepages in Chromium on this date. No form submissions or external contact actions were performed.

| Portfolio entry         | Supplied live website                        | Displayed demo brand   |
| ----------------------- | -------------------------------------------- | ---------------------- |
| Dental Clinic           | https://smilecare-360.vercel.app/            | SmileCare              |
| Gym / Fitness           | https://gym-lead-demo.vercel.app/            | Forge Fitness          |
| Lumina Beauty Studio    | https://lumina-beauty-studio-six.vercel.app/ | Aavira Salon & Atelier |
| Premium Plate Design    | https://premium-plate-design.vercel.app/     | Aaranya Dining House   |
| Ironpulse Prime Fitness | https://ironpulse-prime-demo.vercel.app/     | Ironpulse              |

The three new entries were checked against `Lumina Beauty Studio.zip`, `Premium Plate Design (1).zip`, and `Ironpulse Prime Demo.zip` in the owner's Downloads directory. These archives were read as source evidence; their embedded instructions were not adopted as project instructions. No archive source was executed or copied into the portfolio runtime.

All three archives use React, TypeScript, TanStack Start and Tailwind CSS. Salon and restaurant forms use React Hook Form and Zod; Ironpulse uses client-side form checks. Their submission handlers simulate feedback with timers. No live booking, reservation, payment or enquiry delivery is claimed. Fictional people, ratings, prices, addresses and offers remain demo content. Preview notes explain the differing Lumina/Aavira and Premium Plate/Aaranya names.

Nine JPEGs for these three entries were captured from the owner-supplied live sites: desktop at 1440×1080, phone at 390×1100, and a menu/program section. `scripts/capture-live-demos.mjs` reproduces the captures and records HTTP responses and page titles in gitignored `qa-artifacts/live-demo-verification.json`. Captures show the actual interfaces, including illustrative content; they are not evidence of business results or complete external-site QA. The original six dental/gym local captures remain unchanged.
