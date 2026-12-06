// src/pages/Portfolio/ProcurementCaseStudy.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';

import iseOrunLogo from '../../assets/logos/ise.png';

const INDICATORS = [
  { label: 'Project Categories', value: '16' },
  { label: 'Total Budget', value: '₦289.6M' },
  { label: 'Actual Expenditure', value: '₦200.0M' },
  { label: 'Budget Utilisation', value: '69.08%' },
  { label: 'Net Budget Underspend', value: '₦89.5M' },
  { label: 'Overall Variance', value: '-30.92%' },
];

const ARTEFACTS = [
  { 
    title: 'Procurement Record Extract', 
    desc: 'A sample extract from the procurement records entered during the internship.', 
    type: 'PDF Document', 
    icon: '📄',
    link: '/docs/procurement/procurement-record-extract.pdf',
    btnText: 'View Extract'
  },
  { 
    title: 'SIWES Technical Report', 
    desc: 'The original SIWES technical report documenting the experience and academic analysis.', 
    type: 'PDF Document', 
    icon: '📑',
    link: '/docs/procurement/siwes-report.pdf',
    btnText: 'View Report'
  },
  { 
    title: 'Reconstructed Dataset', 
    desc: 'Reconstructed category-level data with calculated variances and utilisation metrics.', 
    type: 'CSV File', 
    icon: '📊',
    link: '/docs/procurement/reconstructed-budget-variance.csv',
    btnText: 'Download CSV'
  },
  { 
    title: 'Budget Performance Dashboard', 
    desc: 'A visual presentation of the reconstructed budget-performance analysis.', 
    type: 'Interactive View', 
    icon: '💻',
    link: '#dashboard', 
    btnText: 'View Dashboard'
  },
];

