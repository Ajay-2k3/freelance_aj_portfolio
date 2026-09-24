import type { Architecture, CaseSection, Project } from "@/types/content";

function pipeline(
  labels: [string, Architecture["nodes"][number]["kind"], string][],
): Architecture {
  const step = labels.length > 1 ? 72 / (labels.length - 1) : 0;
  return {
    nodes: labels.map(([label, kind, description], index) => ({
      id: `n${index}`,
      label,
      kind,
      description,
      x: index % 2 === 0 ? 28 : 72,
      y: Math.round(14 + index * step),
    })),
    connections: labels
      .slice(1)
      .map((_, index) => ({ from: `n${index}`, to: `n${index + 1}` })),
  };
}
const clinicSections: CaseSection[] = [
  {
    title: "Overview",
    body: "A proposed system for connecting a clinic’s public website to its appointment enquiries and staff follow-up. This study demonstrates a product approach, not a completed client engagement.",
  },
  {
    title: "Business problem",
    body: "An appointment request can get lost between a website, phone calls, and individual message threads. The design problem is to preserve context from a patient’s first enquiry to a staff member’s next action.",
  },
  {
    title: "Constraints",
    body: "The concept assumes a small team, limited administrative time, and patients browsing on mobile connections.",
    points: [
      "Keep the public form short and avoid collecting clinical details.",
      "Treat an appointment request as a request, never a confirmed booking.",
      "Make delayed and failed notifications visible to staff.",
    ],
  },
  {
    title: "Product strategy",
    body: "Focus the first release on the enquiry journey. A readable service page leads to a short appointment request. A staff queue gives each request an owner and a clear status before adding more automation.",
  },
  {
    title: "User flow",
    body: "A visitor reads a service page, chooses a preferred contact method, and submits an enquiry. Staff review it, contact the visitor, and confirm an appointment separately.",
    points: [
      "Discover a service → submit a request",
      "Review the queue → assign a staff member",
      "Contact the visitor → record the outcome",
    ],
  },
  {
    title: "Frontend engineering",
    body: "The proposed frontend uses server-rendered service pages and a small interactive form. Labels, input validation, pending feedback, and a retry path are part of the core journey. The console is a separate staff-facing surface.",
  },
  {
    title: "Backend & APIs",
    body: "A proposed appointment endpoint validates the request, creates a record, and enqueues a notification. Notification failures should not erase the underlying enquiry. Idempotency prevents a retry from creating duplicate requests.",
  },
  {
    title: "Data model",
    body: "The proposed model separates enquiries, staff, status events, and notification attempts. Status history records who changed a request and when. A preferred appointment time is stored separately from any confirmed booking.",
  },
  {
    title: "Authentication / security",
    body: "The public site would accept only minimal contact information. Staff access would require authenticated, server-enforced roles. An implemented version would need permission tests, retention rules, abuse controls, and a review of the data actually collected.",
  },
  {
    title: "Performance",
    body: "The validation plan prioritizes server-rendered content, small form bundles, and compressed assets. Core Web Vitals must be measured on a deployed application; no speed improvement is claimed in this study.",
  },
  {
    title: "Testing",
    body: "Proposed tests cover duplicate submissions, invalid contact information, notification outages, permission boundaries, mobile forms, and keyboard-only completion. There are no project-specific execution results supplied.",
  },
  {
    title: "Deployment",
    body: "A potential deployment separates the web application from managed relational storage and notification delivery. Preview environments would use synthetic records. A production release needs configured secrets, backup ownership, and a recovery procedure.",
  },
  {
    title: "Results",
    body: "This is an architectural concept with synthetic clinic content. No live clinic, patient activity, conversion rate, deployment, or commercial result is claimed.",
  },
  {
    title: "Lessons",
    body: "A successful submission is only the beginning of the workflow. Ownership, failure visibility, and a recorded follow-up matter as much as the public-facing form. This is a design takeaway, not a retrospective from a shipped client system.",
  },
];
const hyperlocalSections: CaseSection[] = [
  {
    title: "Overview",
    body: "Built a full-stack, enterprise-grade hyperlocal multi-vendor marketplace designed for high-frequency on-demand delivery. The platform connects four distinct user ecosystems — Customers, Merchants/Sellers, Logistics/Delivery Agents, and Platform Admins — into a unified system featuring instant catalog discovery, secure payment workflows, order tracking, merchant fulfillment, logistics dispatch, and granular Role-Based Access Control.",
    points: [
      "Role: Lead Full-Stack Architect & Freelance Engineer.",
      "Timeline: Startup Prototype & MVP Stage.",
      "Scope: End-to-end architecture, multi-role portal development, real-time logistics engine, edge authentication security, marketplace workflows, merchant operations, delivery fleet operations, payment integration, database security, and testing.",
    ],
  },
  {
    title: "The Challenge",
    body: "Engineering high-frequency hyperlocal commerce requires balancing four interconnected operational ecosystems while eliminating the architectural risks of multi-app fragmentation, authentication drift across edge runtimes, build-time runtime fragility, and sensitive tenant data access.",
    points: [
      "Multi-Role Fragmentation: Managed four distinct operational workflows (Customer discovery, Merchant fulfillment, Delivery fleet dispatch, Platform governance) within one unified platform rather than four disconnected applications.",
      "Session & Cookie Drift Across Edge SSR: Addressed authentication synchronization between Supabase client-side token storage, server-side sessions, Next.js Edge Middleware, HTTP cookies, and JWT Bearer headers to prevent auth deadlocks, redirect loops, and session desynchronization.",
      "Resilience & Zero-Downtime Builds: Designed runtime services and dynamic routes so that health checks, telemetry, third-party integrations, and Supabase clients do not execute prematurely during automated builds.",
      "Data Isolation & Security: Implemented strict Row-Level Security and backend authorization so merchants see only their products/orders, agents access only assigned logistics, customers access their own data, and admins maintain controlled governance.",
    ],
  },
  {
    title: "One Platform, Four Operational Roles",
    body: "Rather than isolating stakeholders into siloed portals, the platform provides dedicated, role-tailored consoles connected to a synchronized transactional core.",
    subsections: [
      {
        title: "01 CONSUMER",
        points: [
          "Discover products across local vendor catalogs",
          "Manage shopping cart and instant checkout",
          "Place orders with transparent delivery pricing",
          "Manage multi-address profiles and preferences",
          "Track orders with live dispatch updates",
        ],
      },
      {
        title: "02 MERCHANT",
        points: [
          "Manage full product catalog lifecycle",
          "Control real-time inventory and bulk batch processing",
          "Process incoming orders and fulfillment state updates",
          "Update packaging and handoff status for courier pickup",
          "Inspect comprehensive revenue and earnings analytics",
        ],
      },
      {
        title: "03 FLEET AGENT",
        points: [
          "Receive automated logistics task assignments",
          "Update live geolocation and heartbeat status",
          "Update delivery transition status in the field",
          "Monitor active order queues and SLA milestones",
          "Support route compliance and delivery confirmation",
        ],
      },
      {
        title: "04 PLATFORM ADMIN",
        points: [
          "Review and approve merchant verification workflows",
          "Monitor operational telemetry and platform-wide heartbeats",
          "Inspect audit logs and transaction dispute histories",
          "Track gross marketplace revenue and volume trends",
          "Manage customer and vendor support ticket escalations",
        ],
      },
    ],
  },
  {
    title: "Key Architectural Solutions",
    body: "The architecture is structured across four resilient technical modules engineered for high availability, transactional integrity, and operational clarity.",
    points: [
      "01 Multi-Tier RBAC & Edge Middleware: Centralized edge routing proxy inspecting incoming sessions before protected pages render.",
      "02 Fault-Tolerant API & Resilient Micro-Clients: Lazy-evaluated Supabase client factories preventing build-time runtime failures in CI/CD environments.",
      "03 Merchant & Fleet Operations: Unified catalog lifecycles, automated fleet dispatch queues, and platform administrative telemetry.",
      "04 Transactional Integrity & Checkout: Razorpay cryptographic verification, webhook idempotency, duplicate-payment protection, and fast page transitions.",
    ],
  },
  {
    title: "Operational Workflows & Dispatch",
    body: "Operational transactions flow seamlessly across two core pipelines: the customer-to-courier fulfillment flow and the administrative governance loop.",
    points: [
      "Marketplace Pipeline: Customer → Marketplace Discovery → Order & Razorpay Payment → Merchant Packaging → Dispatch Queue → Delivery Fleet Agent.",
      "Governance Pipeline: Platform Admin → Operational Governance → Merchant Onboarding & Approval → Real-Time Telemetry & Auditing.",
    ],
  },
  {
    title: "Multi-Tier RBAC & Edge Middleware",
    body: "Architected a centralized edge routing proxy in Next.js 16 that inspects incoming sessions before protected pages render. The edge proxy enforces role boundaries across ADMIN, MERCHANT, FLEET AGENT, and CONSUMER roles, ensuring that approved merchants are routed directly to operational dashboards while pending vendors are directed through restricted review states.",
    points: [
      "Next.js 16 Edge Middleware / proxy architecture with Sub-100ms gating.",
      "Role-based route protection enforcing strict path-level isolation.",
      "Server-side session validation combined with secure HTTP cookie authentication.",
      "Client-side Bearer JWT synchronization preventing redirect loops and auth deadlocks.",
      "Dynamic approval-state routing directing pending merchants to verification queues.",
      "Protected operational dashboards isolated from unauthenticated access.",
    ],
  },
  {
    title: "Fault-Tolerant APIs & Resilient Micro-Clients",
    body: "Built centralized Supabase server and client factories with lazy evaluation to prevent build-time runtime failures in headless CI/CD environments. All third-party connections, database singletons, and telemetry collectors initialize on first request rather than during static page generation.",
    points: [
      "Supabase server and client factories with lazy initialization.",
      "Runtime-safe database access preventing premature connection attempts during static analysis.",
      "resilientFetch wrapper with AbortController timeout handling and exponential backoff.",
      "Structured error logging and non-blocking background telemetry.",
      "Non-blocking health checks ensuring continuous zero-downtime CI/CD build resilience.",
    ],
  },
  {
    title: "Merchant & Fleet Operations",
    body: "Operational portals are optimized for high-throughput merchant inventory management and field delivery tracking.",
    subsections: [
      {
        title: "Merchant Portal",
        points: [
          "Complete product catalog lifecycle and item variation controls",
          "Real-time inventory management with bulk CSV and batch updates",
          "Order fulfillment workflows with instant packaging confirmations",
          "Fulfillment state updates synchronizing directly with customer tracking",
          "Granular earnings analytics, payout calculations, and sales metrics",
          "Dedicated merchant operational dashboard with low-stock alerts",
        ],
      },
      {
        title: "Logistics & Delivery Fleet",
        points: [
          "Geolocation update listeners recording courier coordinates",
          "Delivery-agent status heartbeat APIs to track driver availability",
          "Automated task assignment queues optimized for proximity",
          "Multi-stage dispatch workflows (assigned, picked up, in transit, delivered)",
          "Real-time SLA monitoring with alert thresholds for delayed deliveries",
          "Customer-facing delivery status tracking with accurate ETA estimates",
        ],
      },
      {
        title: "Platform Operations",
        points: [
          "Multi-step vendor onboarding and compliance approval workflows",
          "Platform telemetry monitoring active sessions, error rates, and latency",
          "Comprehensive audit logs tracking admin actions and configuration changes",
          "Revenue trend visualization tracking GMV, take rates, and merchant payouts",
          "Integrated customer support ticket tracking and dispute resolution",
        ],
      },
    ],
  },
  {
    title: "Transactional Integrity & Checkout",
    body: "High-frequency commerce mandates zero tolerance for double charging, missing orders, or unverified payments. The checkout pipeline combines server components with cryptographic verification.",
    points: [
      "Razorpay payment gateway integration with Server Components for low-latency checkout.",
      "Cryptographic HMAC SHA-256 signature verification validating every completed order.",
      "Webhook idempotency database tables guaranteeing duplicate webhooks never trigger double fulfillment.",
      "Duplicate-payment protection locking cart state during active payment execution.",
      "Order fulfillment protection ensuring stock is decremented only upon verified payment confirmation.",
      "Multi-address shipping profiles with instant delivery fee calculation.",
      "Optimistic UI updates delivering fast, fluid page transitions without client lag.",
    ],
  },
  {
    title: "Data Isolation & Row-Level Security",
    body: "Multi-tenant data safety is enforced at the database layer through PostgreSQL Row-Level Security (RLS) policies and granular Supabase Auth roles, guaranteeing physical separation of sensitive operations.",
    points: [
      "Merchants access only their own operational records, catalog items, and payout balances.",
      "Delivery agents access only assigned logistics tasks and required customer delivery coordinates.",
      "Customers access only their personal profile, active cart, and historical order receipts.",
      "Platform administrators have controlled operational access with audited privilege escalations.",
    ],
  },
  {
    title: "Engineering Behind the System",
    body: "A technical overview of the engineering pillars underpinning the platform's stability, security, and scalability.",
    points: [
      "EDGE AUTHENTICATION: Role-aware routing and session validation at the edge with Next.js 16 Edge Middleware.",
      "MULTI-TENANT DATA ISOLATION: Supabase PostgreSQL + Row-Level Security policies enforcing data boundaries at the SQL level.",
      "REAL-TIME OPERATIONS: Dispatch queues, delivery status heartbeats, location updates, and merchant operational workflows.",
      "TRANSACTIONAL SAFETY: Razorpay cryptographic signature verification and idempotent webhook handlers preventing duplicate charges.",
      "BUILD RESILIENCE: Lazy runtime evaluation and fault-tolerant API clients eliminating CI/CD build failures.",
      "TESTING: Jest, Supertest, strict TypeScript validation, and automated linting guaranteeing code quality.",
    ],
  },
  {
    title: "Tech Stack Presentation",
    body: "Engineered with a modern, high-performance technical stack selected for server rendering performance, edge security, and developer velocity.",
    points: [
      "Frontend & Framework: Next.js 16, App Router, React, Server Components, Turbopack, TypeScript.",
      "UI & Design: Tailwind CSS, Lucide Icons, Responsive Mobile-First Design, CSS Variables.",
      "Backend & Database: PostgreSQL, Supabase, Row-Level Security, Supabase Edge Functions.",
      "Authentication: Supabase Auth, SSR Cookies, JWT Bearer Authentication, Multi-Role Session Synchronization.",
      "Payments & Integrations: Razorpay, Cloudinary.",
      "Testing & Quality: Jest, Supertest, TypeScript Strict Mode, Automated Linting.",
    ],
  },
  {
    title: "Key Results",
    body: "Delivered a verified, production-ready MVP engineered for immediate deployment, pilot merchant onboarding, and investor demonstrations.",
    points: [
      "130+ Optimized Routes: Successfully compiled and deployed over 130 static, SSG, and server-rendered routes with zero build errors.",
      "SUB-100ms Middleware Gating: Edge middleware validates authenticated roles and directs users to their respective consoles with minimal latency.",
      "100% Reliable Auth Redirection: Resolved complex client-side session synchronization to provide seamless authentication without unnecessary refreshes or session drops.",
      "PRODUCTION-READY MVP: Delivered a robust codebase with unit tests and documented domain repositories, prepared for client investor demonstrations and pilot merchant onboarding.",
    ],
  },
  {
    title: "Delivery & MVP Handover",
    body: "The platform was delivered as a complete, documented MVP repository featuring exhaustive unit and integration tests, domain boundary schemas, and seed data.",
    points: [
      "Unit and integration test suites covering critical checkout, auth redirection, and dispatch workflows.",
      "Documented domain schemas for products, merchants, couriers, orders, and telemetry.",
      "Zero build errors across all static and server-rendered routes in Next.js 16 Turbopack.",
      "Ready for investor demonstration and live merchant onboarding in Chennai and surrounding Tamil Nadu clusters.",
    ],
  },
];
const intelligenceSections: CaseSection[] = [
  {
    title: "Overview",
    body: "A concept for a market-data research interface that treats an analytical or ML service as one component of a larger system. It is an exploration of data-product design, not a live financial service or a demonstrated predictive model.",
  },
  {
    title: "Business problem",
    body: "Users comparing data sources can lose track of freshness, provenance, and uncertainty. The product concept brings those signals into a coherent research workspace.",
  },
  {
    title: "Constraints",
    body: "The study assumes provider limits, delayed data, changing source formats, and model outputs that may be wrong.",
    points: [
      "Make source timestamps and stale data obvious.",
      "Separate recorded observations from generated interpretation.",
      "Treat model evaluation as a prerequisite for product claims.",
    ],
  },
  {
    title: "Product strategy",
    body: "Begin with reliable ingestion and a useful research interface. Add a model-assisted view only after defining evaluation data, failure thresholds, and a human-review path. No trading or investment outcome is promised.",
  },
  {
    title: "User flow",
    body: "A user selects an instrument, checks source freshness, compares available observations, and optionally inspects a clearly attributed analytical output.",
    points: [
      "Select → check freshness → inspect data",
      "Request analysis → view limitations",
      "Compare observations → export research notes",
    ],
  },
  {
    title: "Frontend engineering",
    body: "The proposed dashboard separates recorded data from generated interpretation. Loading, delayed, empty, and unavailable states are explicit. Charts need text summaries and must remain usable without color alone.",
  },
  {
    title: "Backend & APIs",
    body: "The proposed backend normalizes provider responses, tracks source timestamps, and applies request limits. Analytical jobs would execute separately from interactive API requests and return structured status information.",
  },
  {
    title: "Data model",
    body: "The proposed model records instruments, timestamped observations, ingestion runs, and versioned analysis outputs. A cache would reduce repeat reads only after defining a freshness policy. No real-time feed is connected to this preview.",
  },
  {
    title: "Authentication / security",
    body: "A production version would keep data-provider credentials on the server, enforce per-user access, and separate untrusted provider text from any model instructions. Provider licensing and retention constraints would need to be confirmed before launch.",
  },
  {
    title: "Performance",
    body: "The measurement plan covers cached query latency, ingestion delays, incremental chart rendering, and bounded analytical jobs. No prediction accuracy or performance benchmark has been supplied.",
  },
  {
    title: "Testing",
    body: "Proposed tests cover stale inputs, provider outages, schema changes, missing observations, model timeouts, and numerical validation. Evaluation would use a documented holdout process before any predictive capability is claimed.",
  },
  {
    title: "Deployment",
    body: "The proposed release separates ingestion jobs, interactive APIs, storage, and an analytical worker. Observability would track freshness, job failure, cost, and provider availability.",
  },
  {
    title: "Results",
    body: "This is a concept study with a synthetic interface preview. There is no connected market feed, deployed ML model, verified accuracy, or investment-performance claim.",
  },
  {
    title: "Lessons",
    body: "Data freshness and uncertainty belong in the interface. A model output without provenance or evaluation is not a trustworthy product feature. This is a design principle, not a reported implementation result.",
  },
];

