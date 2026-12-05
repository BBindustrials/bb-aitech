// src/pages/Portfolio/ProgrammeAdminCaseStudy.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import './ProgrammeAdminCaseStudy.css';

import iquireLogo from '../../assets/logos/iquire.png';
import workflowImg from '../../assets/projects/workflow.jpeg'; 

// 👈 IMPORT YOUR EVIDENCE IMAGES HERE
import imgSlack from '../../assets/projects/programme-admin/slack.png';
import imgParticipation from '../../assets/projects/programme-admin/participation.png';
import imgTracker from '../../assets/projects/programme-admin/tracker.png';
import imgActionTracker from '../../assets/projects/programme-admin/action-tracker.png';
import imgMinutes from '../../assets/projects/programme-admin/minutes.png';
import imgCalendar from '../../assets/projects/programme-admin/calendar.png';
import imgMeeting from '../../assets/projects/programme-admin/meeting.jpeg';

const DETAILS = [
  { label: 'Programme', value: 'iQuire Work Readiness Programme' },
  { label: 'Period', value: 'July 2026 - August 2026' },
  { label: 'Structure', value: 'Remote' },
  { label: 'Admin Team', value: 'Programme Planning & Administration' },
  { label: 'Functional Team', value: 'Content & Social Media' },
  { label: 'Role', value: 'Functional Team Administrator' },
];

const TOOLS = [
  { name: 'Slack', use: 'Team communication and reminders', slug: 'slack', color: '4A154B' },
  { name: 'Google Meet', use: 'Virtual meetings and discussions', slug: 'googlemeet', color: '00897B' },
  { name: 'Google Calendar', use: 'Meeting schedules and coordination', slug: 'googlecalendar', color: '4285F4' },
  { name: 'Google Drive', use: 'Shared files and administrative records', slug: 'googledrive', color: 'FFBA00' },
  { name: 'Google Docs', use: 'Meeting minutes and documentation', slug: 'googledocs', color: '4285F4' },
  { name: 'Google Sheets', use: 'Activity tracking and monitoring', slug: 'googlesheets', color: '34A853' },
];

// 👈 ADDED THE IMPORTED IMAGES TO THE DATA ARRAY
const EVIDENCE = [
  { 
    title: 'Slack team communication', 
    desc: 'Remote team communication and coordination.', 
    image: imgSlack,
    logoSlug: 'slack', logoColor: '4A154B'
  },
  { 
    title: 'Programme participation', 
    desc: 'Participation monitoring and visibility.', 
    image: imgParticipation,
    logoSlug: null, logoColor: null 
  },
  { 
    title: 'Programme activity tracker', 
    desc: 'Activity monitoring and progress tracking.', 
    image: imgTracker,
    logoSlug: 'clickup', logoColor: '7B68EE'
  },
  { 
    title: 'Meeting action-items tracker', 
    desc: 'Follow-up, task accountability, and tracking.', 
    image: imgActionTracker,
    logoSlug: 'googlesheets', logoColor: '34A853'
  },
  { 
    title: 'Meeting minutes', 
    desc: 'Meeting documentation and record-keeping.', 
    image: imgMinutes,
    logoSlug: 'googledocs', logoColor: '4285F4'
  },
  { 
    title: 'Meeting schedule', 
    desc: 'Meeting scheduling and coordination.', 
    image: imgCalendar,
    logoSlug: 'googlecalendar', logoColor: '4285F4'
  },
  { 
    title: 'Google Meet session', 
    desc: 'Virtual programme meetings.', 
    image: imgMeeting,
    logoSlug: 'googlemeet', logoColor: '00897B'
  },
];

