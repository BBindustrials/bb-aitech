// src/pages/Portfolio/IquireCaseStudy.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import './IquireCaseStudy.css';

// Import screenshots
import iquireHome from '../../assets/projects/iquire/home.png';
import iquireCourses from '../../assets/projects/iquire/courses.png';

const STAKEHOLDERS = [
  { role: 'Learners', needs: 'Access training, resources, career guidance, and opportunities' },
  { role: 'Graduates & Alumni', needs: 'Present professional profiles, CVs, portfolios, and achievements' },
  { role: 'Recruiters', needs: 'Discover candidates and review their professional information' },
  { role: 'Administrators', needs: 'Manage admissions, learner access, and platform content' },
  { role: 'Product Owner', needs: 'Deliver the career-development mission and manage the platform' },
];

const REQ_EVOLUTION = [
  { area: 'Target audience', earlier: 'African learners and NYSC-related audiences', later: 'Broader audience, including international and early-career seekers' },
  { area: 'Registration', earlier: 'Open registration was initially considered', later: 'Application and screening followed by admin-managed admission' },
  { area: 'Career guidance', earlier: 'Career-development resources and training', later: 'AI-powered career counselling and goal-oriented guidance' },
];

const SOLUTION_MAPPING = [
  { need: 'Learners need access to training', response: 'LMS resources and recorded class links', status: 'Implemented' },
  { need: 'Learners need to improve employability', response: 'CV and portfolio training sessions', status: 'Delivered' },
  { need: 'Learners need to present their experience', response: 'Alumni profiles, CV and portfolio visibility', status: 'Implemented' },
  { need: 'Recruiters need to discover candidates', response: 'Recruiter access and alumni profile pages', status: 'Implemented' },
  { need: 'Learners need career guidance', response: 'AI career counsellor and career quiz', status: 'Implemented' },
  { need: 'Administrators need controlled admissions', response: 'Application, screening and admin-managed enrolment', status: 'Implemented' },
  { need: 'AI-generated CV assistance', response: 'Proposed AI assistance capability', status: 'Not Implemented' },
];

// --- ARTEFACT EVIDENCE (Using Brand Logos) ---
const ARTEFACTS = [
  { 
    title: 'Product Requirements Document', 
    type: 'ClickUp PRD', 
    desc: 'Outlines features, user flows, and success metrics.',
    link: 'https://doc.clickup.com/90152696869/p/h/2kyr9z15-255/3af548479386086',
    slug: 'clickup',
    color: '7B68EE'
  },
  { 
    title: 'Competitive Analysis', 
    type: 'Google Doc', 
    desc: 'Team research examining relevant talent platforms.',
    link: 'https://docs.google.com/document/d/1Jzg0fibUn0q-n381CM0Z4akLZ6wnhfxaT7Zf65DD-Y8/edit?usp=sharing',
    slug: 'googledocs',
    color: '4285F4'
  },
  { 
    title: 'User Personas & Stories', 
    type: 'FigJam Board', 
    desc: 'Collaborative user modelling and requirements exploration.',
    link: 'https://www.figma.com/board/xMV51NOxLOjcV50efKy8uO/iQuire-Website?node-id=0-1&t=yIUiUmgITz2my8rW-1',
    slug: 'figma',
    color: 'F24E1E'
  },
  { 
    title: 'Product Revamp Documentation', 
    type: 'Google Doc', 
    desc: 'Documentation associated with evolving requirements.',
    link: 'https://docs.google.com/document/d/1TL8f9U5edPd2gP7HecD2N6VthFXBY8sR6xVfHCOMB7I/edit?tab=t.0',
    slug: 'googledocs',
    color: '4285F4'
  },
  { 
    title: 'Feature Comparison Matrix', 
    type: 'ClickUp Document', 
    desc: 'My individual contribution evaluating competitor capabilities.',
    link: 'https://doc.clickup.com/90152696869/d/h/2kyr9z15-2975/911401aabe1a1eb',
    slug: 'clickup',
    color: '7B68EE'
  }
];

