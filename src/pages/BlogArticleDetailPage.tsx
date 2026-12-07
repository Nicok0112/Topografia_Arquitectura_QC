import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { BLOG_ARTICLES } from '../data/blog';
import { ROUTES } from '../data/navigation';

export function BlogArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const currentArticle =
    BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0];

  const related = BLOG_ARTICLES.filter((a) => a.slug !== currentArticle.slug).slice(0, 2);

  const handleCopyLink = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Layout>
      {/* 1. Navegación Breadcrumb + 2. Cabecera del Artículo */}
      <header className="bg-light-surface pt-section-sm pb-gutter-xl border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm text-light-on-surface-variant"
          >
            <Link to={ROUTES.home} className="hover:text-light-primary transition-colors duration-state-change">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <Link to={ROUTES.blog} className="hover:text-light-primary transition-colors duration-state-change">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-secondary uppercase">{currentArticle.topicLabel}</span>
          </nav>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                {currentArticle.topicLabel}
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                · Artículo de muestra editorial
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-4xl">
              {currentArticle.title}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-3xl text-pretty">
              {currentArticle.excerpt}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface">
                Equipo Editorial · Topografía &amp; Arquitectura QC
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Contenido de muestra
              </span>
              <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                {currentArticle.readTime}
              </span>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs font-label text-label-md text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copied ? 'check' : 'link'}
                </span>
                <span>{copied ? 'Enlace copiado' : 'Copiar enlace'}</span>
              </button>
              <a
                href={`mailto:?subject=${encodeURIComponent(currentArticle.title)}`}
                aria-label="Compartir por correo"
                className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* 3. Fotografía Principal de Portada */}
      <section className="bg-light-surface pt-gutter-xl pb-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
          <figure className="flex flex-col gap-gutter-sm">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-light-surface-container-low border border-light-outline-variant">
              <img
                src={currentArticle.image}
                alt={currentArticle.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-gutter-sm font-mono text-mono-sm text-light-on-surface-variant border-b border-light-outline-variant pb-gutter-sm">
              <span>FIG. 01 — RECONOCIMIENTO Y MEDICIÓN EN CAMPO PREVIO AL DISEÑO</span>
              <span>CATEGORÍA: {currentArticle.topicLabel.toUpperCase()}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. Contenido del Artículo + 5. Tabla de Contenido */}
      <section data-reveal className="bg-light-surface pb-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg border-t-2 lg:border-t-0 lg:border-r border-light-outline-variant pt-gutter-lg lg:pt-0 lg:pr-gutter-xl">
            <nav aria-label="Tabla de contenido" className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Contenido del artículo
              </span>
              <ol className="flex flex-col gap-gutter-sm border-l border-light-outline-variant pl-gutter-md">
                <li>
                  <a
                    href="#que-es"
                    className="font-body text-body-sm text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
                  >
                    01. Qué es un levantamiento topográfico
                  </a>
                </li>
                <li>
                  <a
                    href="#informacion-campo"
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
                  >
                    02. Qué información reúne en campo
                  </a>
                </li>
                <li>
                  <a
                    href="#para-que-sirve"
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
                  >
                    03. Para qué sirve antes de construir
                  </a>
                </li>
                <li>
                  <a
                    href="#entregables"
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
                  >
                    04. Entregables habituales
                  </a>
                </li>
              </ol>
            </nav>

            <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-light-outline-variant">
              <span className="font-mono text-mono-sm text-light-primary uppercase">
                Resumen de referencia
              </span>
              <div className="flex justify-between font-mono text-mono-sm text-light-on-surface-variant py-gutter-xs border-b border-light-outline-variant/60">
                <span>DISCIPLINA</span>
                <span className="text-light-on-surface uppercase">
                  {currentArticle.topicLabel}
                </span>
              </div>
              <div className="flex justify-between font-mono text-mono-sm text-light-on-surface-variant py-gutter-xs border-b border-light-outline-variant/60">
                <span>ALCANCE</span>
                <span className="text-light-on-surface">PLANIMETRÍA Y ALTIMETRÍA</span>
              </div>
              <div className="flex justify-between font-mono text-mono-sm text-light-on-surface-variant py-gutter-xs">
                <span>USO PRINCIPAL</span>
                <span className="text-light-on-surface">PROYECTO Y OBRA</span>
              </div>
            </div>
          </aside>

          <article className="lg:col-span-8 max-w-prose flex flex-col gap-gutter-xl">
            <section data-reveal id="que-es" className="flex flex-col gap-gutter-md scroll-mt-24">
              <p className="font-body text-body-lg text-light-on-surface leading-relaxed text-pretty">
                Un levantamiento topográfico es el estudio técnico que permite conocer con claridad la
                forma real de un terreno, sus límites físicos y las variaciones de altura que
                presenta su superficie.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Antes de dibujar una propuesta arquitectónica o iniciar excavaciones en obra, este
                estudio traduce las condiciones reales del predio a planos y modelos digitales que
                sirven como base común para propietarios, proyectistas y constructores.
              </p>
            </section>

            <section
              data-reveal
              id="informacion-campo"
              className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant scroll-mt-24"
            >
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                02 · Componentes del estudio
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface text-balance">
                Qué información reúne en campo
              </h2>

              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Durante el trabajo de campo se registran tanto la ubicación horizontal de los
                elementos existentes como sus niveles de elevación. De esta manera se documentan
                colindancias, vialidades de acceso, construcciones vecinas, árboles, postes,
                registros y accidentes naturales del terreno.
              </p>

              <h3 className="font-headline text-headline-md text-light-on-surface pt-gutter-xs">
                Planimetría y altimetría en un mismo plano
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Mientras la planimetría representa el predio visto desde arriba con sus linderos y
                geometría en planta, la altimetría incorpora curvas de nivel y elevaciones para
                entender hacia dónde escurre el agua y qué desniveles deberá resolver el proyecto.
              </p>

              <figure className="my-gutter-md flex flex-col gap-gutter-sm">
                <div className="rounded-sm border border-light-outline-variant bg-light-surface-container-low p-gutter-lg">
                  <svg
                    viewBox="0 0 680 220"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Esquema conceptual que relaciona la vista en planta planimétrica y el perfil altimétrico del terreno"
                  >
                    <line x1="40" y1="50" x2="640" y2="50" stroke="#BFC8C6" strokeWidth="0.75" strokeDasharray="4 4" />
                    <line x1="40" y1="110" x2="640" y2="110" stroke="#BFC8C6" strokeWidth="0.75" strokeDasharray="4 4" />
                    <line x1="40" y1="170" x2="640" y2="170" stroke="#BFC8C6" strokeWidth="0.75" strokeDasharray="4 4" />
                    <rect x="60" y="45" width="210" height="120" fill="#FFFFFF" stroke="#162B49" strokeWidth="2" />
                    <line x1="60" y1="85" x2="270" y2="85" stroke="#BFC8C6" strokeWidth="1" />
                    <line x1="165" y1="45" x2="165" y2="165" stroke="#BFC8C6" strokeWidth="1" />
                    <circle cx="60" cy="45" r="4" fill="#785930" />
                    <circle cx="270" cy="45" r="4" fill="#785930" />
                    <circle cx="270" cy="165" r="4" fill="#785930" />
                    <circle cx="60" cy="165" r="4" fill="#785930" />
                    <path d="M 350 165 Q 430 155 495 115 T 625 65" fill="none" stroke="#162B49" strokeWidth="2.5" />
                    <line x1="350" y1="165" x2="625" y2="165" stroke="#707977" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="495" cy="115" r="4" fill="#785930" />
                    <text x="60" y="32" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">
                      PLANIMETRÍA · LINDEROS Y EJES
                    </text>
                    <text x="350" y="32" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">
                      ALTIMETRÍA · CURVAS Y NIVELES
                    </text>
                    <text x="60" y="190" fill="#404947" fontFamily="Spline Sans Mono, monospace" fontSize="10">
                      VÉRTICES DE COLINDANCIA
                    </text>
                    <text x="350" y="190" fill="#404947" fontFamily="Spline Sans Mono, monospace" fontSize="10">
                      PENDIENTE NATURAL DEL TERRENO
                    </text>
                  </svg>
                </div>
                <figcaption className="font-mono text-mono-sm text-light-on-surface-variant">
                  FIG. 02 — RELACIÓN CONCEPTUAL ENTRE PLANIMETRÍA (PLANTA) Y ALTIMETRÍA (ELEVACIONES)
                </figcaption>
              </figure>
            </section>

            <section
              data-reveal
              id="para-que-sirve"
              className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant scroll-mt-24"
            >
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                03 · Utilidad en proyecto y obra
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface text-balance">
                Para qué sirve antes de proyectar y construir
              </h2>

              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                Contar con un levantamiento topográfico al inicio evita diseñar sobre suposiciones.
                Permite definir niveles de desplante, ubicar accesos vehiculares y peatonales,
                calcular plataformas de corte o relleno y verificar que el proyecto respete los
                límites reales del predio.
              </p>

              <figure className="my-gutter-sm flex flex-col gap-gutter-sm">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container-low border border-light-outline-variant">
                  <img
                    src={STITCH_IMAGES.architectureStudio}
                    alt="Planos topográficos integrados en la etapa de diseño arquitectónico"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-mono text-mono-sm text-light-on-surface-variant">
                  FIG. 03 — USO DEL PLANO TOPOGRÁFICO COMO BASE PARA EL DISEÑO ARQUITECTÓNICO
                </figcaption>
              </figure>
            </section>

            <section
              data-reveal
              id="entregables"
              className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant scroll-mt-24"
            >
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                04 · Documentación de salida
              </span>
              <h2 className="font-display text-headline-lg text-light-on-surface text-balance">
                Entregables habituales de referencia
              </h2>

              <div className="overflow-x-auto border border-light-outline-variant rounded-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant uppercase">
                      <th className="py-gutter-sm px-gutter-md">Elemento</th>
                      <th className="py-gutter-sm px-gutter-md">Qué aporta al proyecto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant font-body text-body-sm text-light-on-surface">
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-medium">Plano topográfico</td>
                      <td className="py-gutter-sm px-gutter-md text-light-on-surface-variant">
                        Representación gráfica de linderos, colindancias, infraestructura existente y
                        curvas de nivel.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-medium">
                        Cuadro de construcción y coordenadas
                      </td>
                      <td className="py-gutter-sm px-gutter-md text-light-on-surface-variant">
                        Referencia ordenada de vértices, rumbos y distancias para trámites y
                        replanteo en sitio.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-medium">
                        Modelo digital de terreno
                      </td>
                      <td className="py-gutter-sm px-gutter-md text-light-on-surface-variant">
                        Superficie tridimensional útil para diseño arquitectónico, plataformas y
                        análisis de pendientes.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section
              data-reveal
              className="mt-gutter-md pt-gutter-xl border-t-2 border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Sobre esta publicación
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Topografía &amp; Arquitectura QC
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant max-w-lg text-pretty">
                  Contenido editorial de muestra orientado a explicar criterios técnicos de
                  topografía, arquitectura y construcción para proyectos en México.
                </p>
              </div>
              <Link
                to={ROUTES.services}
                className="shrink-0 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change"
              >
                <span>Ver servicios técnicos →</span>
              </Link>
            </section>
          </article>
        </div>
      </section>

      {/* 6. Artículos Relacionados */}
      <section data-reveal className="bg-light-surface-container-low border-t border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <h2 className="font-display text-headline-lg text-light-on-surface">
              Artículos relacionados
            </h2>
            <Link
              to={ROUTES.blog}
              className="shrink-0 whitespace-nowrap font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change"
            >
              <span>Ver todo el blog →</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={ROUTES.blogArticle(item.slug)}
                className="group flex flex-col gap-gutter-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container-lowest">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover editorial-img"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary uppercase">
                    {item.topicLabel} · Muestra
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA de Contacto */}
      <section data-reveal className="bg-light-primary text-light-on-primary py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
              Asesoría Técnica
            </span>
            <h2 className="font-display text-headline-lg text-light-on-primary text-balance">
              ¿Necesita un levantamiento topográfico o proyecto arquitectónico?
            </h2>
            <p className="font-body text-body-md text-light-on-primary/85 text-pretty">
              Coméntenos las características de su terreno o proyecto para orientarle sobre el
              estudio preliminar adecuado.
            </p>
          </div>
          <Link
            to={ROUTES.quote}
            className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg btn-depth hover:bg-light-tertiary transition-colors duration-state-change self-start md:self-auto"
          >
            <span>Solicitar asesoría</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
