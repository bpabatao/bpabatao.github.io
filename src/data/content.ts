export interface Period {
  /* "YYYY-MM", or "YYYY" when the month is unknown; end null = Present */
  start: string;
  end: string | null;
}

/* Tenant portals live in production on the core API.
   Public production URLs only - internal/test domains never ship here.
   One signed tenant intentionally absent until it launches.
   `key` feeds the case-study diagram; tenant count everywhere derives from this list. */
export const fleetPortals: { key: string; tenant: string; url: string }[] = [
  { key: "delta", tenant: "Delta Utilities", url: "https://mydu.com" },
  { key: "mvu", tenant: "MVU", url: "https://mvumobile.com" },
  { key: "nep", tenant: "NEP", url: "https://mynationwideenergypartners.com" },
  { key: "delco", tenant: "DelCo Water", url: "https://delcowaterportal.com" },
  { key: "alexrenew", tenant: "Alex Renew", url: "https://myalexrenew.com" },
  { key: "carmel", tenant: "Carmel Utilities", url: "https://mycarmelutilities.com" },
  { key: "aruba", tenant: "Web Aruba", url: "https://webcare.webaruba.com" },
];

const MARKETS = "US and EU teams";

export const profile = {
  name: "Benedict Pabatao",
  /* canonical title: <title>, OG, JSON-LD, PDF Title and the current hth position all read this */
  role: "Staff Software Engineer, Platform & Product",
  headline:
    "Staff Software Engineer, Platform & Product | AWS · Terraform · TypeScript",
  thesis: { lead: "I build the platform", tail: "other engineers", accent: "ship on." },
  summary:
    "I build multi-tenant SaaS platforms end to end - the Terraform that provisions them, the API they run on, and the product customers use. I have 8+ years in software, 5+ of them hands-on with AWS, and 3+ building and operating cloud platforms, from AWS infrastructure-as-code to the shared backend services a product fleet runs on.",
  resumeSummary:
    `Staff Software Engineer with 8+ years in software (5+ on AWS), the last 3+ on a multi-tenant SaaS platform behind ${fleetPortals.length} live utility client portals - about 850k active utility accounts served - where I am now the most senior hands-on engineer. I am the primary author of its core REST API, both generations, and of the Terraform control-plane the fleet is migrating onto. I also run it: CI/CD, observability, incident response, security remediation and cost.`,
  location: "Italy (Remote, CET)",
  workAuthorization: "EU work authorization",
  availability: "Open to Staff / Lead platform and product engineering roles.",
  /* The hero gets one sentence; `summary` is the long form for LinkedIn and the resume block. */
  heroLine: "The Terraform that provisions a multi-tenant utility SaaS, the API it runs on, and the product customers use - built and operated end to end.",
  availabilityLine: `Open to Staff / Lead platform and product engineering roles · Remote (CET), async-first · EU work authorization · ${MARKETS}`,
  /* LinkedIn About, written in his own plainer voice; renderer uses it verbatim */
  linkedinAbout: "I'm a Staff Software Engineer working remotely. For the last three years I've worked on a multi-tenant SaaS platform that runs the customer portals for 7 utility companies, serving about 850,000 active utility accounts between them. I'm now its most senior hands-on engineer.\n\nI wrote most of what it runs on: more than half of the original API, 76% of its second generation, and 93% of the Terraform control-plane the fleet is moving onto. I also keep it running: pipelines, monitoring, incidents, security fixes and the AWS bill.\n\nWhat I care about most is the unglamorous work that lets a small team move fast safely. Decisions get written down (I've authored 19 architecture decision records there). Standards are enforced in the pipeline, so they don't depend on review comments. Risky fixes ship behind a flag and get switched on one tenant at a time.\n\nI'm also one of three core engineers at Nmblr, an ISO 27001-certified strategy platform for biopharma, where I built the strategy clone engine, the archive/restore system and the observability layer.",
  markets: MARKETS,
  updated: "2026-12-21",
  atsKeywords: ["Staff", "REST", "Python", "IAM", "Terraform", "AWS", "TypeScript", "multi-tenant", "OAuth", "CI/CD", "React", "Node", "GraphQL", "IDOR"],
  email: "jajapabatao@gmail.com",
  github: "https://github.com/bpabatao",
  linkedin: "https://linkedin.com/in/benedict-pabatao",
  siteUrl: "https://bpabatao.github.io",
} as const;

