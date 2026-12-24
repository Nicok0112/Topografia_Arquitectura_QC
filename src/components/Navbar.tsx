import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../data/navigation';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  progressPercent: number;
  hasShadow: boolean;
}

const SERVICES_BACKGROUND =
  'linear-gradient(135deg, #13293F 0%, #193450 54%, #1F3F5E 100%)';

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
      ? 'font-label text-label-lg text-light-secondary-container border-b-2 border-light-secondary-container py-gutter-xs transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container'
      : 'font-label text-label-lg text-light-on-primary/85 hover:text-light-secondary-container py-gutter-xs transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container';

  const mobileLinkClass = (active: boolean) =>
    `inline-flex min-h-11 w-full items-center border-l-2 px-gutter-md py-gutter-sm font-label text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container ${
      active
        ? 'border-light-secondary-container bg-light-on-primary/10 text-light-secondary-container'
        : 'border-transparent text-light-on-primary hover:bg-light-on-primary/10 hover:text-light-secondary-container'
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
      className={`sticky top-0 z-40 h-20 md:h-24 bg-light-primary text-light-on-primary backdrop-blur-md border-b border-light-on-primary/20 transition-shadow duration-200 ${
        hasShadow ? 'shadow-sm' : ''
      }`}
      style={{ background: SERVICES_BACKGROUND }}
    >
      <div className="w-full h-full px-gutter-lg md:px-page-margin flex items-center justify-between gap-gutter-lg lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* LEFT: Brand Logo */}
        <Link
          to={ROUTES.home}
          className="flex items-center shrink-0 justify-self-start bg-white px-3 py-1.5 rounded-md shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={logoAlt}
              className="h-12 md:h-14 w-auto object-contain"
            />
          ) : (
            <div className="h-12 md:h-14 w-32" aria-hidden="true" />
          )}
        </Link>

        {/* CENTER: Primary Navigation */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center justify-center gap-gutter-xl">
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
        <div className="flex items-center gap-gutter-sm shrink-0 justify-self-end">
          <a
            href="tel:+525549424337"
            aria-label="Llamar al 55 4942 4337"
            className="hidden sm:inline-flex items-center justify-center gap-2 border border-light-on-primary/35 bg-transparent text-light-on-primary px-gutter-md py-gutter-sm font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
          >
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className="hidden xl:inline">55 4942 4337</span>
            <span className="xl:hidden">Llamar</span>
          </a>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-sheen hidden sm:inline-flex items-center justify-center gap-gutter-sm border border-light-secondary bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-sm font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-tertiary hover:border-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary active:opacity-90"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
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
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-light-on-primary/25 bg-light-primary text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-on-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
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
          className="lg:hidden absolute left-0 right-0 top-full max-h-[calc(100dvh-5rem)] md:max-h-[calc(100dvh-6rem)] overflow-y-auto border-b border-light-on-primary/20 bg-light-primary px-gutter-lg py-gutter-lg text-light-on-primary shadow-lg"
          style={{ background: SERVICES_BACKGROUND }}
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
            <div className="pt-gutter-md border-t border-light-on-primary/20 flex flex-col gap-gutter-sm">
              <a
                href="tel:+525549424337"
                className="w-full inline-flex min-h-11 items-center justify-center gap-2 border border-light-on-primary/35 bg-transparent px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
              >
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>Llamar: 55 4942 4337</span>
              </a>

              <Link
                to={ROUTES.quote}
                className="w-full inline-flex min-h-11 items-center justify-center border border-light-secondary bg-light-secondary px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-secondary transition-colors hover:bg-light-tertiary hover:border-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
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
          className="h-full bg-light-secondary-container transition-[width] duration-75 ease-out"
          style={{ width: `${progressPercent.toFixed(1)}%` }}
        />
      </div>
    </header>
  );
}