import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ROUTES } from '../data/navigation';

export function PrivacyPolicyPage() {
  return (
    <Layout hideFloatingCue>
      {/* 1. Editorial Legal Hero */}
      <section className="bg-light-surface border-b border-light-outline-variant pt-section-md pb-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-variant"
          >
            <Link to={ROUTES.home} className="hover:text-light-primary">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-primary">Aviso de Privacidad</span>
          </nav>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Marco Legal · LFPDPPP (México)
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-4xl">
              Aviso de Privacidad Integral
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              Transparencia en el tratamiento de los datos personales recabados para cotizaciones,
              levantamientos topográficos, proyectos arquitectónicos y supervisión técnica.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg bg-light-primary text-light-on-primary rounded-sm p-gutter-lg mt-gutter-sm">
            <div className="border-l-2 border-light-secondary pl-gutter-md">
              <div className="font-mono text-mono-sm opacity-80">RESPONSABLE</div>
              <div className="font-headline text-title-lg mt-gutter-xs">
                Topografía &amp; Arquitectura QC
              </div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md">
              <div className="font-mono text-mono-sm opacity-80">BASE OPERATIVA</div>
              <div className="font-headline text-title-lg mt-gutter-xs">Naucalpan, Edo. de Méx.</div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md">
              <div className="font-mono text-mono-sm opacity-80">CORREO ARCO</div>
              <div className="font-mono text-mono-sm mt-gutter-xs">qc.topografia@gmail.com</div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md">
              <div className="font-mono text-mono-sm opacity-80">ÚLTIMA ACTUALIZACIÓN</div>
              <div className="font-mono text-mono-sm tabular-nums mt-gutter-xs">2026</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Structured Privacy Clauses */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-[96px] border-t-2 border-light-primary bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Índice del Documento
            </span>
            <nav
              aria-label="Secciones del aviso de privacidad"
              className="flex flex-col divide-y divide-light-outline-variant font-label text-label-md"
            >
              <a href="#identidad" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                01 · Identidad y Domicilio
              </a>
              <a href="#datos" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                02 · Datos Personales Recabados
              </a>
              <a href="#finalidades" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                03 · Finalidades del Tratamiento
              </a>
              <a href="#transferencias" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                04 · Transferencia de Datos
              </a>
              <a href="#arco" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                05 · Derechos ARCO y Revocación
              </a>
              <a href="#cookies" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                06 · Uso de Tecnologías de Rastreo
              </a>
              <a href="#cambios" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                07 · Cambios al Aviso
              </a>
            </nav>
          </aside>

          <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
            <article id="identidad" className="border-t-2 border-light-primary pt-gutter-md flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">01</span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">Identidad del Responsable</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Identidad y domicilio del responsable
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                <strong>Topografía &amp; Arquitectura QC</strong>, con base operativa en Naucalpan,
                Estado de México, y cobertura técnica en 14 estados de la República Mexicana, es
                responsable del uso y protección de los datos personales que nos proporcione, en
                cumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los
                Particulares (LFPDPPP) y su Reglamento.
              </p>
            </article>

            <article id="datos" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">02</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Categorías de Datos</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Datos personales que recabamos
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Para la prestación de nuestros servicios de topografía, levantamientos
                arquitectónicos, documentación técnica y diseño arquitectónico, podemos recabar
                directamente las siguientes categorías de datos:
              </p>
              <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant font-body text-body-md text-light-on-surface mt-gutter-xs">
                <li className="py-gutter-sm flex flex-col sm:flex-row sm:justify-between gap-gutter-xs">
                  <span className="font-semibold">Datos de identificación y contacto</span>
                  <span className="text-light-on-surface-variant">
                    Nombre completo o razón social, correo electrónico y teléfono.
                  </span>
                </li>
                <li className="py-gutter-sm flex flex-col sm:flex-row sm:justify-between gap-gutter-xs">
                  <span className="font-semibold">Datos del predio o proyecto</span>
                  <span className="text-light-on-surface-variant">
                    Ubicación del inmueble, superficie aproximada y referencias catastrales o planos
                    previos compartidos voluntariamente.
                  </span>
                </li>
                <li className="py-gutter-sm flex flex-col sm:flex-row sm:justify-between gap-gutter-xs">
                  <span className="font-semibold">Datos de facturación</span>
                  <span className="text-light-on-surface-variant">
                    RFC, domicilio fiscal y régimen fiscal cuando se formaliza la contratación de un
                    servicio.
                  </span>
                </li>
              </ul>
              <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs">
                Topografía &amp; Arquitectura QC no recaba datos personales sensibles a través de su
                sitio web ni de sus formularios de cotización.
              </p>
            </article>

            <article id="finalidades" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">03</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Propósito del Uso</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Finalidades del tratamiento de datos
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Los datos personales recabados serán utilizados para las siguientes finalidades
                primarias, necesarias para la relación técnica y comercial que solicita:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-xs">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-secondary uppercase">
                    Finalidades Primarias
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                    Elaborar propuestas técnicas y cotizaciones, programar visitas de brigadas en
                    campo, ejecutar levantamientos topográficos o proyectos arquitectónicos, entregar
                    planos e informes firmados y emitir comprobantes fiscales.
                  </p>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary uppercase">
                    Finalidades Secundarias
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                    Dar seguimiento posterior a cotizaciones solicitadas o compartir información
                    técnica relevante sobre servicios solicitados previamente. Usted puede oponerse
                    en cualquier momento enviando un correo a qc.topografia@gmail.com.
                  </p>
                </div>
              </div>
            </article>

            <article id="transferencias" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">04</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Confidencialidad</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Transferencia de datos personales
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Sus datos personales y la documentación técnica de sus predios o proyectos son
                tratados bajo estricta confidencialidad y no serán vendidos, cedidos ni transferidos
                a terceros sin su consentimiento previo, salvo en los casos estrictamente previstos
                por el artículo 37 de la LFPDPPP o ante requerimiento de autoridad competente.
              </p>
            </article>

            <article id="arco" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">05</span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">Derechos del Titular</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Derechos ARCO y revocación del consentimiento
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los
                utilizamos y las condiciones del uso que les damos (Acceso); solicitar la
                corrección de su información (Rectificación); pedir su eliminación de nuestros
                registros (Cancelación); u oponerse al uso para fines específicos (Oposición), así
                como revocar el consentimiento otorgado.
              </p>
              <div className="bg-light-primary text-light-on-primary rounded-sm p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mt-gutter-xs">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase opacity-80">
                    Canal de Atención ARCO
                  </span>
                  <span className="font-body text-body-md">
                    Envía tu solicitud indicando tu nombre, derecho a ejercer y medio de respuesta a{' '}
                    <strong>qc.topografia@gmail.com</strong> o comunícate al{' '}
                    <strong>+52 55 4942 4337</strong>.
                  </span>
                </div>
              </div>
            </article>

            <article id="cookies" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">06</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Navegación Web</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Uso de tecnologías de rastreo
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Este sitio web no utiliza cookies de publicidad ni rastreadores de terceros.
                Únicamente empleamos almacenamiento local y cookies técnicas esenciales para recordar
                tu preferencia en el aviso de cookies, garantizar el funcionamiento de los menús de
                navegación y procesar el envío de formularios de contacto. Puedes gestionar tu
                elección desde el aviso de cookies o deshabilitar el almacenamiento desde tu
                navegador en cualquier momento.
              </p>
            </article>

            <article id="cambios" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">07</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Vigencia y Modificaciones</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Cambios al Aviso de Privacidad
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                El presente Aviso de Privacidad puede sufrir modificaciones, cambios o
                actualizaciones derivadas de nuevos requerimientos legales o de nuestras propias
                necesidades operativas. Cualquier actualización estará disponible directamente en
                esta sección del sitio web de Topografía &amp; Arquitectura QC.
              </p>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
