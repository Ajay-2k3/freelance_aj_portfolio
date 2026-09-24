import Image from "next/image";
import {
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  Layers,
  Zap,
  Lock,
  Server,
  Code2,
  CheckCircle2,
  ArrowDown,
  Gauge,
  KeyRound,
  FileCheck2,
  User,
  CreditCard,
  Navigation,
  UserCheck,
  Activity,
  Database,
} from "lucide-react";

export function RoleEcosystemCards() {
  const roles = [
    {
      num: "01",
      title: "CONSUMER",
      subtitle: "Customer Ecosystem",
      icon: ShoppingBag,
      items: [
        "Discover products across local vendor catalogs",
        "Manage real-time cart with location-based pricing",
        "Place instant on-demand orders via Razorpay",
        "Manage multiple delivery addresses and profiles",
        "Track orders live from merchant packing to doorstep delivery",
      ],
    },
    {
      num: "02",
      title: "MERCHANT",
      subtitle: "Vendor Fulfillment Portal",
      icon: Store,
      items: [
        "Manage full catalog lifecycle and variant pricing",
        "Control real-time stock levels with bulk inventory updates",
        "Process incoming orders and update fulfillment states",
        "Signal order packaging ready for courier dispatch",
        "Inspect earnings analytics, order history, and payout summaries",
      ],
    },
    {
      num: "03",
      title: "FLEET AGENT",
      subtitle: "Logistics & Dispatch Fleet",
      icon: Truck,
      items: [
        "Receive automated dispatch assignments based on proximity",
        "Broadcast live geolocation coordinates and driver status heartbeat",
        "Update delivery status milestones (assigned, en route, delivered)",
        "Monitor task queues and active route SLA thresholds",
        "Complete secure order handoff and delivery confirmation",
      ],
    },
    {
      num: "04",
      title: "PLATFORM ADMIN",
      subtitle: "Operations & Governance",
      icon: ShieldCheck,
      items: [
        "Review and approve merchant verification and onboarding workflows",
        "Monitor platform-wide telemetry, API latency, and error states",
        "Review immutable audit logs and order dispute resolutions",
        "Track marketplace gross merchandise value (GMV) and revenue trends",
        "Manage cross-ecosystem customer and vendor support tickets",
      ],
    },
  ];

  return (
    <div className="role-ecosystem-grid">
      {roles.map((role) => {
        const Icon = role.icon;
        return (
          <div key={role.num} className="role-card">
            <div className="role-card-header">
              <span className="role-number">{role.num}</span>
              <Icon size={18} className="role-icon" />
            </div>
            <h3 className="role-title">{role.title}</h3>
            <p className="role-subtitle">{role.subtitle}</p>
            <ul className="role-list">
              {role.items.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function SystemArchitectureFlow() {
  const pipeline1 = [
    {
      step: "01",
      tag: "ACTOR · CONSUMER",
      title: "CUSTOMER",
      desc: "Browses verified vendor catalogs, configures cart, and triggers on-demand dispatch.",
      icon: User,
    },
    {
      step: "02",
      tag: "FRONTEND · SSR & EDGE",
      title: "MARKETPLACE",
      desc: "Next.js 16 App Router interface with sub-100ms edge middleware gating & instant catalog indexing.",
      icon: ShoppingBag,
    },
    {
      step: "03",
      tag: "TRANSACTION · ENGINE",
      title: "ORDER / PAYMENT",
      desc: "Cryptographic HMAC SHA-256 validation via Razorpay webhooks with strict idempotency protection.",
      icon: CreditCard,
    },
    {
      step: "04",
      tag: "FULFILLMENT · PORTAL",
      title: "MERCHANT",
      desc: "Operational seller dashboard handling real-time order intake, inventory reservation, and packaging.",
      icon: Store,
    },
    {
      step: "05",
      tag: "LOGISTICS · QUEUE",
      title: "DISPATCH",
      desc: "Automated courier dispatch routing, proximity-based task queue, and SLA milestone alerting.",
      icon: Truck,
    },
    {
      step: "06",
      tag: "FLEET · COURIER",
      title: "DELIVERY AGENT",
      desc: "Mobile dispatch console reporting live GPS heartbeats, status transitions, and OTP customer handover.",
      icon: Navigation,
    },
  ];

  const pipeline2 = [
    {
      step: "01",
      tag: "OPERATOR · SUPERUSER",
      title: "PLATFORM ADMIN",
      desc: "Global supervisory console monitoring operational telemetry, platform health, and SLA compliance.",
      icon: ShieldCheck,
    },
    {
      step: "02",
      tag: "SECURITY · CONTROL",
      title: "GOVERNANCE",
      desc: "Edge-enforced Role-Based Access Control (RBAC) inspecting sessions before any protected view renders.",
      icon: Lock,
    },
    {
      step: "03",
      tag: "ONBOARDING · WORKFLOW",
      title: "MERCHANT APPROVAL",
      desc: "State machine managing vendor KYC verification, banking credentials, and catalog publishing status.",
      icon: UserCheck,
    },
    {
      step: "04",
      tag: "OBSERVABILITY · METRICS",
      title: "TELEMETRY / AUDITING",
      desc: "Immutable database audit logging, real-time courier heartbeats, and financial dispute resolution.",
      icon: Activity,
    },
  ];

  return (
    <div className="system-arch-visual">
      <div className="dual-pipeline-grid">
        {/* Pipeline 01 */}
        <div className="pipeline-column">
          <div className="pipeline-header">
            <span className="pipeline-badge-tag">
              PIPELINE 01 · ORDER LIFECYCLE & DISPATCH
            </span>
            <h4>Commerce & On-Demand Dispatch</h4>
            <p>
              High-frequency transactional flow from customer checkout to
              doorstep fulfillment.
            </p>
          </div>
          <div className="vertical-flow-nodes">
            {pipeline1.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="flow-node-wrapper">
                  <div className="vertical-node">
                    <div className="node-top-bar">
                      <span className="node-step-badge">{item.step}</span>
                      <span className="node-tag">{item.tag}</span>
                      <Icon
                        size={16}
                        className="node-icon"
                        aria-hidden="true"
                      />
                    </div>
                    <strong className="node-title">{item.title}</strong>
                    <p className="node-desc">{item.desc}</p>
                  </div>
                  {index < pipeline1.length - 1 && (
                    <div className="flow-v-connector" aria-hidden="true">
                      <div className="v-line" />
                      <ArrowDown size={14} className="v-arrow" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Pipeline 02 */}
        <div className="pipeline-column pipeline-governance-column">
          <div className="pipeline-header">
            <span className="pipeline-badge-tag">
              PIPELINE 02 · PLATFORM GOVERNANCE & CONTROL
            </span>
            <h4>Platform Operations & Policy Control</h4>
            <p>
              Administrative lifecycle, merchant verification gating, and
              system-wide telemetry.
            </p>
          </div>
          <div className="vertical-flow-nodes">
            {pipeline2.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="flow-node-wrapper">
                  <div className="vertical-node">
                    <div className="node-top-bar">
                      <span className="node-step-badge">{item.step}</span>
                      <span className="node-tag">{item.tag}</span>
                      <Icon
                        size={16}
                        className="node-icon"
                        aria-hidden="true"
                      />
                    </div>
                    <strong className="node-title">{item.title}</strong>
                    <p className="node-desc">{item.desc}</p>
                  </div>
                  {index < pipeline2.length - 1 && (
                    <div className="flow-v-connector" aria-hidden="true">
                      <div className="v-line" />
                      <ArrowDown size={14} className="v-arrow" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Platform Control Summary Card inside column 2 to balance column heights */}
            <div className="pipeline-governance-summary">
              <span className="summary-eyebrow">SECURITY GUARANTEE</span>
              <h5>Zero-Trust Cross-Role Isolation</h5>
              <p>
                Vendors cannot inspect competing merchants, couriers view only
                assigned active deliveries, and unverified accounts cannot
                interact with public store fronts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Multi-Tenant Database Core Foundation */}
      <div className="database-foundation-card">
        <div className="foundation-header">
          <div className="foundation-icon-box">
            <Database size={22} className="foundation-icon" />
          </div>
          <div>
            <span className="foundation-badge">
              UNIFIED DATABASE ARCHITECTURE
            </span>
            <h4 className="foundation-title">
              PostgreSQL Multi-Tenant Core with Row-Level Security (RLS)
            </h4>
          </div>
        </div>
        <p className="foundation-text">
          A single relational PostgreSQL schema powers all four operational
          roles without fragmented micro-databases. Security policies are
          enforced directly at the SQL row level via Supabase Auth JWT claims,
          guaranteeing uncompromising tenant isolation across customers,
          merchants, logistics couriers, and administrators.
        </p>
        <div className="foundation-pills">
          <span className="foundation-pill">
            <CheckCircle2 size={13} /> Customer Profile & Cart Scoping
          </span>
          <span className="foundation-pill">
            <CheckCircle2 size={13} /> Merchant Catalog & Revenue Isolation
          </span>
          <span className="foundation-pill">
            <CheckCircle2 size={13} /> Fleet Courier Proximity Task Gating
          </span>
          <span className="foundation-pill">
            <CheckCircle2 size={13} /> Cryptographic Idempotency Registries
          </span>
        </div>
      </div>
    </div>
  );
}

export function KeyResultsMetrics() {
  const metrics = [
    {
      value: "130+",
      label: "Optimized Routes",
      desc: "Successfully compiled and deployed over 130 static, SSG, and server-rendered routes with zero build errors.",
      icon: Layers,
    },
    {
      value: "SUB-100ms",
      label: "Middleware Gating",
      desc: "Edge middleware validates authenticated roles and directs users to their respective consoles with minimal latency.",
      icon: Gauge,
    },
    {
      value: "100%",
      label: "Reliable Auth Redirection",
      desc: "Resolved complex client-side session synchronization to provide seamless authentication without unnecessary refreshes or session drops.",
      icon: KeyRound,
    },
    {
      value: "PRODUCTION-READY",
      label: "MVP Stage",
      desc: "Delivered a robust codebase with unit tests and documented domain repositories, prepared for client investor demonstrations and pilot merchant onboarding.",
      icon: FileCheck2,
    },
  ];

  return (
    <div className="results-metrics-grid">
      {metrics.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="result-metric-card">
            <div className="result-metric-top">
              <span className="result-metric-value">{item.value}</span>
              <Icon size={18} className="result-metric-icon" />
            </div>
            <strong className="result-metric-label">{item.label}</strong>
            <p className="result-metric-desc">{item.desc}</p>
          </div>
        );
      })}
    </div>
  );
}

export function TechStackGrid() {
  const stackGroups = [
    {
      category: "Frontend & Framework",
      items: [
        "Next.js 16",
        "App Router",
        "React",
        "Server Components",
        "Turbopack",
        "TypeScript",
      ],
    },
    {
      category: "UI & Design System",
      items: [
        "Tailwind CSS",
        "Lucide Icons",
        "Responsive Mobile-First",
        "Semantic Tokens",
      ],
    },
    {
      category: "Backend & Database",
      items: [
        "PostgreSQL",
        "Supabase",
        "Row-Level Security (RLS)",
        "Supabase Edge Functions",
      ],
    },
    {
      category: "Authentication",
      items: [
        "Supabase Auth",
        "SSR Cookies",
        "JWT Bearer Authentication",
        "Multi-Role Session Sync",
      ],
    },
    {
      category: "Payments & Integrations",
      items: [
        "Razorpay Payment Gateway",
        "Cryptographic HMAC Verification",
        "Cloudinary Media Pipeline",
      ],
    },
    {
      category: "Testing & Reliability",
      items: [
        "Jest Unit Testing",
        "Supertest API Testing",
        "TypeScript Strict Mode",
        "Automated Linting",
      ],
    },
  ];

  return (
    <div className="tech-stack-showcase">
      {stackGroups.map((group) => (
        <div key={group.category} className="stack-group-card">
          <span className="stack-group-category">{group.category}</span>
          <div className="stack-chip-list">
            {group.items.map((tech) => (
              <span key={tech} className="stack-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function EngineeringPillars() {
  const pillars = [
    {
      title: "EDGE AUTHENTICATION",
      desc: "Role-aware routing and session validation at the edge with Next.js 16 Edge Middleware, preventing unauthorized SSR hydration before sensitive views execute.",
      icon: Zap,
    },
    {
      title: "MULTI-TENANT DATA ISOLATION",
      desc: "Supabase PostgreSQL + Row-Level Security (RLS) guaranteeing physical SQL boundaries between customer orders, merchant inventories, and logistics tasks.",
      icon: Lock,
    },
    {
      title: "REAL-TIME OPERATIONS",
      desc: "Dispatch event pipelines, courier delivery status heartbeats, location updates, and merchant operational workflows synchronized in real time.",
      icon: Truck,
    },
    {
      title: "TRANSACTIONAL SAFETY",
      desc: "Razorpay cryptographic signature verification and idempotent webhook handlers guarding against network duplication, double-charging, and stock race conditions.",
      icon: ShieldCheck,
    },
    {
      title: "BUILD RESILIENCE",
      desc: "Lazy runtime evaluation and fault-tolerant micro-clients ensuring headless CI/CD builds compile cleanly without premature remote database connections.",
      icon: Server,
    },
    {
      title: "TESTING & INTEGRITY",
      desc: "Jest, Supertest, and strict TypeScript schema validation establishing predictable API contracts and regression protection across all four domains.",
      icon: Code2,
    },
  ];

  return (
    <div className="engineering-pillars-grid">
      {pillars.map((pillar) => {
        const Icon = pillar.icon;
        return (
          <div key={pillar.title} className="pillar-card">
            <div className="pillar-header">
              <Icon size={16} className="pillar-icon" />
              <h4>{pillar.title}</h4>
            </div>
            <p>{pillar.desc}</p>
          </div>
        );
      })}
    </div>
  );
}

export function ProjectVisualShowcase() {
  return (
    <div className="project-visual-showcase">
      <div className="showcase-primary-frame">
        <div className="frame-bar">
          <span className="frame-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="frame-url">
            https://flowerly.marketplace/chennai
          </span>
          <span className="frame-status">ETA 20–35 MIN</span>
        </div>
        <div className="frame-image-wrapper">
          <Image
            src="/demos/hyperlocal-marketplace.png"
            alt="Flowerly Hyperlocal Marketplace Customer Interface: Fresh flowers, garlands, and daily subscriptions from accredited Tamil Nadu sellers"
            width={1200}
            height={630}
            priority
            className="frame-image"
          />
        </div>
        <div className="frame-caption">
          <strong>Marketplace Customer Interface</strong>
          <span>
            Instant discovery, location-aware ETAs, verified seller catalogs,
            and Razorpay checkout.
          </span>
        </div>
      </div>

      <div className="technical-compositions-grid">
        <div className="composition-card">
          <div className="composition-header">
            <span className="mini-tag">02 / PORTAL</span>
            <strong>Merchant Operations Dashboard</strong>
          </div>
          <p>
            Product catalog lifecycle, bulk inventory batch processing,
            fulfillment state updates, and earnings analytics.
          </p>
          <div className="mock-code-strip">
            <code>catalog.batchUpdate() → inventory.sync() → order.pack()</code>
          </div>
        </div>

        <div className="composition-card">
          <div className="composition-header">
            <span className="mini-tag">03 / FLEET</span>
            <strong>Logistics & Delivery Fleet Console</strong>
          </div>
          <p>
            Geolocation update listeners, status heartbeat APIs, proximity
            dispatch queues, and SLA alert monitoring.
          </p>
          <div className="mock-code-strip">
            <code>
              agent.heartbeat() → dispatch.assign(proximity) → SLA.track()
            </code>
          </div>
        </div>

        <div className="composition-card">
          <div className="composition-header">
            <span className="mini-tag">04 / ADMIN</span>
            <strong>Platform Operations & Telemetry</strong>
          </div>
          <p>
            Vendor verification approval workflows, cross-platform telemetry,
            immutable audit trails, and GMV trend visualizations.
          </p>
          <div className="mock-code-strip">
            <code>admin.verifyVendor() → audit.log() → telemetry.stream()</code>
          </div>
        </div>
      </div>
    </div>
  );
}
