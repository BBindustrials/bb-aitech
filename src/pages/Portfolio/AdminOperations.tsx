// src/pages/Portfolio/AdminOperations.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';

import taiwoImage from '../../assets/team/taiwo.jpg'; 

// 👈 IMPORT YOUR COMPANY LOGOS HERE
import iquireLogo from '../../assets/logos/iquire.png'; 
import iseOrunLogo from '../../assets/logos/ise.png'; 

const COMPETENCIES = [
  { title: 'Administrative Coordination', desc: 'Supporting assigned teams and coordinating their activities.' },
  { title: 'Meeting Administration', desc: 'Documenting meetings, preparing minutes, and tracking transcripts.' },
  { title: 'Activity Monitoring', desc: 'Tracking participation and maintaining up-to-date activity records.' },
  { title: 'Operational Reporting', desc: 'Preparing weekly reports and programme updates for management.' },
  { title: 'Record Management', desc: 'Entering and organising data into Excel templates and digital drives.' },
  { title: 'Data Analysis', desc: 'Conducting independent budget variance and statistical analysis.' },
];

const ADMIN_TOOLS = [
  { name: 'Slack', slug: 'slack', color: '4A154B' },
  { name: 'Google Meet', slug: 'googlemeet', color: '00897B' },
  { name: 'Google Calendar', slug: 'googlecalendar', color: '4285F4' },
  { name: 'Google Drive', slug: 'googledrive', color: 'FFBA00' },
  { name: 'ClickUp', slug: 'clickup', color: '7B68EE' },
  { name: 'Microsoft Excel', slug: 'microsoftexcel', color: '217346' },
  { name: 'Google Sheets', slug: 'googlesheets', color: '34A853' },
  { name: 'Notion', slug: 'notion', color: '000000' },
];

const ADMIN_PROJECTS = [
  {
    id: 'iquire-admin',
    title: 'Programme Planning & Administration',
    org: 'iQuire (Work Readiness Internship)',
    role: 'Programme Admin Support',
    summary: 'Served within the Programme Planning & Administration team, providing administrative coordination and oversight support to the Content & Social Media team.',
    tags: ['Team Coordination', 'Meeting Minutes', 'Action Tracking', 'Weekly Reporting'],
    logo: iquireLogo, 
    link: '/portfolio/admin-operations/iquire-programme',
  },
  {
    id: 'procurement',
    title: 'Procurement Record Management',
    org: 'Ise/Orun Local Government Secretariat',
    role: 'Procurement Intern (SIWES)',
    summary: 'Supported procurement record administration by entering data into Excel workbooks. Independently conducted a statistical analysis of ₦289M+ in budget allocation vs. actual expenditure.',
    tags: ['Data Entry', 'Excel Operations', 'Budget Variance', 'Analytics'],
    logo: iseOrunLogo, 
    link: '/portfolio/admin-operations/procurement',
  }
];

