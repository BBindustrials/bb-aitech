// src/pages/Portfolio/SoftwareDeveloper.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import CaseStudyCard from '../../components/CaseStudyCard';
import { getRoleBySlug } from '../../data/portfolioData';
import './SoftwareDeveloper.css';

import taiwoImage from '../../assets/team/taiwo.jpg'; 

const role = getRoleBySlug('software-developer')!;

const TECHNICAL_WORKFLOW = [
  {
    title: 'Coding & Architecture',
    desc: 'I build scalable frontends with React and TypeScript, focusing on clean component architecture and robust state management.',
    link: 'https://github.com/BBindustrials/',
    linkText: 'View GitHub Code',
  },
  {
    title: 'API Integration',
    desc: 'I securely connect applications to external services, including REST APIs and AI models, handling authentication and error states.',
    // Cleaned the link format to force direct view
    link: 'https://drive.google.com/file/d/1M4o85eUge0mZOzSmit9te70Mm9m0-QMG/view', 
    linkText: 'View API Testing',
  },
  {
    title: 'Debugging & Troubleshooting',
    desc: 'I use browser DevTools, network inspection, and systematic console logging to trace, isolate, and resolve bugs efficiently.',
    // Cleaned the link format to force direct view
    link: 'https://drive.google.com/file/d/15z7wM33BXJSnxhMuHpbcC68Z3_uyH_lM/view',
    linkText: 'View DevTools Sample',
  },
  {
    title: 'Testing & Piloting',
    desc: 'I perform end-to-end manual testing of user flows before deployment and pilot features with real users to gather actionable feedback.',
    // Google Sheets work a bit differently, kept standard edit link
    link: 'https://docs.google.com/spreadsheets/d/19AaDv_QBJfmr7Udm9jbv8ziwIFxKldDHGabgi9vcvTQ/edit', 
    linkText: 'View Test Plan',
  },
  {
    title: 'Documentation',
    desc: 'I write clear technical documentation, including system architecture, API flow, and user guides, ensuring codebases are maintainable.',
    // Google Docs work properly with the standard edit link
    link: 'https://docs.google.com/document/d/1CzpWOuV2AUmysLnJGixDnKcFMnqeQsGA0m62U-fNxnY/edit',
    linkText: 'View Sample PRD',
  }
];

const SDLC = [
  { num: '01', title: 'Requirement Analysis', desc: 'Gathering user needs, defining the problem, and documenting specifications.' },
  { num: '02', title: 'System Design',       desc: 'Architecting the database, designing UI/UX flows, and choosing the tech stack.' },
  { num: '03', title: 'Implementation',      desc: 'Writing clean, scalable code and integrating backend services and APIs.' },
  { num: '04', title: 'Testing & QA',        desc: 'Debugging, conducting end-to-end testing, and piloting with real users.' },
  { num: '05', title: 'Deployment & Maint.', desc: 'Shipping to production, monitoring performance, and iterating based on feedback.' },
];

const TOOLS = [
  { name: 'React',         slug: 'react',        color: '61DAFB' },
  { name: 'TypeScript',    slug: 'typescript',   color: '3178C6' },
  { name: 'Node.js',       slug: 'nodedotjs',    color: '5FA04E' },
  { name: 'Python',        slug: 'python',       color: '3776AB' },
  { name: 'Supabase',      slug: 'supabase',     color: '3FCF8E' },
  { name: 'FastAPI',       slug: 'fastapi',      color: '009688' },
  { name: 'JavaScript',    slug: 'javascript',   color: 'F7DF1E' },
  { name: 'Tailwind CSS',  slug: 'tailwindcss',  color: '06B6D4' },
  { name: 'Vite',          slug: 'vite',         color: '646CFF' },
  { name: 'Git',           slug: 'git',          color: 'F05032' },
  { name: 'R',             slug: 'r',            color: '276DC3' },
  { name: 'Figma',         slug: 'figma',        color: 'F24E1E' },
];

