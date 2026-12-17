// Single source of truth for site content.
// Rules (see docs/portfolio-plan.md): judge by the work, not by titles or years.
// No job titles in the timeline, no years-of-experience figure, and every number
// must come from LinkedIn or the resume. Periods are year ranges until confirmed.

export interface TimelineItem {
  organisation: string
  period: string
  summary: string
  achievements: string[]
}

export interface AchievementItem {
  title: string
  description: string
}

export interface ProjectItem {
  name: string
  problem: string
  solution: string
  impact: string
}

export interface SkillGroup {
  category: string
  skills: string[]
}

export interface Certification {
  name: string
  issuer: string
  dates: string
}

export const profile = {
  name: 'Mrigank Kishore Varma',
  role: 'Architect & technology leader',
  seoTitle: 'Principal Architect · Product, Platform, Data & AI',
  tagline:
    'From a first MVP to platforms used by 40+ engineering teams, I design and build products, platforms, data and AI systems that hold up in production.',
  status:
    'Now: building an agentic SDLC platform at Comviva, with AI agents grounded in an engineering knowledge graph.',
  location: 'Pune, India',
  email: 'mrigank.online@gmail.com',
  linkedin: 'https://linkedin.com/in/mrvarma',
  linkedinLabel: 'linkedin.com/in/mrvarma',
  github: 'https://github.com/mrigank-kishore',
  summary:
    'I work across the whole path from idea to production: shaping a product, designing the architecture, building the first version myself, and scaling it into a platform that many teams can use. My work spans zero-to-one products, cloud platforms and governance, large migrations and cost reduction, real-time data, and AI systems from RAG to agents.',
  highlights: [
    'Took an AI traffic-surveillance concept from product vision to 4 working MVPs in 3 months at an early-stage startup.',
    'Moved 500+ microservices from on-prem and Azure to AWS within 12 months, cutting cloud cost by up to 80%.',
    'Built the multi-cloud platform, landing zones and internal developer platform that 40+ engineering teams ship on.',
    'Built a real-time data platform processing TB-scale data daily, bringing latency down to 5–10 minutes for 15+ teams.',
  ],
  strengths: [
    'Hands-on from architecture to code: I build the first version myself when there isn’t one yet.',
    'Cost-aware design: re-architecting workloads rather than only resizing them.',
    'Pre-sales, client workshops and technical writing alongside delivery.',
    'Recruiting and mentoring engineers, from campus hires to senior teams.',
  ],
  skills: [
    {
      category: 'Product & delivery',
      skills: ['Product strategy', 'Build vs buy', 'MVP delivery', 'Roadmaps', 'Pre-sales & RFPs', 'Client workshops', 'Hiring & mentoring'],
    },
    {
      category: 'Cloud & platforms',
      skills: ['AWS', 'Azure', 'Kubernetes', 'AKS', 'Amazon ECS', 'AWS Lambda', 'Landing zones', 'Hub-and-spoke networking', 'Internal developer platforms', 'Multi-region active-active'],
    },
    {
      category: 'Architecture',
      skills: ['Microservices', 'Event-driven systems', 'Serverless', 'Distributed systems', 'IoT & edge', 'Air-gapped deployments'],
    },
    {
      category: 'Data & AI',
      skills: ['RAG', 'AI agents', 'MCP', 'LangGraph', 'Azure OpenAI', 'Azure AI Search', 'Computer vision', 'AWS Glue', 'Apache Spark', 'Kafka', 'Kinesis', 'Redshift', 'SageMaker'],
    },
    {
      category: 'DevOps, security & code',
      skills: ['GitHub Actions', 'Jenkins', 'AWS CDK', 'Bicep', 'CloudFormation', 'IAM', 'Cloud Custodian', 'Java', 'Python', 'TypeScript'],
    },
  ] as SkillGroup[],
  timeline: [
    {
      organisation: 'Comviva',
      period: '2026 – now',
      summary:
        'Building an agentic SDLC platform: AI agents grounded in an engineering knowledge graph, automating delivery from requirements to deployment.',
      achievements: [],
    },
    {
      organisation: 'Early-stage startup (traffic AI)',
      period: '2026',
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
      period: '2019 – 2026',
      summary:
        'Cloud architecture across AWS and Azure for a global background and identity verification company: platforms, migrations, data and the first GenAI work.',
      achievements: [
        'Built multi-cloud platforms with standard landing zones, governance and secure hub-and-spoke networking, used by 40+ engineering teams.',
        'Led the migration of 500+ microservices from on-prem and Azure to AWS within 12 months, with up to 80% cost reduction.',
        'Designed multi-region active-active architectures with disaster recovery and caching to improve availability and performance.',
        'Built a real-time data platform processing TB-scale data daily for 15+ teams, cutting latency from hours to 5–10 minutes.',
        'Built a GenAI enterprise knowledge assistant (RAG) on Azure OpenAI and AI Search, from ingestion to orchestration, and handed it to production teams.',
        'Built and scaled an internal developer platform with self-service infrastructure, CI/CD templates and faster onboarding.',
        'Ran architecture governance and security reviews, and set the technology roadmap with stakeholders.',
      ],
    },
    {
      organisation: 'Tech Mahindra',
      period: '2017 – 2019',
      summary:
        'Led an internal PaaS for building and deploying microservices on AWS, and architected cloud-native work for telecom clients.',
      achievements: [
        'Product lead for the internal PaaS: ideation, design, coding, deployment, mentoring and adoption, with multi-tenant CI/CD automation.',
        'Architect for microservices and cloud adoption at Telia, Verizon and AT&T.',
        'Established containerisation, DevOps practices, streaming data sync, and blue-green and canary deployments.',
        'Pre-sales solution architecture, client demos and presentations.',
      ],
    },
    {
      organisation: 'Capgemini',
      period: 'Until 2017',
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
      period: 'From 2008',
      summary:
        'Enterprise portals and integrations, from developer to subject-matter expert.',
      achievements: [
        'Architected a financial intelligence portal for the Government of India.',
        'Delivered portals and integrations for Airtel and Neptune Orient Lines on the IBM WebSphere stack, with SSO.',
        'Implemented multichannel mobile portals, ESB integrations and billing systems.',
      ],
    },
  ] as TimelineItem[],
  achievements: [
    {
      title: '500+ microservices moved',
      description: 'On-prem and Azure to AWS within 12 months, with cloud cost cut by up to 80%.',
    },
    {
      title: '40+ teams on one platform',
      description: 'Landing zones, governance and an internal developer platform that teams ship on.',
    },
    {
      title: 'Hours to minutes',
      description: 'A real-time data platform processing TB-scale data daily, at 5–10 minutes latency for 15+ teams.',
    },
    {
      title: '0→1 in 3 months',
      description: 'From product vision to 4 working AI MVPs at an early-stage startup.',
    },
  ] as AchievementItem[],
  projects: [
    {
      name: 'Edge-AI traffic platform, built from zero',
      problem: 'An early-stage startup needed to turn an AI traffic-surveillance concept into working products, including for sites that can’t rely on the internet.',
      solution: 'Set the product strategy and build-vs-buy decisions, designed an air-gapped edge-to-cloud platform, and built the MVPs hands-on: number-plate recognition, visual AI incident detection, a video platform and WhatsApp video Q&A.',
      impact: 'Four working, demonstrated MVPs in 3 months, and the first engineers recruited.',
    },
    {
      name: 'Cloud migration and cost reduction',
      problem: 'Workloads spread across on-prem and Azure were costly and hard to scale.',
      solution: 'Led the migration of 500+ microservices to AWS and re-architected workloads for cost, security and multi-region availability.',
      impact: 'Done within 12 months, with up to 80% cost reduction.',
    },
    {
      name: 'One platform for 40+ teams',
      problem: 'Engineering teams needed a secure, consistent place to build and run products.',
      solution: 'Built multi-cloud landing zones with hub-and-spoke networking and central controls, plus an internal developer platform with self-service infrastructure and CI/CD templates.',
      impact: '40+ engineering teams deploy on a governed platform.',
    },
    {
      name: 'Real-time data platform',
      problem: 'Business-critical data took around 4 hours to reach analytics.',
      solution: 'Built a real-time data platform processing TB-scale data daily, with Redshift ingestion.',
      impact: 'Latency down to 5–10 minutes for 15+ teams.',
    },
    {
      name: 'Enterprise RAG assistant',
      problem: 'The business wanted to know whether GenAI could answer questions over its own knowledge before committing a production team.',
      solution: 'Built a knowledge assistant on Azure OpenAI and AI Search, covering ingestion, indexing, retrieval and LLM orchestration.',
      impact: 'A working prototype handed over to production teams.',
    },
  ] as ProjectItem[],
  certifications: [
    { name: 'AWS Databricks Platform Architect (Academy Accreditation)', issuer: 'Databricks', dates: '2026' },
    { name: 'Databricks Fundamentals (Academy Accreditation)', issuer: 'Databricks', dates: '2026' },
    { name: 'Data Science Specialization', issuer: 'IIT Roorkee', dates: '2021' },
    { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', dates: '2020, expired 2023' },
    { name: 'IBM Certified Application Developer – Cloud Platform V1', issuer: 'IBM', dates: '2016' },
  ] as Certification[],
  education: 'BCA, West Bengal University of Technology (2004 – 2007)',
}
