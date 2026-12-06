// src/pages/Portfolio/Portfolio.tsx
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';

// ---- Assets ----
import taiwoImage from '../../assets/team/taiwo.jpg';
import logoBroadoak from '../../assets/logos/broadoak.png';
import logoIquire from '../../assets/logos/iquire.png';
import logoDl4all from '../../assets/logos/dl4all.png';
import logoSucpro from '../../assets/logos/sucpro.jpeg';
import logoFuta from '../../assets/logos/futa.png';
import logoLeadCity from '../../assets/logos/lead-city.png'; 
import logoMsme from '../../assets/logos/msme.png';
import logoVisionary from '../../assets/logos/visionary-nation.png';
import logoNysc from '../../assets/logos/nysc.png';

// =========================================================
// DATA
// =========================================================
const PROFESSIONAL_AREAS = [
  {
    title: 'Software Engineering & Development',
    href: '/portfolio/software-developer',
    icon: 'code',
    statement:
      'I design, develop, test, and troubleshoot web applications and software solutions — building responsive frontends in React and TypeScript, integrating REST APIs and AI/LLM services, working with Node.js, Supabase and FastAPI backends, and shipping production-ready products. I take products from requirements through implementation, testing and deployment, with a strong focus on clean code, maintainability and real user outcomes.',
    keywords: ['React', 'TypeScript', 'Node.js', 'Supabase', 'FastAPI', 'REST APIs', 'AI/LLM Integration', 'Full-Stack Development', 'Frontend Engineering', 'Testing & Debugging'],
  },
  {
    title: 'Business Analysis',
    href: '/portfolio/business-analyst',
    icon: 'chart',
    statement:
      'I understand business and user problems, gather and document requirements, analyse processes, and translate stakeholder needs into clear, testable, practical solutions. I produce BRDs, PRDs, user stories, acceptance criteria, business cases, process maps and wireframes — and I keep stakeholders aligned from discovery through delivery.',
    keywords: ['Requirements Gathering', 'BRD / PRD', 'User Stories', 'Acceptance Criteria', 'Business Cases', 'Process Mapping', 'Stakeholder Management', 'Wireframing', 'Data-Driven Decisions'],
  },
  {
    title: 'Admin & Operations',
    href: '/portfolio/admin-operations',
    icon: 'clipboard',
    statement:
      'I support teams and programmes with structured administration and operations — coordinating schedules, supervising tasks, tracking deliverables, documenting processes, preparing reports, and keeping communication clear across stakeholders. I build SOPs and digital workflows that reduce friction, improve accuracy and free teams to focus on delivery.',
    keywords: ['Programme Administration', 'Operations Support', 'SOPs', 'Process Documentation', 'Scheduling', 'Reporting', 'Task Monitoring', 'Vendor Coordination', 'Digital Workflows'],
  },
  {
    title: 'Product & Project Management',
    href: '/portfolio/project-support',
    icon: 'route',
    statement:
      'I support product discovery, planning, prioritisation, coordination and delivery. I help teams turn ideas into roadmaps, translate product goals into actionable backlogs, coordinate across workstreams, monitor progress, manage risks, and communicate status clearly. I have led a distributed remote team as Technical Lead on a live client platform.',
    keywords: ['Product Discovery', 'Roadmapping', 'Prioritisation', 'Agile Delivery', 'MVP Development', 'Risk Management', 'Team Coordination', 'Stakeholder Communication', 'Delivery Tracking'],
  },
];

