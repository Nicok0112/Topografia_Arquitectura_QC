import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ServicesCatalogPage = lazy(() =>
  import('./pages/ServicesCatalogPage').then((m) => ({ default: m.ServicesCatalogPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const ProjectsPortfolioPage = lazy(() =>
  import('./pages/ProjectsPortfolioPage').then((m) => ({ default: m.ProjectsPortfolioPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const SpatialViewerPage = lazy(() =>
  import('./pages/SpatialViewerPage').then((m) => ({ default: m.SpatialViewerPage }))
);
const NosotrosPage = lazy(() =>
  import('./pages/NosotrosPage').then((m) => ({ default: m.NosotrosPage }))
);
const BlogJournalPage = lazy(() =>
  import('./pages/BlogJournalPage').then((m) => ({ default: m.BlogJournalPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const BlogArticleDetailPage = lazy(() => import('./pages/BlogArticleDetailPage'));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsConditionsPage = lazy(() =>
  import('./pages/TermsConditionsPage').then((m) => ({ default: m.TermsConditionsPage }))
);

function PageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light-surface text-light-on-surface-variant font-mono text-mono-sm uppercase">
      Cargando...
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/servicios" element={<ServicesCatalogPage />} />
          <Route path="/servicios/:slug" element={<ServiceDetailPage />} />
          <Route path="/proyectos" element={<ProjectsPortfolioPage />} />
          <Route path="/proyectos/:slug" element={<ProjectDetailPage />} />
          <Route path="/visor-3d" element={<SpatialViewerPage />} />
          <Route path="/nosotros" element={<NosotrosPage />} />
          <Route path="/blog" element={<BlogJournalPage />} />
          <Route path="/blog/:slug" element={<BlogArticleDetailPage />} />
          <Route path="/aviso-privacidad" element={<PrivacyPolicyPage />} />
          <Route path="/terminos-condiciones" element={<TermsConditionsPage />} />
          <Route path="/contacto" element={<ContactPage />} />          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