/* Tenants under the platform, launched and in onboarding. `fleetPortals` stays the
   public, nameable subset (the launched ones); this is the fleet the work spans. */
export const fleetSize = 11;

export const metrics = [
  { value: `${fleetPortals.length} live`, label: `${fleetSize}-tenant fleet` },
  { value: "~850k", label: "active utility accounts served" },
  { value: "43x", label: "faster sessions view - 102s to 2.4s, one index" },
  { value: "19", label: "architecture decision records, 15 accepted" },
] as const;

/* Promotion history inside one employer, newest first. */
export interface Position {
  title: string;
  period: Period;
}

export interface Job {
  id: string;
  company: string;
  /* resume-only descriptor rendered after the company name */
  tagline?: string;
  /* latest title; equals positions[0].title when positions exist */
  role: string;
  period: Period;
  location?: string;
  employmentType?: "Contract" | "Full-time" | "Freelance" | "Internship";
  /* exclude from the resume; the site and the LinkedIn pack still show it */
  resume?: false;
  positions?: Position[];
  /* site + LinkedIn bullets; may open with a **lead** marker */
  receipts: string[];
  /* site: receipts[0] is the role's lede line, rendered above the bullets rather than as one */
  lede?: true;
  /* site: bullets shown before the fold (after the lede); the rest fold behind "show N more" */
  visible?: number;
  /* resume-only overlay; defaults to receipts */
  resumeReceipts?: string[];
  /* LinkedIn-only description: an intro paragraph then bullets; defaults to receipts */
  linkedin?: { intro: string; bullets: string[] };
  stack?: string[];
}

