export type DiagramNode = {
  id: string;
  label: string;
  tooltip: string;
};

export type Diagram = {
  nodes: DiagramNode[];
};

export type Metric = {
  label: string;
  value: string;
  note?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  domain: string;
  role: string;
  timeframe?: string;
  image: {
    src: string;
    alt: string;
  };
  technologies: string[];
  metrics: Metric[];
  impact: string[];
  problem: string;
  constraints: string[];
  approach: string[];
  designNotes: string[];
  reliability: string[];
  observability: string[];
  performance: string[];
  securityAndCompliance: string[];
  tradeoffs: { decision: string; why: string; downside: string }[];
  whatIdImproveNext: string[];
  diagram: Diagram;
  whoBenefited?: string;
};

export type FeaturedProject = Pick<
  CaseStudy,
  | "slug"
  | "title"
  | "summary"
  | "technologies"
  | "impact"
  | "diagram"
  | "metrics"
  | "problem"
  | "image"
  | "whoBenefited"
>;

export const person = {
  name: "Pranay Reddy",
  headline: "Software Engineer | Backend & AI Systems",
  description:
    "Software Engineer with experience building distributed backend systems, AI-powered conversational platforms, and enterprise cloud architectures.",
  location: "Charlotte, NC",
  email: "pranaynagula26@gmail.com",
};

export const links = {
  github: "https://github.com/your-github",
  linkedin: "https://www.linkedin.com/in/your-linkedin",
  resume: "/resume",
};

