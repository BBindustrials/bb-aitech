// src/pages/Portfolio/Portfolio.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import taiwoImage from '../../assets/team/taiwo.jpg';
import './Portfolio.css'; // 👈 Import the CSS for this page
// ---- Logos ----
import logoBroadoak from '../../assets/logos/broadoak.png';
import logoIquire from '../../assets/logos/iquire.png';
import logoDl4all from '../../assets/logos/dl4all.png';
import logoSucpro from '../../assets/logos/sucpro.jpeg';
import logoFuta from '../../assets/logos/futa.png';
import logoLeadCity from '../../assets/logos/lead-city.png'; 
import logoMsme from '../../assets/logos/msme.png';
import logoVisionary from '../../assets/logos/visionary-nation.png';
import logoNysc from '../../assets/logos/nysc.png';



// =========================================================
// PROFESSIONAL AREAS — 4 sections
// =========================================================
const PROFESSIONAL_AREAS = [
  {
    title: 'Software Engineering & Development',
    href: '/portfolio/software-developer',
    icon: 'code',
    statement:
      'I design, develop, test, and troubleshoot web applications and software solutions — building responsive frontends in React and TypeScript, integrating REST APIs and AI/LLM services, working with Node.js, Supabase and FastAPI backends, and shipping production-ready products. I take products from requirements through implementation, testing and deployment, with a strong focus on clean code, maintainability and real user outcomes.',
    keywords: [
      'React', 'TypeScript', 'Node.js', 'Supabase', 'FastAPI',
      'REST APIs', 'AI/LLM Integration', 'Full-Stack Development',
      'Frontend Engineering', 'Testing & Debugging',
    ],
  },
  {
    title: 'Business Analysis',
    href: '/portfolio/business-analyst',
    icon: 'chart',
    statement:
      'I understand business and user problems, gather and document requirements, analyse processes, and translate stakeholder needs into clear, testable, practical solutions. I produce BRDs, PRDs, user stories, acceptance criteria, business cases, process maps and wireframes — and I keep stakeholders aligned from discovery through delivery. I use statistical and data-analysis thinking to support decisions with evidence, not assumptions.',
    keywords: [
      'Requirements Gathering', 'BRD / PRD', 'User Stories',
      'Acceptance Criteria', 'Business Cases', 'Process Mapping',
      'Stakeholder Management', 'Wireframing', 'Data-Driven Decisions',
    ],
  },
  {
    title: 'Admin & Operations',
    href: '/portfolio/admin-operations',
    icon: 'clipboard',
    statement:
      'I support teams and programmes with structured administration and operations — coordinating schedules, supervising tasks, tracking deliverables, documenting processes, preparing reports, and keeping communication clear across stakeholders. I build SOPs and digital workflows that reduce friction, improve accuracy and free teams to focus on delivery. I have hands-on experience in school operations, procurement records, vendor coordination and programme administration.',
    keywords: [
      'Programme Administration', 'Operations Support', 'SOPs',
      'Process Documentation', 'Scheduling', 'Reporting',
      'Task Monitoring', 'Vendor Coordination', 'Digital Workflows',
    ],
  },
  {
    title: 'Product & Project Management',
    href: '/portfolio/project-support',
    icon: 'route',
    statement:
      'I support product discovery, planning, prioritisation, coordination and delivery. I help teams turn ideas into roadmaps, translate product goals into actionable backlogs, coordinate across workstreams, monitor progress, manage risks, and communicate status clearly. I have led a distributed remote team as Technical Lead on a live client platform, and I apply Agile, MVP and design-thinking practices to keep products moving from concept to delivery.',
    keywords: [
      'Product Discovery', 'Roadmapping', 'Prioritisation',
      'Agile Delivery', 'MVP Development', 'Risk Management',
      'Team Coordination', 'Stakeholder Communication', 'Delivery Tracking',
    ],
  },
];

