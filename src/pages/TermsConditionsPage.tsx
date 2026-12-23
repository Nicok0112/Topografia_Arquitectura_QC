import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { CONTACT, buildWhatsAppUrl } from '../data/contact';
import { ROUTES } from '../data/navigation';
import { sanityClient } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';

interface LegalPageCMS {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  prestador?: string;
  cobertura?: string;
  ubicacion?: string;
  correoContacto?: string;
  telefonoContacto?: string;
  vigencia?: string;
  seo?: SanitySeoData;
}

const TERMS_QUERY = `*[_type == "paginaLegal" && tipo == "terminos-condiciones"][0]{
  eyebrow,
  title,
  subtitle,
  prestador,
  cobertura,
  ubicacion,
  correoContacto,
  telefonoContacto,
  vigencia,
  seo
}`;

const INDEX_ITEMS = [
  { href: '#objeto', label: '01 · Objeto y Aceptación' },
  { href: '#cotizaciones', label: '02 · Cotizaciones y Alcances' },
  { href: '#campo', label: '03 · Acceso y Trabajo en Campo' },
  { href: '#entregables', label: '04 · Entregables y Precisión' },
  { href: '#propiedad', label: '05 · Propiedad Intelectual' },
  { href: '#responsabilidad', label: '06 · Alcance y Responsabilidad' },
  { href: '#jurisdiccion', label: '07 · Legislación y Contacto' },
] as const;

function WhatsAppIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.84-.2-.48-.41-.42-.55-.43-.14-.01-.31-.01-.47-.01" />
    </svg>
  );
}

