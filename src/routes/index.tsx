import { createBrowserRouter, Navigate } from 'react-router-dom';
import AdminLogin from '../pages/admin/Login';
import AdminDashboard from '../pages/admin/Dashboard';
import { ProtectedRoute } from '../components/common/ProtectedRoute';
import TaiwoBrightAjayi from '../pages/public/TaiwoBrightAjayi'; // You can leave this import, even if the component isn't used directly anymore
import Hackathon2026 from '../pages/public/Hackathon2026';
import FounderPortfolio from '../pages/public/FounderPortfolio';
import Portfolio from '../pages/Portfolio/Portfolio';
import SoftwareDeveloper from '../pages/Portfolio/SoftwareDeveloper';
import RoleDetail from '../pages/Portfolio/RoleDetail';
import JustCbtCaseStudy from '../pages/Portfolio/JustCbtCaseStudy';
import BusinessAnalyst from '../pages/Portfolio/BusinessAnalyst';
import IquireCaseStudy from '../pages/Portfolio/IquireCaseStudy';
import AdminOperations from '../pages/Portfolio/AdminOperations';
import ProcurementCaseStudy from '../pages/Portfolio/ProcurementCaseStudy';
import ProgrammeAdminCaseStudy from '../pages/Portfolio/ProgrammeAdminCaseStudy';

// Public pages
import Home from '../pages/public/Home';
import About from '../pages/public/About';
import Solutions from '../pages/public/Solutions';
import Services from '../pages/public/Services';
import Industries from '../pages/public/Industries';
import Training from '../pages/public/Training';
import Blog from '../pages/public/Blog';
import Contact from '../pages/public/Contact';
import RequestDemo from '../pages/public/RequestDemo';

export const router = createBrowserRouter([
  // Public Routes
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  
  // 👈 REDIRECT ADDED HERE
  { path: '/taiwo-bright-ajayi', element: <Navigate to="/portfolio" replace /> },
  
  { path: '/founder-portfolio', element: <FounderPortfolio /> },
  { path: '/hackathon-2026', element: <Hackathon2026 /> },
  { path: '/solutions', element: <Solutions /> },
  { path: '/services', element: <Services /> },
  { path: '/industries', element: <Industries /> },
  { path: '/training', element: <Training /> },
  { path: '/blog', element: <Blog /> },
  { path: '/contact', element: <Contact /> },
  { path: '/request-demo', element: <RequestDemo /> },

  // ---- PORTFOLIO ROUTES ----
  {
    path: '/portfolio',
    element: <Portfolio />,
  },
  
  // Software Engineering Track
  {
    path: '/portfolio/software-developer',
    element: <SoftwareDeveloper />,
  },
  {
    path: '/portfolio/software-developer/justcbt-ai',
    element: <JustCbtCaseStudy />,
  },

  // Business Analysis Track
  {
    path: '/portfolio/business-analyst',
    element: <BusinessAnalyst />,
  },
  {
    path: '/portfolio/business-analyst/iquire',
    element: <IquireCaseStudy />,
  },

  // Admin & Operations Track
  {
    path: '/portfolio/admin-operations',
    element: <AdminOperations />,
  },
  {
    path: '/portfolio/admin-operations/procurement',
    element: <ProcurementCaseStudy />,
  },
  {
    path: '/portfolio/admin-operations/iquire-programme',
    element: <ProgrammeAdminCaseStudy />,
  },

  // Fallback for other roles (Project Support, etc.)
  {
    path: '/portfolio/:slug',
    element: <RoleDetail />,
  },

  // Admin Routes
  {
    path: '/admin/login',
    element: <AdminLogin />,
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <AdminDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/dashboard',
    element: (
      <ProtectedRoute>
        <AdminDashboard />
      </ProtectedRoute>
    ),
  },
]);