export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    name: "AWS Certified Developer",
    issuer: "Amazon Web Services",
  },
  {
    name: "Oracle Certified Professional: Java SE 17 Developer",
    issuer: "Oracle",
  },
  {
    name: "Kore.ai XO Platform – End-to-End",
    issuer: "Kore.ai",
  },
  {
    name: "MySQL 8.0 Database Developer Oracle Certified Professional",
    issuer: "Oracle",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-conversational-platform",
    title: "AI Conversational Platform",
    summary:
      "Designed and implemented AI-powered conversational chatbot and IVR automation systems using the Kore.ai platform to support financial customer service automation.",
    domain: "Conversational AI + IVR automation (Financial Services)",
    role: "Software Engineer (Conversational AI / Backend Integrations)",
    timeframe: "2024–Present",
    image: {
      src: "/projects/ai-conversational-platform.png",
      alt: "Human and AI assistant in conversation — conversational AI platform",
    },
    technologies: ["Kore.ai", "NLP", "LLM", "RAG", "AWS", "JavaScript", "Python"],
    metrics: [
      { label: "Scale", value: "50K+ interactions", note: "Chat + voice sessions" },
      { label: "Impact", value: "25–30% deflection", note: "Reduced live-agent calls" },
      { label: "Reach", value: "Multi-region", note: "NA / EU / Mexico" },
    ],
    impact: [
      "50K+ automated customer interactions",
      "Reduced live agent calls by 25–30%",
    ],
    problem:
      "Financial service requests were bottlenecked on live agents. The goal was to shift high-volume, repeatable workflows to reliable self-service across chat + voice while preserving security and auditability.",
    constraints: [
      "Enterprise integrations with strict error handling, timeouts, and fallbacks",
      "Consistent behavior across chat + voice channels",
      "Knowledge responses must be grounded (avoid hallucinations)",
      "Regional rollout and analytics-driven iteration",
    ],
    approach: [
      "Built dialog workflows with intents, entities, and validated slots; added robust fallbacks for ambiguous queries.",
      "Introduced RAG + LLM capabilities to retrieve and ground answers from approved KB/FAQ content.",
      "Integrated Genesys IVR gateway for voice routing and automation; added orchestration logic for workflows.",
      "Used transcript analytics to identify failure points and retrain intents/entities with new utterances.",
    ],
    designNotes: [
      "Intent coverage measured via confusion hotspots; used synonym mapping and utterance variations.",
      "RAG layer used as a grounding step for FAQs with guardrails and fallback responses.",
      "API orchestration favored deterministic workflows for identity verification and sensitive actions.",
    ],
    reliability: [
      "Validation + guardrails for sensitive steps (verification/transfer flows).",
      "Fallback routing: handle low-confidence intents with clarification flows or safe escalation.",
      "Timeouts + retry strategy for downstream API calls; resilient error messaging.",
    ],
    observability: [
      "Session analytics and transcript review to quantify deflection and intent failures.",
      "Monitored conversation funnels: entry → intent → resolution → escalation.",
    ],
    performance: [
      "Optimized dialog steps to reduce turns and shorten time-to-resolution.",
      "Reduced downstream API calls by validating user inputs early in the flow.",
    ],
    securityAndCompliance: [
      "Handled workflows involving sensitive data with strict validation and controlled prompts.",
      "Kept KB/RAG sources limited to approved content; avoided open-ended ungrounded generation.",
    ],
    tradeoffs: [
      {
        decision: "Use RAG for knowledge answers",
        why: "Improved accuracy and freshness using curated KB while keeping responses grounded.",
        downside: "Requires KB hygiene, chunking/refresh strategy, and strong fallbacks on low recall.",
      },
      {
        decision: "Deterministic workflows for sensitive actions",
        why: "Predictable behavior and auditability for financial processes.",
        downside: "More upfront design work; less flexibility than free-form chat.",
      },
    ],
    whatIdImproveNext: [
      "Add richer offline evaluation for intents and RAG retrieval quality (precision/recall per topic).",
      "Introduce progressive rollout with feature flags and A/B testing for dialog variants.",
      "Expand observability: latency per integration call, escalation reasons, and drop-off cohorts.",
    ],
    diagram: {
      nodes: [
        {
          id: "user",
          label: "User (Chat / Voice)",
          tooltip:
            "Entry point for chat and voice sessions. The UX is optimized for fast self-service resolution.",
        },
        {
          id: "genesys",
          label: "Genesys IVR Gateway",
          tooltip:
            "Routes inbound calls, handles IVR handoff, and integrates with the conversational layer.",
        },
        {
          id: "kore",
          label: "Kore.ai Conversational Engine",
          tooltip:
            "Orchestrates dialog tasks, context, validation, and integrates downstream APIs.",
        },
        {
          id: "nlp",
          label: "Intent Classification (NLP)",
          tooltip:
            "Maps user utterances to intents/entities using training data, synonym mapping, and classification models.",
        },
        {
          id: "rag",
          label: "RAG Knowledge Retrieval",
          tooltip:
            "Retrieves relevant passages from KB/FAQs to ground responses and improve factual accuracy.",
        },
        {
          id: "apis",
          label: "Backend APIs",
          tooltip:
            "Calls secure REST APIs for workflows (verification, transfers, status) with validation and error handling.",
        },
        {
          id: "core",
          label: "Banking Systems",
          tooltip:
            "Core systems of record. The conversational layer must be resilient, audited, and latency-aware.",
        },
      ],
    },
    whoBenefited:
      "Customer service teams and end customers (faster self-service, fewer wait times); the business (lower operational cost, higher deflection).",
  },
  {
    slug: "financial-microservices-platform",
    title: "Financial Microservices Platform",
    summary:
      "Developed distributed microservices supporting credit card transaction processing, reward calculation, and fraud detection.",
    domain: "Distributed backend + event processing (FinTech)",
    role: "Software Engineer (Backend / Microservices)",
    timeframe: "2024",
    image: {
      src: "/projects/financial-microservices-platform.png",
      alt: "Payment processing and fraud prevention — financial microservices platform",
    },
    technologies: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "React", "AWS"],
    metrics: [
      { label: "Performance", value: "~35% faster queries", note: "SQL rewrite + indexing + pagination" },
      { label: "Realtime", value: "Kafka event flows", note: "Async processing pipelines" },
      { label: "UX", value: "~25% faster dashboard", note: "Lazy loading + efficient fetch" },
    ],
    impact: [
      "35% faster database query performance",
      "Real-time transaction event processing",
    ],
    problem:
      "The platform needed scalable services for transaction workflows, rewards, and fraud signals with predictable latency and real-time processing under high load.",
    constraints: [
      "High-volume read/write patterns for transaction history and ledgers",
      "Async workflows required reliable event delivery and idempotent consumers",
      "Operational visibility required strong logging and dashboards",
    ],
    approach: [
      "Designed Spring Boot services with clear domain boundaries and stable API contracts.",
      "Implemented Kafka event streams for async processing: transaction events, reward updates, and fraud notifications.",
      "Optimized PostgreSQL queries via indexing, pagination, and access pattern tuning to reduce tail latency.",
      "Added monitoring and log-driven debugging via Splunk; improved analyst UX with React dashboards.",
    ],
    designNotes: [
      "Event-driven patterns used for workflows that benefit from decoupling and asynchronous execution.",
      "Services emphasized idempotency and safe retries in event handlers.",
      "Data modeling aligned to query patterns (history retrieval, reward balance lookups).",
    ],
    reliability: [
      "Idempotent event processing to handle replays and retries safely.",
      "Clear error contracts for APIs; defensive handling for malformed requests.",
      "Backpressure-aware consumption patterns and bounded retries for downstream dependencies.",
    ],
    observability: [
      "Splunk dashboards for service logs and operational debugging.",
      "Tracing key request paths: gateway → service → DB and event pipeline stages.",
    ],
    performance: [
      "SQL query rewrite and indexing to improve response times (~35%).",
      "Pagination for transaction history and careful selection of returned fields.",
      "Frontend lazy loading and fetch optimizations (~25% faster dashboard load).",
    ],
    securityAndCompliance: [
      "Secure REST APIs with consistent validation and authorization boundaries.",
      "Audit-friendly storage of reports/log artifacts in AWS S3.",
    ],
    tradeoffs: [
      {
        decision: "Kafka for async workflows",
        why: "Decouples producers/consumers and enables real-time pipelines at scale.",
        downside: "Requires schema discipline, consumer idempotency, and operational maturity.",
      },
      {
        decision: "Service-owned schemas",
        why: "Reduces coupling and improves independent deployment velocity.",
        downside: "Cross-service queries become harder; requires events/aggregation patterns.",
      },
    ],
    whatIdImproveNext: [
      "Add explicit schema evolution strategy (compatibility checks, versioning, contracts).",
      "Instrument end-to-end latency SLOs and alerting for tail latency regressions.",
      "Expand failure testing: consumer replay, partial outage, and dependency timeouts.",
    ],
    diagram: {
      nodes: [
        {
          id: "react",
          label: "React Dashboard",
          tooltip:
            "Internal analyst UI for transactions, rewards, and fraud signals with efficient data fetching.",
        },
        {
          id: "gateway",
          label: "API Gateway",
          tooltip:
            "Single entry point for clients. Enforces auth, routing, throttling, and consistent error contracts.",
        },
        {
          id: "services",
          label: "Spring Boot Microservices",
          tooltip:
            "Domain services (transactions/rewards/fraud) with isolated responsibilities and clear API boundaries.",
        },
        {
          id: "kafka",
          label: "Kafka Event Streams",
          tooltip:
            "Processes real-time transaction events between services with durable topics and consumer groups.",
        },
        {
          id: "postgres",
          label: "PostgreSQL Database",
          tooltip:
            "Stores transactions and ledgers. Tuned with indexing and pagination for predictable latency.",
        },
      ],
    },
    whoBenefited:
      "Internal operations and analysts (faster dashboards, real-time data); the business (reliable transaction and fraud processing at scale).",
  },
  {
    slug: "enterprise-data-center-migration",
    title: "Enterprise Data Center Migration",
    summary:
      "Led migration of enterprise banking infrastructure across multiple data centers while maintaining strict SLA requirements.",
    domain: "Infrastructure modernization + DR (Enterprise Banking)",
    role: "Software Engineer (Infrastructure Migration / Systems)",
    timeframe: "2024–Present",
    image: {
      src: "/projects/enterprise-data-center-migration.png",
      alt: "Engineers maintaining data center racks — enterprise migration",
    },
    technologies: ["VMware HCX", "Zerto", "AWS", "Networking", "Disaster Recovery"],
    metrics: [
      { label: "Scope", value: "50+ servers", note: "VM + physical" },
      { label: "Apps", value: "100+ applications", note: "Dependency-aware migration" },
      { label: "Safety", value: "0 rollbacks", note: "Runbooks + validation" },
    ],
    impact: [
      "50+ servers migrated",
      "100+ enterprise applications",
      "Zero rollback incidents",
    ],
    problem:
      "Modernize and relocate critical banking infrastructure across multiple data centers with minimal downtime, strict SLAs, and a tested disaster recovery posture.",
    constraints: [
      "Tight maintenance windows and downtime budgets",
      "Complex dependency graphs (upstream/downstream integrations)",
      "Sensitive systems requiring careful network/security coordination",
      "Rollback planning and zero data loss requirements",
    ],
    approach: [
      "Built migration plans with dependency mapping, runbooks, and rollback strategies.",
      "Executed bulk VM migrations using VMware HCX within approved windows; performed P2V for legacy hosts.",
      "Coordinated network/security provisioning: firewall rules, IP allocations, validation checks.",
      "Implemented DR replication strategy with Zerto; validated failover readiness and recovery processes.",
    ],
    designNotes: [
      "TMD documentation captured server configs, networking, security groups, and validation steps.",
      "Validation emphasized DNS/network checks, service health, and app availability testing.",
    ],
    reliability: [
      "Pre/post-migration validation to reduce outages and ensure clean cutovers.",
      "Rollback-ready change management with rehearsed runbooks.",
      "DR replication via Zerto to reduce operational risk.",
    ],
    observability: [
      "Server health monitoring during cutover windows.",
      "Connectivity and application availability checks before closing changes.",
    ],
    performance: [
      "Migration sequencing to reduce blast radius and avoid shared dependency outages.",
      "Resource right-sizing captured in inventory sheets (CPU/RAM/storage) for stable performance post-move.",
    ],
    securityAndCompliance: [
      "Handled systems with sensitive data by coordinating security groups, firewall rules, and access controls.",
      "Ensured DR posture met operational expectations for production workloads.",
    ],
    tradeoffs: [
      {
        decision: "Bulk migration (HCX) vs. app-level replatform first",
        why: "Met time constraints and minimized redesign risk for legacy systems.",
        downside: "Doesn’t automatically modernize architecture; some technical debt remains.",
      },
      {
        decision: "DR replication via Zerto",
        why: "Strong recovery option with tested failover, reducing downtime risk.",
        downside: "Operational overhead: replication monitoring, testing cadence, and runbook maintenance.",
      },
    ],
    whatIdImproveNext: [
      "Add structured dependency graph tooling and automated validation checks.",
      "Standardize post-migration performance baselines and monitoring dashboards.",
      "Plan incremental modernization after lift-and-shift (containerization where feasible).",
    ],
    diagram: {
      nodes: [
        {
          id: "legacy",
          label: "Legacy Data Centers (Troy / Cleveland / Manhattan)",
          tooltip:
            "Source environments with mixed VM + physical servers and complex dependencies.",
        },
        {
          id: "hcx",
          label: "VMware HCX Migration",
          tooltip:
            "Bulk VM migration with controlled windows, dependency validation, and strict change management.",
        },
        {
          id: "prod",
          label: "New Production Environment (Ashburn)",
          tooltip:
            "Target production environment with validated networking, security groups, and application health checks.",
        },
        {
          id: "dr",
          label: "Disaster Recovery (Chicago via Zerto)",
          tooltip:
            "Replication and failover strategy to meet recovery objectives and reduce operational risk.",
        },
      ],
    },
    whoBenefited:
      "Enterprise IT and application owners (modern infrastructure, DR readiness); the business (reduced risk, compliance-ready footprint).",
  },
];