export const currentJobs: Job[] = [
  {
    id: "hth",
    company: "ESC Partners / HometownHUB",
    tagline: "multi-tenant utility customer-portal SaaS",
    role: profile.role,
    period: { start: "2023-05", end: null },
    location: "New York, USA (Remote)",
    employmentType: "Contract",
    positions: [
      { title: profile.role, period: { start: "2025-09", end: null } },
      { title: "Senior Full-Stack Engineer (Cloud)", period: { start: "2023-05", end: "2025-08" } },
    ],
    lede: true,
    visible: 6,
    /* LinkedIn-only copy, plainer voice (Benedict, 2026-10-04); same audited facts as receipts */
    linkedin: {
      intro: "I'm the most senior hands-on engineer on a small team running a multi-tenant platform for utility customer portals. I set the standards, write the decision records, and own our AWS access in Terraform.",
      bullets: [
        "Authored 19 architecture decision records, 15 accepted. Moved standards out of code review and into pre-push and pipeline checks. Approved 135 of my teammates' PRs in 2026.",
        "Wrote most of the core API, both generations: more than half of v1, which still serves six of the seven live tenants, and 76% of v2, which has served the seventh since June 2026.",
        "Wrote 93% of our internal developer platform, a Terraform control-plane (9 stacks, about 60 AWS resource types) with a small dashboard on top. The fleet is moving onto it one tenant at a time.",
        "Found an account-takeover risk in registration identity verification and built the defense: attempt lockout plus a ZIP check.",
        "Took the sessions view from 102 seconds to 2.4 with one composite index.",
        "Ran remediation across 6 pentest rounds: 60 findings triaged and false positives pushed back on.",
        "Built a duplicate-login reconciler for one tenant that treats the billing system as the source of truth. It runs read-only every day and refuses to act on stale data, which is how it caught a feed that had been frozen for about two months.",
        "Run the AWS side day to day: CI/CD, CloudWatch and cost tracking.",
      ],
    },
    receipts: [
      "Most senior hands-on engineer on a small product team: set the standards the fleet adopts, own the team's AWS access as Terraform.",
      "Authored 19 architecture decision records (15 accepted); turned standards into gates - pre-push and pipeline verify checks, a lint rule instead of trusting review - and approved 135 PRs from teammates in 2026.",
      "Primary author of both generations of the fleet's core API and the auth and Oracle CCS patterns they share - over half of v1, serving six of the seven launched tenants; 76% of v2, serving the seventh since June 2026.",
      "Primary author (93%) of the internal developer platform: a Terraform control-plane (9 stacks, ~60 AWS resource types) with a Fastify/React dashboard, onto which the fleet's provisioning is migrating tenant by tenant.",
      "Found an account-takeover risk in registration identity verification and built the defense - attempt lockout plus ZIP-based disambiguation on the shared identity path.",
      "Built a billing-authoritative duplicate-login reconciler for one tenant - a daily read-only prod sweep on Fargate in Terraform that fails closed on a stale login-usage feed, found frozen for about 2 months.",
      "Remediated pentest findings in severity-labeled batches across 6 test rounds - 60 findings triaged, false positives refuted.",
      "Built a same-customer ownership check for staff tools that re-point a portal login to another billing account, on both API generations, then consolidated it into one check under a new decision record.",
      "Built a release gate for one tenant's weekly PROD train - a PR into the PROD branch must match the PREPROD tree and a signed list of client-approved capabilities, with a release manifest posted on the PR.",
      "Built a billing-system health checker in the internal platform API - it polls each live deployment's backend every 60 seconds and alerts on state change, with auto-maintenance shipped flag-gated, opt-in per deployment.",
      "Run the platform for the multi-tenant AWS fleet as its primary engineer - production and test - CI/CD, CloudWatch observability, FinOps tooling, a shared ALB and Fargate Spot on the test fleet.",
      "Built a capability catalog (95 entries) and deployment registry in place of per-build flag lists - generated consumer files, a PROD-tier promotion diff, and boot refusal on an unknown deployment.",
      "Built a Fargate runner for the end-to-end suite - one task per tenant under an S3 lock, a nightly Step Functions run, and a Playwright Test port that replaces its legacy script after 3 matching shadow runs.",
      "Took the billing-to-payments reconciler from a daily dry run to nightly apply-mode schedules - capped repairs on 5 production tenants and capped login merges (25 a night) on 5, each merge behind a recorded sign-off.",
      "Built and pruned the team's AI tooling: kept the Claude PR reviewer in CI across the API and portal repos, shelved the Bedrock auto-fix on evidence, shipped the knowledge-base agent.",
    ],
    resumeReceipts: [
      `**Set engineering standards as primary platform engineer** for ${fleetSize} tenants across production and test (${fleetPortals.length} live) - 15 accepted ADRs, shared provisioning modules, pre-push and pipeline gates.`,
      `**Primary author of the fleet's core REST API, both generations** - more than half of v1, which serves 6 of the ${fleetPortals.length} live tenants, and 76% of v2 (Fastify, TypeScript, Zod, MongoDB on ECS Fargate), in production for the seventh since June 2026; own the shared auth and the Oracle CCS billing integration (OAuth 2.0).`,
      "**Primary author (93%) of the internal developer platform** - a Terraform control-plane (9 stacks, ~60 AWS resource types) with a Fastify/React dashboard that plans, applies and attributes cost; the fleet is moving onto it tenant by tenant.",
      "**Found an account-takeover risk in registration identity verification and built the defense** - attempt lockout plus ZIP-based disambiguation on the identity path the tenant portals share.",
      "**Built the audit and observability layer as sole author** - outbound provider-call capture, tiered audit retention, an account-to-IP anomaly view and a takeover alert; one composite index took the sessions view from 102s to 2.4s.",
      "**Cut CI from ~12 to ~7 min on the core API and ~10 to ~6 min on the admin portal** (esbuild, cache-mounted installs, fail-fast) while adding blocking Snyk gates (newer portals, both APIs) and keyless OIDC deploys.",
      "**Ran remediation across 6 pentest rounds** - triaged 60 findings into severity-labeled fix batches and refuted the false positives.",
      "**Built, measured and pruned the team's AI tooling** - kept a Claude PR reviewer in CI across the API and portal repos, shipped a Bedrock knowledge-base agent, and shelved a Bedrock auto-remediation service after 12 of 13 runs failed.",
      "**Own the billing-to-payments reconciler** (Oracle CCS vs Invoice Cloud) - it detects drift by default, repairs only when guarded, and replaced a batch sync I switched off.",
    ],
    stack: ["TypeScript", "Fastify", "React", "Terraform", "AWS", "MongoDB", "Oracle CCS"],
  },
  {
    id: "nmblr",
    company: "Nmblr",
    tagline: "Biopharma Strategy & Collaboration Platform",
    role: "Senior Full-Stack Engineer",
    period: { start: "2024-03", end: null },
    location: "London, UK (Remote)",
    employmentType: "Contract",
    visible: 5,
    /* LinkedIn-only copy, plainer voice (Benedict, 2026-10-04); same audited facts as receipts */
    linkedin: {
      intro: "One of three core engineers on an ISO 27001-certified strategy platform for biopharma, in private beta with enterprise pharma clients.",
      bullets: [
        "Built two subsystems from scratch: the engine that deep-clones an entire strategy, and the archive/restore system for the Edge module.",
        "Built our observability: one structured event per GraphQL operation, sent to CloudWatch and sorted into faults, rejects and noise, with dashboards for staging and prod. Then removed New Relic.",
        "Fixed two concurrent-write races: rating upserts now run behind a PostgreSQL advisory lock, and a sync resolver no longer creates duplicate groups.",
        "Added per-strategy controls for the AI assistant that only internal strategy leads can change, and hardened the AI endpoints: per-user rate limits, no prompts in logs, no raw provider errors sent to the browser.",
        "Built the dependency checks that warn before you archive or delete something other records rely on, then carry the archive or restore through to them.",
      ],
    },
    receipts: [
      "One of 3 core engineers on an ISO 27001-certified biopharma strategy SaaS in private beta with enterprise pharma clients.",
      "Originated two subsystems from scratch: a schema-driven strategy clone engine and the Edge archive/restore isolation system.",
      "Built the in-house observability layer - an Apollo plugin emits one structured event per GraphQL operation to CloudWatch, classed as fault, reject or noise, with staging and prod dashboards - then removed New Relic.",
      "Serialized rating upserts behind a PostgreSQL advisory lock, killed a duplicate-groups race in a sync resolver, blocked re-entrant AI generation calls, and added double-press guards plus stale-poll reconciliation.",
      "Built per-strategy, per-user response controls for the AI assistant that only an internal strategy lead can set (clamped on read, refused on write otherwise), plus help-center retrieval.",
      "Shipped flag-gated presentation generation in the AI assistant - an outline, a background .pptx build, and model-drawn slides that code checks, with a fixed layout as the fallback.",
      "Cut GraphQL codegen from 141 s to 1.4 s by loading the schema with graphql-import, and made staging deploys reuse an unchanged API build - about 10 min of a 12 min deploy.",
      "Put admin and strategy-access checks on 3 GraphQL operations, moved collaborator and facilitator changes behind one strategy-scoped lead check, and held step guests and external experts to their scope in the assistant.",
      "Built the registry-driven data-dependency subsystem - GraphQL contract, resolver, modal - that warns before archiving or deleting finalized entities with dependents, then cascades the archive/restore across them.",
      "Hardened the AI endpoints - a per-user LLM rate limit, no prompt text in logs, and a generic message to the browser in place of provider errors.",
      "Built the admin usage dashboard - usage events written in the same transaction as the user action, a frozen baseline for prior history, 5-minute activity blocks with a 30-minute session gap, and an AI request record.",
      "Added ownership checks on image and key-insight writes, scoped brand rename to admins and the brand owner, and set invites to expire after 7 days with token-only signup.",
    ],
    resumeReceipts: [
      "**One of 3 core engineers, reporting to the CEO,** on an ISO 27001-certified biopharma strategy SaaS in private beta with enterprise pharma clients (React, TypeScript, Node.js, GraphQL, Prisma, AWS Elastic Beanstalk).",
      "**Originated two subsystems from scratch:** a schema-driven engine (Prisma DMMF) that deep-clones entire strategies, and the archive/restore isolation system for the Edge module.",
      "**Fixed two concurrent-write races:** rating upserts now run in a transaction behind a PostgreSQL advisory lock, and a duplicate-row race in a GraphQL sync resolver is gone.",
      "**Built the in-house observability layer, then removed New Relic** - an Apollo plugin logs one structured event per GraphQL operation to CloudWatch, classed as fault, reject or noise; staging and production dashboards; Beanstalk logs in CloudWatch; Sentry hardened (tunnel, sourcemaps, gated replay).",
      "**Built the AI assistant's per-strategy response controls** - a mode only internal strategy leads can set - plus its Notion-backed knowledge base and AI-endpoint hardening.",
    ],
    stack: ["React", "TypeScript", "Node.js", "GraphQL", "Prisma", "PostgreSQL", "AWS", "Playwright"],
  },
];