export function TermsConditionsPage() {
  const [cms, setCms] = useState<LegalPageCMS | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    let cancelled = false;

    sanityClient
      .fetch<LegalPageCMS | null>(TERMS_QUERY)
      .then((data) => {
        if (!cancelled && data) setCms(data);
      })
      .catch((err) =>
        console.error('Error cargando Términos y Condiciones desde Sanity:', err)
      );

    return () => {
      cancelled = true;
    };
  }, []);

  const title = cms?.title ?? 'Términos y Condiciones';
  const subtitle =
    cms?.subtitle ??
    'Condiciones generales que rigen el uso de este sitio web, la elaboración de cotizaciones y la prestación de servicios de topografía, arquitectura y control en obra.';
  const prestador = cms?.prestador ?? CONTACT.brandName;
  const cobertura = cms?.cobertura ?? CONTACT.coverage;
  const ubicacion = cms?.ubicacion ?? CONTACT.locationShort;
  const correoContacto = cms?.correoContacto ?? CONTACT.email;
  const telefonoContacto = cms?.telefonoContacto ?? CONTACT.phoneDisplay;
  const vigencia = cms?.vigencia ?? '2026';

  const mailtoHref = `mailto:${correoContacto}`;
  const telHref = `tel:${telefonoContacto.replace(/[^\d+]/g, '')}`;
  const termsWhatsappUrl = buildWhatsAppUrl(
    'Hola, tengo una consulta sobre los Términos y Condiciones o el alcance de un servicio.'
  );

  return (
    <Layout
      hideFloatingCue
      seo={cms?.seo}
      seoTitle={`${title} — ${prestador}`}
      seoDescription={subtitle}
    >
      {/* 1. Cabecera editorial */}
      <section className="bg-light-surface border-b border-light-outline-variant pt-section-md pb-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-variant"
          >
            <Link to={ROUTES.home} className="hover:text-light-primary transition-colors">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-primary">Términos y Condiciones</span>
          </nav>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              {cms?.eyebrow ?? 'Marco General · Condiciones de Servicio'}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-4xl">
              {title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg bg-light-primary text-light-on-primary rounded-lg p-gutter-lg shadow-sm mt-gutter-sm">
            <div className="border-l-2 border-light-secondary pl-gutter-md min-w-0">
              <div className="font-mono text-mono-sm opacity-80">PRESTADOR</div>
              <div className="font-headline text-title-lg mt-gutter-xs text-balance">
                {prestador}
              </div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md min-w-0">
              <div className="font-mono text-mono-sm opacity-80">COBERTURA</div>
              <div className="font-headline text-title-lg mt-gutter-xs">
                {cobertura}
              </div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md min-w-0">
              <div className="font-mono text-mono-sm opacity-80">CONTACTO LEGAL</div>
              <a
                href={mailtoHref}
                className="block font-mono text-mono-sm mt-gutter-xs break-all hover:underline underline-offset-2"
              >
                {correoContacto}
              </a>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md min-w-0">
              <div className="font-mono text-mono-sm opacity-80">VIGENCIA</div>
              <div className="font-mono text-mono-sm tabular-nums mt-gutter-xs">
                {vigencia}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Cláusulas de términos y condiciones */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Índice lateral fijo (sin conflicto entre border y border-t-2) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 glass-light border-x border-b border-light-outline-variant border-t-2 border-t-light-primary rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Índice de Condiciones
            </span>
            <nav
              aria-label="Secciones de términos y condiciones"
              className="flex flex-col divide-y divide-light-outline-variant font-label text-label-md"
            >
              {INDEX_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-mono text-xs text-light-on-surface-variant uppercase">
                Contacto directo
              </span>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-light-primary hover:underline break-all"
              >
                <span className="material-symbols-outlined text-base shrink-0" aria-hidden="true">
                  mail
                </span>
                <span>{correoContacto}</span>
              </a>
              <a
                href={telHref}
                className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-light-primary hover:underline"
              >
                <span className="material-symbols-outlined text-base shrink-0" aria-hidden="true">
                  call
                </span>
                <span>{telefonoContacto}</span>
              </a>
            </div>
          </aside>

          {/* Contenido legal */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
            <article
              id="objeto"
              className="border-t-2 border-t-light-primary pt-gutter-md flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  01
                </span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Disposiciones Generales
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Objeto y aceptación
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Los presentes Términos y Condiciones regulan el acceso y uso del sitio web de{' '}
                <strong>{prestador}</strong>, así como los lineamientos generales aplicables a las
                solicitudes de cotización y prestación de servicios de topografía, diseño
                arquitectónico y control en obra. Al navegar en este sitio o enviar una solicitud de
                servicio, el usuario acepta sujetarse a estas disposiciones.
              </p>
            </article>

            <article
              id="cotizaciones"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  02
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Propuestas Económicas
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Cotizaciones, alcances y modificaciones
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Las cotizaciones emitidas por {prestador} se elaboran con base en la superficie,
                ubicación, accesibilidad y alcance descrito por el cliente. Cada propuesta
                especificará los entregables incluidos, plazos estimados y condiciones de pago.
                Cualquier ampliación de superficie, cambio en el alcance o trabajo adicional fuera
                de lo cotizado requerirá aprobación previa por escrito.
              </p>
            </article>

            <article
              id="campo"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  03
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Visitas en Sitio
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Condiciones de acceso y trabajo en campo
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Para ejecutar mediciones, trazos o seguimiento en obra, el cliente deberá garantizar
                el acceso libre y seguro a la propiedad en las fechas acordadas, gestionando
                previamente el ingreso con vigilantes, administraciones o encargados del lugar.
                Condiciones climáticas adversas o restricciones de acceso ajenas a nuestro equipo
                podrán reprogramar las visitas en campo sin penalización.
              </p>
            </article>

            <article
              id="entregables"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  04
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Estándares de Calidad
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Entregables, formatos y precisión
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Los planos, levantamientos, modelos y reportes se entregan en los formatos digitales
                e impresos acordados en la propuesta aprobada (como DWG, PDF o CSV, según el
                servicio). Los márgenes de precisión corresponden al equipo especializado calibrado
                que utilizamos en campo y a las condiciones físicas visibles del terreno al momento
                de la medición.
              </p>
            </article>

            <article
              id="propiedad"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  05
                </span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Derechos de Autor
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Propiedad intelectual y uso de planos
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Todos los contenidos, textos, fotografías, logotipos y material gráfico publicados en
                este sitio web pertenecen a {prestador}. Los planos, proyectos arquitectónicos y
                documentos entregados al cliente podrán utilizarse exclusivamente para los fines del
                proyecto contratado una vez cubiertos los honorarios correspondientes, quedando
                prohibida su reproducción o alteración no autorizada para fines distintos.
              </p>
            </article>

            <article
              id="responsabilidad"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  06
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Alcance del Servicio
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Limitación de responsabilidad
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                {prestador} responde por la exactitud de sus mediciones y trazos conforme al estado
                físico de la propiedad en la fecha de ejecución. No asumimos responsabilidad por
                modificaciones posteriores realizadas por terceros en obra, remoción de marcas o
                referencias colocadas en campo, ni por inconsistencias derivadas de información o
                documentos incompletos proporcionados por el solicitante.
              </p>
            </article>

            <article
              id="jurisdiccion"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  07
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Ley Aplicable
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Legislación aplicable y contacto
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Para la interpretación y cumplimiento de los presentes Términos y Condiciones serán
                aplicables las leyes vigentes en los Estados Unidos Mexicanos, sometiéndose las
                partes a la jurisdicción de los tribunales competentes en el Estado de México.
              </p>

              <div className="bg-light-primary text-light-on-primary rounded-lg p-gutter-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-md mt-gutter-xs">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-mono text-mono-sm uppercase opacity-80">
                    Consultas sobre Términos y Alcances
                  </span>
                  <p className="font-body text-body-md leading-relaxed">
                    Escríbenos a{' '}
                    <a
                      href={mailtoHref}
                      className="font-semibold underline underline-offset-2 hover:opacity-90 break-all"
                    >
                      {correoContacto}
                    </a>{' '}
                    o llámanos al{' '}
                    <a
                      href={telHref}
                      className="font-semibold underline underline-offset-2 hover:opacity-90 whitespace-nowrap"
                    >
                      {telefonoContacto}
                    </a>{' '}
                    ({ubicacion}).
                  </p>
                </div>
                <a
                  href={termsWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-gutter-xs rounded bg-light-secondary text-light-on-secondary hover:bg-light-tertiary px-gutter-md py-gutter-sm font-label text-label-md transition-colors"
                >
                  <WhatsAppIcon />
                  <span>Escribir por WhatsApp</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}