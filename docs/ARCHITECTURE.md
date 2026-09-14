# AJAY — Systems that convert

## Runtime and routes

Next.js 16.3.5 App Router with React 19 and TypeScript. The installed Next.js guides were read before implementation. The npm registry confirmed 16.3.5 as the latest stable release during this session.

- `/`: hero, services, industry website demos, industry grid and selector, system concepts, engineering matrix, process, about, principles, conversion.
- `/work`: All, Business Websites, Web Applications, Automation, and AI Projects filters, with a generic empty state for categories without entries.
- `/work/[slug]`: generated from typed project data, 18 sections, architecture, next-project navigation, and per-project metadata.
- `/services`: four service scopes, handoffs, related concepts, contextual contact links, and FAQs.
- `/about`: buyer-relevant background, working principles, capabilities, and supplied public profiles.
- `/contact`: validated project brief with either explicit email preparation or configured server delivery.
- `/api/contact`: bounded, validated, server-side delivery.

Content lives in `data/`, interfaces in `types/`, request validation and metadata helpers in `lib/`, and reusable components in `components/`. Pages are Server Components. Client boundaries cover navigation, theme, motion, architecture exploration, filters, reading/scroll progress, copy feedback, and form state.

## Design and motion

`app/globals.css` owns light/dark tokens, typography, shell, hero, navigation, and responsive foundations. `app/components.css` styles the remaining product sections. The palette is graphite/warm white with one blue accent. Geist and Geist Mono are self-hosted by `next/font` after build-time download.

Technical graphics and system concept interfaces remain code-native SVG/HTML. Business website demos use local JPEG captures of their original desktop and phone interfaces. `next/image` serves responsive, lazy-loaded screenshots inside browser and device frames; live demo sites are not embedded as iframes.

Framer Motion uses `LazyMotion`, a shared reduced-motion policy, visibility-aware packet animation, optional packet pausing, subtle pointer parallax, section reveal, and scroll progression. Headlines use staggered, once-per-visit word reveals through `AnimatedText`; server HTML retains real text without hidden initial states. `ScrollSurface` moves interface previews by at most 24px inside fixed project frames, and the process track fills horizontally on desktop and vertically on small phones. Native scrolling remains in control. Reduced-motion preferences disable the new text and parallax transforms, including live preference changes. The implementation follows the [Motion scroll guide](https://motion.dev/docs/react-scroll-animations) and [accessibility guide](https://motion.dev/docs/react-accessibility).

Diagram nodes expose their information on focus and touch as well as hover. Mobile layouts name actual predecessor nodes to preserve branching semantics.

The theme bootstrap runs before paint and persists an explicit choice. Storage failures do not break toggling. Native dialog semantics, explicit focus wrapping, Escape handling, and focus restoration support mobile navigation.

## Contact delivery

Without `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`, the form validates and prepares a brief for the visitor’s own email application. It states that nothing has been sent. Copy and download provide fallbacks; form fields survive returning from the preview.

With both server values configured, `/contact` renders in direct-delivery mode. The API validates again with Zod, limits the request to 32 KiB, checks browser Origin, rejects a honeypot, enforces a best-effort process-local attempt limit, uses a stable idempotency key on retry, applies an upstream timeout, and accepts success only after a provider ID is returned. It does not log request bodies or credentials. An accepted provider request is not proof of eventual inbox delivery.

The process-local limiter is not a distributed spam control. A real host requires a shared edge limit and trustworthy proxy/IP handling. The owner controls mailbox retention and provider configuration. No lead database is included. No real email was authorized for QA; provider outcomes are mocked in automated tests.

The integration follows the [Resend send-email contract](https://resend.com/docs/api-reference/emails/send-email) and [idempotency documentation](https://resend.com/docs/dashboard/emails/idempotency-keys).

## SEO and publication

Every public page has a unique title, description, Open Graph fields, and a summary Twitter card. Person JSON-LD contains only supplied identity and profile links. A ProfessionalService entity is omitted because no separate legal business identity was supplied. No generated social image was requested.

`NEXT_PUBLIC_SITE_URL` is the trusted canonical origin. Without it, the site is `noindex`, robots disallows crawling, and the sitemap contains no invented domain. Production canonical/sitemap URLs depend on that value being set at build time.

This is a standard Node-capable Next.js deployment. It has not been converted to a Cloudflare Worker or a static export. The available Sites hosting contract accepts Worker/static artifacts, not the native `.next` server build. Changing frameworks or dropping the contact route solely for that host would change the requested architecture.

## Industry demo extension

`types/business-demo.ts` and `data/business-demos.ts` define actual demo content separately from hypothetical system concepts. `data/work.ts` combines navigation entries and filter definitions. The existing `/work/[slug]` dispatcher generates both record types; demo pages contain fourteen sections, while the existing system studies keep their eighteen-section structure. Unknown slugs remain 404s.

`/work?category=business-websites` renders the website demo filter on the server, including without JavaScript. Client buttons update the visible category and URL. Business website service examples, industry choices, planned-industry fallbacks, homepage panels, sitemap entries, and next-project links derive from the same records.

Preview controls are native buttons with pressed states; phone previews are the mobile default. Desktop layouts show a browser with an overlapping phone and alternate the content column. Hover effects use small translations and stop under reduced motion. Dental journeys use stepped paths and rectangular icons; fitness journeys use dashed paths and circular nodes. Motion only runs in view and includes pause controls.

`useMotionPreference` uses `useSyncExternalStore` to avoid server/client reduced-motion markup mismatches and react to preference changes. The new journeys and shared reading-progress component use it. This was needed because the installed Motion hook retains its initial preference value.

## Live demo catalogue and startup loader - 2026-09-14

Five business demo records supply live links, screenshots, case studies, service examples and work filters. Industry options are deduplicated by `industryId`; the fitness selection offers separate Forge and Ironpulse builds. External demo actions open in a new tab with `noopener noreferrer`, including a primary action at the top of each case study.

`public/site-loader.js` enables the loader before paint and schedules a four-second fail-open timeout. `SiteLoader` in the persistent root layout releases it after application hydration, window load, font readiness and a short 450ms minimum display. The timeout remains independent of React. It is an indeterminate loader, not a fabricated percentage. CSS uses existing light/dark tokens and disables motion under reduced-motion preferences.

While loading, underlying content is hidden from view and keyboard focus. Content retains its server-rendered layout; the overlay causes no layout shift. Without JavaScript, or if the bootstrap itself fails, the loader stays hidden and content is available. The root layout persists during client-side navigation, so internal route changes do not restart the opening loader.
