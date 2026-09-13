import type { Architecture, CaseSection, Project } from "@/types/content";

function pipeline(
  labels: [string, Architecture["nodes"][number]["kind"], string][],
): Architecture {
  return {
    nodes: labels.map(([label, kind, description], index) => ({
      id: `n${index}`,
      label,
      kind,
      description,
      x: index % 2 === 0 ? 28 : 72,
      y: 10 + index * 16,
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
const operationsSections: CaseSection[] = [
  {
    title: "Overview",
    body: "Thendral is presented here as an operations-system concept for tracking street-light maintenance. The project name comes from the brief; implementation evidence and an organization relationship have not been supplied.",
  },
  {
    title: "Business problem",
    body: "A reported fault is difficult to manage when location, assignment, field work, and resolution live in separate conversations. The proposed product makes the lifecycle visible to dispatchers and field staff.",
  },
  {
    title: "Constraints",
    body: "The design assumes mobile field use, imperfect connectivity, and distinct responsibilities between dispatch and maintenance.",
    points: [
      "Keep field updates concise and touch-friendly.",
      "Show whether an update is pending, saved, or failed.",
      "Prevent one role from changing another role’s protected fields.",
    ],
  },
  {
    title: "Product strategy",
    body: "Start with the fault-to-resolution workflow: record a fault, assign it, update progress, and review the result. Define role permissions and status transitions before adding reporting or optimization.",
  },
  {
    title: "User flow",
    body: "A dispatcher records a location and fault. An authorized supervisor assigns a technician. The technician views assigned work and submits a status update. A supervisor verifies completion.",
    points: [
      "Report → triage → assign",
      "Acknowledge → investigate → update",
      "Review → resolve or reopen",
    ],
  },
  {
    title: "Frontend engineering",
    body: "A proposed mobile interface emphasizes the current assignment and its next valid action. A desktop queue exposes filtering and ownership. Failed network requests retain the user’s draft and offer an explicit retry.",
  },
  {
    title: "Backend & APIs",
    body: "The proposed API enforces valid transitions and role permissions. Concurrent updates would use a record version so a stale client cannot silently overwrite a newer assignment.",
  },
  {
    title: "Data model",
    body: "The proposed relational model connects assets, reported faults, assignments, users, and status events. Query indexes would follow real queue filters such as assignee, state, and location; no database optimization result is claimed.",
  },
  {
    title: "Authentication / security",
    body: "A production implementation would enforce dispatcher, supervisor, and technician permissions on every protected endpoint. Audit events would record important mutations. Private operational data would stay outside public project previews.",
  },
  {
    title: "Performance",
    body: "The measurement plan includes queue pagination, bounded API payloads, and field-device testing under limited bandwidth. Offline synchronization would be a separately scoped capability, not an implied feature.",
  },
  {
    title: "Testing",
    body: "Proposed scenarios include conflicting assignments, invalid state transitions, denied role actions, network interruptions, and reopened work. Test results for an implemented Thendral system are not available.",
  },
  {
    title: "Deployment",
    body: "A potential release uses a web frontend, a versioned API, and relational storage. The release checklist would include schema migrations, role seeds, backup verification, and a rollback plan.",
  },
  {
    title: "Results",
    body: "This study provides a proposed workflow and architecture. It does not claim a deployed system, active organization, faster resolution time, or user adoption.",
  },
  {
    title: "Lessons",
    body: "Operations software needs explicit ownership and state transitions. A dashboard cannot solve an ambiguous handoff by itself. This is a design conclusion from the concept, not a measured production outcome.",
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
    slug: "thendral",
    number: "02",
    title: "Thendral",
    shortTitle: "Thendral",
    category: "OPERATIONS / FULL-STACK SYSTEM",
    summary: "One shared view of work happening on the ground.",
    problem:
      "Field tasks lose context between reporting, assignment, and resolution.",
    solution:
      "A proposed role-based operations platform connecting dispatchers and field teams.",
    stack: ["React", "Node.js", "PostgreSQL", "REST API"],
    capabilities: ["Frontend", "Backend", "Database"],
    status: "Concept study",
    disclosure:
      "Operations concept based on the supplied project brief. Implementation and organization details are unverified.",
    visual: "operations",
    liveUrl: null,
    githubUrl: null,
    metrics: [],
    results:
      "Proposed role-based maintenance workflow. No measured results available.",
    sections: operationsSections,
    architecture: pipeline([
      ["Field team", "client", "Views assignments and records progress."],
      ["Mobile interface", "frontend", "Shows the next valid task action."],
      [
        "Operations API",
        "backend",
        "Enforces role and state-transition rules.",
      ],
      ["PostgreSQL", "database", "Tracks assets, work orders, and history."],
      ["Dispatch console", "cloud", "Supports triage, assignment, and review."],
      [
        "Status updates",
        "notification",
        "Keeps responsible team members informed.",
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
