// src/pages/Portfolio/JustCbtCaseStudy.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import './JustCbtCaseStudy.css';

// Import screenshots for the hero
import justCbtHome from '../../assets/projects/justcbt/home.png';
import justCbtResult from '../../assets/projects/justcbt/result.png';
// If you decide to use the screenshot method instead of the SVG below, uncomment this:
import archDiagram from '../../assets/projects/justcbt/architecture.jpeg';

// --- TECH STACK (Exactly 8 Items) ---
const TECH_STACK = [
  { name: 'React', purpose: 'Frontend application', slug: 'react', color: '61DAFB' },
  { name: 'TypeScript', purpose: 'Static typing', slug: 'typescript', color: '3178C6' },
  { name: 'Tailwind CSS', purpose: 'Styling & UI', slug: 'tailwindcss', color: '06B6D4' }, // 👈 Added to make 8
  { name: 'Supabase', purpose: 'Backend & DB', slug: 'supabase', color: '3FCF8E' },
  { name: 'OpenRouter', purpose: 'AI integration layer', slug: 'openrouter', color: '6366F1' },
  { name: 'Gemini', purpose: 'AI capabilities', slug: 'googlegemini', color: '8E75B2' },
  { name: 'OpenAI', purpose: 'AI capabilities', slug: 'openai', color: '000000' }, // 👈 Fixed slug
  { name: 'Vercel', purpose: 'Deployment & hosting', slug: 'vercel', color: '000000' },
];

const OBJECTIVES = [
  'Provide a digital environment for conducting and practising examinations.',
  'Support both objective and theory-based assessment.',
  'Reduce manual effort in examination marking where automated assessment is appropriate.',
  'Explore AI-assisted evaluation of theory responses.',
  'Provide learners with useful feedback about their examination performance.',
  'Establish a foundation for future learning-gap analysis and improvement recommendations.',
];

const CAPABILITIES = [
  {
    title: 'Digital Examination',
    items: [
      'Online examination experience',
      'Objective question assessment',
      'Theory-based examination workflows',
    ],
  },
  {
    title: 'AI-Assisted Assessment',
    items: [
      'AI-assisted evaluation of theory responses',
      'Exploration of lecturer-style marking',
      'Feedback intended to help learners understand assessment outcomes',
    ],
  },
  {
    title: 'Learning Feedback',
    items: [
      'Presentation of examination results',
      'Feedback on learner responses',
      'A foundation for identifying areas where learners may need further practice',
    ],
  },
];

const CHALLENGES = [
  { title: 'Reliable Workflows', desc: 'Designing reliable examination workflows that handle high concurrency.' },
  { title: 'External AI Services', desc: 'Integrating and managing the latency of external AI services.' },
  { title: 'Model Limitations', desc: 'Managing the limitations and hallucinations of model-generated evaluations.' },
  { title: 'Useful Feedback', desc: 'Ensuring that AI feedback is useful, understandable, and accurate.' },
  { title: 'Usability', desc: 'Balancing product functionality with a clean, distraction-free user experience.' },
  { title: 'Data Security', desc: 'Considering security and responsible handling of sensitive learner information.' },
];

