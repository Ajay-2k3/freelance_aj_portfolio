# AJAY — Systems that convert

A client-focused freelance portfolio for Ajay S, built with Next.js 16.3.5 App Router, React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide, React Hook Form, and Zod.

The implementation includes thirteen public content URLs: home, work, services, about, contact, three concept studies, and five business website demos with live website links. It includes desktop and phone previews, a startup loader, responsive SVG architecture exploration, project filtering, a process timeline, expandable capabilities, persistent light/dark themes, accessible navigation, and a validated enquiry flow.

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

## Validation

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start -- --port 3001
```

In a second terminal, with a Playwright Chromium installation:

```powershell
$env:TEST_BASE_URL = 'http://127.0.0.1:3001'
npm.cmd test
```

`PLAYWRIGHT_CHROMIUM_PATH` optionally selects an already-installed Chromium executable. The test configuration otherwise uses Playwright's managed browser. QA covers routes, metadata, 390/768/1440px layouts, keyboard focus, reduced motion, themes, filtering/empty states, form validation, honest email-draft behavior, server rejection paths, and WCAG AA checks with axe. Delivery unit tests mock the provider and send no email. Results and screenshots are gitignored.

The test baseline expects no configured live email provider and no public canonical origin. `docs/QA.md` records the actual verification results and limits of this handoff.

The direct-delivery UI test uses `TEST_DIRECT_BASE_URL` for a separate QA server with dummy mail settings; its endpoint is intercepted and sends no email. `scripts/audit-performance.mjs` runs mobile and desktop Lighthouse audits using `TEST_BASE_URL` and an optional `CHROME_PATH`.

## Content and configuration

- `data/site.ts`: supplied identity, email, and public social profiles.
- `data/projects.ts`: typed concept studies, architecture, and long-form sections.
- `data/business-demos.ts`: five independent demo builds, owner-supplied live URLs, screenshot paths, and implementation limits.
- `data/services.ts`, `data/skills.ts`, `data/process.ts`: service scopes, tool roles, and delivery process.
- `app/globals.css`: design tokens, themes, typography, responsive shell, and hero.
- `app/components.css`: section, project, case-study, and form styling.
- `.env.example`: documented optional deployment values, without credentials.

Unknown project evidence, metrics, concept-study live/source links, resume, and booking details remain explicitly absent. Demo branding, offers and imagery are illustrative; they are not presented as client results. See `docs/CONTENT.md`.

## Contact behavior

With no server mail credentials, the form prepares a reviewable email brief for `ajaysettu1@gmail.com`. It explicitly says the message has not been sent. The visitor can open their email app, copy the brief, or download it.

When `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are configured, the form uses the server endpoint. Its successful response means the mail provider accepted the request; final inbox delivery still depends on the provider. A real delivery to Ajay's inbox has not been tested. `CONTACT_FROM_EMAIL` must use a provider-verified sender domain.

## Deployment state

This repository targets a standard Node-capable Next.js host such as Vercel. No deployment has been made. The native Next.js server output is not the Worker/static artifact expected by the available Sites host.

`NEXT_PUBLIC_SITE_URL` controls canonical URLs, sitemap entries, and indexing. Without a real configured origin, the site stays `noindex` and emits no fabricated sitemap URLs. Font optimization downloads Geist at build time and self-hosts it at runtime; the production build therefore needs network access on a fresh machine.

The contact API's in-process rate limiter is best-effort only. Shared edge rate limiting, trustworthy proxy/IP handling, mail-provider monitoring, and live delivery verification remain hosting concerns. Full implementation notes are in `docs/ARCHITECTURE.md`.
