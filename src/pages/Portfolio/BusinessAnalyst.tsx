// src/pages/Portfolio/BusinessAnalyst.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import './BusinessAnalyst.css';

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

            {/* NEW TOOLS SECTION */}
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