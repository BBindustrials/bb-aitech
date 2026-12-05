// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Solutions from './pages/public/Solutions';
import Services from './pages/public/Services';
import Industries from './pages/public/Industries';
import Training from './pages/public/Training';
import Blog from './pages/public/Blog';
import Contact from './pages/public/Contact';
import RequestDemo from './pages/public/RequestDemo';
import FounderPortfolio from './pages/public/FounderPortfolio';
import Hackathon2026 from './pages/public/Hackathon2026';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';

// Portfolio Pages
import Portfolio from './pages/Portfolio/Portfolio';
import SoftwareDeveloper from './pages/Portfolio/SoftwareDeveloper';
import JustCbtCaseStudy from './pages/Portfolio/JustCbtCaseStudy';
import BusinessAnalyst from './pages/Portfolio/BusinessAnalyst';
import IquireCaseStudy from './pages/Portfolio/IquireCaseStudy';
import AdminOperations from './pages/Portfolio/AdminOperations';
import ProcurementCaseStudy from './pages/Portfolio/ProcurementCaseStudy';
import ProgrammeAdminCaseStudy from './pages/Portfolio/ProgrammeAdminCaseStudy';
import RoleDetail from './pages/Portfolio/RoleDetail';

// 👈 IMPORT PORTFOLIO CSS DIRECTLY HERE
import './pages/Portfolio/Portfolio.css';
import './pages/Portfolio/SoftwareDeveloper.css';
import './pages/Portfolio/JustCbtCaseStudy.css';
import './pages/Portfolio/BusinessAnalyst.css';
import './pages/Portfolio/IquireCaseStudy.css';
import './pages/Portfolio/AdminOperations.css';
import './pages/Portfolio/ProcurementCaseStudy.css';
import './pages/Portfolio/ProgrammeAdminCaseStudy.css';
import './components/CaseStudyCard.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/taiwo-bright-ajayi" element={<Navigate to="/portfolio" replace />} />
          <Route path="/founder-portfolio" element={<FounderPortfolio />} />
          <Route path="/hackathon-2026" element={<Hackathon2026 />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/services" element={<Services />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/training" element={<Training />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/request-demo" element={<RequestDemo />} />

          {/* Portfolio Routes */}
          <Route path="/portfolio" element={<Portfolio />} />
          
          {/* Software Engineering Track */}
          <Route path="/portfolio/software-developer" element={<SoftwareDeveloper />} />
          <Route path="/portfolio/software-developer/justcbt-ai" element={<JustCbtCaseStudy />} />
          
          {/* Business Analysis Track */}
          <Route path="/portfolio/business-analyst" element={<BusinessAnalyst />} />
          <Route path="/portfolio/business-analyst/iquire" element={<IquireCaseStudy />} />
          
          {/* Admin & Operations Track */}
          <Route path="/portfolio/admin-operations" element={<AdminOperations />} />
          <Route path="/portfolio/admin-operations/procurement" element={<ProcurementCaseStudy />} />
          <Route path="/portfolio/admin-operations/iquire-programme" element={<ProgrammeAdminCaseStudy />} />
          
          {/* Fallback for other roles */}
          <Route path="/portfolio/:slug" element={<RoleDetail />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;