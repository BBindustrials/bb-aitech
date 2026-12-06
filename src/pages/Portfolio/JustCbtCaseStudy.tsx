// src/pages/Portfolio/JustCbtCaseStudy.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';

// Import screenshots for the hero
import justCbtHome from '../../assets/projects/justcbt/home.png';
import justCbtResult from '../../assets/projects/justcbt/result.png';
// Architecture Diagram Image
import archDiagram from '../../assets/projects/justcbt/architecture.jpeg';

// --- TECH STACK ---
const TECH_STACK = [
  { name: 'React', purpose: 'Frontend application', slug: 'react', color: '61DAFB' },
  { name: 'TypeScript', purpose: 'Static typing', slug: 'typescript', color: '3178C6' },
  { name: 'Tailwind CSS', purpose: 'Styling & UI', slug: 'tailwindcss', color: '06B6D4' },
  { name: 'Supabase', purpose: 'Backend & DB', slug: 'supabase', color: '3FCF8E' },
  { name: 'OpenRouter', purpose: 'AI integration layer', slug: 'openrouter', color: '6366F1' },
  { name: 'Gemini', purpose: 'AI capabilities', slug: 'googlegemini', color: '8E75B2' },
  { name: 'OpenAI', purpose: 'AI capabilities', slug: 'openai', color: '000000' },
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
      <style>{`
        /* =========================================================
           JUSTCBT CASE STUDY STYLES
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
          display: inline-block; font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 0.85rem; font-weight: 600; color: #64748b; text-decoration: none;
          margin-bottom: 2rem; transition: color 0.2s ease;
        }
        .cs-back-link:hover { color: #a67c00; }

        .cs-hero-content {
          display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;
        }
        .cs-eyebrow {
          font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.78rem;
          font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase;
          color: #a67c00; margin-bottom: 1rem;
        }
        .cs-title {
          font-family: var(--font-serif, Georgia, serif); font-size: clamp(2.5rem, 5vw, 3.5rem);
          font-weight: 500; line-height: 1.1; letter-spacing: -0.02em; color: #000000; margin: 0 0 0.5rem;
        }
        .cs-subtitle {
          font-family: var(--font-serif, Georgia, serif); font-size: 1.15rem;
          font-style: italic; color: #64748b; margin: 0 0 1.5rem;
        }
        .cs-meta-tags { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem; }
        .cs-tag {
          font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.72rem; font-weight: 600;
          padding: 0.35rem 0.85rem; border-radius: 999px; background: rgba(166, 124, 0, 0.1);
          color: #a67c00; border: 1px solid rgba(166, 124, 0, 0.25);
        }
        .cs-live-btn {
          display: inline-flex; align-items: center; padding: 0.85rem 1.5rem;
          background: #000000; color: #ffffff; font-family: var(--font-sans, system-ui, sans-serif);
          font-weight: 600; font-size: 0.95rem; border-radius: 999px; text-decoration: none;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .cs-live-btn:hover { background: #a67c00; transform: translateY(-2px); }

        .cs-hero-images { position: relative; }
        .cs-hero-img {
          border-radius: 12px; box-shadow: 0 30px 60px -20px rgba(15, 23, 42, 0.25);
          border: 1px solid rgba(0, 0, 0, 0.06);
        }
        .cs-hero-img--main { width: 100%; height: auto; display: block; }
        .cs-hero-img--floating {
          position: absolute; bottom: -30px; left: -40px; width: 60%;
          border-radius: 8px; box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.3);
          border: 1px solid rgba(0, 0, 0, 0.08);
        }

        /* QUICK LINKS */
        .cs-quick-links { background: #000000; padding: 1.5rem 0; }
        .cs-links-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; max-width: 1100px; margin: 0 auto; }
        .cs-link-card {
          display: flex; align-items: center; gap: 1rem; padding: 1rem 1.5rem;
          background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 8px; text-decoration: none; color: #ffffff; transition: all 0.2s ease;
        }
        .cs-link-card:hover { background: rgba(166, 124, 0, 0.2); border-color: #a67c00; transform: translateY(-2px); }
        .cs-link-icon { font-size: 1.5rem; color: #a67c00; font-weight: bold; font-family: var(--font-sans, system-ui, sans-serif); }
        .cs-link-card h4 { font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.95rem; font-weight: 600; margin: 0 0 0.25rem; }
        .cs-link-card p { font-family: var(--font-serif, Georgia, serif); font-size: 0.85rem; color: #cbd5e1; margin: 0; }

        /* GENERAL SECTION STYLES */
        .section { padding: 5rem 0; }
        .cs-content, .cs-stack, .cs-capabilities, .cs-role, .cs-challenges { border-bottom: 1px solid rgba(0, 0, 0, 0.05); background: transparent; }
        .cs-objectives, .cs-architecture {
          background: radial-gradient(55% 45% at 20% 25%, rgba(255, 214, 165, 0.3), transparent 65%), radial-gradient(50% 40% at 80% 30%, rgba(190, 255, 214, 0.3), transparent 65%), rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
        }
        .cs-section-title {
          font-family: var(--font-serif, Georgia, serif); font-size: clamp(1.6rem, 3vw, 2rem);
          font-weight: 500; color: #000000; margin: 0 0 1.5rem; padding-bottom: 0.75rem;
          border-bottom: 2px solid #a67c00; display: inline-block; text-transform: none;
        }
        .cs-section-title.text-center {
          display: block; border-bottom: none; text-align: center; margin: 0 auto 2rem; max-width: fit-content; border-bottom: 2px solid #a67c00;
        }
        .cs-text { font-family: var(--font-serif, Georgia, serif); font-size: 1.05rem; line-height: 1.75; color: #0a0a0a; margin-bottom: 1.25rem; text-transform: none; }
        .cs-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }

        /* BULLET LISTS */
        .cs-bullet-list { list-style: none; padding: 0; margin: 0; }
        .cs-bullet-list li {
          position: relative; padding-left: 1.25rem; font-family: var(--font-serif, Georgia, serif);
          font-size: 0.98rem; line-height: 1.6; color: #0a0a0a; margin-bottom: 0.75rem;
        }
        .cs-bullet-list li::before {
          content: ""; position: absolute; left: 0; top: 0.55rem; width: 6px; height: 6px; border-radius: 50%; background: #a67c00;
        }

        /* OBJECTIVES & TECH STACK */
        .cs-objectives-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; max-width: 1000px; margin: 0 auto; }
        .cs-objective-card { background: #ffffff; padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(0, 0, 0, 0.06); box-shadow: 0 10px 30px -15px rgba(15, 23, 42, 0.1); }
        .cs-obj-num { display: inline-block; font-family: var(--font-serif, Georgia, serif); font-size: 1.2rem; font-weight: 600; color: #a67c00; margin-bottom: 0.5rem; }
        .cs-objective-card p { font-family: var(--font-serif, Georgia, serif); font-size: 0.95rem; line-height: 1.6; color: #0a0a0a; margin: 0; }

        .cs-stack-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; max-width: 1000px; margin: 0 auto; }
        .cs-stack-card { background: #ffffff; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 12px; padding: 1.5rem 1rem; text-align: center; box-shadow: 0 8px 20px -10px rgba(0, 0, 0, 0.05); display: flex; flex-direction: column; align-items: center; }
        .cs-stack-logo { width: 32px; height: 32px; margin-bottom: 0.75rem; display: flex; align-items: center; justify-content: center; }
        .cs-stack-logo img { width: 100%; height: 100%; object-fit: contain; }
        .cs-stack-card h3 { font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.9rem; font-weight: 700; color: #000000; margin: 0 0 0.25rem; }
        .cs-stack-card p { font-family: var(--font-serif, Georgia, serif); font-size: 0.8rem; color: #64748b; margin: 0; line-height: 1.4; }

        /* ARCHITECTURE */
        .cs-arch-wrapper {
          background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(12px); border: 1px solid rgba(166, 124, 0, 0.2);
          border-radius: 20px; padding: 3rem 2rem; max-width: 900px; margin: 0 auto; overflow-x: auto;
        }

        /* CAPABILITIES */
        .cs-cap-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .cs-cap-card { background: #ffffff; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 12px; padding: 2rem; box-shadow: 0 15px 30px -20px rgba(15, 23, 42, 0.1); }
        .cs-cap-card h3 { font-family: var(--font-serif, Georgia, serif); font-size: 1.2rem; font-weight: 600; color: #000000; margin: 0 0 1rem; padding-bottom: 0.5rem; border-bottom: 1px solid rgba(166, 124, 0, 0.3); }

        /* CHALLENGES */
        .cs-challenge-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; max-width: 900px; margin: 0 auto; }
        .cs-challenge-card { display: flex; gap: 1rem; background: #ffffff; padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(0, 0, 0, 0.06); box-shadow: 0 5px 15px -10px rgba(0, 0, 0, 0.05); }
        .cs-challenge-icon { font-size: 1.5rem; flex-shrink: 0; }
        .cs-challenge-card h4 { font-family: var(--font-sans, system-ui, sans-serif); font-size: 1rem; font-weight: 600; color: #000000; margin: 0 0 0.35rem; }
        .cs-challenge-card p { font-family: var(--font-serif, Georgia, serif); font-size: 0.9rem; line-height: 1.5; color: #64748b; margin: 0; }

        /* ROLE GRID */
        .cs-role-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; max-width: 900px; margin: 0 auto; }
        .cs-role-item { background: #ffffff; padding: 1rem 1.5rem; border-radius: 12px; border: 1px solid rgba(0, 0, 0, 0.08); font-family: var(--font-serif, Georgia, serif); font-size: 0.95rem; color: #0a0a0a; display: flex; align-items: center; box-shadow: 0 4px 10px -5px rgba(0, 0, 0, 0.05); text-transform: none; }
        .cs-role-item::before { content: "✓"; color: #a67c00; font-weight: bold; margin-right: 0.75rem; }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .cs-hero-content { grid-template-columns: 1fr; text-align: center; gap: 3rem; }
          .cs-meta-tags { justify-content: center; }
          .cs-hero-images { max-width: 600px; margin: 0 auto; }
          .cs-grid-2 { grid-template-columns: 1fr; gap: 3rem; }
          .cs-links-grid { grid-template-columns: 1fr; }
          .cs-objectives-grid { grid-template-columns: repeat(2, 1fr); }
          .cs-stack-grid { grid-template-columns: repeat(3, 1fr); }
          .cs-cap-grid { grid-template-columns: 1fr; }
          .cs-role-grid { grid-template-columns: 1fr; }
          .cs-challenge-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .cs-hero-img--floating { left: -10px; bottom: -20px; }
          .cs-objectives-grid { grid-template-columns: 1fr; }
          .cs-stack-grid { grid-template-columns: repeat(2, 1fr); }
          .cs-arch-wrapper { padding: 2rem 1rem; }
        }
      `}</style>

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

        {/* QUICK LINKS */}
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

        {/* TECH STACK */}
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

        {/* ARCHITECTURE */}
        <section className="section cs-architecture">
          <div className="container">
            <h2 className="cs-section-title text-center">System Architecture</h2>
            <p className="cs-text text-center" style={{ maxWidth: '700px', margin: '0 auto 3rem' }}>
              A simplified conceptual view of the application architecture. It
              separates the user-facing application, application data services,
              and AI integration responsibilities.
            </p>

            <div className="cs-arch-wrapper">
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

        {/* CHALLENGES */}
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