export const earlierJobs: Job[] = [
  {
    id: "codev",
    company: "CoDev",
    tagline: "agency, embedded with BaseMap",
    role: "Senior Software Engineer",
    period: { start: "2022-03", end: "2023-05" },
    location: "Utah, USA (Remote)",
    employmentType: "Full-time",
    receipts: ["Built the agency's internal talent-management portal and embedded with client BaseMap on GIS hunting and fishing map features for a consumer GPS platform."],
    resumeReceipts: ["Built an internal talent-management portal (JavaScript, Docker) and embedded with client BaseMap on GIS map features for a consumer GPS platform."],
    stack: ["JavaScript", "Docker"],
  },
  {
    id: "ordermentum",
    company: "Ordermentum",
    role: "Full-Stack Software Engineer",
    period: { start: "2022-09", end: "2023-03" },
    location: "NSW, Australia (Remote)",
    employmentType: "Contract",
    receipts: ["Built features for a wholesale food and beverage ordering and payments platform."],
    resumeReceipts: ["Built features for a wholesale food and beverage ordering and payments platform (Node.js, PostgreSQL, Docker, Kubernetes)."],
    stack: ["Node.js", "PostgreSQL", "Docker", "Kubernetes"],
  },
  {
    id: "hcl",
    company: "HCL Technologies",
    role: "Senior Software Engineer II",
    period: { start: "2020-02", end: "2022-04" },
    location: "New York, USA (Remote)",
    employmentType: "Full-time",
    receipts: ["Shipped product features on HCL Digital Experience (Kubernetes-based), built and maintained automated test suites (Selenium), and led code reviews and knowledge transfer."],
    resumeReceipts: ["Shipped product features at scale on HCL Digital Experience (Kubernetes-based); built and maintained automated test suites (Selenium) for unit, integration, and acceptance testing; led code reviews and knowledge transfer."],
    stack: ["Kubernetes", "Selenium"],
  },
  {
    id: "zencomputes",
    company: "Zencomputes",
    role: "Full-Stack Developer",
    period: { start: "2019-03", end: "2020-02" },
    location: "Singapore",
    receipts: ["Built and operated full-stack web projects for studio and commerce clients (React, Node.js) on AWS Elastic Beanstalk."],
    resumeReceipts: ["Built and operated full-stack web projects for studio and commerce clients (React, Node.js) on AWS Elastic Beanstalk."],
    stack: ["React", "Node.js", "AWS Elastic Beanstalk"],
  },
  {
    id: "halcyon",
    company: "Halcyon Digital Media Design",
    role: "Mobile Application Developer",
    period: { start: "2018-03", end: "2019-03" },
    location: "Philippines",
    receipts: ["Built customer and rider mobile applications (Ionic)."],
    resumeReceipts: ["Built customer and rider mobile applications (Ionic)."],
    stack: ["Ionic"],
  },
  {
    id: "8layer",
    company: "8Layer Technologies",
    role: "Software Developer Internship",
    period: { start: "2017-11", end: "2018-03" },
    location: "Metro Manila, Philippines",
    employmentType: "Internship",
    resume: false,
    receipts: ["Software development internship."],
  },
];

