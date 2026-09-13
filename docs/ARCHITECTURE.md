# AJAY — Systems that convert

## Runtime and routes

Next.js 16.3.5 App Router with React 19 and TypeScript. The installed Next.js guides were read before implementation. The npm registry confirmed 16.3.5 as the latest stable release during this session.

- `/`: hero, services, featured systems, engineering matrix, process, about, principles, conversion.
- `/work`: capability filtering and an explicit empty state for unverified performance work.
- `/work/[slug]`: generated from typed project data, 18 sections, architecture, next-project navigation, and per-project metadata.
- `/services`: four service scopes, handoffs, related concepts, contextual contact links, and FAQs.
- `/about`: buyer-relevant background, working principles, capabilities, and supplied public profiles.
- `/contact`: validated project brief with either explicit email preparation or configured server delivery.
- `/api/contact`: bounded, validated, server-side delivery.

Content lives in `data/`, interfaces in `types/`, request validation and metadata helpers in `lib/`, and reusable components in `components/`. Pages are Server Components. Client boundaries cover navigation, theme, motion, architecture exploration, filters, reading/scroll progress, copy feedback, and form state.

## Design and motion

`app/globals.css` owns light/dark tokens, typography, shell, hero, navigation, and responsive foundations. `app/components.css` styles the remaining product sections. The palette is graphite/warm white with one blue accent. Geist and Geist Mono are self-hosted by `next/font` after build-time download.

Technical graphics and concept interfaces are code-native SVG/HTML. No external raster assets are needed, so there is no unnecessary image package or remote image request. Native responsive compositions replace bitmap screenshots; `next/image` is not applied to a nonexistent image asset.

Framer Motion uses `LazyMotion`, a shared reduced-motion policy, visibility-aware packet animation, optional packet pausing, subtle pointer parallax, section reveal, and scroll progression. Diagram nodes expose their information on focus and touch as well as hover. Mobile layouts name actual predecessor nodes to preserve branching semantics.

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
