// src/pages/Portfolio/BusinessAnalyst.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';

import taiwoImage from '../../assets/team/taiwo.jpg'; 
import iquireHome from '../../assets/projects/iquire/home.png';
import iquireCourses from '../../assets/projects/iquire/courses.png';

const COMPETENCIES = [
  { title: 'Stakeholder Engagement', desc: 'Product-owner discussions and requirements interpretation.' },
  { title: 'Business Problem Framing', desc: 'Understanding employability and talent-discovery challenges.' },
  { title: 'Competitive Analysis', desc: 'Team research, benchmarking, and feature comparison matrices.' },
  { title: 'User Research', desc: 'Collaborative personas and user-story development.' },
  { title: 'Requirements Documentation', desc: 'Participation in PRD creation and product discussions.' },
  { title: 'Requirements Evolution', desc: 'Managing changes to audience, admission, and guidance expectations.' },
  { title: 'Business-to-Technical Translation', desc: 'Converting product expectations into application functionality.' },
  { title: 'Solution Evaluation', desc: 'Mapping business needs to delivered capabilities.' },
];

const BA_TOOLS = [
  { name: 'ClickUp', slug: 'clickup', color: '7B68EE' },
  { name: 'Figma', slug: 'figma', color: 'F24E1E' },
  { name: 'Trello', slug: 'trello', color: '0052CC' },
  { name: 'Notion', slug: 'notion', color: '000000' },
  { name: 'Google Docs', slug: 'googledocs', color: '4285F4' },
  { name: 'Google Sheets', slug: 'googlesheets', color: '34A853' },
  { name: 'Google Slides', slug: 'googleslides', color: 'FBBC04' },
];

const BA_PROJECTS = [
  {
    id: 'iquire',
    title: 'iQuire LMS Platform',
    role: 'Technical Lead (BA Perspective)',
    tagline: 'Career-development and talent-discovery platform.',
    summary: 'Bridged the gap between learning, employability, and opportunities. I served as Technical Lead, contributing to product discovery, requirements interpretation, and technical implementation.',
    tags: ['Requirements Gathering', 'Competitive Analysis', 'PRD', 'User Personas'],
    images: [iquireHome, iquireCourses],
    link: '/portfolio/business-analyst/iquire',
    liveLink: 'https://iquire.io',
  },
];

