// src/pages/Portfolio/AdminOperations.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import './AdminOperations.css'; // 👈 Import the CSS for this page  

import taiwoImage from '../../assets/team/taiwo.jpg'; 

// 👈 IMPORT YOUR COMPANY LOGOS HERE
import iquireLogo from '../../assets/logos/iquire.png'; // Change to .png or .jpg if needed
import iseOrunLogo from '../../assets/logos/ise.png'; // Using your NYSC logo as placeholder for now, swap when you have the exact one

const COMPETENCIES = [
  { title: 'Administrative Coordination', desc: 'Supporting assigned teams and coordinating their activities.' },
  { title: 'Meeting Administration', desc: 'Documenting meetings, preparing minutes, and tracking transcripts.' },
  { title: 'Activity Monitoring', desc: 'Tracking participation and maintaining up-to-date activity records.' },
  { title: 'Operational Reporting', desc: 'Preparing weekly reports and programme updates for management.' },
  { title: 'Record Management', desc: 'Entering and organising data into Excel templates and digital drives.' },
  { title: 'Data Analysis', desc: 'Conducting independent budget variance and statistical analysis.' },
];

// 👈 FIXED TOOL LOGOS
const ADMIN_TOOLS = [
  { name: 'Slack', slug: 'slack', color: '4A154B' },
  { name: 'Google Meet', slug: 'googlemeet', color: '00897B' },
  { name: 'Google Calendar', slug: 'googlecalendar', color: '4285F4' },
  { name: 'Google Drive', slug: 'googledrive', color: 'FFBA00' },
  { name: 'ClickUp', slug: 'clickup', color: '7B68EE' },
  { name: 'Microsoft Excel', slug: 'microsoftexcel', color: '217346' },
  { name: 'Google Sheets', slug: 'googlesheets', color: '34A853' }, // Replaced PowerBI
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
    logo: iquireLogo, // 👈 Added company logo
    link: '/portfolio/admin-operations/iquire-programme',
  },
  {
    id: 'procurement',
    title: 'Procurement Record Management',
    org: 'Ise/Orun Local Government Secretariat',
    role: 'Procurement Intern (SIWES)',
    summary: 'Supported procurement record administration by entering data into Excel workbooks. Independently conducted a statistical analysis of ₦289M+ in budget allocation vs. actual expenditure.',
    tags: ['Data Entry', 'Excel Operations', 'Budget Variance', 'Analytics'],
    logo: iseOrunLogo, // 👈 Added company logo
    link: '/portfolio/admin-operations/procurement',
  }
];

export default function AdminOperations() {
  return (
    <>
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