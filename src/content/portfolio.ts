export type ProjectCategory = 'Full Stack' | 'Java' | 'Enterprise' | 'AI';

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  shortTitle: string;
  categories: ProjectCategory[];
  signal: string;
  summary: string;
  impact: string;
  metrics: string[];
  stack: string[];
  links: ProjectLink[];
  icon: 'monitor' | 'ledger' | 'deploy' | 'copilot' | 'review' | 'commerce' | 'dashboard';
  accent: 'cyan' | 'violet' | 'blue';
};

export type SkillGroup = {
  title: string;
  kicker: string;
  icon: 'fullstack' | 'java' | 'enterprise' | 'data' | 'devops' | 'testing';
  skills: string[];
};

export type TimelineItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
};

export const profile = {
  name: 'Tejas More',
  handle: 'kekius-maximus45',
  role: 'Software Developer',
  focus: 'Full-stack products, backend platforms, and enterprise automation',
  email: 'tejasmore452@gmail.com',
  resumePath: '/Tejas_More_Resume.pdf',
};

export const socialLinks = {
  github: 'https://github.com/kekius-maximus45',
  linkedin: 'https://www.linkedin.com/in/tejas-more-39876a205/',
  leetcode: 'https://leetcode.com/u/Tejas452/',
  certificates: 'https://bit.ly/41amGnB',
};

export const heroStats = [
  { value: '1.5+', label: 'Years building production systems' },
  { value: '7+', label: 'Client integration projects' },
  { value: '9', label: 'Merged open-source PRs' },
];

export const projects: Project[] = [
  {
    id: 'code-reviewer',
    title: 'AI Code Review Platform',
    shortTitle: 'AI Review',
    categories: ['Full Stack', 'AI'],
    signal: 'Asynchronous MERN + LLM pipeline',
    summary:
      'A distributed MERN application for reviewing pasted code and bounded GitHub repository snapshots with live progress and structured AI feedback.',
    impact:
      'Separates the Express API from a BullMQ worker so GitHub ingestion and LLM jobs remain scalable, observable, and responsive to the React client.',
    metrics: ['API + worker split', 'Realtime Socket.IO', 'Polling fallback'],
    stack: ['React', 'Express', 'MongoDB', 'Redis', 'BullMQ', 'Socket.IO', 'Ollama', 'OpenAI', 'Docker'],
    links: [{ label: 'Source code', href: 'https://github.com/kekius-maximus45/Code-Reviewer-App' }],
    icon: 'review',
    accent: 'cyan',
  },
  {
    id: 'api-sentinel',
    title: 'API Sentinel',
    shortTitle: 'API Sentinel',
    categories: ['Java'],
    signal: 'Multi-tenant observability platform',
    summary:
      'A secure API monitoring platform built for organization-scoped teams, asynchronous health checks, latency visibility, and operational alerts.',
    impact:
      'Combines resilient monitor-state transitions with sanitized public status data, audit logging, and webhook-based incident awareness.',
    metrics: ['100+ endpoints', 'p95 latency', 'JUnit coverage'],
    stack: ['Java', 'Spring Boot 3.5', 'PostgreSQL', 'WebFlux', 'JWT', 'Bucket4j', 'Docker'],
    links: [
      { label: 'Source code', href: 'https://github.com/kekius-maximus45/api-sentinel' },
      { label: 'Live demo', href: 'https://api-sentinel-1-n3fy.onrender.com' },
    ],
    icon: 'monitor',
    accent: 'blue',
  },
  {
    id: 'bc-extension-deployer',
    title: 'BC Extension Deployer',
    shortTitle: 'BC Deployer',
    categories: ['Full Stack', 'Enterprise'],
    signal: 'React deployment control plane',
    summary:
      'A full-stack deployment platform for Business Central extensions with project management, OAuth2, package streaming, scheduling, and status tracking.',
    impact:
      'Turns UK client midnight deployment windows into a queued, observable workflow backed by MongoDB jobs, AWS S3 artifacts, and email notifications.',
    metrics: ['OAuth2 flow', 'Concurrent queue', 'Post-deploy verification'],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'BC Automation API', 'AWS S3', 'SendGrid'],
    links: [
      { label: 'Source code', href: 'https://github.com/kekius-maximus45/AutomaticExtensionDeployer' },
      { label: 'Live demo', href: 'https://my-frontend-n6b1.onrender.com/projects' },
    ],
    icon: 'deploy',
    accent: 'violet',
  },
  {
    id: 'ledger-shield',
    title: 'LedgerShield',
    shortTitle: 'LedgerShield',
    categories: ['Java'],
    signal: 'Event-driven payment platform',
    summary:
      'A resilient payment system with an append-only wallet ledger, idempotent APIs, fraud evaluation, and role-scoped operational workflows.',
    impact:
      'Designed transaction processing around Kafka, optimistic locking, dead-letter recovery, and transactional audit trails.',
    metrics: ['200 tx/min', '99.5% simulated success', '14 migrated tables'],
    stack: ['Java', 'Spring Boot 3.5', 'Kafka', 'Redis', 'Flyway', 'JWT', 'Docker'],
    links: [
      { label: 'Source code', href: 'https://github.com/kekius-maximus45/-LedgerShield' },
      { label: 'Live demo', href: 'https://ledger-shield-web-8j17.onrender.com' },
    ],
    icon: 'ledger',
    accent: 'violet',
  },
  {
    id: 'football-commerce',
    title: 'Football Jersey Commerce',
    shortTitle: 'Jersey Store',
    categories: ['Full Stack'],
    signal: 'End-to-end MERN storefront',
    summary:
      'A customer-facing commerce application with protected accounts, a product catalogue, cart and checkout flows, order tracking, and profile management.',
    impact:
      'Connects a responsive React storefront to Express APIs and MongoDB models for users, products, and complete order lifecycles.',
    metrics: ['JWT authentication', 'Cart + checkout', 'Order history'],
    stack: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'JWT', 'Mongoose', 'Vite'],
    links: [
      { label: 'Source code', href: 'https://github.com/kekius-maximus45/Football-Jersy-Website' },
      { label: 'Live demo', href: 'https://football-jersy-website-frontend.onrender.com/' },
    ],
    icon: 'commerce',
    accent: 'blue',
  },
  {
    id: 'mern-sales-analytics',
    title: 'MERN Sales Analytics',
    shortTitle: 'Sales Analytics',
    categories: ['Full Stack'],
    signal: 'Typed analytics dashboard',
    summary:
      'A TypeScript MERN dashboard for exploring transaction data through search, month filters, pagination, statistics, and interactive charts.',
    impact:
      'Pairs documented Express and MongoDB analytics endpoints with a responsive React interface and debounced data exploration.',
    metrics: ['Search + pagination', '3 analytics views', 'Swagger API docs'],
    stack: ['React', 'TypeScript', 'Express', 'MongoDB', 'ApexCharts', 'Tailwind CSS', 'Swagger'],
    links: [{ label: 'Source code', href: 'https://github.com/kekius-maximus45/MRN-C' }],
    icon: 'dashboard',
    accent: 'cyan',
  },
  {
    id: 'bc-copilot',
    title: 'BC Copilot Extension',
    shortTitle: 'BC Copilot',
    categories: ['Enterprise', 'AI'],
    signal: 'Native ERP intelligence',
    summary:
      'A Business Central Copilot experience that captures natural-language intent and generates validated records without leaving the native client.',
    impact:
      'Connects PromptDialog, Copilot Toolkit capabilities, and an LLM backend through a structured prompt and validation pipeline.',
    metrics: ['Native PromptDialog', 'Validated output', 'In-client workflow'],
    stack: ['AL', 'Business Central', 'Azure OpenAI', 'PromptDialog', 'Copilot Toolkit'],
    links: [],
    icon: 'copilot',
    accent: 'violet',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Full-Stack Web',
    kicker: 'Product layer',
    icon: 'fullstack',
    skills: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Socket.IO', 'REST APIs'],
  },
  {
    title: 'Java Backend',
    kicker: 'Service layer',
    icon: 'java',
    skills: ['Java', 'Spring Boot', 'Spring Security', 'WebFlux', 'Spring Data JPA', 'Hibernate'],
  },
  {
    title: 'Enterprise Systems',
    kicker: 'Domain layer',
    icon: 'enterprise',
    skills: ['AL', 'Business Central', 'Control Add-ins', 'Automation API', 'Power Automate', 'Copilot Toolkit'],
  },
  {
    title: 'Data & Messaging',
    kicker: 'Signal layer',
    icon: 'data',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'Flyway', 'Webhooks'],
  },
  {
    title: 'Delivery',
    kicker: 'Release flow',
    icon: 'devops',
    skills: ['Docker', 'Maven', 'Azure DevOps', 'CI/CD', 'AWS S3', 'BCContainerHelper', 'Git'],
  },
  {
    title: 'Quality & Design',
    kicker: 'Reliability field',
    icon: 'testing',
    skills: ['JUnit', 'Mockito', 'Integration testing', 'Design patterns', 'HLD/LLD', 'API security', 'Performance'],
  },
];