// =========================================================
// TOOLS
// =========================================================
const TOOLS = [
  { name: 'React', src: 'https://cdn.simpleicons.org/react/61DAFB' },
  { name: 'TypeScript', src: 'https://cdn.simpleicons.org/typescript/3178C6' },
  { name: 'Node.js', src: 'https://cdn.simpleicons.org/nodedotjs/5FA04E' },
  { name: 'Python', src: 'https://cdn.simpleicons.org/python/3776AB' },
  { name: 'Supabase', src: 'https://cdn.simpleicons.org/supabase/3FCF8E' },
  { name: 'FastAPI', src: 'https://cdn.simpleicons.org/fastapi/009688' },
  { name: 'JavaScript', src: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
  { name: 'Tailwind CSS', src: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
  { name: 'Vite', src: 'https://cdn.simpleicons.org/vite/646CFF' },
  { name: 'Git', src: 'https://cdn.simpleicons.org/git/F05032' },
  { name: 'R', src: 'https://cdn.simpleicons.org/r/276DC3' },
  { name: 'Figma', src: 'https://cdn.simpleicons.org/figma/F24E1E' },
  { name: 'Notion', src: 'https://cdn.simpleicons.org/notion/000000' },
  { name: 'Trello', src: 'https://cdn.simpleicons.org/trello/0052CC' },
  { name: 'Google Docs', src: 'https://cdn.simpleicons.org/googledocs/4285F4' },
  { name: 'Google Sheets', src: 'https://cdn.simpleicons.org/googlesheets/34A853' },
  { name: 'Google Slides', src: 'https://cdn.simpleicons.org/googleslides/FBBC04' },
  { name: 'Google Forms', src: 'https://cdn.simpleicons.org/googleforms/7248B9' },
  { name: 'Google Meet', src: 'https://cdn.simpleicons.org/googlemeet/00897B' },
  // --- FIXED & RELIABLE ICONS ---
  { name: 'Slack', src: 'https://cdn-icons-png.flaticon.com/512/3800/3800024.png' },
  { name: 'Canva', src: 'https://cdn-icons-png.flaticon.com/512/5968/5968705.png' },
  { name: 'CapCut', src: 'https://cdn-icons-png.flaticon.com/512/16601/16601041.png' },
  { name: 'MS Word', src: 'https://cdn-icons-png.flaticon.com/512/732/732226.png' },
  { name: 'PowerPoint', src: 'https://cdn-icons-png.flaticon.com/512/732/732224.png' },
];

// =========================================================
// COMPANIES
// =========================================================
const COMPANIES = [
  { name: 'The Broadoak Schools', logo: logoBroadoak },
  { name: 'iQuire', logo: logoIquire },
  { name: 'DL4ALL', logo: logoDl4all },
  { name: 'Sucpro Studios', logo: logoSucpro },
];

// =========================================================
// EDUCATION
// =========================================================
const EDUCATION = [
  {
    degree: 'MSc Software Engineering',
    school: 'Lead City University, Ibadan, Nigeria',
    status: 'In Progress',
    logo: logoLeadCity,
  },
  {
    degree: 'Professional Diploma in Project Management',
    school: 'MSME Institute of Management & Professional Studies',
    status: 'Completed · 2026',
    logo: logoMsme,
  },
  {
    degree: 'B.Tech Statistics',
    school: 'Federal University of Technology, Akure',
    status: 'Completed · Second Class Upper (4.36/5.0)',
    logo: logoFuta,
  },
];

// =========================================================
// AWARDS
// =========================================================
const AWARDS = [
  {
    title: 'Most Impactful Steward',
    issuer: 'The Visionary Nation',
    year: '2024',
    logo: logoVisionary,
  },
  {
    title: 'Award of Excellence for Service',
    issuer: 'The Broadoak Schools',
    year: '2026',
    logo: logoBroadoak,
  },
  {
    title: 'Award of Service',
    issuer: 'NITDA / Digital Literacy for All CDS / NYSC',
    year: '2026',
    logo: logoNysc,
  },
];

// =========================================================
// PROFESSIONAL DEVELOPMENT & FELLOWSHIPS
// =========================================================
const PROFESSIONAL_DEV = [
  {
    title: 'High Performance Teams',
    issuer: 'Dunin-Deshpande Innovation Centre at Queen’s University',
    year: '2026',
  },
  {
    title: 'Introduction to Design Thinking',
    issuer: 'Dunin-Deshpande Innovation Centre at Queen’s University',
    year: '2026',
  },
  {
    title: 'Professional Diploma in Project Management',
    issuer: 'MSME Institute of Management & Professional Studies',
    year: '2026',
  },
  {
    title: 'Accenture Skills to Succeed',
    issuer: 'Accenture',
    year: '2024',
  },
];

const FELLOWSHIPS = [
  'Jim Leech Mastercard Foundation Fellowship on Entrepreneurship',
  'iQuire Cohort 26B',
  'African Impact Initiative',
  'Empowering African Educators in an AI-Driven World / TrainDTrainer',
  'Imo Economic Summit',
  'Jobberman Soft Skills Training',
  'SAP professional-development courses',
];

// =========================================================
// ICONS
// =========================================================
const Icon = ({ name }: { name: string }) => {
  const common = {
    width: 26,
    height: 26,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (name) {
    case 'code':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="m8 6-6 6 6 6" />
          <path d="m16 6 6 6-6 6" />
        </svg>
      );
    case 'route':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <circle cx="6" cy="19" r="2.5" />
          <circle cx="18" cy="5" r="2.5" />
          <path d="M8.5 19h5.5a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8H15.5" />
        </svg>
      );
    case 'chart':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M3 3v18h18" />
          <path d="M7 15l3-4 4 3 5-7" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="6" y="4" width="12" height="18" rx="2" />
          <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
          <path d="M9 10h6M9 14h6M9 18h4" />
        </svg>
      );
    default:
      return null;
  }
};