export const projects: Project[] = [
  {
    slug: "clinic-growth-platform",
    number: "01",
    title: "Clinic Growth Platform",
    shortTitle: "Clinic Growth",
    category: "LEAD GENERATION / FULL STACK / AUTOMATION",
    summary: "From the first enquiry to a clear next step.",
    problem: "Appointment enquiries get scattered across calls and messages.",
    solution:
      "A proposed website, enquiry queue, and notification workflow in one connected system.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "REST API"],
    capabilities: ["Frontend", "Backend", "Database", "Automation"],
    status: "Concept study",
    disclosure:
      "Concept project — synthetic clinic content. No client relationship or production results are claimed.",
    visual: "clinic",
    liveUrl: null,
    githubUrl: null,
    metrics: [],
    results:
      "Proposed patient-to-staff workflow. No measured results available.",
    sections: clinicSections,
    architecture: pipeline([
      ["Patient", "client", "Discovers the clinic and starts an enquiry."],
      [
        "Website",
        "frontend",
        "Explains services and accepts appointment requests.",
      ],
      ["Appointment API", "backend", "Validates and records the request."],
      ["Database", "database", "Stores enquiries and their status history."],
      ["Clinic console", "cloud", "Gives staff an owned follow-up queue."],
      [
        "Notifications",
        "notification",
        "Delivers status updates with visible failures.",
      ],
    ]),
  },
  {
    slug: "hyperlocal-commerce",
    number: "02",
    title: "Hyperlocal Multi-Vendor Commerce & On-Demand Dispatch Platform",
    shortTitle: "Hyperlocal Commerce",
    heroHeadline: "HYPERLOCAL COMMERCE & ON-DEMAND DISPATCH",
    role: "Lead Full-Stack Architect & Freelance Engineer",
    timeline: "Startup Prototype & MVP Stage",
    scope: "Architecture · Marketplace · Logistics · Authentication",
    category: "FULL-STACK SYSTEM / MARKETPLACE / LOGISTICS",
    summary:
      "Multi-role commerce and logistics platform connecting customers, merchants, delivery agents, and platform operations through a unified hyperlocal system.",
    problem:
      "Multi-role operational fragmentation, edge SSR session drift, build-time runtime fragility, and sensitive tenant data isolation across four independent user groups.",
    solution:
      "A unified architecture combining Next.js 16 edge middleware RBAC, lazy-evaluated Supabase client factories, PostgreSQL Row-Level Security, real-time dispatch queues, and idempotent Razorpay checkout.",
    stack: [
      "NEXT.JS 16",
      "TYPESCRIPT",
      "SUPABASE",
      "POSTGRESQL",
      "RLS",
      "RAZORPAY",
      "RBAC",
      "LOGISTICS",
    ],
    capabilities: [
      "Architecture",
      "Full-Stack",
      "Marketplace",
      "Logistics",
      "Security",
    ],
    status: "Production-Ready MVP",
    disclosure:
      "Startup Prototype & MVP Stage. Built as an enterprise-grade full-stack platform ready for investor demonstration and merchant onboarding.",
    visual: "hyperlocal",
    liveUrl: null,
    githubUrl: null,
    metrics: [
      {
        label: "Optimized Routes",
        value: "130+",
        source: "Compiled static, SSG, and server routes with zero errors",
      },
      {
        label: "Middleware Gating",
        value: "Sub-100ms",
        source: "Edge middleware role validation and route redirection",
      },
      {
        label: "Auth Redirection",
        value: "100%",
        source: "Seamless client/server token synchronization",
      },
      {
        label: "Release Status",
        value: "Production MVP",
        source: "Documented domain repos & unit test coverage",
      },
    ],
    results:
      "Successfully architected and deployed over 130 optimized routes with sub-100ms edge middleware gating, 100% reliable auth synchronization, and verified domain test suites.",
    sections: hyperlocalSections,
    architecture: pipeline([
      [
        "Customer Portal",
        "client",
        "Discovers local products, builds cart, and initiates on-demand order.",
      ],
      [
        "Marketplace Surface",
        "frontend",
        "Next.js 16 App Router interface with instant catalog discovery.",
      ],
      [
        "Edge Middleware",
        "cloud",
        "Sub-100ms session validation, role gating, and cookie auth.",
      ],
      [
        "Supabase Core & RLS",
        "database",
        "PostgreSQL multi-tenant data isolation with Row-Level Security.",
      ],
      [
        "Merchant Hub",
        "frontend",
        "Manages catalog lifecycle, bulk inventory, and order packaging.",
      ],
      [
        "Dispatch Fleet",
        "client",
        "Automated courier task queues, status heartbeats, and SLA tracking.",
      ],
    ]),
  },
  {
    slug: "stock-intelligence",
    number: "03",
    title: "AI Stock Intelligence Platform",
    shortTitle: "Stock Intelligence",
    category: "AI EXPLORATION / FULL STACK / DATA",
    summary: "Make data understandable. Keep uncertainty visible.",
    problem: "Fragmented data makes freshness and context difficult to assess.",
    solution:
      "A proposed research dashboard with a separate, evaluable analysis component.",
    stack: ["Next.js", "Python", "PostgreSQL", "Redis"],
    capabilities: ["Frontend", "Backend", "Database", "AI"],
    status: "Concept study",
    disclosure:
      "Exploratory system design with synthetic data. No live data, model accuracy, or financial results are claimed.",
    visual: "intelligence",
    liveUrl: null,
    githubUrl: null,
    metrics: [],
    results:
      "Proposed data-to-analysis architecture. No model or product results available.",
    sections: intelligenceSections,
    architecture: pipeline([
      [
        "Market source",
        "external-service",
        "Provides timestamped observations.",
      ],
      ["Data API", "backend", "Normalizes records and checks freshness."],
      [
        "Analysis service",
        "ai",
        "An optional, separately evaluated analytical component.",
      ],
      [
        "Data / cache",
        "cache",
        "Stores observations with defined freshness rules.",
      ],
      ["Research API", "backend", "Exposes data and analysis with provenance."],
      ["Dashboard", "frontend", "Keeps sources and uncertainty visible."],
    ]),
  },
];
export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
