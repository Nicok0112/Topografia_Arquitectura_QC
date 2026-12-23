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
  responsable?: string;
  baseOperativa?: string;
  domicilioCompleto?: string;
  correoArco?: string;
  telefonoArco?: string;
  ultimaActualizacion?: string;
  seo?: SanitySeoData;
}

const PRIVACY_QUERY = `*[_type == "paginaLegal" && tipo == "aviso-privacidad"][0]{
  eyebrow,
  title,
  subtitle,
  responsable,
  baseOperativa,
  domicilioCompleto,
  correoArco,
  telefonoArco,
  ultimaActualizacion,
  seo
}`;

const INDEX_ITEMS = [
  { href: '#identidad', label: '01 · Identidad y Domicilio' },
  { href: '#datos', label: '02 · Datos Personales Recabados' },
  { href: '#finalidades', label: '03 · Finalidades del Tratamiento' },
  { href: '#transferencias', label: '04 · Transferencia de Datos' },
  { href: '#arco', label: '05 · Derechos ARCO y Revocación' },
  { href: '#cookies', label: '06 · Uso de Tecnologías de Rastreo' },
  { href: '#cambios', label: '07 · Cambios al Aviso' },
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

export function PrivacyPolicyPage() {
  const [cms, setCms] = useState<LegalPageCMS | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    let cancelled = false;

    sanityClient
      .fetch<LegalPageCMS | null>(PRIVACY_QUERY)
      .then((data) => {
        if (!cancelled && data) setCms(data);
      })
      .catch((err) =>
        console.error('Error cargando Aviso de Privacidad desde Sanity:', err)
      );

    return () => {
      cancelled = true;
    };
  }, []);

  const title = cms?.title ?? 'Aviso de Privacidad Integral';
  const subtitle =
    cms?.subtitle ??
    'Transparencia en el tratamiento de los datos personales recabados para cotizaciones, levantamientos topográficos, proyectos arquitectónicos y supervisión técnica.';
  const responsable = cms?.responsable ?? CONTACT.brandName;
  const baseOperativa = cms?.baseOperativa ?? CONTACT.locationShort;
  const domicilioTexto =
    cms?.domicilioCompleto ?? 'Naucalpan de Juárez, Estado de México';
  const correoArco = cms?.correoArco ?? CONTACT.email;
  const telefonoArco = cms?.telefonoArco ?? CONTACT.phoneDisplay;
  const ultimaActualizacion = cms?.ultimaActualizacion ?? '2026';

  const mailtoHref = `mailto:${correoArco}`;
  const telHref = `tel:${telefonoArco.replace(/[^\d+]/g, '')}`;
  const arcoWhatsappUrl = buildWhatsAppUrl(
    'Hola, quiero realizar una solicitud relacionada con mis datos personales (Derechos ARCO).'
  );

  return (
    <Layout
      hideFloatingCue
      seo={cms?.seo}
      seoTitle={`${title} — ${responsable}`}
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
            <span className="text-light-primary">Aviso de Privacidad</span>
          </nav>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              {cms?.eyebrow ?? 'Marco Legal · LFPDPPP (México)'}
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
              <div className="font-mono text-mono-sm opacity-80">RESPONSABLE</div>
              <div className="font-headline text-title-lg mt-gutter-xs text-balance">
                {responsable}
              </div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md min-w-0">
              <div className="font-mono text-mono-sm opacity-80">BASE OPERATIVA</div>
              <div className="font-headline text-title-lg mt-gutter-xs">
                {baseOperativa}
              </div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md min-w-0">
              <div className="font-mono text-mono-sm opacity-80">CORREO ARCO</div>
              <a
                href={mailtoHref}
                className="block font-mono text-mono-sm mt-gutter-xs break-all hover:underline underline-offset-2"
              >
                {correoArco}
              </a>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md min-w-0">
              <div className="font-mono text-mono-sm opacity-80">
                ÚLTIMA ACTUALIZACIÓN
              </div>
              <div className="font-mono text-mono-sm tabular-nums mt-gutter-xs">
                {ultimaActualizacion}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Cláusulas del aviso */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Índice lateral fijo (sin conflicto entre border y border-t-2) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 glass-light border-x border-b border-light-outline-variant border-t-2 border-t-light-primary rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Índice del Documento
            </span>
            <nav
              aria-label="Secciones del aviso de privacidad"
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
                <span>{correoArco}</span>
              </a>
              <a
                href={telHref}
                className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-light-primary hover:underline"
              >
                <span className="material-symbols-outlined text-base shrink-0" aria-hidden="true">
                  call
                </span>
                <span>{telefonoArco}</span>
              </a>
            </div>
          </aside>

          {/* Contenido legal */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
            <article
              id="identidad"
              className="border-t-2 border-t-light-primary pt-gutter-md flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  01
                </span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Identidad del Responsable
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Identidad y domicilio del responsable
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                <strong>{responsable}</strong>, con base operativa en {domicilioTexto}, y cobertura
                en el {CONTACT.coverage}, es responsable del uso y protección de los datos
                personales que nos proporcione, en cumplimiento de la Ley Federal de Protección de
                Datos Personales en Posesión de los Particulares (LFPDPPP) y su Reglamento.
              </p>
            </article>

            <article
              id="datos"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  02
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Categorías de Datos
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Datos personales que recabamos
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Para la prestación de nuestros servicios de topografía, levantamientos
                arquitectónicos, documentación técnica y diseño arquitectónico, podemos recabar
                directamente las siguientes categorías de datos:
              </p>
              <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant font-body text-body-md text-light-on-surface mt-gutter-xs">
                <li className="py-gutter-sm flex flex-col sm:flex-row sm:justify-between gap-gutter-xs">
                  <span className="font-semibold shrink-0">Datos de identificación y contacto</span>
                  <span className="text-light-on-surface-variant sm:text-right">
                    Nombre completo o razón social, correo electrónico y teléfono.
                  </span>
                </li>
                <li className="py-gutter-sm flex flex-col sm:flex-row sm:justify-between gap-gutter-xs">
                  <span className="font-semibold shrink-0">Datos del predio o proyecto</span>
                  <span className="text-light-on-surface-variant sm:text-right">
                    Ubicación del inmueble, superficie aproximada y referencias catastrales o planos
                    previos compartidos voluntariamente.
                  </span>
                </li>
                <li className="py-gutter-sm flex flex-col sm:flex-row sm:justify-between gap-gutter-xs">
                  <span className="font-semibold shrink-0">Datos de facturación</span>
                  <span className="text-light-on-surface-variant sm:text-right">
                    RFC, domicilio fiscal y régimen fiscal cuando se formaliza la contratación de un
                    servicio.
                  </span>
                </li>
              </ul>
              <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs">
                {responsable} no recaba datos personales sensibles a través de su sitio web ni de
                sus formularios de cotización.
              </p>
            </article>

            <article
              id="finalidades"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  03
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Propósito del Uso
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Finalidades del tratamiento de datos
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Los datos personales recabados serán utilizados para las siguientes finalidades,
                necesarias para la relación técnica y comercial que solicita:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-xs">
                <div className="glass-light border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-secondary uppercase">
                    Finalidades Primarias
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed text-pretty">
                    Elaborar propuestas técnicas y cotizaciones, programar visitas de brigadas en
                    campo, ejecutar levantamientos topográficos o proyectos arquitectónicos, entregar
                    planos e informes y emitir comprobantes fiscales.
                  </p>
                </div>
                <div className="glass-light border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary uppercase">
                    Finalidades Secundarias
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed text-pretty">
                    Dar seguimiento posterior a cotizaciones solicitadas o compartir información
                    técnica relevante sobre servicios solicitados previamente. Puedes oponerte en
                    cualquier momento escribiendo a{' '}
                    <a
                      href={mailtoHref}
                      className="text-light-primary font-label hover:underline break-all"
                    >
                      {correoArco}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </article>

            <article
              id="transferencias"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  04
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Confidencialidad
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Transferencia de datos personales
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Sus datos personales y la documentación técnica de sus predios o proyectos son
                tratados bajo estricta confidencialidad y no serán vendidos, cedidos ni transferidos
                a terceros sin su consentimiento previo, salvo en los casos estrictamente previstos
                por el artículo 37 de la LFPDPPP o ante requerimiento de autoridad competente.
              </p>
            </article>

            <article
              id="arco"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  05
                </span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Derechos del Titular
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Derechos ARCO y revocación del consentimiento
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los
                utilizamos y las condiciones del uso que les damos (Acceso); solicitar la
                corrección de su información (Rectificación); pedir su eliminación de nuestros
                registros (Cancelación); u oponerse al uso para fines específicos (Oposición), así
                como revocar el consentimiento otorgado.
              </p>
              <div className="bg-light-primary text-light-on-primary rounded-lg p-gutter-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-md mt-gutter-xs">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-mono text-mono-sm uppercase opacity-80">
                    Canal de Atención ARCO
                  </span>
                  <p className="font-body text-body-md leading-relaxed">
                    Envía tu solicitud indicando tu nombre, derecho a ejercer y medio de respuesta a{' '}
                    <a
                      href={mailtoHref}
                      className="font-semibold underline underline-offset-2 hover:opacity-90 break-all"
                    >
                      {correoArco}
                    </a>{' '}
                    o llámanos al{' '}
                    <a
                      href={telHref}
                      className="font-semibold underline underline-offset-2 hover:opacity-90 whitespace-nowrap"
                    >
                      {telefonoArco}
                    </a>
                    .
                  </p>
                </div>
                <a
                  href={arcoWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-gutter-xs rounded bg-light-secondary text-light-on-secondary hover:bg-light-tertiary px-gutter-md py-gutter-sm font-label text-label-md transition-colors"
                >
                  <WhatsAppIcon />
                  <span>Escribir por WhatsApp</span>
                </a>
              </div>
            </article>

            <article
              id="cookies"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  06
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Navegación Web
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Uso de tecnologías de rastreo
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Este sitio web no utiliza cookies de publicidad ni rastreadores de terceros.
                Únicamente empleamos almacenamiento local y cookies técnicas esenciales para recordar
                tu preferencia en el aviso de cookies, garantizar el funcionamiento de los menús de
                navegación y procesar el envío de formularios de contacto. Puedes gestionar tu
                elección desde el aviso de cookies o deshabilitar el almacenamiento desde tu
                navegador en cualquier momento.
              </p>
            </article>

            <article
              id="cambios"
              className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">
                  07
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Vigencia y Modificaciones
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Cambios al Aviso de Privacidad
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                El presente Aviso de Privacidad puede sufrir modificaciones, cambios o
                actualizaciones derivadas de nuevos requerimientos legales o de nuestras propias
                necesidades operativas. Cualquier actualización estará disponible directamente en
                esta sección del sitio web de {responsable}.
              </p>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}