// =========================================================
// PAGE
// =========================================================
export default function Portfolio() {
  return (
    <>
      <Navigation />
      <main className="pf-hub">
        {/* HERO */}
        <section className="pf-hero">
          <div className="pf-hero-bg" aria-hidden="true" />
          <div className="pf-hero-blob pf-hero-blob--1" aria-hidden="true" />
          <div className="pf-hero-blob pf-hero-blob--2" aria-hidden="true" />
          <div className="pf-hero-blob pf-hero-blob--3" aria-hidden="true" />

          <div className="container pf-hero-grid">
            <div className="pf-hero-portrait">
              <div className="fp-hero-portrait-frame">
                <img src={taiwoImage} alt="Taiwo Bright Ajayi" />
              </div>
            </div>

            <div className="pf-hero-copy">
              <div className="fp-eyebrow">
                <span className="fp-eyebrow-dot" />
                Professional Portfolio
              </div>

              <h1 className="fp-hero-name-h1">
                Taiwo Bright <span className="fp-gold">Ajayi</span>
              </h1>

              <p className="fp-hero-role">
                Software Developer · Product Manager · Admin &amp; Operations Support
              </p>

              <div className="pf-hero-body">
                <p>
                  I am a software developer, product manager, and operations
                  professional with a background in Statistics and postgraduate
                  studies in Software Engineering. My work spans software
                  engineering, AI-powered products, product development,
                  business analysis, programme administration, and educational
                  technology.
                </p>
                <p>
                  I identify problems, understand user needs, design practical
                  solutions, build digital products, and support people in using
                  technology effectively — from requirements through delivery.
                </p>
              </div>

              <div className="pf-hero-cta">
                <a href="#areas" className="fp-btn fp-btn--dark">
                  View Evidence <span aria-hidden="true">↓</span>
                </a>
                <a href="#contact" className="fp-btn fp-btn--light">
                  Contact Me <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="pf-hero-socials">
                <a href="mailto:taiwobright001@gmail.com" className="fp-social">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <span>Email</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/taiwo-bright-ajayi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fp-social"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://wa.me/2348130458020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fp-social"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01s-.52.07-.79.37c-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35ZM12.04 22c-1.78 0-3.52-.48-5.04-1.38l-.36-.21-3.75.98 1-3.66-.23-.38A9.86 9.86 0 0 1 2.19 12c0-5.44 4.43-9.86 9.86-9.86 2.63 0 5.1 1.03 6.96 2.89a9.8 9.8 0 0 1 2.89 6.97c-.01 5.43-4.43 9.86-9.86 9.86Zm0-21.7C5.5.3.21 5.59.21 12.07c0 2.08.54 4.11 1.58 5.9L0 24l6.17-1.62a11.7 11.7 0 0 0 5.87 1.57h.01c6.5 0 11.79-5.29 11.79-11.78 0-3.15-1.23-6.11-3.46-8.34A11.7 11.7 0 0 0 12.04.3Z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PROFESSIONAL AREAS */}
        <section className="section pf-areas" id="areas">
          <div className="container">
            <div className="fp-section-head">
              <h2>
                Professional <span className="fp-gold">Areas</span>
              </h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                Four areas I work across — each opens a dedicated evidence page
                with the projects, documents and proof behind it.
              </p>
            </div>

            <div className="pf-areas-grid">
              {PROFESSIONAL_AREAS.map((area) => (
                <Link key={area.title} to={area.href} className="pf-area-card">
                  <div className="fp-what-icon">
                    <Icon name={area.icon} />
                  </div>
                  <h3>{area.title}</h3>
                  <p className="pf-area-statement">{area.statement}</p>
                  <div className="pf-area-keywords">
                    {area.keywords.slice(0, 5).map((k) => (
                      <span key={k} className="pf-area-keyword">{k}</span>
                    ))}
                  </div>
                  <span className="pf-area-cta">View Evidence →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* TOOLS I USE */}
        <section className="section pf-tools">
          <div className="container">
            <div className="fp-section-head">
              <h2>
                Tools I <span className="fp-gold">Use</span>
              </h2>
              <div className="fp-rule" />
            </div>
            <div className="fp-tools-grid">
              {TOOLS.map((tool) => (
                <div key={tool.name} className="fp-tool">
                  <img
                    src={tool.src}
                    alt={tool.name}
                    loading="lazy"
                    width={32}
                    height={32}
                    style={{ objectFit: 'contain' }} 
                  />
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPANIES */}
        <section className="section pf-companies">
          <div className="container">
            <div className="fp-section-head">
              <h2>
                Companies &amp; <span className="fp-gold">Collaborations</span>
              </h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                Organisations I&rsquo;ve worked with, built for, or delivered
                projects alongside.
              </p>
            </div>

            <div className="pf-companies-grid">
              {COMPANIES.map((c) => (
                <div key={c.name} className="pf-company-card">
                  <div className="pf-company-logo">
                    <img src={c.logo} alt={c.name} loading="lazy" />
                  </div>
                  <span className="pf-company-name">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section pf-education">
          <div className="container">
            <div className="fp-section-head">
              <h2>
                <span className="fp-gold">Education</span>
              </h2>
              <div className="fp-rule" />
            </div>

            <div className="pf-edu-grid">
              {EDUCATION.map((e) => (
                <div key={e.degree} className="pf-edu-card">
                  {e.logo && (
                    <div className="pf-edu-logo">
                      <img src={e.logo} alt={e.school} loading="lazy" />
                    </div>
                  )}
                  <div className="pf-edu-status">{e.status}</div>
                  <h3>{e.degree}</h3>
                  <p className="pf-edu-school">{e.school}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AWARDS */}
        <section className="section pf-awards">
          <div className="container">
            <div className="fp-section-head">
              <h2>
                <span className="fp-gold">Awards</span> &amp; Recognition
              </h2>
              <div className="fp-rule" />
            </div>

            <div className="pf-awards-grid">
              {AWARDS.map((a) => (
                <div key={a.title} className="pf-award-card">
                  {a.logo && (
                    <div className="pf-award-logo">
                      <img src={a.logo} alt={a.issuer} loading="lazy" />
                    </div>
                  )}
                  <div className="pf-award-content">
                    <span className="pf-award-year">{a.year}</span>
                    <h4>{a.title}</h4>
                    <p>{a.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROFESSIONAL DEVELOPMENT & FELLOWSHIPS */}
        <section className="section pf-dev">
          <div className="container">
            <div className="fp-section-head">
              <h2>
                Professional Development &amp;{' '}
                <span className="fp-gold">Fellowships</span>
              </h2>
              <div className="fp-rule" />
            </div>

            <h3 className="pf-subhead">Professional Development</h3>
            <div className="pf-cred-list">
              {PROFESSIONAL_DEV.map((c) => (
                <div key={c.title} className="pf-cred-item">
                  <div className="pf-cred-dot" />
                  <div className="pf-cred-body">
                    <div className="pf-cred-title">{c.title}</div>
                    <div className="pf-cred-issuer">
                      {c.issuer} · {c.year}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="pf-subhead">Fellowships &amp; Programs</h3>
            <div className="pf-fellowships-list">
              {FELLOWSHIPS.map((f) => (
                <span key={f} className="fp-skill-chip">{f}</span>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT — centered */}
        <section className="section pf-contact" id="contact">
          <div className="container">
            <div className="fp-contact-card pf-contact-card--centered">
              <div className="fp-section-head">
                <h2>
                  Contact <span className="fp-gold">Me</span>
                </h2>
                <div className="fp-rule" />
              </div>
              <p className="fp-contact-sub pf-contact-sub--centered">
                Have a problem worth solving, a role you&rsquo;re hiring for, or
                a project to explore? Reach me on any of these.
              </p>
              <div className="fp-contact-actions fp-contact-actions--centered">
                <a href="mailto:taiwobright001@gmail.com" className="fp-btn fp-btn--dark">
                  Email <span aria-hidden="true">→</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/taiwo-bright-ajayi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fp-btn fp-btn--light"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://wa.me/2348130458020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fp-btn fp-btn--light"
                >
                  WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}