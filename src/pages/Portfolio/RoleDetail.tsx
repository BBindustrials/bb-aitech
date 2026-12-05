// src/pages/Portfolio/RoleDetail.tsx
import { useParams, Link } from 'react-router-dom';
import { getRoleBySlug } from '../../data/portfolioData';
import CaseStudyCard from '../../components/CaseStudyCard';
import './RoleDetail.css';

export default function RoleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const role = slug ? getRoleBySlug(slug) : undefined;

  if (!role) {
    return (
      <main className="role-detail role-detail--missing">
        <div className="container">
          <h1>Role not found</h1>
          <p>That portfolio track doesn't exist yet.</p>
          <Link to="/portfolio" className="role-back-link">← Back to all roles</Link>
        </div>
      </main>
    );
  }

  return (
    <main
      className="role-detail"
      style={{ '--role-accent': role.accent } as React.CSSProperties}
    >
      <section className="role-detail-hero">
        <div className="container">
          <Link to="/portfolio" className="role-back-link">← All roles</Link>
          <div className="role-detail-head">
            <span className="role-detail-icon" aria-hidden="true">{role.icon}</span>
            <h1 className="role-detail-title">{role.title}</h1>
            <p className="role-detail-tagline">{role.tagline}</p>
            <p className="role-detail-summary">{role.summary}</p>
            <div className="role-detail-skills">
              {role.skills.map((s) => (
                <span key={s} className="role-detail-chip">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="role-detail-projects">
        <div className="container">
          {role.projects.length > 0 ? (
            <>
              <h2 className="role-detail-projects-title">Evidence & Work Samples</h2>
              <div className="role-detail-grid">
                {role.projects.map((project) => (
                  <CaseStudyCard key={project.id} project={project} />
                ))}
              </div>
            </>
          ) : (
            <div className="role-detail-empty">
              <p>
                Evidence for this track is being assembled. Check back soon, or{' '}
                <Link to="/contact">get in touch</Link> for a direct walkthrough.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}