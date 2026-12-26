// Single source of truth for site content.
// Rules (see docs/portfolio-plan.md): judge by the work, not by titles or years.
// No job titles in the timeline, no years-of-experience figure, and every number
// must come from LinkedIn or the resume. Periods are the LinkedIn dates.

export interface TimelineItem {
  organisation: string
  period: string
  summary: string
  achievements: string[]
}

export interface ProjectItem {
  slug: string
  pillar: string
  name: string
  problem: string
  solution: string
  impact: string
}

export interface ProofItem {
  value: string
  label: string
}

export interface Pillar {
  id: string
  title: string
  summary: string
  problems: string[]
  evidence: string
  skills: string[]
}

export interface LabItem {
  name: string
  url: string
  description: string
  shows: string
  stack: string[]
}

export interface WritingItem {
  title: string
  url?: string
  venue: string
  status: string
}

export interface Certification {
  name: string
  issuer: string
  dates: string
}

export interface Recommendation {
  quote: string
  name: string
  context: string
}

export const profile = {
  name: 'Mrigank Kishore Varma',
  role: 'Architect & technology leader',
  seoTitle: 'Principal Architect · Product, Platform, Data & AI',
  tagline:
    'From a first MVP to platforms used by 40+ engineering teams, I design and build products, platforms, data and AI systems that hold up in production.',
  status:
    'Now: building an engineering knowledge platform at Comviva that helps AI agents understand large software systems.',
  location: 'Pune, India',
  email: 'mrigank.online@gmail.com',
  linkedin: 'https://linkedin.com/in/mrvarma',
  linkedinLabel: 'linkedin.com/in/mrvarma',
  github: 'https://github.com/mrigank-kishore',
  summary:
    'I work across the whole path from idea to production: shaping a product, designing the architecture, building the first version myself, and scaling it into a platform that many teams can use. My work spans zero-to-one products, cloud platforms and governance, large migrations and cost reduction, real-time data, and AI systems from RAG to agents.',
  strengths: [
    'Hands-on from architecture to code: I build the first version myself when there isn’t one yet.',
    'Cost-aware design: re-architecting workloads rather than only resizing them.',
    'Pre-sales, client workshops and technical writing alongside delivery.',
    'Recruiting and mentoring engineers, from campus hires to senior teams.',
  ],
  proof: [
    { value: '500+', label: 'microservices moved to AWS' },
    { value: 'Up to 80%', label: 'cloud cost cut' },
    { value: '40+', label: 'teams on one platform' },
    { value: 'Minutes', label: 'not hours, for TB-scale data' },
    { value: '4 MVPs', label: 'built in 3 months' },
  ] as ProofItem[],
  pillars: [
    {
      id: 'products',
      title: 'Products from zero to one',
      summary: 'Shaping a product and building the first version that works.',
      problems: ['Turning a concept into a working MVP', 'Build-vs-buy and roadmap decisions', 'Hiring and directing the first engineers'],
      evidence: '4 working AI MVPs in 3 months at an early-stage startup; product lead for an internal PaaS at Tech Mahindra.',
      skills: ['Product strategy', 'MVP delivery', 'IoT & edge', 'Pre-sales & RFPs', 'Client workshops', 'Hiring & mentoring'],
    },
    {
      id: 'engineering',
      title: 'Software engineering',
      summary: 'Services, APIs and integrations, built hands-on.',
      problems: ['Designing microservices and their APIs', 'Event-driven integration across services', 'Connecting AI agents to real systems'],
      evidence: 'An internal microservices PaaS at Tech Mahindra; 500+ services at First Advantage; open-source agent and RAG apps on GitHub.',
      skills: ['Microservices', 'REST APIs', 'Event-driven systems', 'Kafka', 'MCP', 'Java', 'Python', 'FastAPI', 'TypeScript', 'React'],
    },
    {
      id: 'platforms',
      title: 'Platforms that scale and stay governed',
      summary: 'Foundations that many teams can ship on safely.',
      problems: ['Landing zones and secure networking', 'Internal developer platforms and golden paths', 'Governance without review-board bottlenecks'],
      evidence: 'Multi-cloud platform, landing zones and an IDP used by 40+ engineering teams.',
      skills: ['AWS', 'Azure', 'Kubernetes', 'Landing zones', 'Hub-and-spoke networking', 'IDPs', 'AWS CDK', 'Bicep', 'GitHub Actions'],
    },
    {
      id: 'modernisation',
      title: 'Modernisation and cost',
      summary: 'Moving large estates without losing reliability, and paying less to run them.',
      problems: ['Large migrations on a deadline', 'Multi-region availability and disaster recovery', 'Cloud bills that keep growing'],
      evidence: '500+ microservices moved from on-prem and Azure to AWS within 12 months, with up to 80% cost reduction.',
      skills: ['Cloud migration', 'Serverless', 'Multi-region active-active', 'Disaster recovery', 'Caching and CDN', 'Cloud cost'],
    },
    {
      id: 'data-ai',
      title: 'Data and AI in production',
      summary: 'Real-time data and AI systems that work beyond the demo.',
      problems: ['Data that arrives too late to act on', 'Taking RAG and agents from prototype to production', 'AI that must run on-prem or air-gapped'],
      evidence: 'TB-scale real-time data platform for 15+ teams; enterprise RAG assistant; visual AI at the edge; an engineering knowledge platform for AI agents.',
      skills: ['RAG', 'AI agents', 'LangGraph', 'Azure OpenAI', 'Computer vision', 'Spark', 'Redshift', 'Data lakes'],
    },
  ] as Pillar[],
  labs: [
    {
      name: 'AIAgentOrchestrationPlatform',
      url: 'https://github.com/mrigank-kishore/AIAgentOrchestrationPlatform',
      description: 'A visual builder for multi-agent workflows. Workflows drawn in the browser are saved as JSON and run as LangGraph graphs.',
      shows: 'Agent orchestration, tracing and model choice, end to end.',
      stack: ['LangGraph', 'React Flow', 'FastAPI', 'Langfuse', 'Ollama', 'Telegram'],
    },
    {
      name: 'airgap-rag-copilot',
      url: 'https://github.com/mrigank-kishore/airgap-rag-copilot',
      description: 'A self-hosted RAG system for private documents in offline or air-gapped environments, with no cloud API calls or per-token costs.',
      shows: 'Retrieval design and local model serving for regulated environments.',
      stack: ['Qdrant', 'TEI embeddings', 'vLLM', 'Flask', 'SQLite'],
    },
    {
      name: 'Mig, the assistant on this site',
      url: 'https://github.com/mrigank-kishore/web-portfolio/tree/main/worker',
      description: 'An AI assistant that answers questions about this work only from this site’s content, and links the pages it used.',
      shows: 'Answers that stay on the facts, with checked sources and clear refusals.',
      stack: ['Cloudflare Workers AI', 'Gemma', 'JavaScript'],
    },
  ] as LabItem[],
  // Upcoming or non-Medium writing. Published Medium articles come from medium-feed.json (scripts/fetch-writing.mjs).
  writing: [
    {
      title: 'Beyond one repo: AI coding for microservices',
      venue: '10-part series',
      status: 'Starting soon',
    },
  ] as WritingItem[],
  medium: 'https://medium.com/@mrigank.online',
  timeline: [
    {
      organisation: 'Comviva',
      period: 'Nov 2026 – now',
      summary:
        'Designed the architecture of an engineering knowledge platform for AI-assisted software development, and built the first version myself. It connects source code, APIs, events and documentation, so AI agents can find how a system works and what a change affects.',
      achievements: [
        'Built code analysis that extracts entry points, call graphs, API contracts and event flows directly from source, not from an LLM’s guess.',
        'Combined code search, semantic search and a relational knowledge model, kept up to date by automated pipelines.',
        'Opened it to AI assistants through an MCP server, now available to subject experts for evaluation.',
      ],
    },
    {
      organisation: 'Early-stage startup (traffic AI)',
      period: 'Aug – Oct 2026',
      summary:
        'Took an AI-powered traffic-surveillance concept from product vision to working MVPs, combining product strategy, architecture and hands-on engineering.',
      achievements: [
        'Defined the platform-plus-domain-pack product strategy, delivery roadmap and build-vs-buy decisions.',
        'Designed an air-gapped, IoT-enabled traffic management platform connecting roadside devices, edge AI, event-driven command-centre operations and analytics.',
        'Built and demonstrated 4 MVPs: Indian number-plate recognition with vehicle classification, hotlist matching and WhatsApp alerts; accident and anomaly detection with NVIDIA Cosmos Reason 2B; redundant, chunked video storage with playback; natural-language video Q&A over WhatsApp.',
        'Used context-engineered specifications and agent-driven development to speed up delivery.',
        'Led campus recruitment at a Pune engineering college and gave technical direction to senior engineers.',
      ],
    },
    {
      organisation: 'First Advantage (Sterling)',
      period: 'Mar 2019 – Jun 2026',
      summary:
        'Cloud architecture across AWS and Azure for a global background and identity verification company: platforms, migrations, data and the first GenAI work.',
      achievements: [
        'Built multi-cloud platforms with standard landing zones, governance and secure hub-and-spoke networking, used by 40+ engineering teams.',
        'Led the migration of 500+ microservices from on-prem and Azure to AWS within 12 months, with up to 80% cost reduction.',
        'Designed multi-region active-active architectures with disaster recovery and caching to improve availability and performance.',
        'Built a real-time data platform processing TB-scale data daily for 15+ teams, cutting latency from hours to 5–10 minutes.',
        'Built a GenAI enterprise knowledge assistant (RAG) for internal operations on Azure OpenAI and AI Search, took it to production, and handed it over once an AI team was in place.',
        'Built and scaled an internal developer platform with self-service infrastructure, CI/CD templates and faster onboarding.',
        'Ran architecture governance and security reviews, and set the technology roadmap with stakeholders.',
      ],
    },
    {
      organisation: 'Tech Mahindra',
      period: 'Oct 2017 – Mar 2019',
      summary:
        'Led an internal PaaS for building and deploying microservices on Kubernetes and AWS, and architected cloud-native work for telecom clients.',
      achievements: [
        'Owned the internal PaaS as a product: ideation, design, coding, deployment, mentoring and adoption, with multi-tenant CI/CD automation. Teams got infrastructure in minutes once approved, without a ticket, on shared Kubernetes that cut compute costs.',
        'Architected microservices and cloud adoption for Telia, Verizon and AT&T.',
        'Established containerisation, DevOps practices, streaming data sync, and blue-green and canary deployments.',
        'Pre-sales solution architecture, client demos and presentations.',
      ],
    },
    {
      organisation: 'Capgemini',
      period: 'Jun 2012 – Oct 2017',
      summary:
        'Solution architecture for the digital transformation service line, on the IBM technology stack.',
      achievements: [
        'Represented the IBM technology stack in a global architect leadership team.',
        'Led digital platform modernisation on IBM Cloud with cloud-native approaches.',
        'Pre-sales solution design and effort estimation across the IBM product suite.',
        'Architected solutions for Cochlear, Dr. Reddy’s, Johnson & Johnson and HP Global Commerce.',
      ],
    },
    {
      organisation: 'Wipro, Patni & IBM',
      period: 'Dec 2007 – Feb 2012',
      summary:
        'Enterprise portals and integrations, from developer to subject-matter expert.',
      achievements: [
        'Architected a financial intelligence portal for the Government of India.',
        'Delivered portals and integrations for Airtel and Neptune Orient Lines on the IBM WebSphere stack, with SSO.',
        'Implemented multichannel mobile portals, ESB integrations and billing systems.',
      ],
    },
  ] as TimelineItem[],
  projects: [
    {
      slug: 'edge-ai-traffic-platform',
      pillar: 'products',
      name: 'Edge-AI traffic platform, built from zero',
      problem: 'An early-stage startup needed to turn an AI traffic-surveillance concept into working products, including for sites that can’t rely on the internet.',
      solution: 'Set the product strategy and build-vs-buy decisions, designed an air-gapped edge-to-cloud platform, and built the MVPs hands-on: number-plate recognition, visual AI incident detection, a video platform and WhatsApp video Q&A.',
      impact: 'Four working, demonstrated MVPs in 3 months, and the first engineers recruited.',
    },
    {
      slug: 'cloud-migration-cost',
      pillar: 'modernisation',
      name: 'Cloud migration and cost reduction',
      problem: 'Workloads spread across on-prem and Azure were costly and hard to scale.',
      solution: 'Led the migration of 500+ microservices to AWS and re-architected workloads for cost, security and multi-region availability.',
      impact: 'Done within 12 months, with up to 80% cost reduction.',
    },
    {
      slug: 'platform-for-40-teams',
      pillar: 'platforms',
      name: 'One platform for 40+ teams',
      problem: 'Engineering teams needed a secure, consistent place to build and run products.',
      solution: 'Built multi-cloud landing zones with hub-and-spoke networking and central controls, plus an internal developer platform with self-service infrastructure and CI/CD templates.',
      impact: '40+ engineering teams deploy on a governed platform.',
    },
    {
      slug: 'real-time-data-platform',
      pillar: 'data-ai',
      name: 'Real-time data platform',
      problem: 'Business-critical data took around 4 hours to reach analytics.',
      solution: 'Built a real-time data platform processing TB-scale data daily, with Redshift ingestion.',
      impact: 'Latency down to 5–10 minutes for 15+ teams.',
    },
    {
      slug: 'enterprise-rag-assistant',
      pillar: 'data-ai',
      name: 'Enterprise RAG assistant',
      problem: 'Internal operations teams needed answers from the company’s own documents.',
      solution: 'Built a knowledge assistant on Azure OpenAI and AI Search, covering ingestion, indexing, retrieval and LLM orchestration.',
      impact: 'In production for internal operations, then handed over once an AI team was in place.',
    },
    {
      slug: 'internal-paas',
      pillar: 'engineering',
      name: 'Internal PaaS for microservices',
      problem: 'Teams wanted to prototype and build microservices quickly, but infrastructure meant a ticket and a wait.',
      solution: 'Led an internal platform product on Kubernetes end to end, from ideation and design to coding and adoption, with a namespace for each team once approved, limits per team, nodes that scaled with demand, multi-tenant CI/CD automation, and blue-green and canary releases. It was cloud-agnostic by design and ran on AWS.',
      impact: 'Infrastructure in minutes without a ticket, and lower compute costs because teams shared machines.',
    },
  ] as ProjectItem[],
  certifications: [
    { name: 'AWS Databricks Platform Architect (Academy Accreditation)', issuer: 'Databricks', dates: '2026' },
    { name: 'Databricks Fundamentals (Academy Accreditation)', issuer: 'Databricks', dates: '2026' },
    { name: 'Data Science Specialization', issuer: 'IIT Roorkee', dates: '2021' },
    { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', dates: '2020, expired 2023' },
    { name: 'IBM Certified Application Developer – Cloud Platform V1', issuer: 'IBM', dates: '2016' },
  ] as Certification[],
  // Short, exact quotes from LinkedIn. Public on the profile, so no separate OK is needed (owner's decision, Dec 2026).
  // While this is empty, the "What colleagues say" section is hidden.
  recommendations: [
    {
      quote: 'Mrigank’s decision-making skills are exemplary—always thoughtful, well-informed, and reliable.',
      name: 'Prashant Shandilya',
      context: 'Worked on the same team · LinkedIn, December 2024',
    },
    {
      quote: 'It’s my pleasure to work with and learn from him.',
      name: 'Amit M Gawande',
      context: 'Worked on the same team · LinkedIn, January 2019',
    },
    {
      quote: 'Mrigank knows his trade well, is grounded and immensely patient.',
      name: 'Rohan Hood',
      context: 'Senior colleague at Tech Mahindra · LinkedIn, January 2019',
    },
  ] as Recommendation[],
  education: 'BCA, West Bengal University of Technology (2004 – 2007)',
}