export default function JustCbtCaseStudy() {
  return (
    <>
      <Navigation />
      <main className="cs-page">
        {/* HERO */}
        <section className="cs-hero">
          <div className="cs-hero-bg" aria-hidden="true" />
          <div className="container cs-hero-inner">
            <Link to="/portfolio/software-developer" className="cs-back-link">
              ← Back to Software Engineering
            </Link>

            <div className="cs-hero-content">
              <div className="cs-hero-text">
                <p className="cs-eyebrow">Case Study · AI EdTech</p>
                <h1 className="cs-title">JustCBT AI</h1>
                <p className="cs-subtitle">
                  AI-Powered Examination and Assessment Platform
                </p>
                <div className="cs-meta-tags">
                  <span className="cs-tag">MVP / Product Development</span>
                  <span className="cs-tag">Founder & Primary Developer</span>
                </div>
                <div className="cs-hero-actions">
                  <a
                    href="https://justcbtai.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs-live-btn"
                  >
                    Visit Live Product ↗
                  </a>
                </div>
              </div>

              <div className="cs-hero-images">
                <img src={justCbtHome} alt="JustCBT AI Home" className="cs-hero-img cs-hero-img--main" />
                <img src={justCbtResult} alt="JustCBT AI Results" className="cs-hero-img cs-hero-img--floating" />
              </div>
            </div>
          </div>
        </section>

        {/* QUICK LINKS (Code & Docs) */}
        <section className="cs-quick-links">
          <div className="container">
            <div className="cs-links-grid">
              <a href="https://github.com/BBindustrials/" target="_blank" rel="noopener noreferrer" className="cs-link-card">
                <span className="cs-link-icon">{"</>"}</span>
                <div>
                  <h4>View Source Code</h4>
                  <p>Explore the React & TypeScript implementation on GitHub.</p>
                </div>
              </a>
              <a href="https://docs.google.com/document/d/1CzpWOuV2AUmysLnJGixDnKcFMnqeQsGA0m62U-fNxnY/edit" target="_blank" rel="noopener noreferrer" className="cs-link-card">
                <span className="cs-link-icon">📄</span>
                <div>
                  <h4>Product Requirements Document</h4>
                  <p>Read the PRD defining features, user flows, and system requirements.</p>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* OVERVIEW & PROBLEM */}
        <section className="section cs-content">
          <div className="container cs-grid-2">
            <div>
              <h2 className="cs-section-title">Project Overview</h2>
              <p className="cs-text">
                JustCBT AI is an educational assessment platform designed to help
                schools and learners conduct and practise examinations through a
                digital environment.
              </p>
              <p className="cs-text">
                The platform supports objective and theory-based examinations,
                with AI-powered capabilities intended to improve the assessment
                process and provide more meaningful feedback to learners.
              </p>
              <p className="cs-text">
                The product was developed to address challenges associated with
                traditional examination administration, manual assessment and
                limited feedback on students' performance.
              </p>
            </div>
            <div>
              <h2 className="cs-section-title">The Problem</h2>
              <ul className="cs-bullet-list">
                <li>Preparing and administering examinations can require considerable manual effort.</li>
                <li>Marking theory-based answers can be time-consuming.</li>
                <li>Students may receive scores without sufficiently detailed feedback about their mistakes.</li>
                <li>Teachers may find it difficult to identify specific learning gaps from examination results alone.</li>
                <li>Digital examination tools do not always provide the assessment and feedback capabilities educators need.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* OBJECTIVES */}
        <section className="section cs-objectives">
          <div className="container">
            <h2 className="cs-section-title text-center">Project Objectives</h2>
            <div className="cs-objectives-grid">
              {OBJECTIVES.map((obj, i) => (
                <div key={i} className="cs-objective-card">
                  <span className="cs-obj-num">0{i + 1}</span>
                  <p>{obj}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECH STACK (8 Items, 4x2 Grid) */}
        <section className="section cs-stack">
          <div className="container">
            <h2 className="cs-section-title text-center">Technology Stack</h2>
            <div className="cs-stack-grid">
              {TECH_STACK.map((tech) => (
                <div key={tech.name} className="cs-stack-card">
                  <div className="cs-stack-logo">
                    <img 
                      src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`} 
                      alt={tech.name} 
                      loading="lazy" 
                    />
                  </div>
                  <h3>{tech.name}</h3>
                  <p>{tech.purpose}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ARCHITECTURE (Hand-coded SVG for perfect Mermaid-style precision) */}
        <section className="section cs-architecture">
          <div className="container">
            <h2 className="cs-section-title text-center">System Architecture</h2>
            <p className="cs-text text-center" style={{ maxWidth: '700px', margin: '0 auto 3rem' }}>
              A simplified conceptual view of the application architecture. It
              separates the user-facing application, application data services,
              and AI integration responsibilities.
            </p>

            <div className="cs-arch-wrapper">


              {/* OPTION 2: If you take a screenshot of the Markdown in GitHub, uncomment this and delete the SVG above */}
              <img src={archDiagram} alt="System Architecture" style={{ width: '100%', maxWidth: '800px', display: 'block', margin: '0 auto' }} />
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="section cs-capabilities">
          <div className="container">
            <h2 className="cs-section-title text-center">Core Product Capabilities</h2>
            <div className="cs-cap-grid">
              {CAPABILITIES.map((cap) => (
                <div key={cap.title} className="cs-cap-card">
                  <h3>{cap.title}</h3>
                  <ul className="cs-bullet-list">
                    {cap.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHALLENGES & LESSONS */}
        <section className="section cs-challenges">
          <div className="container">
            <h2 className="cs-section-title text-center">Engineering Challenges</h2>
            <p className="cs-text text-center" style={{ maxWidth: '700px', margin: '0 auto 3rem' }}>
              Developing an AI-enabled examination platform involves more than
              building an interface and connecting an AI API.
            </p>
            <div className="cs-challenge-grid">
              {CHALLENGES.map((c, i) => (
                <div key={i} className="cs-challenge-card">
                  <div className="cs-challenge-icon">⚙️</div>
                  <div>
                    <h4>{c.title}</h4>
                    <p>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ROLE & CONTRIBUTION */}
        <section className="section cs-role">
          <div className="container">
            <h2 className="cs-section-title text-center">My Role & Contribution</h2>
            <p className="cs-text text-center" style={{ maxWidth: '700px', margin: '0 auto 2rem' }}>
              I am the founder and primary technical contributor to JustCBT AI.
              This case study describes my direct technical and product contributions.
            </p>
            <div className="cs-role-grid">
              <div className="cs-role-item">Developed the web application using React and TypeScript</div>
              <div className="cs-role-item">Implemented the frontend examination experience</div>
              <div className="cs-role-item">Integrated Supabase into the application</div>
              <div className="cs-role-item">Integrated AI services through OpenRouter</div>
              <div className="cs-role-item">Worked with Gemini and OpenAI models</div>
              <div className="cs-role-item">Developed AI-assisted assessment capabilities</div>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="section cs-contact">
          <div className="container">
            <div className="fp-contact-card">
              <div className="fp-section-head fp-section-head--left">
                <h2>
                  Want to see the code or <span className="fp-gold">discuss the architecture?</span>
                </h2>
                <div className="fp-rule fp-rule--left" />
              </div>
              <p className="fp-contact-sub">
                I'm happy to walk you through the technical implementation, database design, or the AI integration layer in more detail.
              </p>
              <div className="fp-contact-actions">
                <a href="mailto:taiwobright001@gmail.com" className="fp-btn fp-btn--dark">
                  Email Me
                </a>
                <Link to="/portfolio/software-developer" className="fp-btn fp-btn--light">
                  ← Back to Software Portfolio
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