export default function SoftwareDeveloper() {
  return (
    <>
      <Navigation />
      <main className="sd-page">
        {/* HERO */}
        <section className="sd-hero">
          <div className="sd-hero-bg" aria-hidden="true" />
          <div className="sd-hero-blob sd-hero-blob--1" aria-hidden="true" />
          <div className="sd-hero-blob sd-hero-blob--2" aria-hidden="true" />
          <div className="sd-hero-blob sd-hero-blob--3" aria-hidden="true" />

          <div className="container sd-hero-grid">
            <div className="sd-hero-copy">
              <Link to="/portfolio" className="sd-back">← All roles</Link>
              <div className="fp-eyebrow">
                <span className="fp-eyebrow-dot" />
                Software Engineering Portfolio
              </div>
              <h1 className="fp-hero-name-h1">
                Software <span className="fp-gold">Engineering</span>
              </h1>
              <p className="fp-hero-role">
                Frontend · Full-Stack · AI Integrations · EdTech
              </p>
              <p className="fp-hero-sub sd-hero-summary">{role.summary}</p>
              <div className="fp-hero-thread">
                REACT <span>×</span> TYPESCRIPT <span>×</span> NODE{' '}
                <span>×</span> AI/LLM <span>×</span> SUPABASE
              </div>
              <div className="fp-hero-cta">
                <a href="#work" className="fp-btn fp-btn--dark">
                  View Work
                </a>
                <Link to="/contact" className="fp-btn fp-btn--light">
                  Hire Me
                </Link>
              </div>
            </div>
            <div className="sd-hero-portrait">
              <div className="fp-hero-portrait-frame">
                <img src={taiwoImage} alt="Taiwo Bright Ajayi" />
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL WORKFLOW & SKILLS */}
        <section className="section sd-areas">
          <div className="container">
            <div className="fp-section-head">
              <h2>Technical Skills & <span className="fp-gold">Workflow</span></h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                Proof of how I build, debug, test, and document software.
              </p>
            </div>

            <div className="sd-workflow-grid">
              {TECHNICAL_WORKFLOW.map((item) => (
                <div key={item.title} className="sd-workflow-card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="sd-workflow-action">
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="sd-workflow-btn">
                      {item.linkText}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="fp-tools">
              <h3 className="fp-tools-title">
                Tools I <span className="fp-gold">use</span>
              </h3>
              <div className="fp-tools-grid">
                {TOOLS.map((tool) => (
                  <div key={tool.slug} className="fp-tool">
                    <img
                      src={`https://cdn.simpleicons.org/${tool.slug}/${tool.color}`}
                      alt={tool.name}
                      loading="lazy"
                      width={32}
                      height={32}
                    />
                    <span>{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="section sd-featured" id="work">
          <div className="container">
            <div className="fp-section-head">
              <h2>Featured <span className="fp-gold">Projects</span></h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                Selected software engineering projects. Click into a project to see the deep-dive case study, system architecture, and technical evidence.
              </p>
            </div>

            <div className="sd-work-list">
              {role.projects.map((project) => (
                <CaseStudyCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* CODE & DOCUMENTATION */}
        <section className="section sd-evidence">
          <div className="container">
            <div className="fp-section-head">
              <h2>Code & <span className="fp-gold">Documentation</span></h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                Access the technical documentation and source code for my projects.
              </p>
            </div>

            <div className="sd-docs-grid">
              <a href="https://github.com/BBindustrials/" target="_blank" rel="noopener noreferrer" className="sd-doc-card">
                <div className="sd-doc-icon">{"</>"}</div>
                <div className="sd-doc-text">
                  <h3>Source Code</h3>
                  <p>View the codebase, commits, and technical implementation on GitHub.</p>
                </div>
              </a>
              <a href="https://docs.google.com/document/d/1CzpWOuV2AUmysLnJGixDnKcFMnqeQsGA0m62U-fNxnY/edit" target="_blank" rel="noopener noreferrer" className="sd-doc-card">
                <div className="sd-doc-icon">📄</div>
                <div className="sd-doc-text">
                  <h3>Product Requirements Document (PRD)</h3>
                  <p>Read the documentation defining features, user flows, and system requirements.</p>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* SOFTWARE LIFECYCLE */}
        <section className="section sd-approach">
          <div className="container">
            <div className="fp-section-head">
              <h2>Software <span className="fp-gold">Lifecycle</span></h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                I follow a structured Software Development Life Cycle (SDLC) to ensure products are built reliably and meet user needs.
              </p>
            </div>

            <div className="sd-approach-grid">
              {SDLC.map((step, idx) => (
                <div key={step.num} className="sd-approach-step">
                  <div className="sd-approach-num">{step.num}</div>
                  <h3 className="sd-approach-title">{step.title}</h3>
                  <p className="sd-approach-desc">{step.desc}</p>
                  {idx < SDLC.length - 1 && (
                    <div className="sd-approach-arrow" aria-hidden="true">→</div>
                  )}
                </div>
              ))}
            </div>

            <div className="sd-approach-formula">
              Analyze → Design → Implement → Test → Deploy
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section sd-contact" id="contact">
          <div className="container">
            <div className="fp-contact-card">
              <div className="fp-section-head fp-section-head--left">
                <h2>Let&rsquo;s build <span className="fp-gold">something useful.</span></h2>
                <div className="fp-rule fp-rule--left" />
              </div>
              <p className="fp-contact-sub">
                Looking for a developer who ships real products and understands the problem behind the code? Let&rsquo;s talk.
              </p>
              <div className="fp-contact-actions">
                <a href="mailto:taiwobright001@gmail.com" className="fp-btn fp-btn--dark">
                  Email Me
                </a>
                <Link to="/portfolio" className="fp-btn fp-btn--light">
                  ← All Roles
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}