const TOOLS = [
  { name: 'React', src: 'https://cdn.simpleicons.org/react/61DAFB' },
  { name: 'TypeScript', src: 'https://cdn.simpleicons.org/typescript/3178C6' },
  { name: 'Node.js', src: 'https://cdn.simpleicons.org/nodedotjs/5FA04E' },
  { name: 'Python', src: 'https://cdn.simpleicons.org/python/3776AB' },
  { name: 'Supabase', src: 'https://cdn.simpleicons.org/supabase/3FCF8E' },
  { name: 'FastAPI', src: 'https://cdn.simpleicons.org/fastapi/009688' },
  { name: 'JavaScript', src: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
  { name: 'Tailwind CSS', src: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
  { name: 'Vite', src: 'https://cdn.simpleicons.org/vite/646CFF' },
  { name: 'Git', src: 'https://cdn.simpleicons.org/git/F05032' },
  { name: 'R', src: 'https://cdn.simpleicons.org/r/276DC3' },
  { name: 'Figma', src: 'https://cdn.simpleicons.org/figma/F24E1E' },
  { name: 'Notion', src: 'https://cdn.simpleicons.org/notion/000000' },
  { name: 'Trello', src: 'https://cdn.simpleicons.org/trello/0052CC' },
  { name: 'Google Docs', src: 'https://cdn.simpleicons.org/googledocs/4285F4' },
  { name: 'Google Sheets', src: 'https://cdn.simpleicons.org/googlesheets/34A853' },
  { name: 'Google Slides', src: 'https://cdn.simpleicons.org/googleslides/FBBC04' },
  { name: 'Google Forms', src: 'https://cdn.simpleicons.org/googleforms/7248B9' },
  { name: 'Google Meet', src: 'https://cdn.simpleicons.org/googlemeet/00897B' },
  { name: 'Slack', src: 'https://cdn-icons-png.flaticon.com/512/3800/3800024.png' },
  { name: 'Canva', src: 'https://cdn-icons-png.flaticon.com/512/5968/5968705.png' },
  { name: 'CapCut', src: 'https://cdn-icons-png.flaticon.com/512/16601/16601041.png' },
  { name: 'MS Word', src: 'https://cdn-icons-png.flaticon.com/512/732/732226.png' },
  { name: 'PowerPoint', src: 'https://cdn-icons-png.flaticon.com/512/732/732224.png' },
];

const COMPANIES = [
  { name: 'The Broadoak Schools', logo: logoBroadoak },
  { name: 'iQuire', logo: logoIquire },
  { name: 'DL4ALL', logo: logoDl4all },
  { name: 'Sucpro Studios', logo: logoSucpro },
];

const EDUCATION = [
  { degree: 'MSc Software Engineering', school: 'Lead City University, Ibadan, Nigeria', status: 'In Progress', logo: logoLeadCity },
  { degree: 'Professional Diploma in Project Management', school: 'MSME Institute of Management & Professional Studies', status: 'Completed · 2026', logo: logoMsme },
  { degree: 'B.Tech Statistics', school: 'Federal University of Technology, Akure', status: 'Completed · Second Class Upper (4.36/5.0)', logo: logoFuta },
];

const AWARDS = [
  { title: 'Most Impactful Steward', issuer: 'The Visionary Nation', year: '2024', logo: logoVisionary },
  { title: 'Award of Excellence for Service', issuer: 'The Broadoak Schools', year: '2026', logo: logoBroadoak },
  { title: 'Award of Service', issuer: 'NITDA / Digital Literacy for All CDS / NYSC', year: '2026', logo: logoNysc },
];

const PROFESSIONAL_DEV = [
  { title: 'High Performance Teams', issuer: 'Dunin-Deshpande Innovation Centre at Queen’s University', year: '2026' },
  { title: 'Introduction to Design Thinking', issuer: 'Dunin-Deshpande Innovation Centre at Queen’s University', year: '2026' },
  { title: 'Professional Diploma in Project Management', issuer: 'MSME Institute of Management & Professional Studies', year: '2026' },
  { title: 'Accenture Skills to Succeed', issuer: 'Accenture', year: '2024' },
];

const FELLOWSHIPS = [
  'Jim Leech Mastercard Foundation Fellowship on Entrepreneurship',
  'iQuire Cohort 26B',
  'African Impact Initiative',
  'Empowering African Educators in an AI-Driven World / TrainDTrainer',
  'Imo Economic Summit',
  'Jobberman Soft Skills Training',
  'SAP professional-development courses',
];

const Icon = ({ name }: { name: string }) => {
  const common = { width: 26, height: 26, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (name) {
    case 'code': return <svg viewBox="0 0 24 24" {...common}><path d="m8 6-6 6 6 6" /><path d="m16 6 6 6-6 6" /></svg>;
    case 'route': return <svg viewBox="0 0 24 24" {...common}><circle cx="6" cy="19" r="2.5" /><circle cx="18" cy="5" r="2.5" /><path d="M8.5 19h5.5a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8H15.5" /></svg>;
    case 'chart': return <svg viewBox="0 0 24 24" {...common}><path d="M3 3v18h18" /><path d="M7 15l3-4 4 3 5-7" /></svg>;
    case 'clipboard': return <svg viewBox="0 0 24 24" {...common}><rect x="6" y="4" width="12" height="18" rx="2" /><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" /><path d="M9 10h6M9 14h6M9 18h4" /></svg>;
    default: return null;
  }
};

// =========================================================
// COMPONENT
// =========================================================
export default function Portfolio() {
  return (
    <>
      <style>{`
        /* =========================================================
           GLOBAL WIX STUDIO ANIMATIONS & SHARED STYLES
           ========================================================= */
        .pf-hub { background: #ffffff; }

        .pf-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: clamp(4.5rem, 9vw, 7rem) 1.5rem clamp(3.5rem, 7vw, 5rem);
        }
        .pf-hero-bg {
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            radial-gradient(55% 45% at 15% 20%, rgba(255, 200, 150, 0.65), transparent 62%),
            radial-gradient(50% 40% at 85% 25%, rgba(150, 200, 255, 0.6), transparent 62%),
            radial-gradient(60% 55% at 50% 100%, rgba(170, 240, 205, 0.6), transparent 62%),
            linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          background-size: 200% 200%, 200% 200%, 200% 200%, 100% 100%;
          animation: pfGradientShift 22s ease-in-out infinite alternate;
        }
        @keyframes pfGradientShift {
          0%   { background-position: 0% 0%, 100% 0%, 50% 100%, 0 0; }
          100% { background-position: 25% 20%, 75% 30%, 40% 85%, 0 0; }
        }

        .pf-hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.55;
          z-index: -1;
          pointer-events: none;
          will-change: transform;
        }
        .pf-hero-blob--1 { width: 520px; height: 520px; top: -120px; left: -160px; background: radial-gradient(circle, #ffb26b, transparent 70%); animation: pfBlob1 22s ease-in-out infinite alternate; }
        .pf-hero-blob--2 { width: 460px; height: 460px; bottom: -160px; right: -140px; background: radial-gradient(circle, #8ec5ff, transparent 70%); animation: pfBlob2 26s ease-in-out infinite alternate; }
        .pf-hero-blob--3 { width: 380px; height: 380px; top: 40%; left: 45%; background: radial-gradient(circle, #a7f3d0, transparent 70%); opacity: 0.4; animation: pfBlob3 30s ease-in-out infinite alternate; }
        @keyframes pfBlob1 { from { transform: translate(0,0) scale(1); } to { transform: translate(60px,45px) scale(1.08); } }
        @keyframes pfBlob2 { from { transform: translate(0,0) scale(1); } to { transform: translate(-55px,-55px) scale(1.06); } }
        @keyframes pfBlob3 { from { transform: translate(0,0) scale(1); } to { transform: translate(-30px,30px) scale(1.1); } }

        .pf-hero-grid {
          display: grid;
          grid-template-columns: 1fr 3fr;
          gap: 3.5rem;
          align-items: start;
          max-width: 1100px;
          margin: 0 auto;
        }
        .pf-hero-portrait {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 2rem;
          padding: 0;
        }
        .pf-hero-portrait .fp-hero-portrait-frame {
          width: 100%;
          max-width: 260px;
          aspect-ratio: 1 / 1;
        }
        .pf-hero-copy {
          min-width: 0;
          text-align: left;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .pf-hero-body {
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .pf-hero-body p {
          font-family: var(--font-serif, Georgia, serif);
          font-style: italic;
          font-size: clamp(1rem, 1.5vw, 1.12rem);
          color: #0a0a0a;
          line-height: 1.65;
          margin: 0;
          max-width: 100%;
          text-align: left;
        }
        .pf-hero-cta {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          justify-content: center;
          margin: 2rem 0 1.25rem;
        }
        .pf-hero-socials {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          justify-content: center;
        }
        .pf-hub .fp-social {
          background: #ffffff;
          border: 1px solid rgba(0, 0, 0, 0.1);
          box-shadow: 0 4px 12px -6px rgba(0, 0, 0, 0.1);
        }
        .pf-hub .fp-social:hover {
          background: #000000;
          color: #ffffff;
          border-color: #000000;
        }

        /* SHARED SECTION GRADIENTS */
        .pf-areas, .pf-tools, .pf-companies, .pf-education, .pf-awards, .pf-dev, .pf-contact {
          position: relative;
          background-size: 200% 200%, 200% 200%, 200% 200%, 100% 100%;
          animation: pfGradientShift 26s ease-in-out infinite alternate;
        }
        .pf-areas {
          background: radial-gradient(55% 45% at 20% 20%, rgba(255, 214, 165, 0.55), transparent 65%), radial-gradient(50% 40% at 80% 30%, rgba(190, 255, 214, 0.55), transparent 65%), radial-gradient(60% 55% at 50% 100%, rgba(200, 220, 255, 0.45), transparent 65%), linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
        }
        .pf-tools {
          background: radial-gradient(55% 45% at 80% 20%, rgba(178, 216, 255, 0.45), transparent 65%), radial-gradient(50% 40% at 15% 30%, rgba(255, 224, 178, 0.45), transparent 65%), linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
        }
        .pf-companies {
          background: radial-gradient(55% 45% at 20% 20%, rgba(190, 255, 214, 0.5), transparent 65%), radial-gradient(50% 40% at 80% 80%, rgba(255, 214, 165, 0.45), transparent 65%), linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
        }
        .pf-education {
          background: radial-gradient(55% 45% at 25% 20%, rgba(255, 224, 178, 0.5), transparent 65%), radial-gradient(50% 40% at 80% 40%, rgba(178, 216, 255, 0.45), transparent 65%), linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
        }
        .pf-awards {
          background: radial-gradient(55% 45% at 20% 25%, rgba(255, 214, 165, 0.5), transparent 65%), radial-gradient(50% 40% at 85% 30%, rgba(190, 255, 214, 0.45), transparent 65%), linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
        }
        .pf-dev {
          background: radial-gradient(55% 45% at 15% 30%, rgba(178, 216, 255, 0.45), transparent 65%), radial-gradient(50% 40% at 80% 20%, rgba(255, 224, 178, 0.45), transparent 65%), linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
        }
        .pf-contact {
          background: radial-gradient(55% 45% at 20% 20%, rgba(255, 224, 178, 0.5), transparent 65%), radial-gradient(50% 40% at 80% 80%, rgba(190, 216, 255, 0.5), transparent 65%), linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        }

        /* CARDS & GRIDS */
        .pf-areas-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        .pf-area-card {
          display: flex; flex-direction: column; gap: 0.9rem;
          background: rgba(255, 255, 255, 0.88); backdrop-filter: blur(6px);
          border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px;
          padding: 2rem 1.75rem; text-decoration: none; color: inherit;
          box-shadow: 0 20px 40px -22px rgba(15, 23, 42, 0.12), 0 8px 20px -12px rgba(15, 23, 42, 0.06);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .pf-area-card:hover {
          transform: translateY(-4px); border-color: rgba(166, 124, 0, 0.35);
          box-shadow: 0 30px 55px -25px rgba(15, 23, 42, 0.18), 0 12px 28px -14px rgba(15, 23, 42, 0.1);
        }
        .pf-area-card h3 { font-family: var(--font-serif, Georgia, serif); font-size: 1.2rem; font-weight: 500; color: #000000; margin: 0; line-height: 1.3; }
        .pf-area-statement { font-family: var(--font-serif, Georgia, serif); font-size: 0.92rem; line-height: 1.7; color: #0a0a0a; margin: 0; }
        .pf-area-keywords { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.15rem; }
        .pf-area-keyword { font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.02em; color: #7a5b00; background: rgba(166, 124, 0, 0.1); border: 1px solid rgba(166, 124, 0, 0.3); padding: 0.2rem 0.6rem; border-radius: 999px; }
        .pf-area-cta { margin-top: auto; padding-top: 0.85rem; font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.85rem; font-weight: 600; color: #a67c00; }

        .pf-companies-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; max-width: 1000px; margin: 0 auto; }
        .pf-company-card { display: flex; flex-direction: column; align-items: center; gap: 0.85rem; padding: 1.75rem 1rem; background: rgba(255, 255, 255, 0.88); backdrop-filter: blur(6px); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 14px; box-shadow: 0 15px 30px -20px rgba(15, 23, 42, 0.1), 0 6px 15px -10px rgba(15, 23, 42, 0.05); transition: transform 0.25s ease, border-color 0.25s ease; }
        .pf-company-card:hover { transform: translateY(-3px); border-color: rgba(166, 124, 0, 0.3); }
        .pf-company-logo { display: flex; align-items: center; justify-content: center; height: 52px; width: 100%; }
        .pf-company-logo img { max-height: 100%; max-width: 140px; object-fit: contain; }
        .pf-company-name { font-family: var(--font-serif, Georgia, serif); font-size: 0.88rem; font-weight: 600; color: #0a0a0a; text-align: center; line-height: 1.35; }

        .pf-edu-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        .pf-edu-card { display: flex; flex-direction: column; gap: 0.55rem; padding: 1.75rem; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(6px); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px; box-shadow: 0 20px 40px -22px rgba(15, 23, 42, 0.1), 0 8px 20px -12px rgba(15, 23, 42, 0.05); transition: transform 0.25s ease, border-color 0.25s ease; }
        .pf-edu-card:hover { transform: translateY(-3px); border-color: rgba(166, 124, 0, 0.3); }
        .pf-edu-logo { display: flex; align-items: center; height: 38px; margin-bottom: 0.4rem; }
        .pf-edu-logo img { max-height: 100%; max-width: 100px; object-fit: contain; }
        .pf-edu-status { display: inline-block; align-self: flex-start; font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.66rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #a67c00; background: rgba(166, 124, 0, 0.1); padding: 0.28rem 0.7rem; border-radius: 999px; }
        .pf-edu-card h3 { font-family: var(--font-serif, Georgia, serif); font-size: 1.05rem; font-weight: 500; color: #000000; margin: 0; line-height: 1.35; }
        .pf-edu-school { font-family: var(--font-serif, Georgia, serif); font-size: 0.88rem; color: #0a0a0a; line-height: 1.5; margin: 0; }

        .pf-awards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
        .pf-award-card { display: flex; align-items: flex-start; gap: 1.25rem; padding: 1.75rem; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(6px); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 14px; box-shadow: 0 15px 30px -20px rgba(15, 23, 42, 0.1), 0 6px 15px -10px rgba(15, 23, 42, 0.05); transition: transform 0.25s ease, border-color 0.25s ease; }
        .pf-award-card:hover { transform: translateY(-3px); border-color: rgba(166, 124, 0, 0.3); }
        .pf-award-logo { flex-shrink: 0; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; padding: 0.55rem; background: #ffffff; border-radius: 12px; border: 1px solid rgba(0, 0, 0, 0.06); }
        .pf-award-logo img { max-width: 100%; max-height: 100%; object-fit: contain; }
        .pf-award-content { min-width: 0; display: flex; flex-direction: column; }
        .pf-award-year { align-self: flex-start; font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.7rem; font-weight: 700; letter-spacing: 0.12em; color: #a67c00; background: rgba(166, 124, 0, 0.1); padding: 0.25rem 0.65rem; border-radius: 999px; margin-bottom: 0.55rem; }
        .pf-award-card h4 { font-family: var(--font-serif, Georgia, serif); font-size: 1.02rem; font-weight: 500; color: #000000; margin: 0 0 0.35rem; line-height: 1.35; }
        .pf-award-card p { font-family: var(--font-serif, Georgia, serif); font-size: 0.86rem; color: #0a0a0a; margin: 0; line-height: 1.5; }

        .pf-subhead { display: inline-block; font-family: var(--font-sans, system-ui, sans-serif); font-size: 0.82rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #000000; padding-bottom: 0.75rem; margin: 0 0 1.5rem; border-bottom: 2px solid #a67c00; }
        .pf-subhead:not(:first-of-type) { margin-top: 2.5rem; }
        .pf-cred-list { display: flex; flex-direction: column; gap: 0; }
        .pf-cred-item { display: flex; align-items: flex-start; gap: 1rem; padding: 1rem 0; border-bottom: 1px solid rgba(0, 0, 0, 0.08); }
        .pf-cred-item:first-child { border-top: 1px solid rgba(0, 0, 0, 0.08); }
        .pf-cred-dot { width: 8px; height: 8px; border-radius: 50%; background: #a67c00; margin-top: 0.55rem; flex-shrink: 0; }
        .pf-cred-title { font-family: var(--font-serif, Georgia, serif); font-size: 0.98rem; font-weight: 600; color: #000000; margin-bottom: 0.25rem; line-height: 1.4; }
        .pf-cred-issuer { font-family: var(--font-serif, Georgia, serif); font-size: 0.85rem; color: #64748b; line-height: 1.5; }
        .pf-fellowships-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }

        /* CONTACT */
        .pf-contact-card--centered { text-align: center; }
        .pf-contact-card--centered .fp-section-head { text-align: center; }
        .pf-contact-card--centered .fp-rule { margin: 0 auto; }
        .fp-contact-sub--centered { text-align: center; margin-left: auto; margin-right: auto; }
        .fp-contact-actions--centered { justify-content: center; }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .pf-hero-grid { grid-template-columns: 1fr; gap: 2rem; text-align: center; }
          .pf-hero-copy { text-align: center; align-items: center; }
          .pf-hero-body p { text-align: center; margin-left: auto; margin-right: auto; }
          .pf-hero-cta, .pf-hero-socials { justify-content: center; }
          .pf-areas-grid { grid-template-columns: 1fr; }
          .pf-companies-grid { grid-template-columns: repeat(2, 1fr); }
          .pf-awards-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .pf-hero { padding: 3rem 1rem 3rem; }
          .pf-edu-grid { grid-template-columns: 1fr; }
          .pf-hero-cta { flex-direction: column; width: 100%; }
          .pf-hero-cta .fp-btn { width: 100%; max-width: 320px; margin: 0 auto; }
          .pf-award-card { flex-direction: column; gap: 1rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pf-hero-bg, .pf-hero-blob, .pf-areas, .pf-tools, .pf-companies, .pf-education, .pf-awards, .pf-dev, .pf-contact { animation: none; }
          .pf-area-card, .pf-company-card, .pf-edu-card, .pf-award-card { transition: none; }
          .pf-area-card:hover, .pf-company-card:hover, .pf-edu-card:hover, .pf-award-card:hover { transform: none; }
        }
      `}</style>

      <Navigation />
      
      <main className="pf-hub">
        {/* HERO */}
        <section className="pf-hero">
          <div className="pf-hero-bg" aria-hidden="true" />
          <div className="pf-hero-blob pf-hero-blob--1" aria-hidden="true" />
          <div className="pf-hero-blob pf-hero-blob--2" aria-hidden="true" />
          <div className="pf-hero-blob pf-hero-blob--3" aria-hidden="true" />

          <div className="pf-hero-grid">
            <div className="pf-hero-portrait">
              <div className="fp-hero-portrait-frame">
                <img src={taiwoImage} alt="Taiwo Bright Ajayi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>

            <div className="pf-hero-copy">
              <div className="fp-eyebrow" style={{ marginBottom: '1rem' }}>
                <span className="fp-eyebrow-dot" style={{ display: 'inline-block', width: 8, height: 8, background: '#15803d', borderRadius: '50%', marginRight: 8 }} />
                Professional Portfolio
              </div>

              <h1 className="fp-hero-name-h1" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', margin: '0 0 1rem' }}>
                Taiwo Bright <span style={{ color: '#a67c00' }}>Ajayi</span>
              </h1>

              <p className="fp-hero-role" style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Software Developer · Product Manager · Admin &amp; Operations Support
              </p>

              <div className="pf-hero-body">
                <p>
                  I am a software developer, product manager, and operations professional with a background in Statistics and postgraduate studies in Software Engineering. My work spans software engineering, AI-powered products, product development, business analysis, programme administration, and educational technology.
                </p>
                <p>
                  I identify problems, understand user needs, design practical solutions, build digital products, and support people in using technology effectively — from requirements through delivery.
                </p>
              </div>

              <div className="pf-hero-cta">
                <a href="#areas" className="fp-btn fp-btn--dark" style={{ padding: '0.8rem 1.5rem', background: '#000', color: '#fff', borderRadius: '999px', textDecoration: 'none', fontWeight: 600 }}>
                  View Evidence <span aria-hidden="true">↓</span>
                </a>
                <a href="#contact" className="fp-btn fp-btn--light" style={{ padding: '0.8rem 1.5rem', background: '#fff', color: '#000', border: '1px solid #ccc', borderRadius: '999px', textDecoration: 'none', fontWeight: 600 }}>
                  Contact Me <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="pf-hero-socials">
                <a href="mailto:taiwobright001@gmail.com" className="fp-social" style={{ padding: '0.5rem 1rem', borderRadius: '999px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                  <span>Email</span>
                </a>
                <a href="https://www.linkedin.com/in/taiwo-bright-ajayi" target="_blank" rel="noopener noreferrer" className="fp-social" style={{ padding: '0.5rem 1rem', borderRadius: '999px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>
                  <span>LinkedIn</span>
                </a>
                <a href="https://wa.me/2348130458020" target="_blank" rel="noopener noreferrer" className="fp-social" style={{ padding: '0.5rem 1rem', borderRadius: '999px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01s-.52.07-.79.37c-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35ZM12.04 22c-1.78 0-3.52-.48-5.04-1.38l-.36-.21-3.75.98 1-3.66-.23-.38A9.86 9.86 0 0 1 2.19 12c0-5.44 4.43-9.86 9.86-9.86 2.63 0 5.1 1.03 6.96 2.89a9.8 9.8 0 0 1 2.89 6.97c-.01 5.43-4.43 9.86-9.86 9.86Zm0-21.7C5.5.3.21 5.59.21 12.07c0 2.08.54 4.11 1.58 5.9L0 24l6.17-1.62a11.7 11.7 0 0 0 5.87 1.57h.01c6.5 0 11.79-5.29 11.79-11.78 0-3.15-1.23-6.11-3.46-8.34A11.7 11.7 0 0 0 12.04.3Z" /></svg>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PROFESSIONAL AREAS */}
        <section className="section pf-areas" id="areas">
          <div className="container">
            <div className="fp-section-head">
              <h2>Professional <span style={{ color: '#a67c00' }}>Areas</span></h2>
              <div className="fp-rule" style={{ width: 60, height: 2, background: '#a67c00', margin: '0 auto 1rem' }} />
              <p className="fp-section-sub" style={{ fontStyle: 'italic', color: '#64748b' }}>Four areas I work across — each opens a dedicated evidence page with the projects, documents and proof behind it.</p>
            </div>

            <div className="pf-areas-grid">
              {PROFESSIONAL_AREAS.map((area) => (
                <Link key={area.title} to={area.href} className="pf-area-card">
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(166,124,0,0.1)', color: '#a67c00', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={area.icon} />
                  </div>
                  <h3>{area.title}</h3>
                  <p className="pf-area-statement">{area.statement}</p>
                  <div className="pf-area-keywords">
                    {area.keywords.slice(0, 5).map((k) => (
                      <span key={k} className="pf-area-keyword">{k}</span>
                    ))}
                  </div>
                  <span className="pf-area-cta">View Evidence →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* TOOLS */}
        <section className="section pf-tools">
          <div className="container">
            <div className="fp-section-head">
              <h2>Tools I <span style={{ color: '#a67c00' }}>Use</span></h2>
              <div className="fp-rule" style={{ width: 60, height: 2, background: '#a67c00', margin: '0.5rem auto' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '1.5rem', maxWidth: 1000, margin: '0 auto' }}>
              {TOOLS.map((tool) => (
                <div key={tool.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <img src={tool.src} alt={tool.name} loading="lazy" style={{ width: 32, height: 32, objectFit: 'contain' }} />
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, textAlign: 'center' }}>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPANIES */}
        <section className="section pf-companies">
          <div className="container">
            <div className="fp-section-head">
              <h2>Companies &amp; <span style={{ color: '#a67c00' }}>Collaborations</span></h2>
              <div className="fp-rule" style={{ width: 60, height: 2, background: '#a67c00', margin: '0.5rem auto' }} />
              <p className="fp-section-sub" style={{ fontStyle: 'italic', color: '#64748b' }}>Organisations I've worked with, built for, or delivered projects alongside.</p>
            </div>

            <div className="pf-companies-grid">
              {COMPANIES.map((c) => (
                <div key={c.name} className="pf-company-card">
                  <div className="pf-company-logo">
                    <img src={c.logo} alt={c.name} loading="lazy" />
                  </div>
                  <span className="pf-company-name">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section pf-education">
          <div className="container">
            <div className="fp-section-head">
              <h2><span style={{ color: '#a67c00' }}>Education</span></h2>
              <div className="fp-rule" style={{ width: 60, height: 2, background: '#a67c00', margin: '0.5rem auto' }} />
            </div>

            <div className="pf-edu-grid">
              {EDUCATION.map((e) => (
                <div key={e.degree} className="pf-edu-card">
                  {e.logo && (
                    <div className="pf-edu-logo">
                      <img src={e.logo} alt={e.school} loading="lazy" />
                    </div>
                  )}
                  <div className="pf-edu-status">{e.status}</div>
                  <h3>{e.degree}</h3>
                  <p className="pf-edu-school">{e.school}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AWARDS */}
        <section className="section pf-awards">
          <div className="container">
            <div className="fp-section-head">
              <h2><span style={{ color: '#a67c00' }}>Awards</span> &amp; Recognition</h2>
              <div className="fp-rule" style={{ width: 60, height: 2, background: '#a67c00', margin: '0.5rem auto' }} />
            </div>

            <div className="pf-awards-grid">
              {AWARDS.map((a) => (
                <div key={a.title} className="pf-award-card">
                  {a.logo && (
                    <div className="pf-award-logo">
                      <img src={a.logo} alt={a.issuer} loading="lazy" />
                    </div>
                  )}
                  <div className="pf-award-content">
                    <span className="pf-award-year">{a.year}</span>
                    <h4>{a.title}</h4>
                    <p>{a.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROFESSIONAL DEVELOPMENT & FELLOWSHIPS */}
        <section className="section pf-dev">
          <div className="container">
            <div className="fp-section-head">
              <h2>Professional Development &amp; <span style={{ color: '#a67c00' }}>Fellowships</span></h2>
              <div className="fp-rule" style={{ width: 60, height: 2, background: '#a67c00', margin: '0.5rem auto' }} />
            </div>

            <h3 className="pf-subhead">Professional Development</h3>
            <div className="pf-cred-list">
              {PROFESSIONAL_DEV.map((c) => (
                <div key={c.title} className="pf-cred-item">
                  <div className="pf-cred-dot" />
                  <div className="pf-cred-body">
                    <div className="pf-cred-title">{c.title}</div>
                    <div className="pf-cred-issuer">{c.issuer} · {c.year}</div>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="pf-subhead">Fellowships &amp; Programs</h3>
            <div className="pf-fellowships-list">
              {FELLOWSHIPS.map((f) => (
                <span key={f} style={{ padding: '0.45rem 0.9rem', borderRadius: 999, border: '1px solid rgba(166,124,0,0.2)', background: 'rgba(166,124,0,0.06)', fontSize: '0.85rem', fontWeight: 500, fontFamily: 'var(--font-serif)' }}>{f}</span>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section pf-contact" id="contact">
          <div className="container">
            <div className="fp-contact-card pf-contact-card--centered">
              <div className="fp-section-head">
                <h2>Contact <span style={{ color: '#a67c00' }}>Me</span></h2>
                <div className="fp-rule" style={{ width: 60, height: 2, background: '#a67c00', margin: '0 auto 1rem' }} />
              </div>
              <p className="fp-contact-sub fp-contact-sub--centered" style={{ marginBottom: '2rem' }}>
                Have a problem worth solving, a role you&rsquo;re hiring for, or a project to explore? Reach me on any of these.
              </p>
              <div className="fp-contact-actions fp-contact-actions--centered" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="mailto:taiwobright001@gmail.com" className="fp-btn fp-btn--dark" style={{ padding: '0.8rem 1.5rem', background: '#000', color: '#fff', borderRadius: '999px', textDecoration: 'none', fontWeight: 600 }}>
                  Email <span aria-hidden="true">→</span>
                </a>
                <a href="https://www.linkedin.com/in/taiwo-bright-ajayi" target="_blank" rel="noopener noreferrer" className="fp-btn fp-btn--light" style={{ padding: '0.8rem 1.5rem', background: '#fff', color: '#000', border: '1px solid #ccc', borderRadius: '999px', textDecoration: 'none', fontWeight: 600 }}>
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a href="https://wa.me/2348130458020" target="_blank" rel="noopener noreferrer" className="fp-btn fp-btn--light" style={{ padding: '0.8rem 1.5rem', background: '#fff', color: '#000', border: '1px solid #ccc', borderRadius: '999px', textDecoration: 'none', fontWeight: 600 }}>
                  WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}