export const credentials = [
  {
    period: "2014 - 2018",
    title: "BS Information Technology",
    detail: "Polytechnic University of the Philippines",
  },
] as const;

export interface Flagship {
  slug: string;
  /* Which job this shipped under; drives the LinkedIn "Associated with" line. */
  jobId: string;
  /* Only where the start month is known; LinkedIn projects take a date range. */
  period?: Period;
  /* Featured cases get a full card on the home page; the rest sit in the compact index below them. */
  featured?: boolean;
  title: string;
  outcome: string;
  ownership: string;
  stack: string[];
}

export const flagships: Flagship[] = [
  {
    slug: "core-api",
    featured: true,
    jobId: "hth",
    title: "Multi-Tenant Core API",
    outcome:
      "Two generations of the fleet's core API: per-tenant behavior composed from config, OAuth 2.0 into Oracle CCS, and route-level ownership checks on account-scoped endpoints.",
    ownership: "PRIMARY AUTHOR · OVER HALF OF V1 / 76% V2",
    stack: ["Fastify 5", "TypeScript", "Zod", "MongoDB", "ECS Fargate"],
  },
  {
    slug: "control-plane",
    featured: true,
    jobId: "hth",
    title: "Terraform Control-Plane & Internal Developer Platform",
    outcome:
      "Nine Terraform stacks and a provisioning dashboard that turn tenant onboarding into a templated workflow - Cognito to CloudFront, WAF to KMS.",
    ownership: "PRIMARY AUTHOR · 93%",
    stack: ["Terraform", "Fastify", "React", "~60 AWS resource types"],
  },
  {
    slug: "observability",
    jobId: "hth",
    featured: true,
    title: "Observability & Accountability",
    outcome:
      "Provider-call capture (deep-redacted on v2), tiered audit retention, account-to-IP anomaly views and an email-change alert, so a small team can answer who did what.",
    ownership: "SOLE AUTHOR",
    stack: ["MongoDB", "CloudWatch", "WAFv2", "React"],
  },
  {
    slug: "nmblr",
    featured: true,
    jobId: "nmblr",
    period: { start: "2024-03", end: null },
    title: "Biopharma Strategy Platform",
    outcome:
      "A schema-driven clone engine and a dependency-aware archive/restore system on an ISO 27001-certified strategy SaaS in private beta with enterprise pharma.",
    ownership: "1 OF 3 CORE ENGINEERS",
    stack: ["React", "TypeScript", "GraphQL", "Prisma", "PostgreSQL"],
  },
];

