import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BlogArticleDetailPage } from './pages/BlogArticleDetailPage';
import { BlogJournalPage } from './pages/BlogJournalPage';
import { DisciplinePage } from './pages/DisciplinePage';
import { HomePage } from './pages/HomePage';
import { NosotrosPage } from './pages/NosotrosPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPortfolioPage } from './pages/ProjectsPortfolioPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesCatalogPage } from './pages/ServicesCatalogPage';
import { SpatialViewerPage } from './pages/SpatialViewerPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/servicios" element={<ServicesCatalogPage />} />
        <Route path="/servicios/:slug" element={<ServiceDetailPage />} />
        <Route path="/disciplinas/:discipline" element={<DisciplinePage />} />
        <Route path="/proyectos" element={<ProjectsPortfolioPage />} />
        <Route path="/proyectos/:slug" element={<ProjectDetailPage />} />
        <Route path="/visor-3d" element={<SpatialViewerPage />} />
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/blog" element={<BlogJournalPage />} />
        <Route path="/blog/:slug" element={<BlogArticleDetailPage />} />
        <Route path="/aviso-privacidad" element={<PrivacyPolicyPage />} />
        <Route path="/terminos-condiciones" element={<TermsConditionsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
