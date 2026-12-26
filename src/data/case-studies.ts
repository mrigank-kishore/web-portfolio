// Case-study pages (/work/<slug>/).
// Same rules as profile.ts: every fact here comes from LinkedIn or the resume.
// No employer-internal numbers, no screenshots, generic diagrams only.
// The plan's "what I'd do differently" section is left out until the owner writes it:
// it has to be in their own words.

export type DiagramId = 'edge-ai' | 'migration' | 'platform' | 'data-platform' | 'rag' | 'paas'

export interface CaseStudy {
  slug: string
  title: string
  summary: string
  period: string
  setting: string
  outcomes: { value: string; label: string }[]
  context: string
  problem: string[]
  myPart: string[]
  approach: { heading: string; body: string }[]
  diagram: DiagramId
  diagramCaption: string
  results: string[]
  stack: string[]
  // Shown under the stack when the list is the technology of that period rather than this project alone.
  stackNote?: string
  related?: { label: string; url: string }[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'edge-ai-traffic-platform',
    title: 'Edge-AI traffic platform, built from zero',
    summary:
      'Taking an AI traffic-surveillance concept from product vision to four working MVPs in three months, as head of product and technology at an early-stage startup.',
    period: '2026, three months',
    setting: 'Early-stage startup (unnamed), traffic AI',
    outcomes: [
      { value: '4', label: 'working MVPs, demonstrated' },
      { value: '3 months', label: 'from vision to demos' },
      { value: 'Air-gapped', label: 'edge-to-cloud design' },
    ],
    context:
      'The startup had a concept for AI-powered traffic surveillance and needed to turn it into products it could demonstrate, for deployments where roadside sites may have no reliable internet connection.',
    problem: [
      'Decide what the product is: one platform, or a set of separate tools.',
      'Design for roadside devices, edge AI and a central command centre, including sites that must run air-gapped.',
      'Show working software quickly, while recruiting the first engineers.',
    ],
    myPart: [
      'Owned product strategy, the delivery roadmap and build-vs-buy decisions.',
      'Designed the platform architecture end to end.',
      'Built and demonstrated the MVPs hands-on.',
      'Led campus recruitment at a Pune engineering college and gave technical direction to senior engineers.',
    ],
    approach: [
      {
        heading: 'A platform plus domain packs',
        body: 'Instead of separate point products, the strategy was one platform with domain packs on top, so each new use case reuses the same devices, edge runtime, event flow and command centre.',
      },
      {
        heading: 'Edge first, air-gapped by design',
        body: 'Roadside devices feed edge AI that detects events locally. Events flow to an event-driven command centre for operations and analytics, and the design works without a connection to the public cloud.',
      },
      {
        heading: 'Four MVPs on the same platform',
        body: 'Indian number-plate recognition with vehicle classification, hotlist matching and WhatsApp alerts; accident and anomaly detection with NVIDIA Cosmos Reason 2B, sending incident evidence, images and video clips to responders; redundant, chunked video storage with retrieval and playback; and natural-language questions about video over WhatsApp.',
      },
      {
        heading: 'AI-native engineering',
        body: 'Context-engineered specifications and agent-driven development sped up end-to-end delivery, from product vision to four working MVPs in three months.',
      },
    ],
    diagram: 'edge-ai',
    diagramCaption:
      'Generic view of the platform: roadside devices and edge AI feed an event-driven command centre inside an air-gapped boundary, with alerts and video Q&A over WhatsApp.',
    results: [
      'Four MVPs built and demonstrated: number-plate recognition, visual AI incident detection, a video platform and conversational video Q&A.',
      'A product strategy and roadmap built around one reusable platform.',
      'The first engineers recruited and onboarded.',
    ],
    stack: ['Edge AI', 'Computer vision', 'NVIDIA Cosmos Reason 2B', 'IoT', 'Event-driven architecture', 'Video storage', 'WhatsApp'],
  },
  {
    slug: 'cloud-migration-cost',
    title: 'Cloud migration and cost reduction',
    summary:
      'Moving 500+ microservices from on-prem and Azure to AWS within 12 months, with up to 80% cost reduction, at First Advantage.',
    period: 'First Advantage (Sterling), 2019 – 2026',
    setting: 'Global background and identity verification company',
    outcomes: [
      { value: '500+', label: 'microservices moved' },
      { value: '12 months', label: 'for the migration' },
      { value: 'Up to 80%', label: 'cost reduction' },
    ],
    context:
      'Workloads were spread across on-premises data centres and Azure. Running them that way was costly, and scaling and securing them consistently was hard.',
    problem: [
      'Move a large microservice estate without disrupting the business.',
      'Cut the cost of running it, not only the cost of moving it.',
      'Improve scalability, security and availability along the way.',
    ],
    myPart: [
      'Led the migration architecture from on-prem and Azure to AWS.',
      'Designed the target multi-account environment and the multi-region architecture.',
      'Ran architecture governance and security reviews across the teams involved.',
    ],
    approach: [
      {
        heading: 'Re-architect, not only rehost',
        body: 'Cost came down because workloads were re-architected for the cloud, rather than lifted and shifted as they were.',
      },
      {
        heading: 'A secure multi-account foundation',
        body: 'The target was a multi-account AWS environment with hub-and-spoke networking and centralised ingress and egress controls.',
      },
      {
        heading: 'Multi-region active-active',
        body: 'Multi-region active-active architectures, with disaster recovery and caching (Redis and CDN), to improve availability and performance.',
      },
    ],
    diagram: 'migration',
    diagramCaption:
      'Generic view: workloads move from on-prem and Azure into a multi-account AWS environment that runs active-active across two regions.',
    results: [
      '500+ microservices running on AWS within 12 months.',
      'Up to 80% reduction in total cost of ownership.',
      'Better scalability, security and availability, with multi-region failover.',
    ],
    stack: ['AWS', 'Amazon ECS', 'AWS Lambda', 'Amazon RDS', 'AWS CDK', 'CloudFormation', 'Redis', 'CDN', 'Hub-and-spoke networking'],
  },
  {
    slug: 'platform-for-40-teams',
    title: 'One platform for 40+ teams',
    summary:
      'Multi-cloud landing zones, secure networking and an internal developer platform that 40+ engineering teams ship on, at First Advantage.',
    period: 'First Advantage (Sterling), 2019 – 2026',
    setting: 'Global background and identity verification company',
    outcomes: [
      { value: '40+', label: 'engineering teams on the platform' },
      { value: '2 clouds', label: 'AWS and Azure, one standard' },
      { value: 'Self-service', label: 'infrastructure and CI/CD' },
    ],
    context:
      'Many engineering teams needed somewhere secure and consistent to build and run products on AWS and Azure, without each team solving networking, security and pipelines on its own.',
    problem: [
      'Give 40+ teams a secure, governed place to deploy.',
      'Make the right way the easy way, so governance doesn’t become a bottleneck.',
      'Keep onboarding fast as the number of teams grows.',
    ],
    myPart: [
      'Architected the landing zones and multi-account and multi-subscription setup on AWS and Azure.',
      'Designed the centralised networking and security controls.',
      'Built and scaled the internal developer platform.',
      'Led architecture governance and security reviews, and drove adoption with stakeholders.',
    ],
    approach: [
      {
        heading: 'Landing zones as the foundation',
        body: 'Standard landing zones on both clouds, with hub-and-spoke networking and centralised ingress and egress, so every team starts from the same secure baseline.',
      },
      {
        heading: 'An internal developer platform on top',
        body: 'Self-service infrastructure, CI/CD templates and streamlined onboarding turn the standards into golden paths that teams can use without waiting on a review board.',
      },
      {
        heading: 'Governance built into the platform',
        body: 'Governance moves from approval meetings into the platform itself. I’ve written about this shift, and how AI can extend it into CI/CD, in the articles linked below.',
      },
    ],
    diagram: 'platform',
    diagramCaption:
      'Generic view: product teams use the internal developer platform, which provisions into spoke accounts and subscriptions connected through a shared hub for networking, security and governance.',
    results: [
      '40+ engineering teams deploying secure, scalable products on a governed platform.',
      'Self-service infrastructure and CI/CD templates that shorten onboarding.',
      'One set of standards across AWS and Azure.',
    ],
    stack: ['AWS multi-account', 'Azure landing zones', 'Hub-and-spoke networking', 'ExpressRoute', 'AKS', 'Bicep', 'AWS CDK', 'GitHub Actions', 'Cloud Custodian'],
    related: [
      {
        label: 'How Internal Developer Platforms (IDPs) Are Changing Enterprise Architecture Governance',
        url: 'https://medium.com/@mrigank.online/how-internal-developer-platforms-idps-are-changing-enterprise-architecture-governance-0a34f94ea3ea',
      },
      {
        label: 'How AI Is Becoming the Governance Layer Inside Your CI/CD Pipeline',
        url: 'https://medium.com/@mrigank.online/how-ai-is-becoming-the-governance-layer-inside-your-ci-cd-pipeline-ce485bb96a21',
      },
    ],
  },
  {
    slug: 'real-time-data-platform',
    title: 'Real-time data platform',
    summary:
      'Cutting the time for business-critical data to reach analytics from around 4 hours to 5–10 minutes, on a platform processing TB-scale data daily for 15+ teams, at First Advantage.',
    period: 'First Advantage (Sterling), 2019 – 2026',
    setting: 'Global background and identity verification company',
    outcomes: [
      { value: '~4 h → 5–10 min', label: 'data latency' },
      { value: 'TB-scale', label: 'data processed daily' },
      { value: '15+', label: 'teams using the platform' },
    ],
    context:
      'Business-critical data took around 4 hours to reach analytics, so reporting and decisions ran on data that was already hours old.',
    problem: [
      'Get data to analytics in minutes instead of hours.',
      'Handle TB-scale volumes every day.',
      'Serve many teams from one platform rather than one pipeline per team.',
    ],
    myPart: [
      'Architected and built the real-time data platform.',
      'Optimised the data pipelines end to end, from ingestion to the warehouse.',
    ],
    approach: [
      {
        heading: 'From batch to near real-time',
        body: 'Pipelines were redesigned so data flows continuously into the warehouse instead of arriving in a few large batches.',
      },
      {
        heading: 'One platform for many teams',
        body: 'A shared platform with Redshift ingestion, rather than separate pipelines, so more than 15 teams get the same fresh data.',
      },
    ],
    diagram: 'data-platform',
    diagramCaption:
      'Generic view: data from source systems is captured continuously, processed and loaded into the warehouse, where 15+ teams use it for analytics and reporting.',
    results: [
      'Latency down from around 4 hours to 5–10 minutes.',
      'TB-scale data processed daily.',
      'Better data availability and faster time to insight for 15+ teams.',
    ],
    stack: ['Amazon Redshift', 'AWS Glue', 'Apache Spark', 'Kafka', 'Kinesis', 'AWS DMS', 'S3 data lake', 'Lake Formation'],
    stackNote: 'Data technologies from this period of work.',
  },
  {
    slug: 'enterprise-rag-assistant',
    title: 'Enterprise RAG assistant',
    summary:
      'Building a GenAI knowledge assistant for internal operations on Azure OpenAI and AI Search, taking it to production, and handing it over to an AI team, at First Advantage.',
    period: 'First Advantage (Sterling), 2019 – 2026',
    setting: 'Global background and identity verification company',
    outcomes: [
      { value: 'End to end', label: 'ingestion to LLM orchestration' },
      { value: 'In production', label: 'for internal operations' },
      { value: 'Handed over', label: 'to an AI team' },
    ],
    context:
      'Internal operations teams needed answers from the company’s own documents. The first step was to put a working tool in their hands, and then to bring in a team to run it.',
    problem: [
      'Give internal operations teams answers from the company’s own documents.',
      'Cover the whole retrieval-augmented generation path, not just the model call.',
      'Run it in production, in a state another team can take on.',
    ],
    myPart: [
      'Designed and built the assistant end to end.',
      'Took it to production for internal operations.',
      'Handed it over once an AI team was in place to support it and take on new work.',
    ],
    approach: [
      {
        heading: 'The full RAG path',
        body: 'Ingestion, indexing, retrieval and LLM orchestration, built on Azure OpenAI and Azure AI Search.',
      },
      {
        heading: 'Live first, then handed over',
        body: 'The assistant went into production for internal operations. The handover came later, once an AI team was in place to support it and take on new work.',
      },
      {
        heading: 'Related work',
        body: 'NLP experiments with AWS Comprehend in the same period, and later the self-hosted airgap-rag-copilot, which runs the same pattern fully offline.',
      },
    ],
    diagram: 'rag',
    diagramCaption:
      'Generic view: documents are ingested and indexed in Azure AI Search; questions retrieve relevant passages, and Azure OpenAI writes the grounded answer.',
    results: [
      'An enterprise knowledge assistant in production for internal operations, covering ingestion through orchestration.',
      'Handed over to an AI team, to support it and take on new work.',
    ],
    stack: ['Azure OpenAI', 'Azure AI Search', 'RAG', 'LLM orchestration'],
    related: [
      { label: 'airgap-rag-copilot on GitHub (the same pattern, fully offline)', url: 'https://github.com/mrigank-kishore/airgap-rag-copilot' },
    ],
  },
  {
    slug: 'internal-paas',
    title: 'Internal PaaS for microservices',
    summary:
      'Leading an internal platform product that gave teams infrastructure in minutes, without a ticket, and one path to build and deploy microservices on shared Kubernetes, at Tech Mahindra.',
    period: 'Tech Mahindra, 2017 – 2019',
    setting: 'IT services and consulting',
    outcomes: [
      { value: 'Minutes', label: 'to get infrastructure, no ticket' },
      { value: 'Shared', label: 'compute, at a lower cost' },
      { value: 'End to end', label: 'ideation to adoption' },
    ],
    context:
      'Internal teams wanted to prototype quickly, and to build and adopt microservices, but infrastructure meant a ticket and a wait. They also needed one common, automated path to build and deploy, instead of each team assembling its own.',
    problem: [
      'Give teams infrastructure on demand, without raising a ticket.',
      'Keep the right stakeholders in control of what gets set up.',
      'Automate CI/CD for several tenants on shared infrastructure.',
      'Make releases safer as services multiply.',
    ],
    myPart: [
      'Owned the platform as a product: ideation, design, coding, deployment, team mentoring, presentations and adoption.',
      'Defined the roadmap and the framework it was built on.',
    ],
    approach: [
      {
        heading: 'Self-service, with approval built in',
        body: 'Teams asked the platform for what they needed instead of raising a ticket. Once the right stakeholders approved, the platform set it up.',
      },
      {
        heading: 'Limits agreed at approval',
        body: 'Each request said how much the team needed. Those limits were set on its namespace, so one team couldn’t use up everyone’s compute.',
      },
      {
        heading: 'One cluster, a space for each team',
        body: 'Each team got its own namespace on a shared cluster. Its name was kept in an environment variable, and deployments read the same variable, so services always landed in the right place.',
      },
      {
        heading: 'Shared machines, lower cost',
        body: 'Teams rarely need their compute at the same time. For example, if one team runs two containers by day and another runs two by night, the same machine can serve both, so the company pays for one instead of two. Nodes were added only when demand grew.',
      },
      {
        heading: 'Kubernetes, and not tied to one cloud',
        body: 'Kubernetes was the runtime, which kept the platform cloud-agnostic in principle. In practice, it ran on AWS.',
      },
      {
        heading: 'A product, not a project',
        body: 'The platform was run as an internal product, with a roadmap, demos and adoption work, rather than a one-off delivery.',
      },
      {
        heading: 'Multi-tenant CI/CD',
        body: 'Automated pipelines served several tenants on shared infrastructure, so teams got a working path to production without building their own.',
      },
      {
        heading: 'Containers and safer releases',
        body: 'Containerised services, DevOps practices, and blue-green and canary deployments, along with performance optimisation.',
      },
    ],
    diagram: 'paas',
    diagramCaption:
      'Generic view: teams ask for infrastructure, the right stakeholders approve, and the platform sets up a space for the team on a shared Kubernetes cluster. Multi-tenant pipelines build the services and release them there with blue-green or canary deployments. It ran on AWS.',
    results: [
      'Infrastructure in minutes once approved, without a ticket.',
      'Lower compute costs, because teams shared machines that scaled with demand.',
      'A multi-tenant platform for building and deploying microservices on Kubernetes, running on AWS.',
      'Containerisation and DevOps practices established, with blue-green and canary releases.',
    ],
    stack: ['Kubernetes', 'AWS', 'Autoscaling', 'Microservices', 'Containers', 'CI/CD', 'Blue-green deployment', 'Canary releases', 'DevOps'],
  },
]

export const caseStudySlugs = new Set(caseStudies.map((study) => study.slug))

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug)
}