export default function IquireCaseStudy() {
  return (
    <>
      <Navigation />
      <main className="cs-page">
        {/* HERO */}
        <section className="cs-hero">
          <div className="cs-hero-bg" aria-hidden="true" />
          <div className="container cs-hero-inner">
            <Link to="/portfolio/business-analyst" className="cs-back-link">
              ← Back to Business Analysis
            </Link>

            <div className="cs-hero-content">
              <div className="cs-hero-text">
                <p className="cs-eyebrow">Case Study · Business Analysis & Tech</p>
                <h1 className="cs-title">iQuire Platform</h1>
                <p className="cs-subtitle">
                  Bridging the gap between learning, employability, and opportunities.
                </p>
                <div className="cs-meta-tags">
                  <span className="cs-tag">Technical Lead</span>
                  <span className="cs-tag">Software Developer</span>
                  <span className="cs-tag">Business Analyst</span>
                </div>
                <div className="cs-hero-actions">
                  <a
                    href="https://iquire.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs-live-btn"
                  >
                    Visit Live Product
                  </a>
                </div>
              </div>

              <div className="cs-hero-images">
                <img src={iquireHome} alt="iQuire Home" className="cs-hero-img cs-hero-img--main" />
                <img src={iquireCourses} alt="iQuire Courses" className="cs-hero-img cs-hero-img--floating" />
              </div>
            </div>
          </div>
        </section>

        {/* OVERVIEW & CONTEXT */}
        <section className="section cs-content">
          <div className="container cs-grid-2">
            <div>
              <h2 className="cs-section-title">Project Overview</h2>
              <p className="cs-text">
                iQuire is a career-development and talent-discovery platform focused on helping learners and early-career professionals develop practical workplace skills, improve their employability, and connect with opportunities.
              </p>
              <p className="cs-text">
                During the Work Readiness Internship facilitated through Tech360, I served as <strong>Technical Lead</strong>. My role involved bridging business expectations with the technical solution, contributing heavily to product discovery, requirements interpretation, and design evolution.
              </p>
            </div>
            <div>
              <h2 className="cs-section-title">Business Context</h2>
              <p className="cs-text">
                Graduates may possess academic qualifications but still struggle to demonstrate practical workplace readiness. Stakeholders highlighted concerns around:
              </p>
              <ul className="cs-bullet-list">
                <li>Limited practical workplace experience.</li>
                <li>Weak CVs and professional portfolios.</li>
                <li>Difficulty demonstrating employable skills.</li>
                <li>Gaps in understanding workplace expectations.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ARTEFACT EVIDENCE GALLERY */}
        <section className="section cs-objectives">
          <div className="container">
            <h2 className="cs-section-title text-center">Project Artefacts & Documents</h2>
            <p className="cs-text text-center" style={{ maxWidth: '700px', margin: '0 auto 2rem' }}>
              Click any card below to view the actual documents, FigJam boards, and PRDs created during the project.
            </p>
            <div className="cs-artefact-grid">
              {ARTEFACTS.map((art, i) => (
                <a key={i} href={art.link} target="_blank" rel="noopener noreferrer" className="cs-artefact-card">
                  <div className="cs-artefact-icon">
                    <img 
                      src={`https://cdn.simpleicons.org/${art.slug}/${art.color}`} 
                      alt={art.type} 
                      loading="lazy" 
                    />
                  </div>
                  <div>
                    <span className="cs-artefact-type">{art.type}</span>
                    <h4>{art.title}</h4>
                    <p>{art.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* STAKEHOLDERS */}
        <section className="section cs-stakeholders">
          <div className="container">
            <h2 className="cs-section-title text-center">Stakeholders & User Groups</h2>
            <div className="cs-table-wrapper">
              <table className="cs-table">
                <thead>
                  <tr>
                    <th>Stakeholder</th>
                    <th>Needs and Interests</th>
                  </tr>
                </thead>
                <tbody>
                  {STAKEHOLDERS.map((s, i) => (
                    <tr key={i}>
                      <td><strong>{s.role}</strong></td>
                      <td>{s.needs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* BA ACTIVITIES (My Role) */}
        <section className="section cs-content">
          <div className="container cs-grid-2">
            <div>
              <h2 className="cs-section-title">My BA Contributions</h2>
              <ul className="cs-bullet-list">
                <li>Created the feature comparison matrix used to examine competitor offerings.</li>
                <li>Engaged in discussions with the product owner to understand business expectations.</li>
                <li>Participated in product requirements and user-story activities.</li>
                <li>Interpreted requirements and translated them into application functionality.</li>
                <li>Contributed to the product revamp and design evolution.</li>
              </ul>
            </div>
            <div>
              <h2 className="cs-section-title">Technical Implementation</h2>
              <p className="cs-text">
                Alongside the product work, I contributed as Technical Lead to the development of the web application. I worked with:
              </p>
              <div className="cs-chip-list" style={{ marginTop: '1rem' }}>
                {['React', 'Supabase', 'AI API Routing', 'Resend Email', 'Role-based Workflows'].map(t => (
                  <span key={t} className="cs-chip cs-chip--tech">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* REQUIREMENTS EVOLUTION */}
        <section className="section cs-objectives">
          <div className="container">
            <h2 className="cs-section-title text-center">Requirements Evolution</h2>
            <p className="cs-text text-center" style={{ maxWidth: '700px', margin: '0 auto 2rem' }}>
              An important aspect of this project was managing the evolution of business expectations during product development.
            </p>
            <div className="cs-table-wrapper">
              <table className="cs-table">
                <thead>
                  <tr>
                    <th>Area</th>
                    <th>Earlier Direction</th>
                    <th>Later Direction</th>
                  </tr>
                </thead>
                <tbody>
                  {REQ_EVOLUTION.map((r, i) => (
                    <tr key={i}>
                      <td><strong>{r.area}</strong></td>
                      <td>{r.earlier}</td>
                      <td>{r.later}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SOLUTION MAPPING */}
        <section className="section cs-stack">
          <div className="container">
            <h2 className="cs-section-title text-center">Business Need to Solution Mapping</h2>
            <div className="cs-table-wrapper">
              <table className="cs-table">
                <thead>
                  <tr>
                    <th>Business Need</th>
                    <th>Product Response</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {SOLUTION_MAPPING.map((s, i) => (
                    <tr key={i}>
                      <td>{s.need}</td>
                      <td>{s.response}</td>
                      <td>
                        <span className={`cs-status ${s.status === 'Implemented' || s.status === 'Delivered' ? 'cs-status--live' : 'cs-status--internal'}`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* REFLECTIONS */}
        <section className="section cs-capabilities">
          <div className="container">
            <h2 className="cs-section-title text-center">Reflections & Learning</h2>
            <div className="cs-role-grid" style={{ gridTemplateColumns: '1fr' }}>
              <div className="cs-role-item">Distinguishing business objectives from individual feature requests.</div>
              <div className="cs-role-item">Understanding user needs before deciding how a feature should work.</div>
              <div className="cs-role-item">Maintaining alignment between product documentation and implementation.</div>
              <div className="cs-role-item">Separating planned capabilities from implemented functionality.</div>
              <div className="cs-role-item">Communicating technical decisions in terms of business value.</div>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="section cs-contact">
          <div className="container">
            <div className="fp-contact-card">
              <div className="fp-section-head fp-section-head--left">
                <h2>
                  Want to discuss the <span className="fp-gold">requirements process?</span>
                </h2>
                <div className="fp-rule fp-rule--left" />
              </div>
              <p className="fp-contact-sub">
                I'm happy to walk you through the PRD, the user research, or how we translated business needs into a live platform.
              </p>
              <div className="fp-contact-actions">
                <a href="mailto:taiwobright001@gmail.com" className="fp-btn fp-btn--dark">
                  Email Me
                </a>
                <Link to="/portfolio/business-analyst" className="fp-btn fp-btn--light">
                  ← Back to BA Portfolio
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