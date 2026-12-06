// src/components/CaseStudyCard.tsx
import { Link } from 'react-router-dom';
import type { PortfolioProject } from '../types/portfolio';

const STATUS_CLASS: Record<PortfolioProject['status'], string> = {
  live: 'cs-status--live',
  client: 'cs-status--client',
  concept: 'cs-status--concept',
  internal: 'cs-status--internal',
};

interface CaseStudyCardProps {
  project: PortfolioProject;
}

export default function CaseStudyCard({ project }: CaseStudyCardProps) {
  const images = project.images ?? [];
  const mainImage = images[0];
  
  const liveEvidence = project.evidence.find(e => e.type === 'live');

  return (
    <>
      <style>{`
        /* =========================================================
           CASE STUDY CARD STYLES
           ========================================================= */
        .cs-card {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          background: #ffffff;
          border: 1px solid rgba(0, 0, 0, 0.06);
          border-radius: 16px;
          padding: 2rem 1.85rem;
          box-shadow: 0 20px 40px -22px rgba(15, 23, 42, 0.12), 0 8px 20px -12px rgba(15, 23, 42, 0.06);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .cs-card:hover {
          transform: translateY(-4px);
          border-color: rgba(166, 124, 0, 0.35);
          box-shadow: 0 30px 55px -25px rgba(15, 23, 42, 0.18), 0 12px 28px -14px rgba(15, 23, 42, 0.1);
        }

        /* Head */
        .cs-head { display: flex; flex-direction: column; gap: 0.5rem; }
        .cs-meta { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; }
        .cs-num {
          font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase; color: #0a0a0a;
        }
        .cs-status {
          font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.68rem; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase; padding: 0.3rem 0.75rem;
          border-radius: 999px; color: #ffffff;
        }
        .cs-status--live     { background: #15803d; }
        .cs-status--client   { background: #1d4ed8; }
        .cs-status--concept  { background: #a67c00; }
        .cs-status--internal { background: #64748b; }

        .cs-title {
          font-family: var(--font-serif, Georgia, serif); font-size: clamp(1.4rem, 2.4vw, 1.75rem);
          font-weight: 400; letter-spacing: -0.02em; line-height: 1.15; color: #000000; margin: 0;
        }
        .cs-tagline {
          font-family: var(--font-serif, Georgia, serif); font-style: italic; font-size: 1rem;
          font-weight: 500; color: #a67c00; margin: 0;
        }

        /* Summary */
        .cs-summary {
          font-family: var(--font-serif, Georgia, serif); font-size: 0.98rem;
          line-height: 1.7; color: #0a0a0a; margin: 0;
        }

        /* Chip groups */
        .cs-chip-group { display: flex; flex-direction: column; gap: 0.55rem; }
        .cs-chip-label {
          display: block; font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.68rem;
          font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #0a0a0a;
        }
        .cs-chip-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .cs-chip {
          font-family: var(--font-serif, Georgia, serif); font-size: 0.78rem; font-weight: 500;
          color: #0a0a0a; background: rgba(255, 255, 255, 0.85); border: 1px solid rgba(166, 124, 0, 0.25);
          padding: 0.35rem 0.75rem; border-radius: 999px; white-space: nowrap;
        }
        .cs-chip--tech {
          background: rgba(166, 124, 0, 0.1); border-color: rgba(166, 124, 0, 0.4);
          color: #7a5b00; font-weight: 600;
        }

        /* --- HORIZONTAL LAYOUT OVERRIDES --- */
        .cs-card--horizontal {
          display: flex; flex-direction: row; align-items: stretch; gap: 0;
          padding: 0; overflow: hidden; background: #ffffff; border-radius: 16px;
          border: 1px solid rgba(0, 0, 0, 0.08); box-shadow: 0 10px 30px -15px rgba(15, 23, 42, 0.08);
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .cs-card--horizontal:hover { transform: translateY(-3px); border-color: rgba(166, 124, 0, 0.4); }

        .cs-card-image-wrap {
          flex: 0 0 40%; background: #f8fafc; border-right: 1px solid rgba(0, 0, 0, 0.05); overflow: hidden;
        }
        .cs-card-image-wrap img {
          width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block;
        }
        .cs-card-content { flex: 1; padding: 2rem; display: flex; flex-direction: column; }

        /* --- BUTTON STYLES --- */
        .cs-actions { display: flex; gap: 0.75rem; margin-top: auto; padding-top: 1.5rem; flex-wrap: wrap; }
        
        .cs-btn-primary, .cs-btn-secondary {
          display: inline-flex; align-items: center; justify-content: center; padding: 0.65rem 1.25rem;
          font-family: var(--font-sans, system-ui, sans-serif); font-weight: 600; font-size: 0.9rem;
          border-radius: 8px; text-decoration: none; transition: all 0.2s ease;
        }
        .cs-btn-primary {
          background: #000000; color: #ffffff; border: 2px solid #000000;
        }
        .cs-btn-primary:hover { background: #a67c00; border-color: #a67c00; }

        .cs-btn-secondary {
          background: #ffffff; color: #0a0a0a; border: 2px solid rgba(0, 0, 0, 0.15);
        }
        .cs-btn-secondary:hover { border-color: #a67c00; color: #a67c00; }

        .cs-btn-disabled {
          display: inline-flex; align-items: center; padding: 0.65rem 1.25rem;
          background: #f1f5f9; color: #94a3b8; font-family: var(--font-sans, system-ui, sans-serif);
          font-weight: 600; font-size: 0.9rem; border-radius: 8px; border: 2px solid transparent;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .cs-card--horizontal { flex-direction: column; }
          .cs-card-image-wrap { flex: 0 0 200px; border-right: none; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        }
        @media (prefers-reduced-motion: reduce) {
          .cs-card, .cs-btn-primary, .cs-btn-secondary { transition: none; }
          .cs-card:hover { transform: none; }
        }
      `}</style>

      <article className="cs-card cs-card--horizontal">
        {/* Left Side: Image */}
        {mainImage && (
          <div className="cs-card-image-wrap">
            <img src={mainImage.src} alt={mainImage.alt} loading="lazy" />
          </div>
        )}

        {/* Right Side: Content */}
        <div className="cs-card-content">
          <header className="cs-head">
            <div className="cs-meta">
              <span className="cs-num">{project.number}</span>
              <span className={`cs-status ${STATUS_CLASS[project.status]}`}>
                {project.statusLabel}
              </span>
            </div>
            <h3 className="cs-title">{project.title}</h3>
            <p className="cs-tagline">{project.tagline}</p>
          </header>

          <p className="cs-summary">{project.summary}</p>

          <div className="cs-chip-group">
            <span className="cs-chip-label">Built with</span>
            <div className="cs-chip-list">
              {project.stack.map((tech) => (
                <span key={tech} className="cs-chip cs-chip--tech">{tech}</span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="cs-actions">
            {liveEvidence && (
              <a 
                href={liveEvidence.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cs-btn-primary"
              >
                Visit Live Site
              </a>
            )}
            
            {project.id === 'justcbt-ai' ? (
              <Link to="/portfolio/software-developer/justcbt-ai" className="cs-btn-secondary">
                Read Case Study
              </Link>
            ) : (
              <span className="cs-btn-disabled">Case Study Coming Soon</span>
            )}
          </div>
        </div>
      </article>
    </>
  );
}