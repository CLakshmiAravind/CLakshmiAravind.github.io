export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Lakshmi Aravind',
  initials: 'LA',
  handle: 'CLakshmiAravind',
  title: 'AI & GenAI Systems Engineer',
  tagline:
    'Building production-grade LLM systems—from hybrid retrieval and stateful autonomous agents to QLoRA fine-tuned models with deterministic evaluation.',
  location: 'India',
  availability: 'Open to AI / GenAI Engineering Roles',
  email: 'claravind2@gmail.com',
  github: 'https://github.com/CLakshmiAravind',
  linkedin: 'https://www.linkedin.com/in/claravind',
  avatarPath: '/mypic.jpeg', // Profile photo in public/ (falls back to initials if missing)
  resumePath: '/resume.pdf', // Drop your CV at public/resume.pdf
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Lead Software Engineer',
    company: 'PyBots LLC',
    period: 'Feb 2026 — Present',
    location: 'Remote',
    summary:
      'Leading a 3-developer team to migrate enterprise workflows from UiPath to an open-source Python stack, while architecting full-stack reconciliation portals, Polars ETL pipelines, and RAG-powered AI assistants.',
    highlights: [
      'Team Leadership & Open-Source Migration: Managing a team of 3 developers to transition legacy enterprise workflows away from UiPath onto an in-house, open-source Python ecosystem—improving maintainability and cutting licensing overhead.',
      'Full-Stack Portal Development: Architecting and building a client-facing commission reconciliation dashboard using TanStack Start, SQLite, and Cloudflare.',
      'High-Performance Data Engineering: Designed and implemented scalable data cleaning and ETL pipelines using Python Polars (LazyFrames) to handle complex reconciliation datasets efficiently.',
      'AI & RAG Integration: Spearheading the development of an AI-powered chatbot built on a Retrieval-Augmented Generation (RAG) architecture to enhance user workflows and data querying.',
    ],
    tags: [
      'Python',
      'RAG',
      'AI Integration',
      'Polars',
      'ETL Pipelines',
      'TanStack Start',
      'SQLite',
      'Cloudflare',
      'Team Leadership',
    ],
  },
  {
    role: 'Robotic Process Automation Developer',
    company: 'PyBots LLC',
    period: 'Apr 2023 — Jan 2026',
    location: 'Remote',
    summary:
      'Migrated enterprise UiPath RE-Framework workflows to scalable async Python services, building FastAPI execution backends, real-time log streaming, and a CustomTkinter desktop assistant.',
    highlights: [
      'Framework & Backend Architecture: Migrated enterprise-grade automation workflows from UiPath RE-Framework to a scalable Python (async) architecture, implementing MSAL for secure authentication and notifications.',
      'Core API & Database Development: Built robust backend services using FastAPI to manage execution queues, handle bot registrations, and stream real-time logs directly into a centralized database.',
      'Desktop Assistant Application: Developed a native Windows desktop application using CustomTkinter that allows users to register, schedule, trigger, and monitor bot lifecycles and live execution logs in real time.',
      'API & Workflow Automation: Engineered automated document-retrieval solutions using APIs and delivered custom automation bots tailored to diverse client operational requirements.',
    ],
    tags: [
      'Python',
      'Async Python',
      'FastAPI',
      'APIs',
      'MSAL',
      'CustomTkinter',
      'ETL Pipelines',
      'SQLite',
      'Postgres',
      'Docker',
      'RPA',
      'UiPath',
    ],
  },
  {
    role: 'Intern',
    company: 'PyBots LLC',
    period: 'Jan 2023 — Mar 2023',
    location: 'Remote',
    summary:
      'Completed a 3-month internship automating daily operational web workflows with Playwright and UiPath while building containerized FastAPI services—converting into a full-time developer role.',
    highlights: [
      'Automated daily operational workflows—such as web form submissions and scheduled portal file downloads—using Playwright (Python) and UiPath.',
      'Expanded technical capabilities by building backend services with FastAPI and containerizing applications using Docker.',
    ],
    tags: [
      'Python',
      'Playwright',
      'FastAPI',
      'APIs',
      'Docker',
      'SQLite',
      'Postgres',
      'CI/CD',
      'RPA',
      'UiPath',
    ],
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'AI, RAG & LLM Systems',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'Hybrid Search (Qdrant + BM25 + RRF)',
      'Stateful AI Agents (FSM & HITL)',
      'QLoRA / LoRA Fine-Tuning',
      'Pydantic Structured Outputs',
    ],
  },
  {
    category: 'Backend, APIs & Full-Stack',
    items: [
      'Python (AsyncIO)',
      'FastAPI & SSE Streaming',
      'TanStack Start',
      'MSAL Authentication',
      'CustomTkinter Desktop Apps',
    ],
  },
  {
    category: 'Data Engineering & Automation',
    items: [
      'Polars (LazyFrames)',
      'ETL Pipelines',
      'Playwright (Python)',
      'RPA & UiPath Migration',
      'Workflow & Document Automation',
    ],
  },
  {
    category: 'Databases & Infrastructure',
    items: [
      'SQLite & PostgreSQL',
      'Cloudflare',
      'Docker & Linux',
      'GitHub Actions CI/CD',
      'Pytest & Retrieval Evals',
    ],
  },
];
