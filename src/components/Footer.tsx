import { Link, useLocation } from 'react-router-dom';
import { LOGO_URL } from '../data/assets';
import { ROUTES } from '../data/navigation';

export function Footer() {
  const location = useLocation();
  const path = location.pathname;

  const linkClass = (active: boolean) =>
    active
      ? 'font-body text-body-sm text-light-primary underline underline-offset-4'
      : 'font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors';

  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <Link to={ROUTES.home} className="flex items-center gap-gutter-md shrink-0">
          <img
            src={LOGO_URL}
            alt="Topografía & Arquitectura QC"
            className="h-9 w-auto object-contain"
          />
        </Link>
        <div className="flex flex-wrap items-center gap-gutter-lg">
          <Link to={ROUTES.home} className={linkClass(path === ROUTES.home)}>
            Inicio
          </Link>
          <Link
            to={ROUTES.services}
            className={linkClass(path.startsWith('/servicios') || path.startsWith('/disciplinas'))}
          >
            Servicios
          </Link>
          <Link to={ROUTES.projects} className={linkClass(path.startsWith('/proyectos'))}>
            Proyectos
          </Link>
          <Link to={ROUTES.viewer3d} className={linkClass(path === ROUTES.viewer3d)}>
            Visor 3D
          </Link>
          <Link to={ROUTES.nosotros} className={linkClass(path === ROUTES.nosotros)}>
            Nosotros
          </Link>
          <Link to={ROUTES.blog} className={linkClass(path.startsWith('/blog'))}>
            Blog
          </Link>
          <Link to={ROUTES.privacy} className={linkClass(path === ROUTES.privacy)}>
            Aviso de Privacidad
          </Link>
          <Link to={ROUTES.terms} className={linkClass(path === ROUTES.terms)}>
            Términos y Condiciones
          </Link>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            © 2026 TOPOGRAFÍA &amp; ARQUITECTURA QC
          </span>
        </div>
      </div>
    </footer>
  );
}
