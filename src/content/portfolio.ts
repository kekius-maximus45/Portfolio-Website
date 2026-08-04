export type Project = {
  id: string;
  title: string;
  shortTitle: string;
  signal: string;
  summary: string;
  impact: string;
  stack: string[];
  proof: string[];
  link?: string;
  linkLabel?: string;
  icon: 'bot' | 'commerce' | 'api' | 'security' | 'blog' | 'media';
};

export type SkillGroup = {
  title: string;
  icon: 'server' | 'frontend' | 'data' | 'devops' | 'fundamentals';
  skills: string[];
};

export type TimelineItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
};

export const profile = {
  name: 'Tejas More',
  handle: 'kekius-maximus45',
  role: 'Software Engineer',
  focus: 'Backend systems, real-time apps, and full-stack products',
  email: 'tejasmore452@gmail.com',
  resumePath: '/Tejas_More_Resume.pdf',
};

export const socialLinks = {
  github: 'https://github.com/kekius-maximus45',
  linkedin: 'https://www.linkedin.com/in/tejas-more-39876a205/',
  leetcode: 'https://leetcode.com/u/Tejas452/',
};

export const heroStats = [
  { label: 'Current station', value: 'Robosol Software UK Limited' },
  { label: 'Core systems', value: 'REST, Redis, WebSockets, Docker' },
  { label: 'Build mode', value: 'Static, fast, Vercel-ready' },
];