export interface SecondaryProject {
  title: string;
  description: string;
  url?: string;
  /* LinkedIn project dates */
  period?: Period;
  /* "Associated with" employer - a Job.id */
  jobId?: string;
  /* exclude from the LinkedIn paste-pack */
  linkedin?: false;
}

export const secondaryProjects: SecondaryProject[] = [
  {
    title: "AI-Augmented SDLC",
    description: "Four AI tools built: a Claude reviewer kept where it earned its place, a Bedrock auto-fix shelved on measured evidence, a knowledge-base agent shipped, and a ticket-to-PR pipeline designed with human gates and not yet run live.",
    jobId: "hth",
  },
  {
    title: "Billing-Data Knowledge Agent",
    description: "A Bedrock retrieval agent over utility billing systems: curated documentation first, generated SQL only behind a flag, and a prompt that refuses to claim something is absent.",
    jobId: "hth",
  },
  {
    title: "Identity & Access",
    description: "Built account-takeover defenses into registration, moved email and password changes off the browser, and put route permissions behind one declarative guard.",
    jobId: "hth",
  },
  {
    title: "Campaign Manager",
    description: "Multi-channel notifications - Twilio SMS + IVR voice and AWS SES email with CSV lists and templated messaging.",
    jobId: "hth",
  },
  {
    title: "CCS ↔ Invoice Cloud Reconciler",
    description: "Reconciles two systems of record on a scheduled Lambda: daily detection reports (4x for one tenant), capped nightly repair schedules on 5 production tenants, and capped nightly login-merge schedules on 5 behind a recorded sign-off.",
    jobId: "hth",
  },
  {
    title: "Bedrock Knowledge Base",
    description: "Built with a colleague. My part was the refresh and the platform side: a scheduled in-VPC Fargate task that re-ingests Oracle CCS product docs, per-client material and service-desk pages across four data sources, with alerts when it fails.",
    jobId: "hth",
  },
];

