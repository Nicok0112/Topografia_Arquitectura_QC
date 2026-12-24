import { Link, useLocation } from 'react-router-dom';
import { LOGO_URL } from '../data/assets';
import { buildWhatsAppUrl, CONTACT } from '../data/contact';
import { ROUTES } from '../data/navigation';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { WhatsAppIcon } from './WhatsAppIcon';

const EXPLORE_LINKS = [
  { label: 'Inicio', to: ROUTES.home, match: (path: string) => path === ROUTES.home },
  {
    label: 'Servicios',
    to: ROUTES.services,
    match: (path: string) => path.startsWith('/servicios'),
  },
  {
    label: 'Proyectos',
    to: ROUTES.projects,
    match: (path: string) => path.startsWith('/proyectos'),
  },
  {
    label: 'Visor 3D',
    to: ROUTES.viewer3d,
    match: (path: string) => path === ROUTES.viewer3d,
  },
  {
    label: 'Nosotros',
    to: ROUTES.nosotros,
    match: (path: string) => path === ROUTES.nosotros,
  },
  { label: 'Blog', to: ROUTES.blog, match: (path: string) => path.startsWith('/blog') },
  {
    label: 'Contacto',
    to: ROUTES.contacto,
    match: (path: string) => path.startsWith('/contacto'),
  },
];

const SERVICE_LINKS = [
  {
    label: 'Levantamiento topográfico y deslindes',
    to: ROUTES.serviceDetail('levantamiento-topografico'),
  },
  {
    label: 'Control topográfico y supervisión en obra',
    to: ROUTES.serviceDetail('control-topografico-de-obra'),
  },
  {
    label: 'Levantamiento arquitectónico As-Built',
    to: ROUTES.serviceDetail('levantamiento-arquitectonico'),
  },
  {
    label: 'Anteproyecto arquitectónico',
    to: ROUTES.serviceDetail('anteproyecto-arquitectonico'),
  },
];

const WHATSAPP_QUOTE_URL = buildWhatsAppUrl(
  'Hola, me gustaría cotizar un proyecto con Topografía & Arquitectura QC.'
);

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-surface focus-visible:ring-offset-2 focus-visible:ring-offset-qc-footer';

