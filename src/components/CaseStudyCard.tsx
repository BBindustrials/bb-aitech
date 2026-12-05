// src/components/CaseStudyCard.tsx
import { Link } from 'react-router-dom';
import type { PortfolioProject, EvidenceType } from '../types/portfolio';
import './CaseStudyCard.css';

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
              Visit Live Site ↗
            </a>
          )}
          
          {project.id === 'justcbt-ai' ? (
            <Link to="/portfolio/software-developer/justcbt-ai" className="cs-btn-secondary">
              Read Case Study →
            </Link>
          ) : (
            <span className="cs-btn-disabled">Case Study Coming Soon</span>
          )}
        </div>
      </div>
    </article>
  );
}