export const featuredProjects = caseStudies.map(
  ({ slug, title, summary, technologies, impact, diagram, metrics, problem, image, whoBenefited }) => ({
    slug,
    title,
    summary,
    technologies,
    impact,
    diagram,
    metrics,
    problem,
    image,
    whoBenefited,
  }),
) satisfies FeaturedProject[];

export const systemDesignNotes = [
  {
    title: "Designing a Conversational AI Platform",
    topics: ["Intent classification", "Knowledge retrieval with RAG", "API orchestration"],
  },
  {
    title: "Event Driven Architecture with Kafka",
    topics: ["Producers", "Kafka topics", "Consumer services", "Event processing pipelines"],
  },
  {
    title: "Distributed Microservices Architecture",
    topics: ["API gateway", "Service communication", "Database isolation", "Scalability patterns"],
  },
];

export const engineeringProblems = [
  {
    title: "Reducing Live Agent Call Volume",
    problem:
      "Customer service systems required significant human agent involvement for repeatable financial service requests.",
    solution: "Implemented conversational AI chatbot and IVR automation.",
    technicalWork: ["NLP workflow design", "RAG knowledge retrieval", "Backend API integrations"],
    result: [
      "25–30% reduction in live agent calls",
      "Automated support for 50K+ users",
    ],
  },
];

export const techStack = [
  { category: "Languages", items: ["Java", "Python", "SQL"] },
  { category: "Frontend", items: ["React", "JavaScript"] },
  { category: "Backend", items: ["Spring Boot", "Microservices"] },
  { category: "Cloud", items: ["AWS"] },
  { category: "Data", items: ["PostgreSQL", "MySQL"] },
  { category: "Messaging", items: ["Kafka"] },
  { category: "AI", items: ["NLP", "LLM", "RAG"] },
  { category: "Infrastructure", items: ["VMware HCX", "Zerto"] },
];

export const currentlyLearning = [
  "Advanced distributed system design",
  "Event-driven architectures",
  "AI-powered backend systems",
  "Cloud-native infrastructure",
];

