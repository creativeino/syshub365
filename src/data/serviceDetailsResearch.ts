export interface DetailedCapability {
  title: string;
  detail: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface ServiceDeliverable {
  artifact: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceResearchDetail {
  executiveBrief: string;
  standards: string[];
  engagementTimeline: string;
  idealFor: string;
  capabilities: DetailedCapability[];
  challenges: ChallengeSolution[];
  deliverables: ServiceDeliverable[];
  faqs: ServiceFAQ[];
}

export const serviceResearchMap: Record<string, ServiceResearchDetail> = {
  "erp-solutions": {
    executiveBrief:
      "Most growing enterprises lose 12–18 hours per employee each week reconciling disconnected spreadsheets across finance, procurement, and warehouse teams. Rather than forcing your operations into rigid off-the-shelf templates, we engineer modular ERP systems tailored to your exact approval hierarchies, tax rules, multi-currency ledgers, and inventory workflows—creating a single auditable source of truth across every department.",
    standards: ["ISO 20022 Ready", "Role-Based Access (RBAC)", "Immutable Audit Trails", "Zero-Loss Migration"],
    engagementTimeline: "8–16 Weeks (Phased Module Rollout)",
    idealFor: "Multi-branch enterprises, distributors, manufacturers & logistics groups outgrowing spreadsheets or legacy accounting tools.",
    capabilities: [
      {
        title: "Multi-Entity Financial & Ledger Core",
        detail: "Automated general ledger entries, multi-currency reconciliation, tax compliance rules, and real-time P&L visibility across branches.",
      },
      {
        title: "Supply Chain & Warehouse Orchestration",
        detail: "Live SKU stock tracking, barcode/RFID receiving, automated reorder thresholds, and multi-warehouse transfer approvals.",
      },
      {
        title: "Procurement & Vendor Lifecycle",
        detail: "Purchase requisition workflows, 3-way PO-to-invoice matching, vendor scorecards, and automated payment batch scheduling.",
      },
      {
        title: "Human Capital & Payroll Sync",
        detail: "Departmental cost centers, attendance/shift mapping, leave approvals, and encrypted payroll journal posting.",
      },
      {
        title: "Executive BI & Exception Alerts",
        detail: "Role-filtered dashboards highlighting margin leakage, overdue receivables, slow-moving stock, and budget variance in real time.",
      },
    ],
    challenges: [
      {
        challenge: "Conflicting numbers between accounting, sales, and warehouse spreadsheets",
        solution: "Event-driven unified database schema where every inventory scan or order immediately updates financial ledgers with full traceability.",
      },
      {
        challenge: "High license fees and low adoption on bloated legacy ERP suites",
        solution: "Clean, role-specific web interfaces engineered around how your staff actually work—cutting training time from months to days.",
      },
      {
        challenge: "Risk of corrupt records or operational downtime during migration",
        solution: "Staged shadow-run migrations with automated row-count and financial-balance checksum verification before final cutover.",
      },
    ],
    deliverables: [
      {
        artifact: "Operational & Data-Flow Blueprint",
        description: "Complete ERD database schema, entity-relationship mapping, and documented approval state machines across departments.",
      },
      {
        artifact: "Custom ERP Modules & API Layer",
        description: "Production codebase with Finance, Inventory, Procurement, and Admin portals secured by strict RBAC and 2FA.",
      },
      {
        artifact: "Legacy Data Migration Scripts",
        description: "Idempotent ETL pipelines importing historical customers, vendors, SKUs, and opening balances with reconciliation logs.",
      },
      {
        artifact: "SOP Playbooks & Team Training",
        description: "Department-by-department user guides, admin runbooks, and recorded live training sessions for smooth rollout.",
      },
    ],
    faqs: [
      {
        question: "Do we need to replace our accounting software like QuickBooks, Xero, or SAP all at once?",
        answer: "No. We can either build bi-directional sync connectors into your existing accounting core during Phase 1 or migrate modules gradually by department so daily operations never pause.",
      },
      {
        question: "How do you guarantee historical financial balances stay accurate during migration?",
        answer: "We run parallel trial-balance and SKU stock-valuation reconciliations in a staging environment. Cutover only happens after automated scripts verify zero variance down to the decimal.",
      },
      {
        question: "Can different branches or managers only see their own region's data?",
        answer: "Yes. Every record and report enforces tenant, branch, and role-level permissions with full immutable audit logging of who viewed, approved, or edited any figure.",
      },
      {
        question: "Who owns the source code and ERP database after launch?",
        answer: "You retain 100% ownership of the source code, database schema, infrastructure templates, and documentation with zero per-seat vendor lock-in.",
      },
    ],
  },

  "data-analytics": {
    executiveBrief:
      "Dashboards fail when teams argue over which number is right. Effective analytics starts with metric governance—defining exact calculation rules for revenue, churn, CAC, and margin before building a single chart. We engineer resilient ELT pipelines, governed cloud data warehouses, and self-serve BI layers where every executive KPI traces cleanly back to raw source events.",
    standards: ["dbt Semantic Layer", "Automated Data Quality Tests", "Row-Level Security", "Lineage Traceability"],
    engagementTimeline: "4–10 Weeks",
    idealFor: "Data-rich businesses with fragmented SaaS, database, and ad tools needing one trusted source of truth.",
    capabilities: [
      {
        title: "Resilient ELT & CDC Pipelines",
        detail: "Automated ingestion from PostgreSQL, MySQL, Stripe, CRMs, and ad platforms with schema-drift protection and retry alerts.",
      },
      {
        title: "Cloud Data Warehouse Modeling",
        detail: "Modular Snowflake or BigQuery star-schemas built in dbt with version-controlled transformations and automated freshness tests.",
      },
      {
        title: "Governed Semantic Metric Layer",
        detail: "Single codified definitions for ARR, gross margin, cohort retention, and LTV so finance and growth read identical numbers.",
      },
      {
        title: "Executive & Departmental BI",
        detail: "Fast, drill-down dashboards in Looker, Metabase, or custom React analytics views built for non-technical decision makers.",
      },
      {
        title: "Customer-Facing Embedded Analytics",
        detail: "White-labeled reporting portals inside your own SaaS product protected by tenant-isolated row-level security.",
      },
    ],
    challenges: [
      {
        challenge: "Finance, sales, and marketing report three different revenue figures every Monday",
        solution: "Centralized dbt transformation layer where metrics are defined once in version-controlled SQL and consumed across all tools.",
      },
      {
        challenge: "Analysts spend 80% of their week cleaning CSVs instead of analyzing trends",
        solution: "Scheduled incremental pipelines that automatically ingest, deduplicate, and validate data every hour.",
      },
      {
        challenge: "Slow, timing-out BI dashboards as event tables grow into millions of rows",
        solution: "Partitioned warehouse tables, pre-aggregated summary marts, and query-cost optimization keeping loads under 2 seconds.",
      },
    ],
    deliverables: [
      {
        artifact: "KPI Dictionary & Lineage Map",
        description: "Clear documentation defining every business metric formula and tracing it from raw source table to dashboard widget.",
      },
      {
        artifact: "Production Warehouse & dbt Repo",
        description: "Tested, modular SQL models with automated null/uniqueness/referential data-quality assertions on every run.",
      },
      {
        artifact: "Executive & Ops Dashboards",
        description: "Interactive revenue, operations, and cohort views with automated Slack/email anomaly alerts.",
      },
      {
        artifact: "Cost & Governance Controls",
        description: "Warehouse compute budgets, PII masking rules, and role-based access policies.",
      },
    ],
    faqs: [
      {
        question: "Which data warehouse and BI tools do you recommend?",
        answer: "We select based on your volume and budget—typically BigQuery or Snowflake paired with dbt for modeling, and Metabase, Looker, or custom Next.js charts for visualization.",
      },
      {
        question: "How do we know when a source API breaks or data goes stale?",
        answer: "Every pipeline includes freshness checks and automated alerting to Slack or email the moment an ingestion job fails or row counts deviate unexpectedly.",
      },
      {
        question: "Can we embed these dashboards inside our client portal?",
        answer: "Yes. We implement strict row-level security and signed tokens so each customer only sees their own isolated analytics inside your product.",
      },
      {
        question: "How much data engineering maintenance is required after launch?",
        answer: "Very little—our dbt tests and managed connectors handle routine schema changes, and we provide clear runbooks plus optional ongoing SLA monitoring.",
      },
    ],
  },

  "product-strategy": {
    executiveBrief:
      "Over 40% of software products stall not from poor code, but from building features nobody urgently needs. Our Product Strategy & MVP process validates buyer demand, sharpens positioning, and tests interactive prototypes with real users before heavy engineering begins—then ships a clean, typed production MVP in weeks rather than quarters.",
    standards: ["Hypothesis-Driven Scope", "Clickable Figma Validation", "Typed Production Code", "Event Instrumentation"],
    engagementTimeline: "6–8 Weeks to Live MVP",
    idealFor: "Founders, venture-backed startups & corporate innovation teams launching a new digital product or revenue line.",
    capabilities: [
      {
        title: "Market & Competitor Teardown",
        detail: "Structured research into buyer pain points, pricing willingness, incumbent gaps, and wedge positioning.",
      },
      {
        title: "Ruthless MVP Scope Prioritization",
        detail: "Separating Day-1 must-have value from v2 noise so your first release ships fast without sacrificing core quality.",
      },
      {
        title: "Interactive Prototype Testing",
        detail: "High-fidelity clickable flows validated with 5–8 target users to catch UX friction before writing backend code.",
      },
      {
        title: "Scalable Production Engineering",
        detail: "No throwaway no-code hacks—clean Next.js, TypeScript, and PostgreSQL architecture built to scale seamlessly post-traction.",
      },
      {
        title: "Activation & Funnel Telemetry",
        detail: "Product analytics wired from day one so every feature decision after launch is backed by real retention data.",
      },
    ],
    challenges: [
      {
        challenge: "Burning 6+ months of budget on a bloated v1 before a single user tries it",
        solution: "Focused 6–8 week MVP delivery concentrated exclusively on the single highest-value workflow.",
      },
      {
        challenge: "Having to rebuild a cheap prototype from scratch once traction hits",
        solution: "Production-grade typed codebase, automated tests, and clean database design ready for scale from Day 1.",
      },
      {
        challenge: "Unclear engineering estimates and shifting scope mid-project",
        solution: "Locked milestone specs, weekly live demos, and transparent backlog prioritization.",
      },
    ],
    deliverables: [
      {
        artifact: "Product Strategy & PRD Blueprint",
        description: "Validated user personas, competitive gap analysis, feature prioritization matrix, and technical architecture plan.",
      },
      {
        artifact: "Tested Interactive Prototype",
        description: "Complete Figma flows covering onboarding, core value loops, billing, and edge states.",
      },
      {
        artifact: "Production MVP Application",
        description: "Live deployed web or mobile product with auth, payments, core workflows, and error monitoring.",
      },
      {
        artifact: "Post-Launch Iteration Roadmap",
        description: "Instrumented funnel metrics and a prioritized 90-day v2 engineering plan based on early adopter behavior.",
      },
    ],
    faqs: [
      {
        question: "Why build a custom MVP instead of a quick no-code tool?",
        answer: "No-code works for simple landing forms, but real SaaS logic, custom permissions, and complex integrations quickly hit walls. Our Next.js + TypeScript MVP ships nearly as fast while giving you full IP ownership.",
      },
      {
        question: "What happens if user feedback changes our direction mid-sprint?",
        answer: "Because we validate with clickable prototypes in Week 2 and ship in 1-week demos, pivots are caught early when changes cost hours instead of months.",
      },
      {
        question: "Can you help pitch or present the technical roadmap to investors?",
        answer: "Yes. Our architecture blueprint, unit-economics assumptions, and live working MVP directly strengthen seed and Series-A technical due diligence.",
      },
      {
        question: "Do you support the product after the MVP goes live?",
        answer: "Yes—you can transition seamlessly into a dedicated sprint team for v2 growth or an advisory maintenance retainer.",
      },
    ],
  },

  cybersecurity: {
    executiveBrief:
      "Automated scanners catch surface noise while missing the chained business-logic flaws, misconfigured cloud IAM roles, and leaked API secrets that actually cause breaches. We combine manual offensive penetration testing with cloud-infrastructure hardening to uncover real exploit paths and deliver verified, developer-ready remediations.",
    standards: ["OWASP ASVS & Top 10", "PTES Methodology", "CIS Cloud Benchmarks", "SOC 2 / ISO 27001 Aligned"],
    engagementTimeline: "2–6 Weeks (Audit + Verified Hardening)",
    idealFor: "Fintech, SaaS, healthcare & enterprise teams preparing for enterprise buyer security reviews, compliance, or high-traffic launches.",
    capabilities: [
      {
        title: "Manual & Automated Penetration Testing",
        detail: "Deep offensive testing of web apps, REST/GraphQL APIs, auth flows, multi-tenant isolation, and payment logic.",
      },
      {
        title: "Cloud & Infrastructure Security Audit",
        detail: "Reviewing AWS/Azure/GCP IAM least-privilege policies, VPC boundaries, S3/storage exposure, and Kubernetes hardening.",
      },
      {
        title: "Source Code & Supply-Chain SAST",
        detail: "Auditing authentication code, secret management, dependency CVEs, and CI/CD pipeline integrity.",
      },
      {
        title: "Practical Remediation Engineering",
        detail: "We don't just hand over a 90-page PDF—we work alongside your engineers to patch findings and verify every fix.",
      },
      {
        title: "Active Monitoring & Incident Readiness",
        detail: "WAF tuning, rate-limiting rules, centralized SIEM log alerting, and documented breach-response playbooks.",
      },
    ],
    challenges: [
      {
        challenge: "Generic scanner PDFs full of false positives that waste developer sprints",
        solution: "Human-verified exploit reproduction steps with CVSS severity ratings and exact code-level remediation patches.",
      },
      {
        challenge: "Enterprise deals stalled by customer security questionnaires & vendor audits",
        solution: "Prioritized hardening aligned to SOC 2 / ISO 27001 controls plus executive attestation summaries you can share with buyers.",
      },
      {
        challenge: "Hidden privilege escalation or IDOR bugs in multi-tenant APIs",
        solution: "Manual role-matrix testing ensuring no user or tenant can access cross-account records or admin actions.",
      },
    ],
    deliverables: [
      {
        artifact: "Executive & Technical Pentest Report",
        description: "Prioritized risk register with proof-of-concept steps, business impact analysis, and exact code/config fixes.",
      },
      {
        artifact: "Hardened Cloud & WAF Configuration",
        description: "Updated IAM policies, TLS 1.3 enforcement, security headers, rate-limiting, and encrypted secret vaults.",
      },
      {
        artifact: "Retest & Verification Certificate",
        description: "Independent re-verification confirming all critical and high-severity vulnerabilities are cleanly resolved.",
      },
      {
        artifact: "Incident Response & SIEM Runbook",
        description: "Actionable escalation protocols, log retention setup, and anomaly detection alerts.",
      },
    ],
    faqs: [
      {
        question: "Will penetration testing disrupt our live production users?",
        answer: "We primarily test against an isolated staging mirror or scheduled maintenance windows with strict rate controls so live customer traffic stays completely unaffected.",
      },
      {
        question: "Do you help our developers actually fix the vulnerabilities found?",
        answer: "Yes. Every finding includes concrete code examples, and our engineers join sprint review calls to verify and retest patches.",
      },
      {
        question: "Does your audit help us pass SOC 2 or ISO 27001?",
        answer: "Yes. We map findings directly to SOC 2 Type II and ISO 27001 technical controls and provide clean evidence reports for auditors.",
      },
      {
        question: "How quickly can you start if we have an urgent enterprise client review?",
        answer: "Discovery and threat modeling typically kick off within 3–5 business days, with initial high-risk findings shared as we uncover them.",
      },
    ],
  },

  "crm-solutions": {
    executiveBrief:
      "Most CRMs turn into expensive address books because reps hate updating clunky forms while customer chats live across WhatsApp, email, and support tickets. We design and integrate custom CRM ecosystems that capture touchpoints automatically, score buyer intent, and give leadership accurate pipeline forecasting without manual busywork.",
    standards: ["Omnichannel Auto-Sync", "Webhook Event Reliability", "Role-Gated Pipeline Views", "GDPR-Ready Consent"],
    engagementTimeline: "4–10 Weeks",
    idealFor: "B2B sales organizations, high-ticket service teams & multi-channel brands losing deals to slow follow-ups.",
    capabilities: [
      {
        title: "Bespoke Pipeline & Deal Architecture",
        detail: "Stages, SLA timers, automated task triggers, and approval gates built around your actual sales cycle.",
      },
      {
        title: "WhatsApp, Email & Call Auto-Logging",
        detail: "Every prospect message, meeting note, and call outcome synced automatically onto the unified customer timeline.",
      },
      {
        title: "Lead Routing & AI Intent Scoring",
        detail: "Instant territory assignment and automated prioritization based on firmographics, reply speed, and engagement.",
      },
      {
        title: "Billing, Quote & Support Integration",
        detail: "Live sync with Stripe, ERP invoicing, and helpdesk tickets so reps see full account health before calling.",
      },
      {
        title: "Forecasting & Rep Velocity Analytics",
        detail: "Stage conversion rates, bottleneck alerts, and weighted revenue forecasts updated in real time.",
      },
    ],
    challenges: [
      {
        challenge: "Leads go cold because WhatsApp/web inquiries sit unassigned for hours",
        solution: "Instant webhook capture with round-robin routing and automated 5-minute SLA escalation alerts.",
      },
      {
        challenge: "Sales reps spend Friday afternoons manually typing notes instead of selling",
        solution: "Zero-entry communication syncing and AI-assisted call/email summaries logged straight to the deal card.",
      },
      {
        challenge: "Leadership lacks trustworthy quarter-end revenue forecasts",
        solution: "Stage-exit criteria enforced in workflows paired with historical win-rate weighting.",
      },
    ],
    deliverables: [
      {
        artifact: "Sales & Support Process Map",
        description: "End-to-end lead lifecycle blueprint defining qualification rules, SLAs, and handoffs between marketing, sales, and success.",
      },
      {
        artifact: "Configured / Custom CRM Platform",
        description: "Clean, fast pipelines (custom-built or tailored HubSpot/Salesforce) with automated reminders and quote flows.",
      },
      {
        artifact: "Omnichannel & Billing Integrations",
        description: "Production connectors syncing web forms, email, WhatsApp Business API, calendar, and invoicing.",
      },
      {
        artifact: "Team Onboarding & Playbooks",
        description: "Role-specific training and dashboard setup so reps adopt the system from Week 1.",
      },
    ],
    faqs: [
      {
        question: "Should we customize HubSpot/Salesforce or build a bespoke CRM?",
        answer: "We audit your workflows first. If standard SaaS fits 85%+ of your needs, we customize and integrate it cleanly; if per-seat costs or unique industry workflows make SaaS rigid, we build a tailored custom CRM.",
      },
      {
        question: "Can you migrate our messy spreadsheets and old CRM history without duplicates?",
        answer: "Yes. We deduplicate contacts by normalized email/phone/domain and preserve historical notes, deals, and owners cleanly.",
      },
      {
        question: "Can WhatsApp Business messages appear inside each customer's CRM timeline?",
        answer: "Yes. Using official WhatsApp Business API webhooks, inbound and outbound threads log automatically against the right contact and deal.",
      },
      {
        question: "How do you ensure reps actually use the CRM after launch?",
        answer: "We eliminate repetitive form fields, automate data capture from email/calls, and keep the daily cockpit fast and single-screen.",
      },
    ],
  },

  "ecommerce-development": {
    executiveBrief:
      "Every 100ms of checkout latency and every extra form field measurably drops conversion rate. We engineer storefronts designed like high-converting sales machines—combining sub-second edge rendering, clean merchandising, localized payment gateways, and real-time inventory sync with your ERP and 3PL couriers.",
    standards: ["Core Web Vitals 90+", "PCI-DSS Payment Flow", "Sub-Second Edge Cache", "Multi-Currency & Tax"],
    engagementTimeline: "6–12 Weeks",
    idealFor: "D2C brands, wholesale B2B portals & multi-vendor marketplaces scaling beyond slow template themes.",
    capabilities: [
      {
        title: "Headless & Shopify Plus Storefronts",
        detail: "Bespoke Next.js storefronts delivering instant page transitions, rich product media, and zero template bloat.",
      },
      {
        title: "Frictionless Express Checkout",
        detail: "Single-page checkout with address autocomplete, Apple/Google Pay, Stripe, and regional COD/wallet support.",
      },
      {
        title: "ERP, Warehouse & Courier Sync",
        detail: "Real-time stock reservation preventing overselling, plus automated shipping label & tracking webhook updates.",
      },
      {
        title: "Faceted Search & Smart Merchandising",
        detail: "Typo-tolerant search, instant attribute filtering, bundle builders, and margin-aware upsells.",
      },
      {
        title: "SEO & Structured Product Schema",
        detail: "Server-rendered product pages with rich JSON-LD schema, canonical handling, and high organic discoverability.",
      },
    ],
    challenges: [
      {
        challenge: "High mobile cart abandonment caused by slow pages and multi-step checkouts",
        solution: "Edge-cached product pages and streamlined 1-page express checkout built mobile-first.",
      },
      {
        challenge: "Overselling out-of-stock SKUs during flash sales or multi-warehouse drops",
        solution: "Atomic inventory locking and real-time webhook sync between storefront and warehouse systems.",
      },
      {
        challenge: "Heavy plugin conflicts slowing down Shopify or WooCommerce themes",
        solution: "Clean modular architecture replacing bloated third-party scripts with fast native integrations.",
      },
    ],
    deliverables: [
      {
        artifact: "Conversion & UX Audit",
        description: "Funnel drop-off breakdown, speed benchmarks, and conversion-focused storefront wireframes.",
      },
      {
        artifact: "Production Storefront & Admin",
        description: "Responsive catalog, variant configurator, cart drawer, customer accounts, and headless CMS control.",
      },
      {
        artifact: "Payment, Tax & 3PL Connectors",
        description: "End-to-end tested payment webhooks, automated tax calculation, and fulfillment dispatch.",
      },
      {
        artifact: "Flash-Sale Load Test Report",
        description: "Verified concurrency and edge-caching benchmarks ensuring stability under peak promo traffic.",
      },
    ],
    faqs: [
      {
        question: "Do you recommend Shopify, Medusa, or a fully custom Next.js build?",
        answer: "For standard D2C brands, Shopify Plus (either custom theme or headless Next.js) delivers rapid time-to-market. For complex B2B pricing tiers, multi-vendor marketplaces, or custom fulfillment, Medusa or custom Next.js gives full flexibility.",
      },
      {
        question: "Can we integrate local regional payment gateways alongside Stripe?",
        answer: "Yes. We integrate Stripe, PayPal, Apple Pay, and local bank/wallet/COD gateways with clean fallback and webhook reconciliation.",
      },
      {
        question: "How do you protect our Google SEO rankings during a store redesign?",
        answer: "We map every legacy URL with permanent 301 redirects, preserve structured metadata, and boost Core Web Vitals scores.",
      },
      {
        question: "Can non-technical merchandisers easily update banners and collections?",
        answer: "Yes. Every build includes an intuitive CMS or Shopify admin preview so your marketing team launches campaigns without developer tickets.",
      },
    ],
  },

  "managed-services": {
    executiveBrief:
      "Unplanned downtime and reactive firefighting drain engineering velocity and customer trust. Our Managed IT & Support division acts as your proactive reliability team—combining 24/7 telemetry monitoring, automated patching, immutable backups, and clear SLA response commitments so your internal staff stays focused on core growth.",
    standards: ["SLA-Backed Response", "24/7 Observability", "Immutable Daily Backups", "Zero-Surprise Change Logs"],
    engagementTimeline: "2-Week Onboarding -> Ongoing SLA",
    idealFor: "Growing businesses needing enterprise reliability, round-the-clock monitoring & rapid technical support without hiring a full NOC.",
    capabilities: [
      {
        title: "24/7 Uptime & Anomaly Monitoring",
        detail: "Real-time infrastructure, API latency, SSL, and database health checks alerting engineers before users notice.",
      },
      {
        title: "Proactive Patching & Dependency Hygiene",
        detail: "Scheduled OS security updates, runtime upgrades, and vulnerability patching tested in staging before production.",
      },
      {
        title: "Tiered Helpdesk & Escalation Desk",
        detail: "Dedicated ticketing portal and Slack/Teams escalation channels with clear response and resolution SLAs.",
      },
      {
        title: "Backup & Disaster Recovery Drills",
        detail: "Automated encrypted snapshots paired with periodic restore testing to guarantee RPO/RTO targets.",
      },
      {
        title: "Cloud Spend & Resource Optimization",
        detail: "Monthly rightsizing of idle instances, storage tiers, and reserved capacity to trim unnecessary cloud bills.",
      },
    ],
    challenges: [
      {
        challenge: "Discovering site outages only when angry customers call support",
        solution: "Synthetic endpoint probes and APM error alerts catching regressions within seconds of occurrence.",
      },
      {
        challenge: "No documentation when original developers or IT contractors leave",
        solution: "Comprehensive onboarding audit creating living architecture diagrams, credential vaults, and incident runbooks.",
      },
      {
        challenge: "Unpredictable emergency retainer bills and recurring infrastructure bugs",
        solution: "Fixed monthly SLA coverage paired with root-cause postmortems that permanently fix repeat incidents.",
      },
    ],
    deliverables: [
      {
        artifact: "Infrastructure Baseline & Runbook",
        description: "Complete asset inventory, dependency map, backup schedule, and emergency recovery procedures.",
      },
      {
        artifact: "Live Telemetry & Alerting Stack",
        description: "Configured Grafana/Datadog/Prometheus dashboards with P1–P3 alert routing.",
      },
      {
        artifact: "Dedicated Support & SLA Portal",
        description: "Transparent ticket tracking, change logs, and guaranteed response times.",
      },
      {
        artifact: "Monthly Health & Cost Report",
        description: "Executive summary of uptime %, resolved incidents, security patches applied, and cloud savings.",
      },
    ],
    faqs: [
      {
        question: "Can you take over an existing application or server setup you didn't originally build?",
        answer: "Yes. Our 2-week onboarding phase audits your repositories, cloud resources, and access controls to document everything cleanly before assuming 24/7 management.",
      },
      {
        question: "What response times do your SLAs cover?",
        answer: "Critical production outages (P1) trigger immediate automated paging with under-15-minute response options, alongside clear SLAs for standard maintenance and feature tickets.",
      },
      {
        question: "How do you handle sensitive credentials and server access?",
        answer: "All access uses least-privilege named accounts, hardware MFA, and encrypted secret managers—never shared plain-text passwords.",
      },
      {
        question: "Can you also ship small feature improvements under the same retainer?",
        answer: "Yes. Many clients pair core infrastructure management with a monthly bank of engineering hours for enhancements.",
      },
    ],
  },

  "web-development": {
    executiveBrief:
      "Enterprise web platforms must remain fast, accessible, and rock-solid under heavy concurrency and complex permission rules. We architect modular TypeScript and Next.js applications backed by resilient APIs, pooled databases, and automated CI/CD pipelines—built cleanly so your internal engineers can maintain and extend them effortlessly.",
    standards: ["Type-Safe End-to-End", "Core Web Vitals Optimized", "OWASP Hardened", "Zero-Downtime CI/CD"],
    engagementTimeline: "6–14 Weeks",
    idealFor: "Enterprises & SaaS companies building customer portals, B2B platforms, internal consoles, or replacing aging monoliths.",
    capabilities: [
      {
        title: "High-Throughput Frontend Engineering",
        detail: "Server-rendered React & Next.js interfaces delivering instant navigation, responsive layouts, and clean accessibility.",
      },
      {
        title: "Scalable API & Microservice Backends",
        detail: "Strictly typed REST/GraphQL endpoints with rate-limiting, idempotency, background queues, and caching.",
      },
      {
        title: "Multi-Tenant Auth & Permissions",
        detail: "Enterprise SSO (SAML/OAuth2), organization workspaces, audit logs, and granular role-based access control.",
      },
      {
        title: "Legacy Platform Modernization",
        detail: "Strangler-fig migrations replacing brittle PHP/.NET/jQuery monoliths incrementally without disrupting live revenue.",
      },
      {
        title: "Automated Testing & Observability",
        detail: "Unit, integration, and Playwright E2E coverage paired with structured logs, distributed traces, and error tracking.",
      },
    ],
    challenges: [
      {
        challenge: "Slow, fragile legacy web apps that break whenever a small feature is added",
        solution: "Modular component architecture, strict TypeScript contracts, and automated regression tests on every PR.",
      },
      {
        challenge: "Database deadlocks and sluggish dashboards under peak user concurrency",
        solution: "Indexed queries, connection pooling, Redis edge caching, and async background job queues.",
      },
      {
        challenge: "Risky manual deployments causing unexpected Friday downtime",
        solution: "Automated CI/CD pipelines with staging previews, health checks, and instant zero-downtime rollbacks.",
      },
    ],
    deliverables: [
      {
        artifact: "System Architecture & API Spec",
        description: "OpenAPI/schema documentation, database ERD, caching strategy, and security threat model.",
      },
      {
        artifact: "Clean Type-Safe Repository",
        description: "Well-structured, linted, and documented frontend + backend codebase committed directly to your Git org.",
      },
      {
        artifact: "Automated Test & CI/CD Suite",
        description: "GitHub Actions workflows running build, lint, E2E checks, and automated preview deployments.",
      },
      {
        artifact: "Production Telemetry & Handover",
        description: "Configured error tracking, uptime probes, and technical walkthroughs for your internal team.",
      },
    ],
    faqs: [
      {
        question: "What tech stack do you use for enterprise web platforms?",
        answer: "Our core stack is Next.js, React, TypeScript, Node.js or Python (FastAPI), PostgreSQL, and Redis—chosen for reliability, hiring availability, and long-term maintainability.",
      },
      {
        question: "Can you integrate seamlessly with our existing ERP, CRM, or internal APIs?",
        answer: "Yes. We build typed integration adapters with retry queues and webhook verification so third-party outages never corrupt your app state.",
      },
      {
        question: "How do you ensure code quality if our own developers take over later?",
        answer: "We follow strict TypeScript linting, modular folder conventions, clear PR reviews, and comprehensive README/architecture docs inside the repo.",
      },
      {
        question: "How do you test performance before launch?",
        answer: "We run Lighthouse/Core Web Vitals audits and simulated k6 load tests against staging to verify latency targets under peak concurrent users.",
      },
    ],
  },

  "mobile-apps": {
    executiveBrief:
      "Users delete mobile apps within minutes if scrolling stutters, logins fail, or poor cellular signal wipes their progress. We engineer iOS and Android apps with native-grade 60 FPS responsiveness, resilient offline-first local storage, biometric security, and smooth App Store / Google Play compliance from first build to launch.",
    standards: ["60 FPS UI Performance", "Offline-First Local Sync", "Biometric & Secure Enclave", "Store Guideline Compliant"],
    engagementTimeline: "8–14 Weeks",
    idealFor: "Consumer apps, field-service operations, fintech wallets & SaaS platforms expanding to mobile.",
    capabilities: [
      {
        title: "Cross-Platform & Native Engineering",
        detail: "React Native / Flutter for rapid unified iOS & Android delivery, or pure Swift/Kotlin for hardware-intensive workloads.",
      },
      {
        title: "Offline-First Sync Architecture",
        detail: "Local SQLite persistence with conflict-free background sync so field teams and commuters never lose work.",
      },
      {
        title: "Device Hardware & Deep Linking",
        detail: "FaceID/TouchID biometrics, camera/QR scanning, geolocation, background push notifications, and universal deep links.",
      },
      {
        title: "Real-Time Live State & Chat",
        detail: "WebSocket-backed live order tracking, in-app messaging, and instant status updates.",
      },
      {
        title: "App Store & Play Store Release Ops",
        detail: "Automated Fastlane/EAS builds, privacy-nutrition compliance, TestFlight betas, and smooth store review approvals.",
      },
    ],
    challenges: [
      {
        challenge: "Maintaining two separate iOS and Android teams doubles cost and causes feature drift",
        solution: "Shared TypeScript/React Native or Flutter core keeping 90%+ logic unified while preserving native OS feel.",
      },
      {
        challenge: "Apps crashing or losing form inputs in elevators, warehouses, or weak 3G zones",
        solution: "Optimistic UI updates queued in encrypted local storage that sync automatically once connectivity returns.",
      },
      {
        challenge: "Painful App Store rejections delaying launch by weeks",
        solution: "Early Apple/Google guideline checks on permissions, account deletion, and IAP rules built into Sprint 1.",
      },
    ],
    deliverables: [
      {
        artifact: "Interactive Mobile Prototypes",
        description: "Touch-ergonomic iOS & Android screen flows verified for thumb reach, gestures, and dark/light states.",
      },
      {
        artifact: "Production iOS & Android Builds",
        description: "Signed TestFlight & Play Console binaries tested across real physical devices and screen densities.",
      },
      {
        artifact: "Cloud API & Push Backend",
        description: "Secure authentication, token refresh, media uploads, and Firebase/APNs notification delivery.",
      },
      {
        artifact: "Crashlytics & Release Automation",
        description: "Automated OTA updates, crash reporting, and store listing assets ready for public rollout.",
      },
    ],
    faqs: [
      {
        question: "Should we choose React Native, Flutter, or pure Native (Swift/Kotlin)?",
        answer: "For 90% of business and consumer apps, React Native or Flutter delivers native 60 FPS performance at nearly half the build and maintenance cost. We recommend pure Swift/Kotlin only for heavy 3D/AR, custom audio DSP, or specialized hardware SDKs.",
      },
      {
        question: "Will the app work cleanly if a user loses internet mid-task?",
        answer: "Yes. We architect local caching and optimistic sync queues so users can keep viewing records and submitting actions offline.",
      },
      {
        question: "Do you handle submitting the app to our Apple Developer and Google Play accounts?",
        answer: "Yes. We configure signing certificates, metadata, privacy disclosures, and shepherd the review through approval under your own company accounts.",
      },
      {
        question: "How are bugs fixed quickly after launch without waiting days for store review?",
        answer: "We set up staged rollouts and compliant over-the-air (OTA) JS updates for urgent non-native hotfixes alongside crash telemetry.",
      },
    ],
  },

  "ui-ux-design": {
    executiveBrief:
      "Great UI isn't decoration—it is cognitive clarity that turns confused visitors into confident users and cuts support tickets. We pair qualitative user research and information architecture with tokenized Figma design systems so every screen feels effortless, meets WCAG accessibility contrast, and hands off cleanly to developers.",
    standards: ["WCAG 2.1 AA Contrast", "Figma Design Tokens", "Interactive Usability Tests", "Component-Driven Specs"],
    engagementTimeline: "3–8 Weeks",
    idealFor: "SaaS platforms, complex B2B tools & consumer brands suffering from low activation, cluttered screens, or inconsistent UI.",
    capabilities: [
      {
        title: "UX Audit & Journey Diagnostics",
        detail: "Pinpointing drop-offs, redundant clicks, and cognitive friction across onboarding, search, and core workflows.",
      },
      {
        title: "Information Architecture & Wireframing",
        detail: "Structuring navigation, data tables, and multi-step forms so users find answers on the first glance.",
      },
      {
        title: "Tokenized Figma Design Systems",
        detail: "Reusable auto-layout components, typography scales, color tokens, and dark/light/hover/error states.",
      },
      {
        title: "Micro-Interactions & Motion Specs",
        detail: "Purposeful transition cues and interactive prototypes that clarify state changes without slowing users down.",
      },
      {
        title: "Developer-Ready Engineering Handoff",
        detail: "Clean Tailwind/CSS variable mappings, responsive breakpoints, and edge-case specs (empty, loading, error states).",
      },
    ],
    challenges: [
      {
        challenge: "Engineers keep guessing spacing, hover states, and mobile layouts during build",
        solution: "Complete component specs covering every breakpoint and interactive state—zero guesswork in implementation.",
      },
      {
        challenge: "Powerful software feels intimidating, causing high onboarding churn",
        solution: "Progressive disclosure and guided empty states that show users immediate value in their first 60 seconds.",
      },
      {
        challenge: "Product UI looks fragmented after different developers built pages over time",
        solution: "One unified design system library enforced across Figma and code tokens.",
      },
    ],
    deliverables: [
      {
        artifact: "UX Audit & User Flow Maps",
        description: "Annotated friction report and streamlined task flows across key user personas.",
      },
      {
        artifact: "Interactive Figma Prototype",
        description: "Clickable desktop and mobile prototypes ready for stakeholder sign-off and user validation.",
      },
      {
        artifact: "Scalable Design System & Tokens",
        description: "Full Figma component library with typography, color, spacing, icons, and accessibility specs.",
      },
      {
        artifact: "QA Design Review Support",
        description: "Side-by-side visual polish passes on staging builds before production release.",
      },
    ],
    faqs: [
      {
        question: "Can you redesign our existing product without breaking current user habits?",
        answer: "Yes. We benchmark your current workflows first, keep familiar mental models intact, and roll out improvements cleanly with clear visual hierarchy.",
      },
      {
        question: "Do you design empty states, loading skeletons, and error modals—or just happy paths?",
        answer: "We design every real-world state: empty states, permission denials, loading skeletons, validation errors, and mobile responsiveness.",
      },
      {
        question: "Can our developers inspect and export everything directly from Figma?",
        answer: "Yes. Everything is delivered in cleanly named Figma auto-layout frames with variable tokens mapped to Tailwind CSS.",
      },
      {
        question: "Do you work alongside our existing engineering team or build it yourselves?",
        answer: "Both work seamlessly—we can hand off pixel-accurate specs to your engineers or implement the full frontend in React/Next.js ourselves.",
      },
    ],
  },

  "cloud-solutions": {
    executiveBrief:
      "Manual server clicks create fragile 'snowflake' environments that nobody dares touch and cloud bills that quietly spiral. We build reproducible Infrastructure-as-Code (Terraform), resilient multi-AZ container/serverless architectures, and zero-downtime CI/CD pipelines across AWS, Azure, and GCP—giving you predictable uptime and controlled spend.",
    standards: ["Infrastructure as Code (IaC)", "Multi-AZ High Availability", "Zero-Downtime Blue/Green", "CIS Security Hardened"],
    engagementTimeline: "3–8 Weeks",
    idealFor: "Scaling apps experiencing slow deploys, unexpected outages, compliance bottlenecks, or runaway cloud bills.",
    capabilities: [
      {
        title: "Terraform Infrastructure as Code",
        detail: "Every VPC, database, bucket, and cluster version-controlled in Git for instant reproducible staging and prod parity.",
      },
      {
        title: "Zero-Downtime CI/CD Pipelines",
        detail: "Automated build, security scan, blue-green/canary rollout, and 1-click rollback pipelines.",
      },
      {
        title: "Kubernetes & Serverless Orchestration",
        detail: "Right-sized ECS, EKS, Cloud Run, or Lambda topologies that autoscale smoothly during traffic spikes.",
      },
      {
        title: "Disaster Recovery & Backup Automation",
        detail: "Cross-region point-in-time database recovery, automated failover, and verified RTO/RPO drills.",
      },
      {
        title: "FinOps & Cloud Cost Reduction",
        detail: "Eliminating orphaned volumes, oversized instances, and egress waste—often cutting monthly cloud spend by 25–40%.",
      },
    ],
    challenges: [
      {
        challenge: "Staging works fine, but production crashes due to undocumented manual config tweaks",
        solution: "100% Terraform-managed environments guaranteeing identical networking, secrets, and runtime parity.",
      },
      {
        challenge: "AWS or Azure bills climb faster than revenue without clear visibility",
        solution: "Resource tagging, autoscaling limits, storage lifecycle policies, and FinOps commitment planning.",
      },
      {
        challenge: "Deployments take hours and require late-night maintenance windows",
        solution: "Automated container CI/CD shipping safe rolling updates in minutes during normal business hours.",
      },
    ],
    deliverables: [
      {
        artifact: "Cloud Architecture & FinOps Audit",
        description: "Network topology diagrams, single-point-of-failure analysis, and immediate cost-saving roadmap.",
      },
      {
        artifact: "Modular Terraform IaC Repo",
        description: "Clean, parameterized infrastructure code for isolated dev, staging, and production environments.",
      },
      {
        artifact: "Automated CI/CD & Container Setup",
        description: "Hardened Dockerfiles, secret injection, and automated test-to-deploy GitHub/GitLab workflows.",
      },
      {
        artifact: "Observability & DR Runbook",
        description: "Centralized logs, metrics, uptime alerts, and tested backup restoration playbooks.",
      },
    ],
    faqs: [
      {
        question: "Can you migrate us from legacy VPS servers to AWS, Azure, or GCP with zero downtime?",
        answer: "Yes. We replicate data continuously to the new cloud environment, verify everything on staging URLs, and cut over DNS seamlessly with instant rollback capability.",
      },
      {
        question: "Do we actually need Kubernetes, or is a simpler managed container/serverless setup better?",
        answer: "We never over-engineer. If Cloud Run, ECS Fargate, or Vercel fits your workload, we keep operations lean and inexpensive—using Kubernetes only when multi-service orchestration truly justifies it.",
      },
      {
        question: "How much can we typically save on existing AWS/Azure bills?",
        answer: "Most audits uncover 20–40% waste in idle non-prod instances, unattached volumes, oversized RDS nodes, and unoptimized NAT/egress traffic.",
      },
      {
        question: "Will our team be able to manage deployments after handover?",
        answer: "Yes. Everything runs via standard Git pull requests and documented Terraform commands—no proprietary black boxes.",
      },
    ],
  },

  "ai-integration": {
    executiveBrief:
      "Most AI pilots stall after the demo because chatbots hallucinate facts, leak sensitive data, or break on messy real-world documents. We engineer production AI workflows anchored in grounded RAG retrieval, strict schema-validated tool-calling, PII guardrails, and automated accuracy evaluation suites—delivering measurable hours saved with human-in-the-loop safety.",
    standards: ["Citation-Grounded RAG", "PII & Prompt Guardrails", "Automated Eval Suites", "Human-in-the-Loop Controls"],
    engagementTimeline: "4–8 Weeks",
    idealFor: "Operations, support, legal, and SaaS teams drowning in document review, repetitive triage, or unstructured data.",
    capabilities: [
      {
        title: "Citation-Grounded RAG Knowledge Systems",
        detail: "Hybrid semantic + keyword search over PDFs, policies, and tickets returning exact answers linked to source pages.",
      },
      {
        title: "Tool-Calling Workflow Agents",
        detail: "Structured AI agents that safely read CRM/ERP records, draft responses, and trigger verified API actions.",
      },
      {
        title: "Intelligent Document Extraction",
        detail: "Automated parsing of invoices, contracts, KYC forms, and purchase orders into validated JSON database entries.",
      },
      {
        title: "Evaluation & Hallucination Guardrails",
        detail: "Automated golden-dataset testing, confidence thresholds, and fallback routing to human reviewers when uncertain.",
      },
      {
        title: "Privacy, Model Routing & Cost Control",
        detail: "Zero-data-retention enterprise APIs or private VPC inference paired with smart model routing to minimize token spend.",
      },
    ],
    challenges: [
      {
        challenge: "Off-the-shelf chatbots invent confident-sounding wrong answers (hallucinations)",
        solution: "Strict retrieval-only grounding with verifiable citations and automated refusal when source evidence is missing.",
      },
      {
        challenge: "Data privacy worries about sending proprietary contracts or customer PII to public models",
        solution: "Enterprise zero-retention APIs, automated PII redaction before inference, or private VPC-hosted open-weights models.",
      },
      {
        challenge: "Token API bills spiking unpredictably as usage scales",
        solution: "Semantic caching, smart chunk sizing, and tiered model routing (fast compact models for triage, frontier models for reasoning).",
      },
    ],
    deliverables: [
      {
        artifact: "AI Feasibility & ROI Blueprint",
        description: "Use-case prioritization, latency/cost modeling, and data-privacy compliance architecture.",
      },
      {
        artifact: "Production RAG / Agent Service",
        description: "Document ingestion pipelines, vector indexing, streaming UI, and verified CRM/ERP tool integrations.",
      },
      {
        artifact: "Automated Eval & Safety Suite",
        description: "Test suite measuring accuracy, citation precision, and prompt-injection resilience before every prompt or model update.",
      },
      {
        artifact: "Monitoring & Feedback Dashboard",
        description: "Live tracking of token costs, latency, confidence scores, and human review overrides.",
      },
    ],
    faqs: [
      {
        question: "Will our company documents be used to train public AI models?",
        answer: "Never. We configure enterprise zero-data-retention API agreements or deploy private models inside your own cloud VPC so your data stays strictly yours.",
      },
      {
        question: "How do you stop the AI from hallucinating or taking wrong actions?",
        answer: "We enforce strict RAG grounding with source citations, Zod/JSON schema validation on outputs, and mandatory human approval for high-stakes actions like refunds or database writes.",
      },
      {
        question: "Are we locked into OpenAI, or can we switch models later?",
        answer: "Zero lock-in. Our orchestration layer abstracts model providers so you can route between Gemini, Claude, OpenAI, or open-source models effortlessly.",
      },
      {
        question: "How do we measure if the AI actually improves over time?",
        answer: "We build an automated evaluation dataset from real edge cases and track accuracy, speed, and escalation rates continuously.",
      },
    ],
  },

  "digital-marketing": {
    executiveBrief:
      "Clicks without revenue attribution just burn ad budgets. We connect technical SEO, high-intent paid acquisition, conversion-engineered landing pages, and server-side CRM attribution into one closed-loop growth engine—so every marketing dollar tracks all the way from first search impression to qualified pipeline and closed revenue.",
    standards: ["Server-Side CAPI & GA4", "Closed-Loop CRM Attribution", "Technical Core Web Vitals", "CRO A/B Testing"],
    engagementTimeline: "30-Day Setup + Monthly Growth Sprints",
    idealFor: "B2B SaaS, service firms & D2C brands tired of vanity impressions and ready for measurable pipeline ROI.",
    capabilities: [
      {
        title: "Technical & High-Intent SEO",
        detail: "Site architecture fixes, schema markup, search-intent topic clusters, and high-authority bottom-of-funnel pages.",
      },
      {
        title: "Google Search & Meta Paid Acquisition",
        detail: "Granular high-intent keyword campaigns, negative-keyword hygiene, and creative testing built around CAC targets.",
      },
      {
        title: "Server-Side Tracking & CRM Attribution",
        detail: "GA4 + Meta/Google Conversion APIs feeding actual qualified deals and closed revenue back to ad algorithms.",
      },
      {
        title: "Conversion Rate Optimization (CRO)",
        detail: "Dedicated fast landing pages, persuasive copy hierarchy, and split-tested forms boosting visitor-to-lead rates.",
      },
      {
        title: "Email Lifecycle & Retargeting Flows",
        detail: "Automated nurture sequences that convert researching prospects into booked sales calls.",
      },
    ],
    challenges: [
      {
        challenge: "Agencies celebrate 'traffic' and 'clicks' while qualified sales inquiries stay flat",
        solution: "Offline conversion syncing directly from your CRM so campaigns optimize for qualified pipeline, not cheap junk clicks.",
      },
      {
        challenge: "Ad platforms losing visibility due to cookie blockers and iOS privacy limits",
        solution: "Server-side Conversion API (CAPI) tracking preserving accurate ROAS and CPA data.",
      },
      {
        challenge: "Expensive paid traffic landing on slow, generic homepage walls and bouncing",
        solution: "Custom campaign-matched landing pages engineered for sub-second speed and clear conversion action.",
      },
    ],
    deliverables: [
      {
        artifact: "Channel & Funnel Audit",
        description: "Competitor keyword gap analysis, wasted ad-spend diagnostics, and ICP acquisition roadmap.",
      },
      {
        artifact: "Tracking & CRM Attribution Setup",
        description: "Verified GA4, GTM server-side tagging, UTM governance, and closed-loop CRM reporting.",
      },
      {
        artifact: "Campaigns & Landing Funnels",
        description: "Live search/social ad sets, ad creatives, and high-converting landing page templates.",
      },
      {
        artifact: "Bi-Weekly ROI & Pipeline Briefs",
        description: "Transparent spend-to-SQL/revenue breakdowns with concrete next-sprint budget reallocations.",
      },
    ],
    faqs: [
      {
        question: "How quickly do paid ads vs. SEO start generating qualified leads?",
        answer: "Paid search and targeted landing funnels typically begin generating measurable leads within 2–3 weeks of launch, while technical and content SEO compounds sustainably over 3–6 months.",
      },
      {
        question: "Do we own our ad accounts, pixels, and analytics properties?",
        answer: "100%. All ad accounts, GA4 properties, pixel histories, and creative assets remain under your company's direct ownership.",
      },
      {
        question: "How do you prevent unqualified leads from wasting our sales team's time?",
        answer: "We tighten keyword intent, use qualifying form questions, and feed CRM lead-quality signals back into Google/Meta bidding.",
      },
      {
        question: "Can you build the landing pages and technical SEO fixes yourselves?",
        answer: "Yes—unlike traditional marketing agencies that rely on external devs, our engineers ship landing pages, speed fixes, and schema directly.",
      },
    ],
  },

  "graphic-design": {
    executiveBrief:
      "First impressions happen in 50 milliseconds—inconsistent colors, stretched logos, and generic stock templates quietly undermine enterprise credibility before a prospect reads your pitch. We craft distinctive, timeless brand identities, custom vector illustrations, pitch decks, and multi-channel design guidelines engineered to stand out in print and digital.",
    standards: ["100% Original Vector Craft", "Print CMYK & Digital RGB", "Strict Grid & Typography", "Comprehensive Brand Book"],
    engagementTimeline: "2–6 Weeks",
    idealFor: "Rebranding companies, startups preparing investor decks & businesses needing cohesive product, web, and print visuals.",
    capabilities: [
      {
        title: "Logo Marks & Visual Identity Systems",
        detail: "Custom geometric logos tested at favicon scale to billboard proportions—never recycled stock icons.",
      },
      {
        title: "Investor Decks & Enterprise Collateral",
        detail: "Persuasive pitch decks, capability profiles, whitepapers, and sales one-pagers structured for visual clarity.",
      },
      {
        title: "Custom Product & Technical Illustrations",
        detail: "Original isometric diagrams, iconography sets, and editorial artwork aligned cleanly to your UI palette.",
      },
      {
        title: "Social, Ad & Campaign Creative Kits",
        detail: "Editable Canva/Figma templates enabling your marketing team to ship on-brand assets in minutes.",
      },
      {
        title: "Print, Packaging & Event Production",
        detail: "Press-ready CMYK layouts with bleed, crop marks, Pantone specs, and vendor-verified dielines.",
      },
    ],
    challenges: [
      {
        challenge: "Website, social posts, and sales decks look like three completely different companies",
        solution: "One comprehensive Brand Guidelines book locking in typography, palette, spacing, and imagery rules.",
      },
      {
        challenge: "Generic template visuals make a serious company look like an amateur startup",
        solution: "Bespoke vector craftsmanship and custom illustration language tailored to your market positioning.",
      },
      {
        challenge: "Files look blurry on Retina screens or print with wrong colors at the press",
        solution: "Dual-master delivery in crisp SVG/RGB for digital and color-profiled PDF/CMYK for print.",
      },
    ],
    deliverables: [
      {
        artifact: "Brand Discovery & Mood Direction",
        description: "Competitive visual audit and 2–3 distinct creative territory explorations before final production.",
      },
      {
        artifact: "Master Vector Logo Suite",
        description: "Primary, stacked, monochrome, and icon marks exported in SVG, EPS, PDF, and high-res PNG.",
      },
      {
        artifact: "Brand Identity Guidelines Book",
        description: "Clear rules for logo clearance, font pairings, hex/CMYK/Pantone codes, and layout grids.",
      },
      {
        artifact: "Editable Marketing & Deck Kit",
        description: "Source files in Figma/Illustrator/InDesign ready for immediate team reuse.",
      },
    ],
    faqs: [
      {
        question: "Do we receive full editable source files and copyright ownership?",
        answer: "Yes. Upon completion you receive all master AI, Figma, SVG, EPS, and print-ready PDF files with 100% commercial ownership.",
      },
      {
        question: "How many design concepts and revision rounds are included?",
        answer: "We present 2–3 thoughtfully distinct strategic directions in Discovery, followed by structured refinement sprints until every detail is pixel-accurate.",
      },
      {
        question: "Can you align our graphic identity with our website UI/UX?",
        answer: "Yes—our graphic and UI/UX designers collaborate closely so your logo, illustrations, pitch decks, and live web app feel completely unified.",
      },
      {
        question: "Can you create reusable templates so our internal team doesn't need a designer for every social post?",
        answer: "Yes. Every branding package can include locked-grid Figma or Canva templates for social posts, case studies, and presentations.",
      },
    ],
  },

  "software-licensing": {
    executiveBrief:
      "Most mid-sized and enterprise organizations overspend 20–35% on unused SaaS seats, overlapping subscriptions, and mismatched Microsoft/Cloud licensing tiers—while still risking hefty vendor audit penalties. We audit your actual software usage, right-size license tiers by role, negotiate favorable enterprise terms, and establish clean renewal governance.",
    standards: ["Audit-Ready Compliance", "Right-Sized Tier Mapping", "Centralized Renewal Calendar", "Zero Shelfware Waste"],
    engagementTimeline: "2–4 Weeks Assessment + Ongoing Governance",
    idealFor: "Growing organizations with 25–1,000+ seats managing Microsoft 365, Azure/AWS, Adobe, Salesforce, and security tools.",
    capabilities: [
      {
        title: "Full Software & Cloud Spend Audit",
        detail: "Discovering zombie accounts, duplicate SaaS subscriptions, and over-provisioned enterprise add-ons.",
      },
      {
        title: "Microsoft 365, Azure & Enterprise Agreements",
        detail: "Mapping Business vs. E3/E5 tiers precisely to employee roles so you never pay for unused compliance suites.",
      },
      {
        title: "Vendor Audit Defense & Compliance",
        detail: "Proactive entitlement reconciliation protecting your company from surprise true-up fines during vendor reviews.",
      },
      {
        title: "Volume Procurement & Renewal Negotiation",
        detail: "Consolidating fragmented team credit-card tools into discounted multi-year or flexible CSP agreements.",
      },
      {
        title: "Centralized Lifecycle & Onboarding",
        detail: "Clean role-based provisioning bundles so new hires get exact tools Day 1 and offboarded seats reclaim immediately.",
      },
    ],
    challenges: [
      {
        challenge: "Paying every month for licenses belonging to employees who left months ago",
        solution: "Automated SSO/HR offboarding workflows paired with 30-day inactivity license reclamation.",
      },
      {
        challenge: "Buying top-tier E5 or Creative Cloud All-Apps plans for staff who only open basic viewers",
        solution: "Role-by-role telemetry mapping downgrading underutilized seats to cost-effective tiers without hurting productivity.",
      },
      {
        challenge: "Auto-renewals locking the company into inflated rates without advance review",
        solution: "Centralized 90/60/30-day renewal tracker giving leadership time to benchmark and renegotiate.",
      },
    ],
    deliverables: [
      {
        artifact: "License Utilization & Waste Report",
        description: "Department-level breakdown of active vs. idle seats, shadow IT tools, and immediate savings opportunities.",
      },
      {
        artifact: "Role-Based Entitlement Matrix",
        description: "Standardized software bundles by job function eliminating ad-hoc over-purchasing.",
      },
      {
        artifact: "Vendor Comparison & Renewal Strategy",
        description: "Side-by-side CSP vs. EA pricing analysis and negotiation checklist for upcoming contracts.",
      },
      {
        artifact: "SAM Governance & Onboarding SOP",
        description: "Clean approval, compliance audit trail, and employee joiner/leaver reclamation workflows.",
      },
    ],
    faqs: [
      {
        question: "How quickly does a licensing audit pay for itself?",
        answer: "In most organizations, reclaiming dormant seats and right-sizing over-provisioned tiers uncovers immediate annual savings far exceeding the assessment fee.",
      },
      {
        question: "Are we tied to a single vendor if we work with SysHub365?",
        answer: "No. Our advisory is vendor-neutral—we compare Microsoft, Google Workspace, AWS, and SaaS alternatives objectively against your actual requirements.",
      },
      {
        question: "Can you help us prepare before an official Microsoft, Oracle, or Adobe audit?",
        answer: "Yes. We run an internal pre-audit reconciliation so compliance gaps are resolved cleanly before external reviewers arrive.",
      },
      {
        question: "Can you manage ongoing license provisioning for our new hires?",
        answer: "Yes. We can integrate license governance directly with your HR/SSO identity provider or manage renewals on an ongoing retainer.",
      },
    ],
  },
};

export function getServiceResearch(slug: string, title: string): ServiceResearchDetail {
  return (
    serviceResearchMap[slug] ?? {
      executiveBrief: `We design and deliver ${title} grounded in deep discovery, clean architecture, and measurable business outcomes so your teams gain reliable long-term capability.`,
      standards: ["Production Grade", "Full IP Ownership", "Security Hardened", "Documented Handover"],
      engagementTimeline: "4–12 Weeks",
      idealFor: "Organizations looking for senior engineering, clear communication, and reliable execution.",
      capabilities: [],
      challenges: [],
      deliverables: [],
      faqs: [],
    }
  );
}
