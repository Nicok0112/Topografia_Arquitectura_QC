import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ROUTES } from '../data/navigation';

export function TermsConditionsPage() {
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
            <span className="text-light-primary">Términos y Condiciones</span>
          </nav>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Marco Contractual · Servicios Técnicos
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-4xl">
              Términos y Condiciones
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              Condiciones generales que rigen el uso de este sitio web, la emisión de cotizaciones y
              la prestación de servicios de topografía, levantamientos arquitectónicos y diseño
              técnico.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg bg-light-primary text-light-on-primary rounded-sm p-gutter-lg mt-gutter-sm">
            <div className="border-l-2 border-light-secondary pl-gutter-md">
              <div className="font-mono text-mono-sm opacity-80">PRESTADOR</div>
              <div className="font-headline text-title-lg mt-gutter-xs">
                Topografía &amp; Arquitectura QC
              </div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md">
              <div className="font-mono text-mono-sm opacity-80">COBERTURA</div>
              <div className="font-headline text-title-lg mt-gutter-xs">14 estados de México</div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md">
              <div className="font-mono text-mono-sm opacity-80">CONTACTO LEGAL</div>
              <div className="font-mono text-mono-sm mt-gutter-xs">qc.topografia@gmail.com</div>
            </div>
            <div className="border-l-2 border-light-on-primary/30 pl-gutter-md">
              <div className="font-mono text-mono-sm opacity-80">VIGENCIA</div>
              <div className="font-mono text-mono-sm tabular-nums mt-gutter-xs">2026</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Structured Terms Clauses */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-[96px] border-t-2 border-light-primary bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Índice de Condiciones
            </span>
            <nav
              aria-label="Secciones de términos y condiciones"
              className="flex flex-col divide-y divide-light-outline-variant font-label text-label-md"
            >
              <a href="#objeto" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                01 · Objeto y Aceptación
              </a>
              <a href="#cotizaciones" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                02 · Cotizaciones y Alcances
              </a>
              <a href="#campo" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                03 · Acceso y Trabajo en Campo
              </a>
              <a href="#entregables" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                04 · Entregables y Tolerancias
              </a>
              <a href="#propiedad" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                05 · Propiedad Intelectual
              </a>
              <a href="#responsabilidad" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                06 · Limitación de Responsabilidad
              </a>
              <a href="#jurisdiccion" className="py-gutter-sm text-light-on-surface hover:text-light-primary transition-colors">
                07 · Legislación y Contacto
              </a>
            </nav>
          </aside>

          <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
            <article id="objeto" className="border-t-2 border-light-primary pt-gutter-md flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">01</span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">Disposiciones Generales</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Objeto y aceptación
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Los presentes Términos y Condiciones regulan el acceso y uso del sitio web de{' '}
                <strong>Topografía &amp; Arquitectura QC</strong>, así como los lineamientos
                generales aplicables a las solicitudes de cotización y prestación de servicios de
                topografía, levantamientos arquitectónicos, documentación técnica y diseño
                arquitectónico. Al navegar en este sitio o enviar una solicitud de servicio, el
                usuario acepta sujetarse a estas disposiciones.
              </p>
            </article>

            <article id="cotizaciones" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">02</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Propuestas Económicas</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Cotizaciones, alcances y modificaciones
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Las cotizaciones emitidas por Topografía &amp; Arquitectura QC se elaboran con base
                en la superficie, ubicación, accesibilidad y alcance técnico descrito por el cliente.
                Cada propuesta especificará los entregables incluidos, plazos estimados y condiciones
                de pago. Cualquier ampliación de superficie, cambio en el alcance o trabajo adicional
                fuera de lo cotizado requerirá aprobación previa por escrito.
              </p>
            </article>

            <article id="campo" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">03</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Brigadas en Sitio</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Condiciones de acceso y trabajo en campo
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Para ejecutar levantamientos topográficos, trazos o supervisiones en obra, el cliente
                deberá garantizar el acceso seguro y autorizado al predio o inmueble en las fechas
                acordadas, así como contar con los permisos de ingreso correspondientes ante
                administraciones, condominios o autoridades locales. Condiciones climáticas adversas
                o restricciones de acceso ajenas a nuestro equipo podrán reprogramar los tiempos de
                campo sin penalización.
              </p>
            </article>

            <article id="entregables" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">04</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Estándares de Calidad</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Entregables, formatos y tolerancias técnicas
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Los planos topográficos, levantamientos arquitectónicos, cuadros de construcción y
                reportes técnicos se entregan en los formatos digitales e impresos pactados en la
                propuesta aprobada (como DWG, PDF o CSV, según el servicio). Las tolerancias
                corresponden a la instrumentación empleada en campo (estación total y GPS
                diferencial) y a las condiciones físicas visibles del terreno al momento de la
                medición.
              </p>
            </article>

            <article id="propiedad" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">05</span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">Derechos de Autor</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Propiedad intelectual y uso de planos
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Todos los contenidos, textos, fotografías, logotipos y material gráfico publicados en
                este sitio web pertenecen a Topografía &amp; Arquitectura QC. Los planos, proyectos
                arquitectónicos y documentos técnicos entregados al cliente podrán utilizarse
                exclusivamente para los fines del proyecto contratado una vez cubiertos los
                honorarios correspondientes, quedando prohibida su reproducción o alteración no
                autorizada para fines distintos.
              </p>
            </article>

            <article id="responsabilidad" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">06</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Alcance Técnico</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Limitación de responsabilidad
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Topografía &amp; Arquitectura QC responde por la exactitud geométrica de sus
                mediciones y trazos conforme al estado físico del predio en la fecha de ejecución.
                No asumimos responsabilidad por alteraciones posteriores realizadas por terceros en
                obra, remoción de mojoneras o testigos, ni por resoluciones administrativas o
                legales derivadas de documentación predial incompleta o imprecisa proporcionada por
                el solicitante.
              </p>
            </article>

            <article id="jurisdiccion" className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums">07</span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">Ley Aplicable</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Legislación aplicable y contacto
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Para la interpretación y cumplimiento de los presentes Términos y Condiciones serán
                aplicables las leyes vigentes en los Estados Unidos Mexicanos, sometiéndose las
                partes a la jurisdicción de los tribunales competentes en el Estado de México.
              </p>
              <div className="bg-light-primary text-light-on-primary rounded-sm p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mt-gutter-xs">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase opacity-80">
                    Consultas sobre Términos y Alcances
                  </span>
                  <span className="font-body text-body-md">
                    Escríbenos a <strong>qc.topografia@gmail.com</strong> o comunícate al{' '}
                    <strong>+52 55 4942 4337</strong> (Naucalpan, Estado de México).
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