export default function ProcurementCaseStudy() {
  return (
    <>
      <style>{`
        /* =========================================================
           PROCUREMENT CASE STUDY STYLES
           ========================================================= */
        .cs-page {
          background:
            radial-gradient(55% 45% at 15% 20%, rgba(255, 214, 165, 0.2), transparent 62%),
            radial-gradient(50% 40% at 85% 25%, rgba(190, 216, 255, 0.2), transparent 62%),
            radial-gradient(60% 55% at 50% 100%, rgba(190, 255, 214, 0.2), transparent 62%),
            #ffffff;
          color: #0a0a0a;
          min-height: 100vh;
        }

        /* HERO */
        .cs-hero { 
          position: relative; 
          padding: clamp(4rem, 8vw, 6rem) 1.5rem clamp(3rem, 6vw, 4.5rem); 
          border-bottom: 1px solid rgba(0, 0, 0, 0.06); 
        }
        .cs-hero-inner { max-width: 1100px; margin: 0 auto; }
        .cs-back-link { 
          display: inline-block; 
          font-family: var(--font-sans, system-ui, sans-serif); 
          font-size: 0.85rem; 
          font-weight: 600; 
          color: #64748b; 
          text-decoration: none; 
          margin-bottom: 2rem; 
          transition: color 0.2s ease; 
        }
        .cs-back-link:hover { color: #a67c00; }
        .cs-hero-content { 
          display: grid; 
          grid-template-columns: 1fr 1fr; 
          gap: 4rem; 
          align-items: center; 
        }
        .cs-eyebrow { 
          font-family: var(--font-sans, system-ui, sans-serif); 
          font-size: 0.78rem; 
          font-weight: 700; 
          letter-spacing: 0.16em; 
          text-transform: uppercase; 
          color: #a67c00; 
          margin-bottom: 1rem; 
        }
        .cs-title { 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: clamp(2.5rem, 5vw, 3.5rem); 
          font-weight: 500; 
          line-height: 1.1; 
          letter-spacing: -0.02em; 
          color: #000000; 
          margin: 0 0 0.5rem; 
        }
        .cs-subtitle { 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 1.15rem; 
          font-style: italic; 
          color: #64748b; 
          margin: 0 0 1.5rem; 
        }
        .cs-meta-tags { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem; }
        .cs-tag { 
          font-family: var(--font-sans, system-ui, sans-serif); 
          font-size: 0.72rem; 
          font-weight: 600; 
          padding: 0.35rem 0.85rem; 
          border-radius: 999px; 
          background: rgba(166, 124, 0, 0.1); 
          color: #a67c00; 
          border: 1px solid rgba(166, 124, 0, 0.25); 
        }

        /* LOGO BOX */
        .cs-hero-logo-box {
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
        .cs-hero-logo-box img { width: 100%; max-height: 150px; object-fit: contain; }

        /* DASHBOARD SUMMARY (TOP GRID) */
        .proc-dashboard-grid { 
          display: grid; 
          grid-template-columns: repeat(6, 1fr); 
          gap: 1rem; 
          padding: 1rem 0; 
        }
        .proc-stat-card { 
          text-align: center; 
          padding: 1rem; 
          background: rgba(255, 255, 255, 0.1); 
          border: 1px solid rgba(255, 255, 255, 0.15); 
          border-radius: 8px; 
        }
        .proc-stat-value { 
          display: block; 
          font-family: var(--font-sans, system-ui, sans-serif); 
          font-size: 1.5rem; 
          font-weight: 700; 
          color: #a67c00; 
          margin-bottom: 0.25rem; 
        }
        .proc-stat-label { 
          display: block; 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 0.75rem; 
          color: #cbd5e1; 
          line-height: 1.3; 
        }

        /* GENERAL SECTION STYLES */
        .section { padding: 5rem 0; }
        .cs-content, .cs-stack, .cs-capabilities, .cs-role { border-bottom: 1px solid rgba(0, 0, 0, 0.05); background: transparent; }
        .cs-objectives { 
          background: radial-gradient(55% 45% at 20% 25%, rgba(255, 214, 165, 0.3), transparent 65%), 
                      radial-gradient(50% 40% at 80% 30%, rgba(190, 255, 214, 0.3), transparent 65%), 
                      rgba(255, 255, 255, 0.6); 
          backdrop-filter: blur(10px); 
        }
        .cs-section-title { 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: clamp(1.6rem, 3vw, 2rem); 
          font-weight: 500; 
          color: #000000; 
          margin: 0 0 1.5rem; 
          padding-bottom: 0.75rem; 
          border-bottom: 2px solid #a67c00; 
          display: inline-block; 
          text-transform: none; 
        }
        .cs-section-title.text-center { 
          display: block; 
          border-bottom: none; 
          text-align: center; 
          margin: 0 auto 2rem; 
          max-width: fit-content; 
          border-bottom: 2px solid #a67c00; 
        }
        .cs-text { 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 1.05rem; 
          line-height: 1.75; 
          color: #0a0a0a; 
          margin-bottom: 1.25rem; 
          text-transform: none; 
        }
        .cs-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }

        /* BULLET LISTS */
        .cs-bullet-list { list-style: none; padding: 0; margin: 0; }
        .cs-bullet-list li { 
          position: relative; 
          padding-left: 1.25rem; 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 0.98rem; 
          line-height: 1.6; 
          color: #0a0a0a; 
          margin-bottom: 0.75rem; 
        }
        .cs-bullet-list li::before { 
          content: ""; 
          position: absolute; 
          left: 0; 
          top: 0.55rem; 
          width: 6px; 
          height: 6px; 
          border-radius: 50%; 
          background: #a67c00; 
        }

        /* NOTE & PROVENANCE BOXES */
        .proc-note-box { 
          margin-top: 1.5rem; 
          padding: 1.25rem; 
          background: rgba(166, 124, 0, 0.05); 
          border-left: 3px solid #a67c00; 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 0.9rem; 
          line-height: 1.6; 
          color: #0a0a0a; 
          border-radius: 0 8px 8px 0; 
        }
        .proc-provenance-box { 
          background: #ffffff; 
          padding: 2rem; 
          border-radius: 12px; 
          border: 1px solid rgba(0, 0, 0, 0.08); 
          box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.08); 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 0.95rem; 
          line-height: 1.7; 
        }

        /* INTERACTIVE DASHBOARD */
        .proc-dash-container { display: grid; grid-template-columns: 1.2fr 1fr; gap: 1.5rem; max-width: 1000px; margin: 0 auto 2rem; }
        .proc-dash-panel { 
          background: #ffffff; 
          padding: 2rem; 
          border-radius: 14px; 
          box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.08); 
          border: 1px solid rgba(0, 0, 0, 0.05); 
        }
        .proc-dash-panel h3 { 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 1.2rem; 
          font-weight: 600; 
          color: #000; 
          margin: 0 0 1.5rem; 
        }
        .proc-bar-row { margin: 1.25rem 0; }
        .proc-bar-label { 
          display: flex; 
          justify-content: space-between; 
          font-family: var(--font-sans, system-ui, sans-serif); 
          font-size: 0.85rem; 
          color: #0a0a0a; 
          margin-bottom: 0.5rem; 
        }
        .proc-bar-label b { color: #000; }
        .proc-track { height: 10px; background: #edf0f5; border-radius: 8px; overflow: hidden; }
        .proc-fill { height: 100%; border-radius: 8px; }
        .proc-fill--over { background: #d94b4b; }
        .proc-fill--under { background: #3c9b79; }
        .proc-legend { 
          font-family: var(--font-sans, system-ui, sans-serif); 
          font-size: 0.75rem; 
          color: #64748b; 
          margin-top: 1rem; 
        }

        .proc-insights-wrap { 
          max-width: 1000px; 
          margin: 0 auto; 
          background: #ffffff; 
          padding: 2rem; 
          border-radius: 14px; 
          box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.08); 
          border: 1px solid rgba(0, 0, 0, 0.05); 
        }
        .proc-insights-wrap h3 { 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 1.2rem; 
          font-weight: 600; 
          color: #000; 
          margin: 0 0 1.5rem; 
        }
        .proc-insight { 
          padding: 1rem 1.25rem; 
          background: #f1f5ff; 
          border-radius: 10px; 
          margin-bottom: 1rem; 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 0.95rem; 
          line-height: 1.6; 
          color: #172033; 
        }
        .proc-insight:last-child { margin-bottom: 0; }

        /* ARTEFACT CARDS */
        .cs-artefact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; max-width: 1000px; margin: 0 auto; }
        .cs-artefact-card { 
          display: flex; 
          flex-direction: column; 
          justify-content: space-between; 
          height: 100%;
          background: #ffffff; 
          padding: 1.5rem; 
          border: 1px solid rgba(0,0,0,0.08); 
          border-radius: 12px;
          box-shadow: 0 10px 30px -15px rgba(0,0,0,0.05);
        }
        .cs-artefact-icon { 
          width: 48px; 
          height: 48px; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          font-size: 1.5rem; 
          background: #f8fafc; 
          border-radius: 10px; 
          flex-shrink: 0; 
        }
        .cs-artefact-type { 
          display: block; 
          font-family: var(--font-sans, system-ui, sans-serif); 
          font-size: 0.7rem; 
          font-weight: 700; 
          text-transform: uppercase; 
          color: #a67c00; 
          letter-spacing: 0.1em; 
          margin-bottom: 0.25rem; 
        }
        .cs-artefact-card h4 { 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 1.1rem; 
          font-weight: 600; 
          color: #000000; 
          margin: 0 0 0.35rem; 
        }
        .cs-artefact-card p { 
          font-family: var(--font-serif, Georgia, serif); 
          font-size: 0.85rem; 
          line-height: 1.5; 
          color: #64748b; 
          margin: 0; 
        }

        /* SKILLS HEADINGS */
        .proc-skill-heading { 
          font-family: var(--font-sans, system-ui, sans-serif); 
          font-size: 0.9rem; 
          font-weight: 700; 
          text-transform: uppercase; 
          color: #64748b; 
          border-bottom: 1px solid rgba(0, 0, 0, 0.1); 
          padding-bottom: 0.5rem; 
          margin-bottom: 1rem; 
        }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .cs-hero-content { grid-template-columns: 1fr; text-align: center; gap: 3rem; }
          .cs-meta-tags { justify-content: center; }
          .cs-grid-2 { grid-template-columns: 1fr; gap: 3rem; }
          .proc-dashboard-grid { grid-template-columns: repeat(3, 1fr); }
          .proc-dash-container { grid-template-columns: 1fr; }
          .cs-artefact-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .proc-dashboard-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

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
                <p className="cs-eyebrow">Case Study · Data Analysis</p>
                <h1 className="cs-title">Procurement Records & Budget</h1>
                <p className="cs-subtitle">
                  Records-management and expenditure-analysis at Ise/Orun Local Government.
                </p>
                <div className="cs-meta-tags">
                  <span className="cs-tag">SIWES Internship</span>
                  <span className="cs-tag">Oct 2023 – Jan 2024</span>
                  <span className="cs-tag">Procurement Department</span>
                </div>
              </div>

              <div className="cs-hero-logo-box">
                <img src={iseOrunLogo} alt="Ise/Orun Local Government" />
              </div>
            </div>
          </div>
        </section>

        {/* DASHBOARD SUMMARY (Key Indicators) */}
        <section className="cs-quick-links" style={{ background: '#0a0a0a' }}>
          <div className="container">
            <div className="proc-dashboard-grid">
              {INDICATORS.map((ind, i) => (
                <div key={i} className="proc-stat-card">
                  <span className="proc-stat-value">{ind.value}</span>
                  <span className="proc-stat-label">{ind.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OVERVIEW & ROLE */}
        <section className="section cs-content">
          <div className="container cs-grid-2">
            <div>
              <h2 className="cs-section-title">Project Overview</h2>
              <p className="cs-text">
                During my industrial training in the Procurement Department, I supported the documentation of procurement records for the 2023 financial year using an existing Excel workbook template.
              </p>
              <p className="cs-text">
                Beyond my assigned administrative responsibilities, I independently explored the recorded expenditure data for my SIWES technical report. This involved preparing aggregated figures for analysis, examining budget-to-actual expenditure differences, applying statistical techniques, and communicating findings through an academic report.
              </p>
              
              <h3 style={{ marginTop: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>Assigned Responsibilities</h3>
              <ul className="cs-bullet-list">
                <li>Entered procurement information into an existing Excel workbook template.</li>
                <li>Documented project categories, budget allocations, and expenditure.</li>
                <li>Performed totals and spreadsheet calculations for verification.</li>
                <li>Supported the organisation and maintenance of procurement information.</li>
              </ul>
            </div>
            <div>
              <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>Independent Analytical Initiative</h3>
              <p className="cs-text">
                As part of preparing my SIWES technical report, I independently undertook an analysis of aggregated procurement expenditure figures.
              </p>
              <ul className="cs-bullet-list">
                <li>Computed descriptive statistics.</li>
                <li>Compared budgeted allocations with actual expenditure.</li>
                <li>Identified project categories with positive and negative variances.</li>
                <li>Explored relationships using correlation and regression.</li>
                <li>Presented analytical findings to my supervisor.</li>
              </ul>

              <div className="proc-note-box">
                <strong>Scope Clarification:</strong> The statistical analysis was undertaken independently for my academic report. It was not a formal departmental assignment. The department's primary task assigned to me was procurement data entry.
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE DASHBOARD */}
        <section className="section cs-objectives" id="dashboard">
          <div className="container">
            <h2 className="cs-section-title text-center">Budget Performance Dashboard</h2>
            <p className="cs-text text-center" style={{ maxWidth: '700px', margin: '0 auto 2rem' }}>
              RECONSTRUCTED ANALYSIS: Values derived from aggregated figures published in the SIWES report. This is not the original procurement workbook or an official departmental dashboard.
            </p>

            <div className="proc-dash-container">
              {/* Left Column: Overspending */}
              <div className="proc-dash-panel">
                <h3>Categories Exceeding Budget</h3>
                
                <div className="proc-bar-row">
                  <div className="proc-bar-label"><span>Water</span><b>+₦12.34M</b></div>
                  <div className="proc-track"><div className="proc-fill proc-fill--over" style={{ width: '100%' }}></div></div>
                </div>

                <div className="proc-bar-row">
                  <div className="proc-bar-label"><span>Office</span><b>+₦6.88M</b></div>
                  <div className="proc-track"><div className="proc-fill proc-fill--over" style={{ width: '55.7%' }}></div></div>
                </div>

                <div className="proc-bar-row">
                  <div className="proc-bar-label"><span>School</span><b>+₦3.16M</b></div>
                  <div className="proc-track"><div className="proc-fill proc-fill--over" style={{ width: '25.6%' }}></div></div>
                </div>
                <div className="proc-legend">Bars represent overspend magnitude.</div>
              </div>

              {/* Right Column: Underspending */}
              <div className="proc-dash-panel">
                <h3>Largest Underspending Categories</h3>

                <div className="proc-bar-row">
                  <div className="proc-bar-label"><span>Ecological</span><b>₦31.09M</b></div>
                  <div className="proc-track"><div className="proc-fill proc-fill--under" style={{ width: '100%' }}></div></div>
                </div>

                <div className="proc-bar-row">
                  <div className="proc-bar-label"><span>Building</span><b>₦27.14M</b></div>
                  <div className="proc-track"><div className="proc-fill proc-fill--under" style={{ width: '87.3%' }}></div></div>
                </div>

                <div className="proc-bar-row">
                  <div className="proc-bar-label"><span>Materials</span><b>₦14.57M</b></div>
                  <div className="proc-track"><div className="proc-fill proc-fill--under" style={{ width: '46.9%' }}></div></div>
                </div>
                <div className="proc-legend">Bars represent underspend magnitude.</div>
              </div>
            </div>

            {/* Insights */}
            <div className="proc-insights-wrap">
              <h3>Analytical Interpretation</h3>
              <div className="proc-insight">
                <strong>Overall position:</strong> Actual expenditure was approximately 69.08% of the total budget, producing an aggregate underspend of ₦89.55 million.
              </div>
              <div className="proc-insight">
                <strong>Category-level exceptions:</strong> Water, Office, and School exceeded their respective budgets. These deviations warrant further investigation rather than being obscured by the aggregate underspend.
              </div>
              <div className="proc-insight">
                <strong>Analytical caution:</strong> Underspending does not automatically mean savings or efficiency. Completion status, project scope, commitments, timing, and quality would need to be examined before drawing conclusions about performance.
              </div>
            </div>
          </div>
        </section>

        {/* EVIDENCE & ARTEFACTS (With Buttons) */}
        <section className="section cs-stack">
          <div className="container">
            <h2 className="cs-section-title text-center">Evidence & Artefacts</h2>
            <p className="cs-text text-center" style={{ marginBottom: '2rem' }}>Click the buttons below to view the documents</p>
            
            <div className="cs-artefact-grid">
              {ARTEFACTS.map((art, i) => (
                <div key={i} className="cs-artefact-card">
                  <div style={{ display: 'flex', gap: '1.25rem', width: '100%' }}>
                    <div className="cs-artefact-icon">{art.icon}</div>
                    <div>
                      <span className="cs-artefact-type">{art.type}</span>
                      <h4>{art.title}</h4>
                      <p>{art.desc}</p>
                    </div>
                  </div>
                  
                  {/* THE BUTTON */}
                  <a 
                    href={art.link} 
                    target={art.link.startsWith('http') || art.link.endsWith('.pdf') ? '_blank' : undefined}
                    rel={art.link.startsWith('http') || art.link.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                    className="cs-btn-primary"
                    style={{ marginTop: '1.5rem', alignSelf: 'flex-start' }}
                  >
                    {art.btnText}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DATA PROVENANCE */}
        <section className="section cs-capabilities">
          <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="cs-section-title text-center">Data Provenance & Limitations</h2>
            <div className="proc-provenance-box">
              <p>The original departmental Excel workbook is no longer available to me. The reconstructed dataset and dashboard were created using the aggregated project-category figures published in my SIWES technical report.</p>
              <ul className="cs-bullet-list" style={{ marginTop: '1rem' }}>
                <li>The dataset is not the original departmental workbook.</li>
                <li>The sample procurement extract is not the complete procurement register.</li>
                <li>Figures should be validated against original records before operational use.</li>
                <li>No claim is made that the dashboard was deployed or adopted by the Local Government.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS DEMONSTRATED */}
        <section className="section cs-role">
          <div className="container">
            <h2 className="cs-section-title text-center">Skills Demonstrated</h2>
            <div className="cs-grid-2">
              <div>
                <h3 className="proc-skill-heading">Administrative & Operational</h3>
                <ul className="cs-bullet-list">
                  <li>Records management</li>
                  <li>Spreadsheet data entry</li>
                  <li>Data accuracy and verification</li>
                </ul>
              </div>
              <div>
                <h3 className="proc-skill-heading">Business & Data Analysis</h3>
                <ul className="cs-bullet-list">
                  <li>Descriptive statistics</li>
                  <li>Budget-versus-actual analysis</li>
                  <li>Correlation and regression</li>
                  <li>Data storytelling</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="section cs-contact">
          <div className="container">
            <div className="fp-contact-card">
              <div className="fp-section-head fp-section-head--left">
                <h2>
                  Want to discuss my <span className="fp-gold">analytical process?</span>
                </h2>
                <div className="fp-rule fp-rule--left" />
              </div>
              <p className="fp-contact-sub">
                I'm happy to walk you through the Excel data entry process, the statistical analysis, or how I built the reconstructed dashboard.
              </p>
              <div className="fp-contact-actions">
                <a href="mailto:taiwobright001@gmail.com" className="fp-btn fp-btn--dark">
                  Email Me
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