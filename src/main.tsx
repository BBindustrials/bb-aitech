import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// =========================================================
// GLOBAL STYLES
// =========================================================
import './styles/globals.css';

// =========================================================
// COMPONENT STYLES
// Imported here so Vite always includes them — even if
// tree-shaking would otherwise drop them from the build.
// =========================================================

// Layout
import './components/layout/Navigation.css';
import './components/layout/Footer.css';

// Home
import './components/home/Hero.css';
import './components/home/ProductsOverview.css';
import './components/home/ServicesOverview.css';
import './components/home/CTASection.css';

// Public pages
import './pages/public/About.css';
import './pages/public/Solutions.css';
import './pages/public/Services.css';
import './pages/public/Industries.css';
import './pages/public/Training.css';
import './pages/public/Blog.css';
import './pages/public/Contact.css';
import './pages/public/RequestDemo.css';
import './pages/public/TaiwoBrightAjayi.css';
import './pages/public/FounderPortfolio.css';

// =========================================================
// PORTFOLIO PAGE STYLES (NEW)
// =========================================================
import './pages/Portfolio/Portfolio.css';
import './pages/Portfolio/RoleDetail.css';
import './pages/Portfolio/SoftwareDeveloper.css';
import './pages/Portfolio/JustCbtCaseStudy.css';
import './pages/Portfolio/BusinessAnalyst.css';
import './pages/Portfolio/IquireCaseStudy.css';
import './pages/Portfolio/AdminOperations.css';
import './pages/Portfolio/ProcurementCaseStudy.css';
import './pages/Portfolio/ProgrammeAdminCaseStudy.css';

// If you created a CaseStudyCard.css, make sure to import it too
import './components/CaseStudyCard.css';

// =========================================================
// APP ENTRY
// =========================================================
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);