export const experience: TimelineItem[] = [
  {
    role: 'Backend & Business Central Developer',
    company: 'Robosol Software UK Limited',
    period: 'Nov 2024 - Present',
    location: 'Mumbai, India',
    summary:
      'Building production automation, integration, testing, and release systems for Microsoft Business Central and e-commerce workflows.',
    bullets: [
      'Architected a three-stage Azure DevOps pipeline for AL compilation, automated sandbox deployment, and manual-gated production releases with secrets isolated in variable groups.',
      'Built reusable integration components across 7+ client projects for Amazon, Shopify, and WooCommerce order, inventory, and invoice workflows.',
      'Implemented company-to-company synchronization for vendors, items, invoices, and credit documents through Business Central REST APIs and Power Automate.',
      'Wrote isolated AL unit tests and integrated regression coverage into the CI sandbox stage.',
      'Engineered a JavaScript and AL real-time Control Add-in and a BCContainerHelper Docker environment that reduced setup time by 70%.',
    ],
  },
];

export const openSource = [
  {
    title: '9 merged pull requests',
    copy: 'Features, fixes, interface improvements, and regression coverage accepted by open-source maintainers.',
  },
  {
    title: 'ShellHub',
    copy: 'Contributed to a 2k+ star remote access platform, including a change backed by regression tests.',
  },
  {
    title: 'Free-Way & Periscope',
    copy: 'Shipped practical UI improvements and bug fixes across active community repositories.',
  },
];

export const education = {
  degree: 'Bachelor of Engineering in Electronics and Telecommunications',
  school: "Pune Vidyarthi Griha's College of Engineering and Technology",
  graduation: 'June 2024',
  cgpa: '8.31/10',
};

export const achievements = [
  'Maintained a 150+ day consecutive LeetCode problem-solving streak.',
  'Earned multiple proficiency badges in algorithms and backend development.',
  'Completed Spring Boot, backend engineering, and web development certifications.',
];
