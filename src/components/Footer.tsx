import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../data/navigation';
import { useSiteSettings } from '../hooks/useSiteSettings';

export function Footer() {
  const location = useLocation();
  const path = location.pathname;
  const { logoUrl, logoAlt, copyright, socialLinks } = useSiteSettings();

  const linkClass = (active: boolean) =>
    active
      ? 'font-body text-body-sm text-light-primary underline underline-offset-4'
      : 'font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors';

  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <Link to={ROUTES.home} className="flex items-center gap-gutter-md shrink-0">
          <img
            src={logoUrl}
            alt={logoAlt}
            className="h-9 w-auto object-contain"
          />
        </Link>
        <div className="flex flex-wrap items-center gap-gutter-lg">
          <Link to={ROUTES.home} className={linkClass(path === ROUTES.home)}>
            Inicio
          </Link>
          <Link
            to={ROUTES.services}
            className={linkClass(path.startsWith('/servicios'))}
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
          {socialLinks.map((social) => (
            <a
              key={social.url}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-mono-sm uppercase text-light-primary hover:text-light-secondary transition-colors"
            >
              {social.plataforma}
            </a>
          ))}
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            {copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
