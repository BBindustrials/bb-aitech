// src/pages/Portfolio/ProgrammeAdminCaseStudy.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';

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
      <style>{`
        /* =========================================================
           PROGRAMME ADMIN STYLES
           ========================================================= */
        .pa-page {
          background:
            radial-gradient(55% 45% at 15% 20%, rgba(255, 214, 165, 0.2), transparent 62%),
            radial-gradient(50% 40% at 85% 25%, rgba(190, 216, 255, 0.2), transparent 62%),
            radial-gradient(60% 55% at 50% 100%, rgba(190, 255, 214, 0.2), transparent 62%),
            #ffffff;
          color: #0a0a0a;
          min-height: 100vh;
        }

        /* HERO */
        .pa-hero { position: relative; padding: clamp(4rem, 8vw, 6rem) 1.5rem clamp(3rem, 6vw, 4.5rem); border-bottom: 1px solid rgba(0, 0, 0, 0.06); }
        .pa-hero-inner { max-width: 1100px; margin: 0 auto; }
        .pa-back-link { display: inline-block; font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.85rem; font-weight: 600; color: #64748b; text-decoration: none; margin-bottom: 2rem; transition: color 0.2s ease; }
        .pa-back-link:hover { color: #a67c00; }
        .pa-hero-content { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
        .pa-eyebrow { font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.78rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #a67c00; margin-bottom: 1rem; }
        .pa-title { font-family: var(--font-serif, Georgia, serif); font-size: clamp(2.5rem, 5vw, 3.5rem); font-weight: 500; line-height: 1.1; letter-spacing: -0.02em; color: #000000; margin: 0 0 0.5rem; }
        .pa-subtitle { font-family: var(--font-serif, Georgia, serif); font-size: 1.15rem; font-style: italic; color: #64748b; margin: 0 0 1.5rem; }
        .pa-meta-tags { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem; }
        .pa-tag { font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.72rem; font-weight: 600; padding: 0.35rem 0.85rem; border-radius: 999px; background: rgba(166, 124, 0, 0.1); color: #a67c00; border: 1px solid rgba(166, 124, 0, 0.25); }

        /* LOGO BOX */
        .pa-hero-logo-box {
          background: #ffffff;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 15px 30px -10px rgba(0, 0, 0, 0.1);
          display: flex;
          justify-content: center;
          align-items: center;
          border: 1px solid rgba(0, 0, 0, 0.05);
          max-width: 300px;
          margin: 0 auto;
        }
        .pa-hero-logo-box img {
          width: 100%;
          max-height: 120px;
          object-fit: contain;
        }

        /* TOP DETAILS GRID */
        .pa-details-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 1rem; padding: 1rem 0; }
        .pa-detail-card { text-align: center; padding: 1rem; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 8px; }
        .pa-detail-label { display: block; font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.7rem; font-weight: 700; text-transform: uppercase; color: #a67c00; margin-bottom: 0.5rem; letter-spacing: 0.1em; }
        .pa-detail-value { display: block; font-family: var(--font-serif, Georgia, serif); font-size: 0.9rem; color: #ffffff; line-height: 1.4; }

        /* GENERAL SECTION STYLES */
        .section { padding: 5rem 0; }
        .pa-content, .pa-stack, .pa-role { border-bottom: 1px solid rgba(0, 0, 0, 0.05); background: transparent; }
        .pa-objectives { background: radial-gradient(55% 45% at 20% 25%, rgba(255, 214, 165, 0.3), transparent 65%), radial-gradient(50% 40% at 80% 30%, rgba(190, 255, 214, 0.3), transparent 65%), rgba(255, 255, 255, 0.6); backdrop-filter: blur(10px); }
        .pa-section-title { font-family: var(--font-serif, Georgia, serif); font-size: clamp(1.6rem, 3vw, 2rem); font-weight: 500; color: #000000; margin: 0 0 1.5rem; padding-bottom: 0.75rem; border-bottom: 2px solid #a67c00; display: inline-block; text-transform: none; }
        .pa-section-title.text-center { display: block; border-bottom: none; text-align: center; margin: 0 auto 2rem; max-width: fit-content; border-bottom: 2px solid #a67c00; }
        .pa-text { font-family: var(--font-serif, Georgia, serif); font-size: 1.05rem; line-height: 1.75; color: #0a0a0a; margin-bottom: 1.25rem; text-transform: none; }
        .pa-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }

        /* BULLET LISTS */
        .pa-bullet-list { list-style: none; padding: 0; margin: 0; }
        .pa-bullet-list li { position: relative; padding-left: 1.25rem; font-family: var(--font-serif, Georgia, serif); font-size: 0.98rem; line-height: 1.6; color: #0a0a0a; margin-bottom: 0.75rem; }
        .pa-bullet-list li::before { content: ""; position: absolute; left: 0; top: 0.55rem; width: 6px; height: 6px; border-radius: 50%; background: #a67c00; }
        
        /* NOTE BOX */
        .pa-note-box { margin-top: 1.5rem; padding: 1.25rem; background: rgba(166, 124, 0, 0.05); border-left: 3px solid #a67c00; font-family: var(--font-serif, Georgia, serif); font-size: 0.9rem; line-height: 1.6; color: #0a0a0a; border-radius: 0 8px 8px 0; }

        /* WORKFLOW IMAGE */
        .pa-workflow-image-wrap { background: #ffffff; padding: 2rem; border-radius: 16px; border: 1px solid rgba(166, 124, 0, 0.2); box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.08); max-width: 900px; margin: 0 auto; display: flex; justify-content: center; }
        .pa-workflow-image-wrap img { max-width: 100%; height: auto; display: block; }

        /* TOOLS GRID */
        .pa-tools-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; max-width: 900px; margin: 0 auto; }
        .pa-tool-card { display: flex; flex-direction: column; align-items: center; background: #ffffff; padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(0, 0, 0, 0.06); box-shadow: 0 8px 20px -10px rgba(0, 0, 0, 0.05); text-align: center; }
        .pa-tool-logo { width: 40px; height: 40px; margin-bottom: 1rem; display: flex; align-items: center; justify-content: center; }
        .pa-tool-logo img { width: 100%; height: 100%; object-fit: contain; }
        .pa-tool-card h4 { font-family: var(--font-serif, Georgia, serif); font-size: 1.1rem; font-weight: 600; color: #000000; margin: 0 0 0.5rem; }
        .pa-tool-card p { font-family: var(--font-serif, Georgia, serif); font-size: 0.85rem; line-height: 1.5; color: #64748b; margin: 0; }

        /* EVIDENCE GRID */
        .pa-evidence-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; max-width: 1000px; margin: 0 auto; }
        .pa-evidence-card { background: #ffffff; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.08); display: flex; flex-direction: column; }
        .pa-evidence-img-wrap { width: 100%; height: 240px; background: #f8fafc; border-bottom: 1px solid rgba(0, 0, 0, 0.05); overflow: hidden; }
        .pa-evidence-img-wrap img { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; }
        .pa-evidence-info { padding: 1.5rem; display: flex; flex-direction: column; flex: 1; }
        .pa-evidence-header { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem; }
        .pa-evidence-icon { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .pa-evidence-icon img { width: 100%; height: 100%; object-fit: contain; }
        .pa-evidence-title { font-family: var(--font-serif, Georgia, serif); font-size: 1.05rem; font-weight: 500; color: #000000; margin: 0; text-transform: none; }
        .pa-evidence-desc { font-family: var(--font-serif, Georgia, serif); font-size: 0.9rem; line-height: 1.5; color: #64748b; margin: 0; }

        /* CHIPS */
        .pa-chip-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .pa-chip { font-family: var(--font-serif, Georgia, serif); font-size: 0.78rem; font-weight: 500; color: #0a0a0a; background: rgba(255, 255, 255, 0.85); border: 1px solid rgba(166, 124, 0, 0.25); padding: 0.35rem 0.75rem; border-radius: 999px; white-space: nowrap; }
        .pa-chip--tech { background: rgba(166, 124, 0, 0.1); border-color: rgba(166, 124, 0, 0.4); color: #7a5b00; font-weight: 600; }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .pa-hero-content { grid-template-columns: 1fr; text-align: center; gap: 3rem; }
          .pa-meta-tags { justify-content: center; }
          .pa-grid-2 { grid-template-columns: 1fr; gap: 3rem; }
          .pa-details-grid { grid-template-columns: repeat(3, 1fr); }
          .pa-tools-grid { grid-template-columns: repeat(2, 1fr); }
          .pa-evidence-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .pa-details-grid { grid-template-columns: repeat(2, 1fr); }
          .pa-tools-grid { grid-template-columns: 1fr; }
          .pa-evidence-img-wrap { height: 200px; }
        }
      `}</style>

      <Navigation />
      <main className="pa-page">
        {/* HERO */}
        <section className="pa-hero">
          <div className="pa-hero-inner">
            <Link to="/portfolio/admin-operations" className="pa-back-link">
              ← Back to Admin & Operations
            </Link>

            <div className="pa-hero-content">
              <div className="pa-hero-text">
                <p className="pa-eyebrow">Case Study · Programme Administration</p>
                <h1 className="pa-title">iQuire Work Readiness</h1>
                <p className="pa-subtitle">
                  Programme coordination, activity monitoring, and remote administrative support.
                </p>
                <div className="pa-meta-tags">
                  <span className="pa-tag">Functional Team Admin</span>
                  <span className="pa-tag">Remote Coordination</span>
                  <span className="pa-tag">Documentation</span>
                </div>
              </div>

              <div className="pa-hero-logo-box">
                <img src={iquireLogo} alt="iQuire" />
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMME DETAILS (DARK BAR) */}
        <section className="pa-quick-links" style={{ background: '#0a0a0a' }}>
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
        <section className="section pa-content">
          <div className="container pa-grid-2">
            <div>
              <h2 className="pa-section-title">My role</h2>
              <p className="pa-text">
                I served within the Programme Planning & Administration team, acting as the administrator for the Content & Social Media functional team.
              </p>
              <p className="pa-text">
                My specific administrative responsibility was focused on the Content & Social Media team, where I monitored activities, followed up on tasks, supported communication, maintained records, and contributed to programme reporting.
              </p>
              <div className="pa-note-box">
                <strong>Objective:</strong> Support the team's activities while helping maintain visibility into participation, task progress, outstanding deliverables, and administrative updates.
              </div>
            </div>
            <div>
              <h2 className="pa-section-title">Responsibilities</h2>
              <ul className="pa-bullet-list">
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
        <section className="section pa-objectives">
          <div className="container">
            <h2 className="pa-section-title text-center">Administrative workflow</h2>
            <p className="pa-text text-center" style={{ maxWidth: '700px', margin: '0 auto 2rem', textAlign: 'center' }}>
              The workflow below illustrates the administrative process I followed in supporting functional team activities.
            </p>

            <div className="pa-workflow-image-wrap">
              <img src={workflowImg} alt="Programme Administration Workflow" />
            </div>
            
            {/* 👈 ADDED textAlign: 'center' HERE */}
            <p className="pa-text text-center" style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '1.5rem', fontStyle: 'italic', textAlign: 'center' }}>
              * This workflow is a reconstructed representation based on my experience. It is not an official programme workflow diagram.
            </p>
          </div>
        </section>

        {/* TOOLS USED */}
        <section className="section pa-stack">
          <div className="container">
            <h2 className="pa-section-title text-center">Tools used</h2>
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

        {/* EVIDENCE GALLERY */}
        <section className="section pa-role">
          <div className="container">
            <h2 className="pa-section-title text-center">Evidence and documentation</h2>
            
            {/* 👈 ADDED textAlign: 'center' HERE */}
            <p className="pa-text text-center" style={{ marginBottom: '2rem', textAlign: 'center' }}>
              Visual support for selected activities and tools used during my programme administration experience.
            </p>
            
            <div className="pa-evidence-grid">
              {EVIDENCE.map((item, i) => (
                <div key={i} className="pa-evidence-card">
                  <div className="pa-evidence-img-wrap">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  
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
        <section className="section pa-capabilities">
          <div className="container pa-grid-2">
            <div>
              <h2 className="pa-section-title">Key competencies</h2>
              <div className="pa-chip-list" style={{ marginTop: '1rem' }}>
                {['Programme Administration', 'Administrative Coordination', 'Team Coordination', 'Activity Monitoring', 'Participation Tracking', 'Task Follow-up', 'Meeting Coordination', 'Meeting Documentation', 'Administrative Reporting', 'Record-keeping', 'Remote Collaboration', 'Communication'].map(t => (
                  <span key={t} className="pa-chip pa-chip--tech">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="pa-section-title">Reflection</h2>
              <p className="pa-text">
                This experience strengthened my understanding of programme administration within a remote, team-based environment. It provided practical exposure to activity monitoring, administrative coordination, communication, documentation, task follow-up, and meeting support.
              </p>
              <p className="pa-text">
                It also highlighted the importance of maintaining organised records, communicating outstanding activities clearly, and ensuring that administrative information is accessible and useful for coordination and reporting.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="section pa-contact">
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