// src/pages/Portfolio/SoftwareDeveloper.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import CaseStudyCard from '../../components/CaseStudyCard';
import { getRoleBySlug } from '../../data/portfolioData';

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
    link: 'https://drive.google.com/file/d/1M4o85eUge0mZOzSmit9te70Mm9m0-QMG/view', 
    linkText: 'View API Testing',
  },
  {
    title: 'Debugging & Troubleshooting',
    desc: 'I use browser DevTools, network inspection, and systematic console logging to trace, isolate, and resolve bugs efficiently.',
    link: 'https://drive.google.com/file/d/15z7wM33BXJSnxhMuHpbcC68Z3_uyH_lM/view',
    linkText: 'View DevTools Sample',
  },
  {
    title: 'Testing & Piloting',
    desc: 'I perform end-to-end manual testing of user flows before deployment and pilot features with real users to gather actionable feedback.',
    link: 'https://docs.google.com/spreadsheets/d/19AaDv_QBJfmr7Udm9jbv8ziwIFxKldDHGabgi9vcvTQ/edit', 
    linkText: 'View Test Plan',
  },
  {
    title: 'Documentation',
    desc: 'I write clear technical documentation, including system architecture, API flow, and user guides, ensuring codebases are maintainable.',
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
      <style>{`
        /* =========================================================
           SOFTWARE DEVELOPER SPECIFIC STYLES
           ========================================================= */
        .sd-page {
          background: #ffffff !important;
          color: #0a0a0a;
          min-height: 100vh;
        }

        @keyframes sdGradientShift {
          0%   { background-position: 0% 0%, 100% 0%, 50% 100%, 0 0; }
          100% { background-position: 25% 20%, 75% 30%, 40% 85%, 0 0; }
        }

        /* HERO */
        .sd-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(4rem, 8vw, 6rem) 1.5rem clamp(3rem, 6vw, 4.5rem);
        }
        .sd-hero-bg {
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            radial-gradient(55% 45% at 18% 22%, rgba(255, 200, 150, 0.65), transparent 62%),
            radial-gradient(50% 40% at 82% 25%, rgba(150, 200, 255, 0.6), transparent 62%),
            radial-gradient(60% 55% at 50% 100%, rgba(170, 240, 205, 0.6), transparent 62%),
            linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          background-size: 200% 200%, 200% 200%, 200% 200%, 100% 100%;
          animation: sdGradientShift 22s ease-in-out infinite alternate;
        }
        .sd-hero-blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.55; z-index: -1; pointer-events: none; }
        .sd-hero-blob--1 { width: 500px; height: 500px; top: -120px; left: -160px; background: radial-gradient(circle, #ffb26b, transparent 70%); }
        .sd-hero-blob--2 { width: 440px; height: 440px; bottom: -150px; right: -140px; background: radial-gradient(circle, #8ec5ff, transparent 70%); }
        .sd-hero-blob--3 { width: 360px; height: 360px; top: 40%; left: 45%; background: radial-gradient(circle, #a7f3d0, transparent 70%); opacity: 0.4; }

        .sd-hero-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 4rem;
          align-items: center;
          max-width: 1100px;
          margin: 0 auto;
        }
        .sd-hero-copy { text-align: left; }
        .sd-hero-portrait { display: flex; justify-content: center; align-items: center; }

        .sd-back {
          display: inline-block;
          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 0.85rem;
          font-weight: 600;
          color: #64748b;
          text-decoration: none;
          margin-bottom: 1.75rem;
          transition: color 0.2s ease;
        }
        .sd-back:hover { color: #a67c00; }
        .sd-hero .fp-eyebrow { margin-left: 0; margin-right: auto; }
        .sd-hero-summary { margin-left: 0; margin-right: auto; text-align: left; }
        .sd-hero-cta { justify-content: flex-start; }

        /* TECHNICAL WORKFLOW */
        .sd-areas {
          background:
            radial-gradient(55% 45% at 20% 25%, rgba(255, 214, 165, 0.5), transparent 65%),
            radial-gradient(50% 40% at 80% 30%, rgba(190, 255, 214, 0.5), transparent 65%),
            radial-gradient(60% 55% at 50% 100%, rgba(190, 216, 255, 0.4), transparent 65%),
            linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
          background-size: 200% 200%, 200% 200%, 200% 200%, 100% 100%;
          animation: sdGradientShift 24s ease-in-out infinite alternate;
        }
        .sd-workflow-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; margin-bottom: 3rem; }
        .sd-workflow-card {
          display: flex;
          flex-direction: column;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(166, 124, 0, 0.2);
          border-radius: 14px;
          padding: 1.75rem;
          box-shadow: 0 10px 30px -15px rgba(15, 23, 42, 0.05);
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .sd-workflow-card:hover { transform: translateY(-3px); border-color: rgba(166, 124, 0, 0.5); }
        .sd-workflow-card h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 1.15rem;
          font-weight: 600;
          color: #000000;
          margin: 0 0 0.75rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(166, 124, 0, 0.3);
        }
        .sd-workflow-card p {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 0.95rem;
          line-height: 1.6;
          color: #0a0a0a;
          margin: 0 0 1.5rem 0;
          flex-grow: 1;
        }
        .sd-workflow-action { margin-top: auto; }
        .sd-workflow-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.6rem 1.2rem;
          background: #000000;
          color: #ffffff;
          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 0.85rem;
          font-weight: 600;
          border-radius: 6px;
          text-decoration: none;
          border: 1px solid #000000;
          transition: all 0.2s ease;
        }
        .sd-workflow-btn:hover { background: #a67c00; border-color: #a67c00; transform: translateY(-1px); }

        /* FEATURED PROJECTS */
        .sd-featured {
          background:
            radial-gradient(55% 45% at 80% 20%, rgba(178, 216, 255, 0.55), transparent 65%),
            radial-gradient(50% 40% at 15% 30%, rgba(255, 224, 178, 0.5), transparent 65%),
            radial-gradient(60% 55% at 50% 100%, rgba(190, 255, 214, 0.4), transparent 65%),
            linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
          background-size: 200% 200%, 200% 200%, 200% 200%, 100% 100%;
          animation: sdGradientShift 26s ease-in-out infinite alternate;
        }
        .sd-work-list { display: flex; flex-direction: column; gap: 2.5rem; max-width: 900px; margin: 0 auto; }

        /* CODE & DOCUMENTATION */
        .sd-evidence {
          background:
            radial-gradient(55% 45% at 25% 25%, rgba(255, 214, 165, 0.5), transparent 65%),
            radial-gradient(50% 40% at 80% 40%, rgba(190, 255, 214, 0.5), transparent 65%),
            linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
          background-size: 200% 200%, 200% 200%, 100% 100%;
          animation: sdGradientShift 28s ease-in-out infinite alternate;
        }
        .sd-docs-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; max-width: 900px; margin: 0 auto; }
        .sd-doc-card {
          display: flex; align-items: flex-start; gap: 1.25rem; padding: 1.5rem;
          background: #ffffff; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 14px;
          text-decoration: none; color: inherit; box-shadow: 0 10px 30px -15px rgba(15, 23, 42, 0.1);
          transition: all 0.2s ease;
        }
        .sd-doc-card:hover { transform: translateY(-3px); border-color: #a67c00; box-shadow: 0 15px 35px -15px rgba(166, 124, 0, 0.2); }
        .sd-doc-icon {
          width: 48px; height: 48px; border-radius: 10px; background: rgba(166, 124, 0, 0.1);
          color: #a67c00; display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem; font-weight: 700; font-family: var(--font-sans, system-ui, sans-serif); flex-shrink: 0;
        }
        .sd-doc-text { flex: 1; }
        .sd-doc-text h3 { font-family: var(--font-serif, Georgia, serif); font-size: 1.05rem; font-weight: 600; color: #000000; margin: 0 0 0.35rem; }
        .sd-doc-text p { font-family: var(--font-serif, Georgia, serif); font-size: 0.88rem; line-height: 1.5; color: #64748b; margin: 0; }

        /* SOFTWARE LIFECYCLE */
        .sd-approach {
          background:
            radial-gradient(55% 45% at 15% 30%, rgba(190, 255, 214, 0.55), transparent 65%),
            radial-gradient(50% 40% at 85% 25%, rgba(150, 200, 255, 0.55), transparent 65%),
            radial-gradient(60% 55% at 50% 100%, rgba(255, 214, 165, 0.45), transparent 65%),
            linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          background-size: 200% 200%, 200% 200%, 200% 200%, 100% 100%;
          animation: sdGradientShift 24s ease-in-out infinite alternate;
        }
        .sd-approach-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.85rem; margin-bottom: 2.5rem; }
        .sd-approach-step {
          position: relative; text-align: center; padding: 1.5rem 1rem;
          background: rgba(255, 255, 255, 0.88); backdrop-filter: blur(6px);
          border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 14px;
          box-shadow: 0 15px 30px -20px rgba(15, 23, 42, 0.12);
        }
        .sd-approach-num { font-family: var(--font-serif, Georgia, serif); font-size: 0.9rem; font-weight: 600; color: #a67c00; margin-bottom: 0.5rem; }
        .sd-approach-title { font-family: var(--font-serif, Georgia, serif); font-size: 1rem; line-height: 1.3; font-weight: 600; color: #000000; margin: 0 0 0.5rem; }
        .sd-approach-desc { font-family: var(--font-serif, Georgia, serif); font-size: 0.85rem; line-height: 1.5; color: #0a0a0a; margin: 0; }
        .sd-approach-arrow { position: absolute; top: 50%; right: -1.2rem; transform: translateY(-50%); font-size: 1.1rem; color: #a67c00; opacity: 0.6; pointer-events: none; }
        .sd-approach-formula {
          text-align: center; font-family: var(--font-serif, Georgia, serif); font-style: italic;
          font-size: clamp(1rem, 1.6vw, 1.15rem); font-weight: 500; color: #000000;
          background: rgba(255, 255, 255, 0.8); border: 1px solid rgba(166, 124, 0, 0.3);
          border-radius: 999px; padding: 1rem 2rem; max-width: 720px; margin: 0 auto; backdrop-filter: blur(6px);
        }

        /* CONTACT */
        .sd-contact {
          background:
            radial-gradient(55% 45% at 20% 20%, rgba(255, 224, 178, 0.5), transparent 65%),
            radial-gradient(50% 40% at 80% 80%, rgba(190, 216, 255, 0.5), transparent 65%),
            linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          background-size: 200% 200%, 200% 200%, 100% 100%;
          animation: sdGradientShift 26s ease-in-out infinite alternate;
        }

        /* GLOBAL FIXES */
        .fp-btn span, .cs-btn-primary span, .cs-btn-secondary span { display: none; }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .sd-hero-grid { grid-template-columns: 1fr; gap: 2.5rem; text-align: center; }
          .sd-hero-copy { text-align: center; }
          .sd-hero .fp-eyebrow { margin: 0 auto; }
          .sd-hero-summary { margin: 0 auto; text-align: center; }
          .sd-hero-cta { justify-content: center; }
          .sd-workflow-grid { grid-template-columns: 1fr; }
          .sd-docs-grid { grid-template-columns: 1fr; }
          .sd-approach-grid { grid-template-columns: repeat(3, 1fr); }
          .sd-approach-arrow { display: none; }
        }
        @media (max-width: 768px) {
          .sd-hero { padding: 3rem 1rem 2.5rem; }
          .sd-approach-grid { grid-template-columns: repeat(2, 1fr); }
          .sd-approach-formula { font-size: 0.9rem; padding: 0.85rem 1.25rem; border-radius: 16px; }
          .sd-hero-cta { flex-direction: column; width: 100%; }
          .sd-hero-cta .fp-btn { width: 100%; max-width: 320px; margin: 0 auto; }
        }
        @media (max-width: 480px) {
          .sd-approach-grid { grid-template-columns: 1fr; }
        }
      `}</style>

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

            <div className="fp-tools" style={{ marginTop: '4rem' }}>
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