export const earlierProjects: SecondaryProject[] = [
  {
    title: "Ordermentum Wholesale Food and Beverage Online Ordering System",
    description: "Wholesale food and beverage ordering and payments platform (contract).",
    url: "https://ordermentum.com",
    period: { start: "2022-09", end: "2023-03" },
    jobId: "ordermentum",
  },
  {
    title: "HCL Digital Experience Content Composer",
    description: "Content authoring for the enterprise digital-experience platform - product features and test automation at scale.",
    url: "https://www.hcltechsw.com/dx/home",
    period: { start: "2020-02", end: "2022-03" },
    jobId: "hcl",
  },
  {
    title: "HCL Digital Experience Design Studio",
    description: "Page and layout design tooling for the enterprise digital-experience platform - product features and test automation at scale.",
    url: "https://www.hcltechsw.com/wps/portal/products/dx/home",
    period: { start: "2020-02", end: "2022-03" },
    jobId: "hcl",
  },
  {
    title: "BaseMap Hunting and Fishing GPS Maps",
    description: "GIS mapping and hunting platform.",
    url: "https://www.basemap.com",
    period: { start: "2022-03", end: "2022-11" },
    jobId: "codev",
  },
  {
    title: "Hope Technik",
    description: "Click-and-collect AGV system - IoT mobile app driving a robotic arm to fetch shop supplies, with a web tracker for job completion (React, React Native, Python).",
    url: "https://www.hopetechnik.com/product/click-and-collect-system/",
    period: { start: "2019-03", end: "2020-02" },
    jobId: "zencomputes",
  },
  {
    title: "Soon Beng Huat Metal and Hardware Trading",
    description: "Web application for buying and selling metal scrap (React, Express).",
    period: { start: "2019-04", end: "2020-02" },
    jobId: "zencomputes",
  },
  {
    title: "Bambini International",
    description: "Photography, franchise and services web platform - portrait studio site and booking (React, Express).",
    url: "https://bambiniphoto.sg",
    period: { start: "2019-06", end: "2020-02" },
    jobId: "zencomputes",
  },
  {
    title: "CoDev Internal Portal",
    description: "Talent recruitment and management portal.",
    jobId: "codev",
  },
  {
    title: "Kickstart Express",
    description: "Package delivery mobile and web app for customers and riders, published on Google Play (Ionic, Adonis, AWS, Socket.io).",
    period: { start: "2018-10", end: "2019-03" },
    jobId: "halcyon",
  },
  {
    title: "Luckyah",
    description: "E-commerce marketplace app with raffles, messaging and a wallet on Android and iOS, published on Google Play (Ionic, Adonis, Socket.io).",
    period: { start: "2018-04", end: "2019-03" },
    jobId: "halcyon",
  },
  {
    title: "Sobida",
    description: "Offline truck-delivery report mobile app (Ionic, SQLite).",
    period: { start: "2018-05", end: "2018-07" },
    jobId: "halcyon",
  },
];

export interface StackGroup {
  title: string;
  span: 1 | 2;
  items: string[];
  /* LinkedIn skills only - the site and the resume omit it */
  linkedinOnly?: boolean;
}

/* One list for the site grid and the resume: each technology once, no sentences. */
export const stackGroups: StackGroup[] = [
  {
    title: "Cloud & IaC",
    span: 2,
    items: [
      "AWS - ECS Fargate, Lambda, CloudFront, Cognito, DynamoDB, EventBridge, ElastiCache, Secrets Manager, WAFv2, S3, Route 53, VPC, ALB, IAM, SNS, Elastic Beanstalk",
      "Terraform",
      "Docker",
    ],
  },
  {
    title: "Platform & DevOps",
    span: 2,
    items: [
      "Internal Developer Platform",
      "Multi-tenant provisioning",
      "Bitbucket Pipelines · GitHub Actions",
      "OIDC deploys · Snyk",
      "FinOps - Cost Explorer",
    ],
  },
  {
    title: "Backend & Data",
    span: 2,
    items: [
      "Node.js - Fastify, Express",
      "TypeScript · Python",
      "REST APIs · GraphQL · Prisma",
      "PostgreSQL · MongoDB · Redis",
      "Zod · Vitest · Playwright",
      "Oracle Utilities CCS · Invoice Cloud",
    ],
  },
  {
    title: "Observability & Security",
    span: 1,
    items: [
      "CloudWatch · CloudWatch Synthetics",
      "Sentry",
      "OWASP/IDOR · OAuth 2.0 · JWT",
      "Pentest remediation",
    ],
  },
  {
    title: "Frontend & AI",
    span: 1,
    items: [
      "React · Next.js",
      "Tailwind",
      "React Native (Expo)",
      "Accessibility (WCAG 2.1 AA)",
      "AWS Bedrock (Claude)",
      "AI code review in CI",
      "LLM knowledge bases (RAG)",
      "LLM evals",
    ],
  },
  {
    title: "Practices",
    span: 1,
    linkedinOnly: true,
    items: ["Platform Engineering", "Infrastructure-as-Code (IaC)", "System Design & Architecture", "Security & Compliance", "Incident Response"],
  },
];