export const projects: Project[] = [
  {
    id: 'api-sentinel',
    title: 'API Sentinel',
    shortTitle: 'API Sentinel',
    signal: 'Java API monitoring',
    summary:
      'A Java project focused on API monitoring and guardrail-style backend checks for service reliability.',
    impact:
      'Shows backend-first engineering around API behavior, validation, and operational visibility.',
    stack: ['Java', 'Backend', 'API Design', 'Monitoring', 'Reliability'],
    proof: [
      'Public pinned GitHub project',
      'Backend-oriented Java implementation',
      'Built around API reliability and service checks',
    ],
    link: 'https://github.com/kekius-maximus45/api-sentinel',
    linkLabel: 'View repo',
    icon: 'api',
  },
  {
    id: 'ledger-shield',
    title: 'LedgerShield',
    shortTitle: 'LedgerShield',
    signal: 'Java security system',
    summary:
      'A Java project positioned around secure ledger-style workflows and protected transaction handling.',
    impact:
      'Highlights secure system design, data integrity concerns, and Java application structure.',
    stack: ['Java', 'Security', 'Data Integrity', 'OOP', 'Backend'],
    proof: [
      'Public pinned GitHub project',
      'Security-focused project theme',
      'Java codebase for structured backend logic',
    ],
    link: 'https://github.com/kekius-maximus45/-LedgerShield',
    linkLabel: 'View repo',
    icon: 'security',
  },
  {
    id: 'blog-app',
    title: 'Blog App',
    shortTitle: 'Blog App',
    signal: 'Java content platform',
    summary:
      'A blog application project for publishing and managing content through a backend-driven application flow.',
    impact:
      'Demonstrates CRUD workflows, content modeling, and practical Java application development.',
    stack: ['Java', 'CRUD', 'Content Management', 'Backend', 'Web App'],
    proof: [
      'Public pinned GitHub project',
      'Content management workflow',
      'Backend application structure',
    ],
    link: 'https://github.com/kekius-maximus45/Blog-App',
    linkLabel: 'View repo',
    icon: 'blog',
  },
  {
    id: 'football-jersey',
    title: 'Football Jersey Website',
    shortTitle: 'Jersey Site',
    signal: 'JavaScript commerce UI',
    summary:
      'A football jersey storefront project with product-oriented pages and customer-facing web UI.',
    impact:
      'Shows frontend product presentation, shopping flow thinking, and practical JavaScript UI work.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Storefront UI', 'Responsive Design'],
    proof: [
      'Public pinned GitHub project',
      'Product catalog and commerce-style experience',
      'Customer-facing web interface',
    ],
    link: 'https://github.com/kekius-maximus45/Football-Jersy-Website',
    linkLabel: 'View repo',
    icon: 'commerce',
  },
  {
    id: 'movie-website',
    title: 'Movie Website',
    shortTitle: 'Movie Website',
    signal: 'JavaScript media UI',
    summary:
      'A movie-focused web project for browsing media content with a visual JavaScript frontend.',
    impact:
      'Demonstrates UI composition, content browsing patterns, and responsive frontend layout work.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Media UI', 'Responsive Design'],
    proof: [
      'Public pinned GitHub project',
      'Media browsing interface',
      'Visual frontend project structure',
    ],
    link: 'https://github.com/kekius-maximus45/movie-website',
    linkLabel: 'View repo',
    icon: 'media',
  },
  {
    id: 'code-reviewer',
    title: 'AI Code Review Platform',
    shortTitle: 'AI Review',
    signal: 'Async LLM pipeline',
    summary:
      'An asynchronous MERN code review system for snippets and GitHub-based jobs, with background processing and structured AI feedback.',
    impact:
      'Separated API and worker services so review jobs could queue, process, and report progress without blocking the user flow.',
    stack: ['MERN', 'Redis', 'BullMQ', 'Socket.IO', 'Ollama', 'OpenAI', 'Docker'],
    proof: [
      'Pluggable LLM layer for Ollama and OpenAI',
      'Redis Pub/Sub real-time updates with polling fallback',
      'Docker Compose split across frontend, backend, and worker modules',
    ],
    link: 'https://github.com/kekius-maximus45/Code-Reviewer-App',
    linkLabel: 'View repo',
    icon: 'bot',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend',
    icon: 'server',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Spring Boot', 'JWT', 'Async processing', 'API design'],
  },
  {
    title: 'Frontend',
    icon: 'frontend',
    skills: ['React.js', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap', 'Responsive UI', 'Axios'],
  },
  {
    title: 'Data',
    icon: 'data',
    skills: ['MongoDB', 'MongoDB Atlas', 'MySQL', 'Redis', 'Pub/Sub', 'Queue-backed workflows'],
  },
  {
    title: 'DevOps',
    icon: 'devops',
    skills: ['Docker', 'Docker Compose', 'BCContainerHelper', 'Git', 'GitHub', 'Postman', 'Render'],
  },
  {
    title: 'CS Fundamentals',
    icon: 'fundamentals',
    skills: ['Data structures', 'Algorithms', 'OOP', 'Authentication', 'System design', 'Reliability fallbacks'],
  },
];

export const experience: TimelineItem[] = [
  {
    role: 'Backend Developer',
    company: 'Robosol Software UK Limited',
    period: 'Nov 2024 - Present',
    location: 'Mumbai, India',
    bullets: [
      'Developed REST-based solutions and automation workflows for multiple business processes.',
      'Engineered a real-time page refresh control add-in using JavaScript and AL for Microsoft Business Central.',
      'Implemented a Docker-based automated testing environment with BCContainerHelper, reducing setup time by 70%.',
      'Contributed to a modular O-Channel extension for reusable Amazon and Shopify integrations.',
      'Automated vendor management, item synchronization, and purchase invoice handling using APIs and Power Automate.',
    ],
  },
];

export const education = {
  degree: 'Bachelor of Engineering in Electronics and Telecommunications',
  school: "Pune Vidyarthi Griha's College of Engineering and Technology",
  graduation: 'June 2024',
  cgpa: '8.31/10',
};

export const achievements = [
  'Maintained a 150+ day LeetCode problem-solving streak.',
  'Earned 3 proficiency badges through daily data structures and algorithms practice.',
  'Completed multiple technical courses and applied the concepts in real-world projects.',
];

export const certificateLink = {
  label: 'Certificates',
  href: '#achievements',
};