export default function AdminOperations() {
  return (
    <>
      <style>{`
        /* =========================================================
           ADMIN OPERATIONS STYLES
           ========================================================= */
        .ao-page {
          background: #ffffff !important;
          color: #0a0a0a;
          min-height: 100vh;
        }

        @keyframes aoGradientShift {
          0%   { background-position: 0% 0%, 100% 0%, 0 0; }
          100% { background-position: 25% 20%, 75% 30%, 0 0; }
        }

        /* HERO */
        .ao-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(4rem, 8vw, 6rem) 1.5rem clamp(3rem, 6vw, 4.5rem);
        }
        .ao-hero-bg {
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            radial-gradient(55% 45% at 18% 22%, rgba(255, 200, 150, 0.65), transparent 62%),
            radial-gradient(50% 40% at 82% 25%, rgba(150, 200, 255, 0.6), transparent 62%),
            linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          background-size: 200% 200%, 200% 200%, 100% 100%;
          animation: aoGradientShift 22s ease-in-out infinite alternate;
        }
        .ao-hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.55;
          z-index: -1;
          pointer-events: none;
        }
        .ao-hero-blob--1 { width: 500px; height: 500px; top: -120px; left: -160px; background: radial-gradient(circle, #ffb26b, transparent 70%); }
        .ao-hero-blob--2 { width: 440px; height: 440px; bottom: -150px; right: -140px; background: radial-gradient(circle, #8ec5ff, transparent 70%); }

        .ao-hero-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 4rem;
          align-items: center;
          max-width: 1100px;
          margin: 0 auto;
        }
        .ao-hero-copy { text-align: left; }
        .ao-hero-portrait { display: flex; justify-content: center; align-items: center; }

        .ao-back {
          display: inline-block;
          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 0.85rem;
          font-weight: 600;
          color: #64748b;
          text-decoration: none;
          margin-bottom: 1.75rem;
          transition: color 0.2s ease;
        }
        .ao-back:hover { color: #a67c00; }
        .ao-hero .fp-eyebrow { margin-left: 0; margin-right: auto; }
        .ao-hero-summary { margin-left: 0; margin-right: auto; text-align: left; }

        /* COMPETENCIES */
        .ao-competencies {
          background:
            radial-gradient(55% 45% at 20% 25%, rgba(255, 214, 165, 0.4), transparent 65%),
            radial-gradient(50% 40% at 80% 30%, rgba(190, 255, 214, 0.4), transparent 65%),
            linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
          background-size: 200% 200%, 200% 200%, 100% 100%;
          animation: aoGradientShift 24s ease-in-out infinite alternate;
        }
        .ao-comp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
        .ao-comp-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(166, 124, 0, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 10px 30px -15px rgba(15, 23, 42, 0.05);
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .ao-comp-card:hover { transform: translateY(-3px); border-color: rgba(166, 124, 0, 0.6); }
        .ao-comp-card h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 1rem;
          font-weight: 600;
          color: #000000;
          margin: 0 0 0.5rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(166, 124, 0, 0.2);
        }
        .ao-comp-card p {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 0.85rem;
          line-height: 1.5;
          color: #0a0a0a;
          margin: 0;
        }

        /* FEATURED PROJECTS */
        .ao-featured {
          background:
            radial-gradient(55% 45% at 80% 20%, rgba(178, 216, 255, 0.4), transparent 65%),
            radial-gradient(50% 40% at 15% 30%, rgba(255, 224, 178, 0.4), transparent 65%),
            linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
          background-size: 200% 200%, 200% 200%, 100% 100%;
          animation: aoGradientShift 26s ease-in-out infinite alternate;
        }
        .ao-work-list { display: flex; flex-direction: column; gap: 2rem; max-width: 900px; margin: 0 auto; }
        .ao-project-card {
          display: flex;
          gap: 2rem;
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid rgba(0, 0, 0, 0.08);
          box-shadow: 0 10px 30px -15px rgba(15, 23, 42, 0.08);
          padding: 2rem;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .ao-project-card:hover { transform: translateY(-3px); border-color: rgba(166, 124, 0, 0.4); }

        .ao-project-logo-wrap {
          flex-shrink: 0;
          width: 80px;
          height: 80px;
          background: #f8fafc;
          border: 1px solid rgba(0, 0, 0, 0.06);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.75rem;
        }
        .ao-project-logo { max-width: 100%; max-height: 100%; object-fit: contain; }

        .ao-project-content { flex: 1; display: flex; flex-direction: column; }
        .ao-project-meta { display: flex; gap: 1rem; align-items: center; margin-bottom: 0.5rem; }
        .ao-project-role {
          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: #a67c00;
          letter-spacing: 0.1em;
        }
        .ao-project-org {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 0.9rem;
          font-style: italic;
          color: #64748b;
        }
        .ao-project-card h3 {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 1.5rem;
          font-weight: 500;
          color: #000000;
          margin: 0 0 0.75rem;
        }
        .ao-project-summary {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 0.95rem;
          line-height: 1.6;
          color: #0a0a0a;
          margin: 0 0 1.25rem;
        }
        .ao-project-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
        .ao-project-actions { display: flex; gap: 0.75rem; margin-top: auto; }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .ao-hero-grid { grid-template-columns: 1fr; gap: 2.5rem; text-align: center; }
          .ao-hero-copy { text-align: center; }
          .ao-hero .fp-eyebrow { margin: 0 auto; }
          .ao-hero-summary { margin: 0 auto; text-align: center; }
          .ao-comp-grid { grid-template-columns: repeat(2, 1fr); }
          .ao-project-card { flex-direction: column; gap: 1rem; }
        }
        @media (max-width: 768px) {
          .ao-comp-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <Navigation />
      <main className="ao-page">
        {/* HERO */}
        <section className="ao-hero">
          <div className="ao-hero-bg" aria-hidden="true" />
          <div className="ao-hero-blob ao-hero-blob--1" aria-hidden="true" />
          <div className="ao-hero-blob ao-hero-blob--2" aria-hidden="true" />

          <div className="container ao-hero-grid">
            <div className="ao-hero-copy">
              <Link to="/portfolio" className="ao-back">← All roles</Link>
              <div className="fp-eyebrow">
                <span className="fp-eyebrow-dot" />
                Administrative & Operations Portfolio
              </div>
              <h1 className="fp-hero-name-h1">
                Admin & <span className="fp-gold">Operations</span>
              </h1>
              <p className="fp-hero-role">
                Coordination · Record Management · Operational Reporting
              </p>
              <p className="fp-hero-sub ao-hero-summary">
                Practical experience in administrative coordination, programme support, 
                operational documentation, record management, and data organisation.
              </p>
              <div className="fp-hero-cta">
                <a href="#work" className="fp-btn fp-btn--dark">
                  View Experience
                </a>
                <Link to="/contact" className="fp-btn fp-btn--light">
                  Hire Me
                </Link>
              </div>
            </div>
            <div className="ao-hero-portrait">
              <div className="fp-hero-portrait-frame">
                <img src={taiwoImage} alt="Taiwo Bright Ajayi" />
              </div>
            </div>
          </div>
        </section>

        {/* CORE COMPETENCIES */}
        <section className="section ao-competencies">
          <div className="container">
            <div className="fp-section-head">
              <h2>Core <span className="fp-gold">Competencies</span></h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                The administrative and operational skills I apply to keep teams organised and projects moving.
              </p>
            </div>

            <div className="ao-comp-grid">
              {COMPETENCIES.map((comp) => (
                <div key={comp.title} className="ao-comp-card">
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
                {ADMIN_TOOLS.map((tool) => (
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
        <section className="section ao-featured" id="work">
          <div className="container">
            <div className="fp-section-head">
              <h2>Professional <span className="fp-gold">Experience</span></h2>
              <div className="fp-rule" />
              <p className="fp-section-sub">
                Selected roles demonstrating my ability to coordinate teams, manage data, and produce clear documentation.
              </p>
            </div>

            <div className="ao-work-list">
              {ADMIN_PROJECTS.map((project) => (
                <article key={project.id} className="ao-project-card">
                  <div className="ao-project-logo-wrap">
                    <img src={project.logo} alt={project.org} className="ao-project-logo" />
                  </div>
                  <div className="ao-project-content">
                    <div className="ao-project-meta">
                      <span className="ao-project-role">{project.role}</span>
                      <span className="ao-project-org">{project.org}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="ao-project-summary">{project.summary}</p>
                    
                    <div className="ao-project-tags">
                      {project.tags.map(t => <span key={t} className="cs-chip cs-chip--tech">{t}</span>)}
                    </div>

                    <div className="ao-project-actions">
                      <Link to={project.link} className="cs-btn-primary">
                        Read Full Case Study
                      </Link>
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