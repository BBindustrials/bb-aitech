// src/pages/Portfolio/RoleDetail.tsx
import { useParams, Link } from 'react-router-dom';
import { getRoleBySlug } from '../../data/portfolioData';
import CaseStudyCard from '../../components/CaseStudyCard';

export default function RoleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const role = slug ? getRoleBySlug(slug) : undefined;

  if (!role) {
    return (
      <>
        <style>{`
          .role-missing { padding: 8rem 1.5rem; text-align: center; background: #ffffff; min-height: 100vh; }
          .role-missing h1 { font-family: var(--font-serif, Georgia, serif); font-size: 2.5rem; margin-bottom: 1rem; }
          .role-missing p { font-family: var(--font-serif, Georgia, serif); font-size: 1.1rem; color: #64748b; margin-bottom: 2rem; }
          .role-missing-link { display: inline-block; padding: 0.8rem 1.5rem; background: #000; color: #fff; border-radius: 999px; text-decoration: none; font-weight: 600; }
        `}</style>
        <main className="role-missing">
          <h1>Role not found</h1>
          <p>That portfolio track doesn't exist yet.</p>
          <Link to="/portfolio" className="role-missing-link">← Back to all roles</Link>
        </main>
      </>
    );
  }

  return (
    <>
      <style>{`
        /* =========================================================
           ROLE DETAIL STYLES
           ========================================================= */
        .role-detail-page {
          background:
            radial-gradient(55% 45% at 15% 20%, rgba(255, 214, 165, 0.2), transparent 62%),
            radial-gradient(50% 40% at 85% 25%, rgba(190, 216, 255, 0.2), transparent 62%),
            radial-gradient(60% 55% at 50% 100%, rgba(190, 255, 214, 0.2), transparent 62%),
            #ffffff;
          color: #0a0a0a;
          min-height: 100vh;
        }

        /* HERO */
        .role-detail-hero {
          position: relative;
          padding: clamp(4rem, 8vw, 6rem) 1.5rem clamp(3rem, 6vw, 4.5rem);
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
        }
        .role-detail-inner {
          max-width: 900px;
          margin: 0 auto;
        }
        .role-back-link {
          display: inline-block;
          font-family: var(--font-sans, system-ui, sans-serif);
          font-size: 0.85rem;
          font-weight: 600;
          color: #64748b;
          text-decoration: none;
          margin-bottom: 2rem;
          transition: color 0.2s ease;
        }
        .role-back-link:hover { color: #a67c00; }

        .role-detail-head {
          max-width: 760px;
        }
        .role-detail-icon {
          display: block;
          font-size: 2rem;
          color: #a67c00;
          font-weight: 700;
          margin-bottom: 1rem;
        }
        .role-detail-title {
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: #000000;
          margin: 0 0 0.5rem;
        }
        .role-detail-tagline {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 1.15rem;
          font-style: italic;
          color: #a67c00;
          margin: 0 0 1.5rem;
        }
        .role-detail-summary {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 1.05rem;
          line-height: 1.75;
          color: #0a0a0a;
          margin-bottom: 1.5rem;
        }

        .role-detail-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .role-detail-chip {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 0.85rem;
          font-weight: 500;
          color: #0a0a0a;
          background: rgba(166, 124, 0, 0.06);
          border: 1px solid rgba(166, 124, 0, 0.2);
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          white-space: nowrap;
        }

        /* PROJECTS SECTION */
        .role-detail-projects {
          padding: 4rem 0 6rem;
        }
        .role-detail-projects-title {
          font-family: var(--font-serif, Georgia, serif);
          font-size: clamp(1.6rem, 3vw, 2rem);
          font-weight: 500;
          color: #000000;
          margin: 0 0 2rem;
          padding-bottom: 0.75rem;
          border-bottom: 2px solid #a67c00;
          display: inline-block;
        }
        .role-detail-grid {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 900px;
        }

        /* EMPTY STATE */
        .role-detail-empty {
          padding: 3rem 1.5rem;
          text-align: center;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
          border: 1px dashed rgba(166, 124, 0, 0.3);
          border-radius: 14px;
          max-width: 900px;
        }
        .role-detail-empty p {
          font-family: var(--font-serif, Georgia, serif);
          font-size: 1.05rem;
          color: #64748b;
          margin: 0;
        }
        .role-detail-empty a {
          color: #a67c00;
          font-weight: 600;
          text-decoration: none;
        }
        .role-detail-empty a:hover {
          text-decoration: underline;
        }
      `}</style>

      <main className="role-detail-page">
        <section className="role-detail-hero">
          <div className="container role-detail-inner">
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
          <div className="container role-detail-inner">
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
    </>
  );
}