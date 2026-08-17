export interface Capability {
  number: string;
  title: string;
  description: string;
  services: string[];
}

export interface Engagement {
  name: string;
  description: string;
}

export const qualificationSignals = [
  'The project is important but technically uncertain.',
  'The prototype works, but the production path does not.',
  'The problem crosses several engineering disciplines.',
  'Reliability, security, or scale genuinely matters.',
  'You need ownership of an outcome—not another contractor.',
] as const;

export const capabilities: Capability[] = [
  {
    number: '01',
    title: 'Agentic AI systems',
    description:
      'Turn promising models and workflows into dependable products that can operate safely with real users, data, and consequences.',
    services: [
      'Educational AI agents',
      'Video-generation workflows and orchestration',
      'Evaluation, guardrails, integrations, and production operation',
    ],
  },
  {
    number: '02',
    title: 'Production software',
    description:
      'Design and deliver the application layer around a difficult idea, from core services to the surfaces people use every day.',
    services: [
      'Backend platforms and APIs',
      'Web and mobile products',
      'Legacy modernization and performance work',
    ],
  },
  {
    number: '03',
    title: 'Data and infrastructure',
    description:
      'Build the operational foundations that let software stay observable, resilient, and economical as its demands grow.',
    services: [
      'Data pipelines and processing systems',
      'Cloud infrastructure and deployment',
      'Reliability, observability, and DevOps',
    ],
  },
  {
    number: '04',
    title: 'Technical rescue and advisory',
    description:
      'Find the real constraint, restore momentum, and give teams a credible path through projects where the obvious route has failed.',
    services: [
      'Architecture reviews',
      'Difficult project recovery',
      'Fractional technical leadership',
      'Technical feasibility and delivery planning',
    ],
  },
];

export const engagements: Engagement[] = [
  {
    name: 'Assess',
    description: 'Technical investigation, audit, or feasibility study.',
  },
  {
    name: 'Design',
    description: 'Architecture and an evidence-based delivery roadmap.',
  },
  {
    name: 'Build',
    description: 'Hands-on implementation through production launch.',
  },
  {
    name: 'Recover',
    description: 'Stabilization of a delayed, fragile, or failing system.',
  },
  {
    name: 'Advise',
    description: 'Ongoing senior technical judgment where it matters.',
  },
];

export const principles = [
  'Senior people stay close to the work.',
  'We communicate risks early.',
  'We design for real operational conditions.',
  'We avoid unnecessary technology.',
  'We document decisions and transfer knowledge.',
  'We do not sell headcount.',
] as const;
