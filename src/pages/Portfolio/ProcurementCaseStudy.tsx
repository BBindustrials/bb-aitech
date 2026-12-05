// src/pages/Portfolio/ProcurementCaseStudy.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import './ProcurementCaseStudy.css';

import iseOrunLogo from '../../assets/logos/nysc.png'; 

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
    link: '#dashboard', // Scrolls to the section on this page
    btnText: 'View Dashboard'
  },
];

export default function ProcurementCaseStudy() {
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
                <div key={i} className="cs-artefact-card" style={{ cursor: 'default', flexDirection: 'column' }}>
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