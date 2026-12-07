import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LOGO_URL } from '../data/assets';
import { ROUTES, SERVICE_CATEGORIES } from '../data/navigation';

interface NavbarProps {
  progressPercent: number;
  hasShadow: boolean;
}

export function Navbar({ progressPercent, hasShadow }: NavbarProps) {
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ddContainerRef = useRef<HTMLDivElement>(null);
  const ddToggleRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const isHome = location.pathname === ROUTES.home;
  const isServices =
    location.pathname.startsWith('/servicios') || location.pathname.startsWith('/disciplinas');
  const isProjects = location.pathname.startsWith('/proyectos');
  const isNosotros = location.pathname === ROUTES.nosotros;
  const isBlog = location.pathname.startsWith('/blog');

  // Close menus on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Outside click & Escape key handling
  useEffect(() => {
    function handleDocumentClick(e: MouseEvent) {
      if (
        dropdownOpen &&
        ddContainerRef.current &&
        !ddContainerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (dropdownOpen) {
          setDropdownOpen(false);
          ddToggleRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    }

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen, mobileOpen]);

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-light-primary border-b-2 border-light-secondary py-1 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm'
      : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-1 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm';

  return (
    <header
      id="site-header"
      ref={ddContainerRef}
      className={`sticky top-0 z-40 h-20 bg-light-surface-container-lowest/90 backdrop-blur-md border-b border-light-outline-variant transition-shadow duration-200 ${
        hasShadow ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto h-full px-gutter-lg md:px-page-margin flex items-center justify-between gap-gutter-lg">
        {/* LEFT: Brand Logo */}
        <Link
          to={ROUTES.home}
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          <img
            src={LOGO_URL}
            alt="Topografía & Arquitectura QC"
            className="h-14 md:h-16 w-auto object-contain"
          />
        </Link>

        {/* CENTER: Primary Navigation */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-gutter-xl">
          <Link to={ROUTES.home} aria-current={isHome ? 'page' : undefined} className={navLinkClass(isHome)}>
            <span>Inicio</span>
          </Link>

          <div className="relative">
            <button
              ref={ddToggleRef}
              id="services-dropdown-toggle"
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              aria-controls="services-dropdown-panel"
              aria-current={isServices ? 'page' : undefined}
              onClick={(e) => {
                e.stopPropagation();
                setDropdownOpen((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1 ${navLinkClass(isServices)}`}
            >
              <span>Servicios</span>
              <span
                className="material-symbols-outlined text-title-md transition-transform duration-200"
                style={{ transform: dropdownOpen ? 'rotate(180deg)' : undefined }}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
          </div>

          <Link
            to={ROUTES.projects}
            aria-current={isProjects ? 'page' : undefined}
            className={navLinkClass(isProjects)}
          >
            <span>Proyectos</span>
          </Link>

          <Link
            to={ROUTES.nosotros}
            aria-current={isNosotros ? 'page' : undefined}
            className={navLinkClass(isNosotros)}
          >
            <span>Nosotros</span>
          </Link>

          <Link
            to={ROUTES.blog}
            aria-current={isBlog ? 'page' : undefined}
            className={navLinkClass(isBlog)}
          >
            <span>Blog</span>
          </Link>
        </nav>

        {/* RIGHT: Single Prominent CTA + Mobile Menu Button */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            to={ROUTES.quote}
            className="btn-cta-sheen hidden sm:inline-flex items-center justify-center rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-sm font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:opacity-90"
          >
            <span>Cotizar proyecto</span>
          </Link>

          <button
            ref={mobileToggleRef}
            id="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Desktop Services Dropdown (3 Categories · 12 Services) */}
      {dropdownOpen && (
        <div
          id="services-dropdown-panel"
          className="hidden lg:block absolute left-0 right-0 top-20 z-50 px-gutter-lg md:px-page-margin pt-gutter-xs"
        >
          <div className="max-w-5xl mx-auto rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-xl p-gutter-lg">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
              {SERVICE_CATEGORIES.map((category) => (
                <div key={category.id} className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-secondary uppercase pb-gutter-xs border-b border-light-outline-variant">
                    {category.title}
                  </span>
                  {category.items.map((item) => (
                    <Link
                      key={item.slug}
                      to={ROUTES.serviceDetail(item.slug)}
                      className="font-body text-body-sm text-light-on-surface hover:text-light-primary py-1 transition-colors"
                    >
                      {item.shortLabel}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
              <Link
                to={ROUTES.services}
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
              >
                <span>Ver catálogo completo de servicios</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <Link
                to={ROUTES.viewer3d}
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  view_in_ar
                </span>
                <span>Visor 3D y BIM</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden absolute left-0 right-0 top-20 max-h-[calc(100vh-80px)] overflow-y-auto border-b border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-md shadow-lg"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-gutter-sm">
            <Link
              to={ROUTES.home}
              className={`font-label text-label-lg py-gutter-xs ${
                isHome ? 'text-light-primary' : 'text-light-on-surface'
              }`}
            >
              Inicio
            </Link>
            <details className="py-gutter-xs" open={isServices}>
              <summary className="flex items-center justify-between cursor-pointer font-label text-label-lg text-light-on-surface list-none">
                <span className={isServices ? 'text-light-primary' : undefined}>Servicios</span>
                <span
                  className="material-symbols-outlined text-title-md text-light-secondary faq-chevron"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="pl-gutter-md pt-gutter-sm flex flex-col gap-gutter-sm border-l border-light-outline-variant mt-gutter-xs">
                {SERVICE_CATEGORIES.map((category, idx) => (
                  <div key={category.id} className="flex flex-col gap-1">
                    <span
                      className={`font-mono text-mono-sm text-light-secondary uppercase ${
                        idx > 0 ? 'pt-gutter-xs' : ''
                      }`}
                    >
                      {category.title}
                    </span>
                    {category.items.map((item) => (
                      <Link
                        key={item.slug}
                        to={ROUTES.serviceDetail(item.slug)}
                        className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary py-0.5"
                      >
                        {item.shortLabel}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link
                  to={ROUTES.services}
                  className="font-label text-label-md text-light-primary pt-gutter-xs"
                >
                  Ver catálogo completo →
                </Link>
              </div>
            </details>
            <Link
              to={ROUTES.projects}
              className={`font-label text-label-lg py-gutter-xs ${
                isProjects ? 'text-light-primary' : 'text-light-on-surface'
              }`}
            >
              Proyectos
            </Link>
            <Link
              to={ROUTES.nosotros}
              className={`font-label text-label-lg py-gutter-xs ${
                isNosotros ? 'text-light-primary' : 'text-light-on-surface'
              }`}
            >
              Nosotros
            </Link>
            <Link
              to={ROUTES.blog}
              className={`font-label text-label-lg py-gutter-xs ${
                isBlog ? 'text-light-primary' : 'text-light-on-surface'
              }`}
            >
              Blog
            </Link>
            <Link
              to={ROUTES.viewer3d}
              className={`font-label text-label-lg py-gutter-xs ${
                location.pathname === ROUTES.viewer3d
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant'
              }`}
            >
              Visor 3D
            </Link>
            <div className="pt-gutter-sm border-t border-light-outline-variant">
              <Link
                to={ROUTES.quote}
                className="w-full inline-flex items-center justify-center rounded bg-light-secondary text-light-on-secondary px-gutter-md py-gutter-sm font-label text-label-lg"
              >
                Cotizar proyecto
              </Link>
            </div>
          </nav>
        </div>
      )}

      {/* Reading Progress Hairline toward Quote */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent pointer-events-none" aria-hidden="true">
        <div
          id="scroll-progress-bar"
          className="h-full bg-light-secondary transition-[width] duration-75 ease-out"
          style={{ width: `${progressPercent.toFixed(1)}%` }}
        />
      </div>
    </header>
  );
}
