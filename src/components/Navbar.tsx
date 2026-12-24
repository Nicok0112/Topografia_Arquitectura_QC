import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../data/navigation';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  progressPercent: number;
  hasShadow: boolean;
}

export function Navbar({ progressPercent, hasShadow }: NavbarProps) {
  const location = useLocation();
  const url = `https://wa.me/525549424337?text=${encodeURIComponent('Hola, ¿me podría dar más información?')}`;
  const { logoUrl, logoAlt } = useSiteSettings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const isHome = location.pathname === ROUTES.home;
  const isServices = location.pathname.startsWith('/servicios');
  const isProjects = location.pathname.startsWith('/proyectos');
  const isNosotros = location.pathname === ROUTES.nosotros;
  const isBlog = location.pathname.startsWith('/blog');
  const isContacto = location.pathname.startsWith('/contacto');

  // Close menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Escape key handling
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-light-primary border-b-2 border-light-secondary py-gutter-xs transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'
      : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-gutter-xs transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary';

  const mobileLinkClass = (active: boolean) =>
    `inline-flex min-h-11 w-full items-center border-l-2 px-gutter-md py-gutter-sm font-label text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
      active
        ? 'border-light-secondary bg-light-surface-variant text-light-primary'
        : 'border-transparent text-light-on-surface hover:bg-light-surface-variant'
    }`;

  const links = [
    { to: ROUTES.home, label: 'Inicio', active: isHome },
    { to: ROUTES.services, label: 'Servicios', active: isServices },
    { to: ROUTES.projects, label: 'Proyectos', active: isProjects },
    { to: ROUTES.nosotros, label: 'Nosotros', active: isNosotros },
    { to: ROUTES.blog, label: 'Blog', active: isBlog },
    { to: '/contacto', label: 'Contacto', active: isContacto },
  ];

  return (
    <header
      id="site-header"
      className={`sticky top-0 z-40 h-20 md:h-24 bg-light-surface/95 backdrop-blur-md border-b border-light-surface-variant transition-shadow duration-200 ${
        hasShadow ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-gutter-lg md:px-page-margin flex items-center justify-between gap-gutter-lg">
        {/* LEFT: Brand Logo */}
        <Link
          to={ROUTES.home}
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={logoAlt}
              className="h-16 md:h-20 w-auto object-contain"
            />
          ) : (
            <div className="h-16 md:h-20 w-36" aria-hidden="true" />
          )}
        </Link>

        {/* CENTER: Primary Navigation */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-gutter-xl">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              aria-current={link.active ? 'page' : undefined}
              className={navLinkClass(link.active)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* RIGHT: CTA + Mobile Menu Button */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-sheen hidden sm:inline-flex items-center justify-center gap-gutter-sm border border-light-secondary bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-sm font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:opacity-90"
          >
            <WhatsAppIcon className="w-6 h-6 shrink-0" />
            <span>Cotizar proyecto</span>
          </a>

          <button
            ref={mobileToggleRef}
            id="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-light-surface-variant bg-light-surface text-light-primary transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden absolute left-0 right-0 top-full max-h-[calc(100dvh-5rem)] md:max-h-[calc(100dvh-6rem)] overflow-y-auto border-b border-light-surface-variant bg-light-surface px-gutter-lg py-gutter-lg shadow-lg"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-gutter-xs">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                aria-current={link.active ? 'page' : undefined}
                className={mobileLinkClass(link.active)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={ROUTES.viewer3d}
              aria-current={location.pathname === ROUTES.viewer3d ? 'page' : undefined}
              className={mobileLinkClass(location.pathname === ROUTES.viewer3d)}
            >
              Visor 3D
            </Link>
            <div className="pt-gutter-md border-t border-light-surface-variant">
              <Link
                to={ROUTES.quote}
                className="w-full inline-flex min-h-11 items-center justify-center border border-light-secondary bg-light-secondary px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-secondary transition-colors hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                Cotizar proyecto
              </Link>
            </div>
          </nav>
        </div>
      )}

      {/* Reading Progress Hairline toward Quote */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-transparent pointer-events-none" aria-hidden="true">
        <div
          id="scroll-progress-bar"
          className="h-full bg-light-secondary transition-[width] duration-75 ease-out"
          style={{ width: `${progressPercent.toFixed(1)}%` }}
        />
      </div>
    </header>
  );
}