export default function BusinessAnalyst() {
  return (
    <>
      <style>{`
        /* =========================================================
           BUSINESS ANALYST STYLES
           ========================================================= */
        .ba-page {
          background: #ffffff !important;
          color: #0a0a0a;
          min-height: 100vh;
        }

        @keyframes baGradientShift {
          0%   { background-position: 0% 0%, 100% 0%, 0 0; }
          100% { background-position: 25% 20%, 75% 30%, 0 0; }
        }

        /* HERO */
        .ba-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(4rem, 8vw, 6rem) 1.5rem clamp(3rem, 6vw, 4.5rem);
        }
        .ba-hero-bg {
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            radial-gradient(55% 45% at 18% 22%, rgba(255, 200, 150, 0.65), transparent 62%),
            radial-gradient(50% 40% at 82% 25%, rgba(150, 200, 255, 0.6), transparent 62%),
            linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          background-size: 200% 200%, 200% 200%, 100% 100%;
          animation: baGradientShift 22s ease-in-out infinite alternate;
        }
        .ba-hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.55;
          z-index: -1;
          pointer-events: none;
        }
        .ba-hero-blob--1 { width: 500px; height: 500px; top: -120px; left: -160px; background: radial-gradient(circle, #ffb26b, transparent 70%); }
        .ba-hero-blob--2 { width: 440px; height: 440px; bottom: -150px; right: -140px; background: radial-gradient(circle, #8ec5ff, transparent 70%); }

        .ba-hero-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 4rem;
          align-items: center;
          max-width: 1100px;
          margin: 0 auto;
        }
        .ba-hero-copy { text-align: left; }
        .ba-hero-portrait { display: flex; justify-content: center; align-items: center; }

        .ba-back {
          display: inline-block;
          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 0.85rem;
          font-weight: 600;
          color: #64748b;
          text-decoration: none;
          margin-bottom: 1.75rem;
          transition: color 0.2s ease;
        }
        .ba-back:hover { color: #a67c00; }

        .ba-hero .fp-eyebrow { margin-left: 0; margin-right: auto; }
        .ba-hero-summary { margin-left: 0; margin-right: auto; text-align: left; }

        /* COMPETENCIES */
        .ba-competencies {
          background:
            radial-gradient(55% 45% at 20% 25%, rgba(255, 214, 165, 0.4), transparent 65%),
            radial-gradient(50% 40% at 80% 30%, rgba(190, 255, 214, 0.4), transparent 65%),
            linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
          background-size: 200% 200%, 200% 200%, 100% 100%;
          animation: baGradientShift 24s ease-in-out infinite alternate;
        }
        .ba-comp-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
        .ba-comp-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(166, 124, 0, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 10px 30px -15px rgba(15, 23, 42, 0.05);
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .ba-comp-card:hover { transform: translateY(-3px); border-color: rgba(166, 124, 0, 0.6); }
        .ba-comp-card h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 1rem;
          font-weight: 600;
          color: #000000;
          margin: 0 0 0.5rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(166, 124, 0, 0.2);
        }
        .ba-comp-card p {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 0.85rem;
          line-height: 1.5;
          color: #0a0a0a;
          margin: 0;
        }

        /* FEATURED PROJECTS */
        .ba-featured {
          background:
            radial-gradient(55% 45% at 80% 20%, rgba(178, 216, 255, 0.4), transparent 65%),
            radial-gradient(50% 40% at 15% 30%, rgba(255, 224, 178, 0.4), transparent 65%),
            linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
          background-size: 200% 200%, 200% 200%, 100% 100%;
          animation: baGradientShift 26s ease-in-out infinite alternate;
        }
        .ba-work-list { display: flex; flex-direction: column; gap: 2.5rem; max-width: 900px; margin: 0 auto; }
        .ba-project-card {
          display: flex;
          flex-direction: row;
          gap: 0;
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid rgba(0, 0, 0, 0.08);
          box-shadow: 0 10px 30px -15px rgba(15, 23, 42, 0.08);
          overflow: hidden;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .ba-project-card:hover { transform: translateY(-3px); border-color: rgba(166, 124, 0, 0.4); }

        .ba-project-image {
          flex: 0 0 40%;
          background: #f8fafc;
          border-right: 1px solid rgba(0, 0, 0, 0.05);
          overflow: hidden;
        }
        .ba-project-image img { width: 100%; height: 100%; object-fit: cover; object-position: top left; }

        .ba-project-content { flex: 1; padding: 2rem; display: flex; flex-direction: column; }
        .ba-project-role {
          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: #a67c00;
          letter-spacing: 0.1em;
        }
        .ba-project-card h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 1.5rem;
          font-weight: 500;
          color: #000000;
          margin: 0.5rem 0 0.25rem;
        }
        .ba-project-tagline {
          font-family: var(--font-serif, Georgia, serif);
          font-style: italic;
          font-size: 1rem;
          color: #64748b;
          margin: 0 0 1rem;
        }
        .ba-project-summary {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 0.95rem;
          line-height: 1.6;
          color: #0a0a0a;
          margin: 0 0 1.25rem;
        }
        .ba-project-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
        .ba-project-actions { display: flex; gap: 0.75rem; margin-top: auto; }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .ba-hero-grid { grid-template-columns: 1fr; gap: 2.5rem; text-align: center; }
          .ba-hero-copy { text-align: center; }
          .ba-hero .fp-eyebrow { margin: 0 auto; }
          .ba-hero-summary { margin: 0 auto; text-align: center; }
          .ba-comp-grid { grid-template-columns: repeat(2, 1fr); }
          .ba-project-card { flex-direction: column; }
          .ba-project-image { flex: 0 0 200px; border-right: none; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        }
        @media (max-width: 768px) {
          .ba-comp-grid { grid-template-columns: 1fr; }
          .ba-project-actions { flex-direction: column; }
        }
      `}</style>

      <Navigation />
      <main className="ba-page">
        {/* HERO */}
        <section className="ba-hero">
          <div className="ba-hero-bg" aria-hidden="true" />
          <div className="ba-hero-blob ba-hero-blob--1" aria-hidden="true" />
          <div className="ba-hero-blob ba-hero-blob--2" aria-hidden="true" />

          <div className="container ba-hero-grid">
            <div className="ba-hero-copy">
              <Link to="/portfolio" className="ba-back">← All roles</Link>
              <div className="fp-eyebrow">
                <span className="fp-eyebrow-dot" />
                Business Analysis Portfolio
              </div>
              <h1 className="fp-hero-name-h1">
                Business <span className="fp-gold">Analysis</span>
              </h1>
              <p className="fp-hero-role">
                Requirements Gathering · Process Analysis · Product Discovery
              </p>
              <p className="fp-hero-sub ba-hero-summary">
                Understanding business and user problems, gathering requirements, 
                analysing processes, documenting findings, and translating needs 
                into practical solutions.
              </p>
              <div className="fp-hero-cta">
                <a href="#work" className="fp-btn fp-btn--dark">
                  View Work
                </a>
                <Link to="/contact" className="fp-btn fp-btn--light">
                  Hire Me
                </Link>
              </div>
            </div>
            <div className="ba-hero-portrait">
              <div className="fp-hero-portrait-frame">
                <img src={taiwoImage} alt="Taiwo Bright Ajayi" />
              </div>
            </div>
          </div>
        </section>

        {/* CORE COMPETENCIES */}
        <section className="section ba-competencies">
          <div className="container">
            <div className="fp-section-head">
              <h2>Core <span className="fp-gold">Competencies</span></h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                The methodologies and analytical skills I apply to product discovery and delivery.
              </p>
            </div>

            <div className="ba-comp-grid">
              {COMPETENCIES.map((comp) => (
                <div key={comp.title} className="ba-comp-card">
                  <h3>{comp.title}</h3>
                  <p>{comp.desc}</p>
                </div>
              ))}
            </div>

            {/* TOOLS SECTION */}
            <div className="fp-tools" style={{ marginTop: '4rem' }}>
              <h3 className="fp-tools-title">
                Tools I <span className="fp-gold">use</span>
              </h3>
              <div className="fp-tools-grid">
                {BA_TOOLS.map((tool) => (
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
        <section className="section ba-featured" id="work">
          <div className="container">
            <div className="fp-section-head">
              <h2>Featured <span className="fp-gold">Case Studies</span></h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                Deep-dives into my Business Analysis contributions and project outcomes.
              </p>
            </div>

            <div className="ba-work-list">
              {BA_PROJECTS.map((project) => (
                <article key={project.id} className="ba-project-card">
                  <div className="ba-project-image">
                    <img src={project.images[0]} alt={project.title} />
                  </div>
                  <div className="ba-project-content">
                    <div className="ba-project-meta">
                      <span className="ba-project-role">{project.role}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="ba-project-tagline">{project.tagline}</p>
                    <p className="ba-project-summary">{project.summary}</p>
                    
                    <div className="ba-project-tags">
                      {project.tags.map(t => <span key={t} className="cs-chip cs-chip--tech">{t}</span>)}
                    </div>

                    <div className="ba-project-actions">
                      <Link to={project.link} className="cs-btn-primary">
                        Read Case Study
                      </Link>
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="cs-btn-secondary">
                        Visit Live Site
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}