export function Footer() {
  const { pathname } = useLocation();
  const { siteName, logoUrl, logoAlt, copyright, socialLinks } = useSiteSettings();

  const brandName = siteName || CONTACT.brandName;
  const year = new Date().getFullYear();
  const copyrightText =
    copyright?.trim() || `© ${year} ${brandName}. Todos los derechos reservados.`;

  const navLinkClass = (active: boolean) =>
    `font-body text-[14px] leading-snug transition-colors ${FOCUS_RING} ${
      active
        ? 'text-light-surface underline decoration-light-secondary decoration-2 underline-offset-4'
        : 'text-light-surface/70 hover:text-light-surface'
    }`;

  const metaLinkClass = (active: boolean) =>
    `font-mono text-[11px] font-medium uppercase tracking-widest transition-colors ${FOCUS_RING} ${
      active ? 'text-light-surface' : 'text-light-surface/65 hover:text-light-surface'
    }`;

  const handleBackToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-qc-footer text-light-surface">
      {/* Acento superior carmesí */}
      <div
        className="h-0.5 w-full bg-gradient-to-r from-light-secondary via-light-secondary/50 to-transparent"
        aria-hidden="true"
      />

      {/* Curvas de nivel topográficas tenues */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-light-surface opacity-[0.06]"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-60 150 C 220 50, 430 230, 720 120 C 980 25, 1180 170, 1500 80"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M-60 280 C 240 180, 460 360, 760 250 C 1020 155, 1220 300, 1500 210"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M-60 410 C 260 310, 480 490, 780 380 C 1040 285, 1240 430, 1500 345"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M-60 540 C 280 440, 500 620, 800 510 C 1060 415, 1260 560, 1500 475"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
        {/* Franja de contacto directo */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg py-gutter-xl border-b border-light-surface/15">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-4 h-1 bg-light-secondary inline-block shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-light-surface/65">
                Siguiente paso
              </span>
            </div>

            <h2 className="font-title text-headline-lg-mobile md:text-headline-md tracking-tight text-balance">
              ¿Trazamos juntos tu próximo proyecto?
            </h2>

            <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-surface/70 max-w-xl text-pretty">
              Cuéntanos la ubicación y alcance de tu predio u obra. Te respondemos con una propuesta
              técnica clara en menos de 24 horas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
            <a
              href={WHATSAPP_QUOTE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2.5 h-12 px-gutter-lg bg-light-secondary text-light-on-secondary font-body text-[14px] font-semibold tracking-wide whitespace-nowrap transition-colors hover:bg-qc-burgundy ${FOCUS_RING}`}
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Cotizar por WhatsApp</span>
              <span className="font-mono text-[15px]" aria-hidden="true">
                →
              </span>
            </a>

            <a
              href={CONTACT.phoneHref}
              className={`inline-flex items-center justify-center gap-2.5 h-12 px-gutter-lg border border-light-surface/35 text-light-surface font-body text-[14px] font-semibold tracking-wide whitespace-nowrap transition-colors hover:border-light-surface hover:bg-light-surface hover:text-light-primary ${FOCUS_RING}`}
            >
              <span>Llamar {CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Cuerpo principal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl py-gutter-xl">
          {/* Marca */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Link
              to={ROUTES.home}
              aria-label={`${brandName} — Inicio`}
              className={`inline-flex self-start bg-white p-3 ${FOCUS_RING}`}
            >
              <img
                src={logoUrl || LOGO_URL}
                alt={logoAlt || brandName}
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </Link>

            <p className="font-body text-[14px] leading-relaxed text-light-surface/70 max-w-sm text-pretty">
              Topografía de precisión, diseño arquitectónico BIM y control en obra para proyectos
              industriales, comerciales y residenciales.
            </p>

            <dl className="flex flex-col gap-2 border-t border-light-surface/10 pt-5 font-mono text-[11px] uppercase tracking-widest">
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <dt className="text-light-surface/55">Base</dt>
                <dd className="text-light-surface/85">{CONTACT.locationShort}</dd>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <dt className="text-light-surface/55">Cobertura</dt>
                <dd className="text-light-surface/85">{CONTACT.coverage}</dd>
              </div>
            </dl>
          </div>

          {/* Explorar */}
          <nav aria-label="Explorar" className="flex flex-col gap-5 lg:col-span-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-light-surface/60">
              Explorar
            </h3>
            <ul className="flex flex-col gap-3">
              {EXPLORE_LINKS.map((link) => {
                const active = link.match(pathname);
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      aria-current={active ? 'page' : undefined}
                      className={navLinkClass(active)}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Servicios */}
          <nav aria-label="Servicios" className="flex flex-col gap-5 lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-light-surface/60">
              Servicios
            </h3>
            <ul className="flex flex-col gap-3">
              {SERVICE_LINKS.map((service) => {
                const active = pathname === service.to;
                return (
                  <li key={service.to}>
                    <Link
                      to={service.to}
                      aria-current={active ? 'page' : undefined}
                      className={navLinkClass(active)}
                    >
                      {service.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              to={ROUTES.services}
              className={`inline-flex items-center gap-2 self-start font-mono text-[11px] font-medium uppercase tracking-widest text-qc-crimson-light transition-colors hover:text-light-surface ${FOCUS_RING}`}
            >
              <span>Ver todos los servicios</span>
              <span aria-hidden="true">→</span>
            </Link>
          </nav>

          {/* Contacto */}
          <div className="flex flex-col gap-5 lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-light-surface/60">
              Contacto
            </h3>

            <dl className="flex flex-col gap-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-light-surface/55">
                  Teléfono y WhatsApp
                </dt>
                <dd className="mt-1">
                  <a href={CONTACT.phoneHref} className={navLinkClass(false)}>
                    {CONTACT.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-light-surface/55">
                  Correo electrónico
                </dt>
                <dd className="mt-1">
                  <a href={`mailto:${CONTACT.email}`} className={navLinkClass(false)}>
                    {CONTACT.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-light-surface/55">
                  Horario de atención
                </dt>
                <dd className="mt-1 font-body text-[14px] leading-relaxed text-light-surface/75">
                  Lunes a viernes · 8:00 – 18:00
                  <br />
                  Sábado · 8:00 – 14:00
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-md py-gutter-lg border-t border-light-surface/15">
          <p className="font-mono text-[11px] leading-relaxed text-light-surface/60">
            {copyrightText}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md sm:gap-gutter-xl">
            <nav aria-label="Información legal" className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
              <Link
                to={ROUTES.privacy}
                aria-current={pathname === ROUTES.privacy ? 'page' : undefined}
                className={metaLinkClass(pathname === ROUTES.privacy)}
              >
                Aviso de privacidad
              </Link>
              <Link
                to={ROUTES.terms}
                aria-current={pathname === ROUTES.terms ? 'page' : undefined}
                className={metaLinkClass(pathname === ROUTES.terms)}
              >
                Términos y condiciones
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
              {socialLinks.map((social) => (
                <a
                  key={social.url}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={metaLinkClass(false)}
                >
                  {social.plataforma}
                </a>
              ))}

              <button
                type="button"
                onClick={handleBackToTop}
                className={`group inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-widest text-light-surface/65 transition-colors hover:text-light-surface ${FOCUS_RING}`}
              >
                <span>Volver arriba</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5"
                >
                  ↑
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