export default function ProgrammeAdminCaseStudy() {
  return (
    <>
      <Navigation />
      <main className="cs-page">
        {/* HERO */}
        <section className="cs-hero">
          <div className="cs-hero-bg" aria-hidden="true" />
          <div className="container cs-hero-inner">
            <Link to="/portfolio/admin-operations" className="cs-back-link">
              ← Back to Admin & Operations
            </Link>

            <div className="cs-hero-content">
              <div className="cs-hero-text">
                <p className="cs-eyebrow">Case Study · Programme Administration</p>
                <h1 className="cs-title">iQuire Work Readiness</h1>
                <p className="cs-subtitle">
                  Programme coordination, activity monitoring, and remote administrative support.
                </p>
                <div className="cs-meta-tags">
                  <span className="cs-tag">Functional Team Admin</span>
                  <span className="cs-tag">Remote Coordination</span>
                  <span className="cs-tag">Documentation</span>
                </div>
              </div>

              <div className="cs-hero-logo-box">
                <img src={iquireLogo} alt="iQuire" />
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMME DETAILS */}
        <section className="cs-quick-links" style={{ background: '#0a0a0a' }}>
          <div className="container">
            <div className="pa-details-grid">
              {DETAILS.map((detail, i) => (
                <div key={i} className="pa-detail-card">
                  <span className="pa-detail-label">{detail.label}</span>
                  <span className="pa-detail-value">{detail.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OVERVIEW & ROLE */}
        <section className="section cs-content">
          <div className="container cs-grid-2">
            <div>
              <h2 className="cs-section-title">My role</h2>
              <p className="cs-text">
                I served within the Programme Planning & Administration team, acting as the administrator for the Content & Social Media functional team.
              </p>
              <p className="cs-text">
                My specific administrative responsibility was focused on the Content & Social Media team, where I monitored activities, followed up on tasks, supported communication, maintained records, and contributed to programme reporting.
              </p>
              <div className="proc-note-box">
                <strong>Objective:</strong> Support the team's activities while helping maintain visibility into participation, task progress, outstanding deliverables, and administrative updates.
              </div>
            </div>
            <div>
              <h2 className="cs-section-title">Responsibilities</h2>
              <ul className="cs-bullet-list">
                <li>Monitoring team activities, participation, and task progress.</li>
                <li>Following up on outstanding tasks, deliverables, and updates.</li>
                <li>Communicating reminders and administrative updates.</li>
                <li>Supporting the coordination of programme meetings.</li>
                <li>Documenting discussions, decisions, and action items.</li>
                <li>Maintaining administrative records and trackers.</li>
                <li>Contributing to weekly programme activity reporting.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* WORKFLOW IMAGE */}
        <section className="section cs-objectives">
          <div className="container">
            <h2 className="cs-section-title text-center">Administrative workflow</h2>
            <p className="cs-text text-center" style={{ maxWidth: '700px', margin: '0 auto 2rem' }}>
              The workflow below illustrates the administrative process I followed in supporting functional team activities.
            </p>

            <div className="pa-workflow-image-wrap">
              <img src={workflowImg} alt="Programme Administration Workflow" />
            </div>
            
            <p className="cs-text text-center" style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '1.5rem', fontStyle: 'italic' }}>
              * This workflow is a reconstructed representation based on my experience. It is not an official programme workflow diagram.
            </p>
          </div>
        </section>

        {/* TOOLS USED */}
        <section className="section cs-stack">
          <div className="container">
            <h2 className="cs-section-title text-center">Tools used</h2>
            <div className="pa-tools-grid">
              {TOOLS.map((tool, i) => (
                <div key={i} className="pa-tool-card">
                  <div className="pa-tool-logo">
                    <img 
                      src={`https://cdn.simpleicons.org/${tool.slug}/${tool.color}`} 
                      alt={tool.name} 
                      loading="lazy" 
                    />
                  </div>
                  <h4>{tool.name}</h4>
                  <p>{tool.use}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EVIDENCE GALLERY (NOW WITH ACTUAL IMAGES) */}
        <section className="section cs-role">
          <div className="container">
            <h2 className="cs-section-title text-center">Evidence and documentation</h2>
            <p className="cs-text text-center" style={{ marginBottom: '2rem' }}>
              Visual support for selected activities and tools used during my programme administration experience.
            </p>
            
            <div className="pa-evidence-grid">
              {EVIDENCE.map((item, i) => (
                <div key={i} className="pa-evidence-card">
                  {/* The Actual Image */}
                  <div className="pa-evidence-img-wrap">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  
                  {/* The Text Below */}
                  <div className="pa-evidence-info">
                    <div className="pa-evidence-header">
                      {item.logoSlug && (
                        <div className="pa-evidence-icon">
                          <img 
                            src={`https://cdn.simpleicons.org/${item.logoSlug}/${item.logoColor}`} 
                            alt="logo" 
                          />
                        </div>
                      )}
                      <h4 className="pa-evidence-title">{item.title}</h4>
                    </div>
                    <p className="pa-evidence-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPETENCIES & REFLECTION */}
        <section className="section cs-capabilities">
          <div className="container cs-grid-2">
            <div>
              <h2 className="cs-section-title">Key competencies</h2>
              <div className="cs-chip-list" style={{ marginTop: '1rem' }}>
                {['Programme Administration', 'Administrative Coordination', 'Team Coordination', 'Activity Monitoring', 'Participation Tracking', 'Task Follow-up', 'Meeting Coordination', 'Meeting Documentation', 'Administrative Reporting', 'Record-keeping', 'Remote Collaboration', 'Communication'].map(t => (
                  <span key={t} className="cs-chip cs-chip--tech">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="cs-section-title">Reflection</h2>
              <p className="cs-text">
                This experience strengthened my understanding of programme administration within a remote, team-based environment. It provided practical exposure to activity monitoring, administrative coordination, communication, documentation, task follow-up, and meeting support.
              </p>
              <p className="cs-text">
                It also highlighted the importance of maintaining organised records, communicating outstanding activities clearly, and ensuring that administrative information is accessible and useful for coordination and reporting.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="section cs-contact">
          <div className="container">
            <div className="fp-contact-card">
              <div className="fp-section-head fp-section-head--left">
                <h2>
                  Want to discuss my <span className="fp-gold">administrative process?</span>
                </h2>
                <div className="fp-rule fp-rule--left" />
              </div>
              <p className="fp-contact-sub">
                I'm happy to walk you through how I used Slack and Google Workspace to keep a remote team organized and on track.
              </p>
              <div className="fp-contact-actions">
                <a href="mailto:taiwobright001@gmail.com" className="fp-btn fp-btn--dark">
                  Email me
                </a>
                <Link to="/portfolio/admin-operations" className="fp-btn fp-btn--light">
                  ← Back to Admin Portfolio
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