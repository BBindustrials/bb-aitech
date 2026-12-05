// src/data/portfolioData.ts
import type { PortfolioRole, PortfolioProject } from '../types/portfolio';

// ---- Project screenshot imports ---------------------------------------
import justCbtHome from '../assets/projects/justcbt/home.png';
import justCbtResult from '../assets/projects/justcbt/result.png';
import iquireHome from '../assets/projects/iquire/home.png';
import iquireCourses from '../assets/projects/iquire/courses.png';
import broadoakHome from '../assets/projects/broadoak/home.png';

// =========================================================
// SOFTWARE DEVELOPER — matches GitHub Software Engineering README
// =========================================================
const softwareProjects: PortfolioProject[] = [
  {
    id: 'justcbt-ai',
    number: 'Project 01',
    status: 'live',
    statusLabel: 'Live',
    title: 'JustCBT AI',
    tagline: 'AI-supported examination and learning platform',
    role: 'Founder & Full-Stack Developer',
    summary:
      'An AI-supported examination and learning platform designed to support objective and theory-based assessment, examination practice, and feedback.',
    problem:
      'Traditional assessment workflows can be costly and time-consuming, particularly for theory examinations.',
    solution:
      'Digital assessment + AI-assisted evaluation, with MCQ auto-marking, AI theory marking, and automated feedback.',
    stack: ['React', 'TypeScript', 'Supabase', 'AI / LLMs'],
    features: [
      'CBT examinations',
      'MCQ auto-marking',
      'AI theory marking',
      'AI question generation',
      'Question bank',
      'Anti-cheating controls',
      'Student feedback',
      'AI report-card comments',
    ],
    highlights: [
      'Designed and shipped a full AI-powered CBT platform end-to-end',
      'Integrated LLMs for theory marking and question generation',
      'Built anti-cheating controls for exam integrity',
      'Automated report-card comments using AI',
    ],
    evidence: [
      { type: 'live', label: 'Live Site', url: 'https://justcbtai.com' },
      // { type: 'doc', label: 'PRD Document', url: '/docs/prd-justcbt.pdf' },
    ],
    layout: 'fan',
    images: [
      { src: justCbtHome,   alt: 'JustCBT AI — landing page' },
      { src: justCbtResult, alt: 'JustCBT AI — results page' },
    ],
  },

  {
    id: 'iquire-platform',
    number: 'Project 02',
    status: 'client',
    statusLabel: 'Client · UK',
    title: 'iQuire Platform',
    tagline: 'Web-based learning and career development platform',
    role: 'Technical Lead & Primary Developer',
    summary:
      'A web-based learning and career development platform developed as part of a technology and programme initiative. I served as the technical lead and built the website end-to-end as my capstone project, collaborating with a distributed remote team.',
    problem:
      'The client needed a production-ready learning and careers platform built from scratch with a distributed remote team.',
    solution:
      'I led the web build, coordinated teammates, and shipped the production site end-to-end.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    highlights: [
      'Served as Technical Lead on the iQuire platform build',
      'Delivered the website end-to-end as the team lead',
      'Coordinated across a distributed remote team',
      'Shipped a live, production platform (iquire.vercel.app)',
    ],
    evidence: [
      { type: 'live', label: 'Live Site', url: 'https://iquire.vercel.app' },
    ],
    layout: 'fan',
    images: [
      { src: iquireHome,    alt: 'iQuire — landing page' },
      { src: iquireCourses, alt: 'iQuire — courses page' },
    ],
  },

  {
    id: 'broadoak-digital-systems',
    number: 'Project 03',
    status: 'live', // Changed to live
    statusLabel: 'Live',
    title: 'Broadoak Digital Systems',
    tagline: 'ICT support, digital learning systems, and technology adoption',
    role: 'Technology Support & Developer',
    summary:
      'Selected examples of ICT support, digital learning systems, website support, platform administration, and technology adoption within a school environment.',
    stack: ['SchoolTry', 'Klasify', 'CBT Systems', 'Domain Email'],
    highlights: [
      'Trained 50+ teachers on digital tools',
      'Supported CBT examinations across the school',
    ],
    evidence: [
      { type: 'live', label: 'Live Site', url: 'https://broadoakschools.com' }, // 👈 ADDED LIVE LINK
    ],
    layout: 'single',
    images: [
      { src: broadoakHome, alt: 'Broadoak Schools — website' },
    ],
  },
];

// =========================================================
// ALL ROLES
// =========================================================
export const portfolioRoles: PortfolioRole[] = [
  {
    id: 'software-developer',
    slug: 'software-developer',
    title: 'Software Engineering',
    shortTitle: 'Software Engineering',
    tagline:
      'Practical software solutions — web applications, educational technology, and AI-enabled products.',
    icon: '</>',
    accent: '#a67c00',
    status: 'ready',
    dedicatedPage: 'software-developer',
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Supabase',
      'AI API Integration',
      'Authentication',
      'Troubleshooting & Debugging',
      'Technical Documentation',
    ],
    summary:
      'I build practical software solutions — particularly web applications, educational technology, and AI-enabled products — with a focus on turning real problems into working, tested systems.',
    projects: softwareProjects,
  },

  {
    id: 'business-analyst',
    slug: 'business-analyst',
    title: 'Business Analysis',
    shortTitle: 'Business Analysis',
    tagline:
      'Understanding business and user problems, gathering requirements, and translating needs into practical solutions.',
    icon: '📊',
    accent: '#a67c00',
    status: 'in-progress',
    skills: ['Requirements Gathering', 'Process Analysis', 'Documentation', 'User Stories', 'Stakeholder Mapping'],
    summary:
      'Understanding business and user problems, gathering requirements, analysing processes, documenting findings, and translating needs into practical solutions. — Content being populated from GitHub.',
    projects: [],
  },

  {
    id: 'admin-operations',
    slug: 'admin-operations',
    title: 'Programme Administration',
    shortTitle: 'Programme Administration',
    tagline:
      'Programme coordination, team supervision, task monitoring, documentation, and reporting.',
    icon: '📋',
    accent: '#a67c00',
    status: 'in-progress',
    skills: ['Programme Coordination', 'Team Supervision', 'Task Monitoring', 'Meeting Coordination', 'Reporting'],
    summary:
      'Programme coordination, team supervision, task monitoring, meeting coordination, documentation, reporting, and administrative support. — Content being populated from GitHub.',
    projects: [],
  },

  {
    id: 'project-support',
    slug: 'project-support',
    title: 'Product & Project Management',
    shortTitle: 'Product & Project Management',
    tagline:
      'Supporting product discovery, planning, requirements definition, prioritisation, and delivery.',
    icon: '🗂️',
    accent: '#a67c00',
    status: 'coming-soon',
    skills: ['Product Discovery', 'Planning', 'Prioritisation', 'Coordination', 'Delivery'],
    summary:
      'Supporting product discovery, planning, requirements definition, prioritisation, coordination, and delivery. Content coming soon.',
    projects: [],
  },
];

export const getRoleBySlug = (slug: string): PortfolioRole | undefined =>
  portfolioRoles.find((role) => role.slug === slug);