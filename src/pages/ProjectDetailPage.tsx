import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { CONTACT, buildWhatsAppUrl } from '../data/contact';
import { ROUTES } from '../data/navigation';
import { sanityClient, urlFor } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';

interface PortfolioProject {
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  categoryLabel?: string;
  metricsLabel?: string;
  coordinatesBadge?: string;
  viewerProjectParam?: string;
  image?: string;
}

const PORTFOLIO_PROJECTS: PortfolioProject[] = [];

interface AlcanceItemCMS {
  titulo: string;
  descripcion?: string;
  formato?: string;
  imagen?: any;
}

interface AlcanceItem {
  titulo: string;
  descripcion?: string;
  formato?: string;
  imagen: string;
  alt?: string;
  caption?: string;
}

interface GaleriaItemCMS {
  asset?: any;
  url?: string;
  alt?: string;
  caption?: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface LightboxImage {
  url: string;
  alt: string;
  caption?: string;
}

interface LightboxState {
  items: LightboxImage[];
  index: number;
}

interface ProyectoDetalleCMS {
  title: string;
  slug: { current: string };
  categoryLabel?: string;
  metricsLabel?: string;
  badgeText?: string;
  coordinatesBadge?: string;
  subtitle?: string;
  description: string;
  image?: any;
  imageAlt?: string;
  viewerProjectParam?: string;
  ubicacion?: string;
  cliente?: string;
  descripcionCompleta?: string;
  alcanceTecnico?: (string | AlcanceItemCMS)[];
  galeria?: GaleriaItemCMS[];
  faqs?: FaqItem[];
  seo?: SanitySeoData;
}

const PROYECTO_BY_SLUG_QUERY = `*[_type == "proyecto" && slug.current == $slug][0]`;

// Resuelve URLs de Sanity de forma segura (referencia _ref, objeto imagen o URL directa)
function resolveSanityImage(source: any, width = 1200): string | undefined {
  if (!source) return undefined;
  if (typeof source === 'string') return source;
  if (typeof source?.url === 'string') return source.url;
  if (typeof source?.asset?.url === 'string') return source.asset.url;
  try {
    if (source.asset?._ref || source._ref) {
      return urlFor.image(source).width(width).url();
    }
    if (typeof source.asset === 'string' && source.asset.startsWith('http')) {
      return source.asset;
    }
  } catch (err) {
    console.error('Error generando URL de imagen:', err);
  }
  return undefined;
}

// Reúne imágenes de respaldo evitando repetir la foto principal del proyecto
function getFallbackImagePool(excludeUrl: string, currentSlug?: string): string[] {
  const candidates = [
    STITCH_IMAGES.surveyingField,
    ...PORTFOLIO_PROJECTS.filter((p) => p.slug !== currentSlug)
      .map((p) => p.image)
      .filter((img): img is string => Boolean(img)),
    STITCH_IMAGES.meridianCampus,
  ];
  const unique = Array.from(
    new Set(candidates.filter((img) => Boolean(img) && img !== excludeUrl))
  );
  return unique.length > 0 ? unique : [excludeUrl];
}

// Respaldo visual temporal mientras cargas las imágenes de cada entregable en Sanity
function getDefaultDeliverables(pool: string[]): AlcanceItem[] {
  const pick = (index: number) => pool[index % pool.length];
  return [
    {
      titulo: 'Medición exacta en campo',
      descripcion:
        'Datos reales de dimensiones, niveles y colindancias levantados directamente en el sitio.',
      formato: 'En sitio',
      imagen: pick(0),
    },
    {
      titulo: 'Planos claros del proyecto',
      descripcion:
        'Documentación digital e impresa fácil de leer para planear y construir sin errores.',
      formato: 'DWG · PDF',
      imagen: pick(1),
    },
    {
      titulo: 'Reporte fotográfico',
      descripcion:
        'Registro visual ordenado para documentar el estado y los avances clave.',
      formato: 'PDF',
      imagen: pick(2),
    },
    {
      titulo: 'Archivos listos para obra',
      descripcion:
        'Entregables organizados para compartir con tu equipo de diseño o construcción.',
      formato: 'Digital · PDF',
      imagen: pick(3),
    },
  ];
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: '¿Pueden hacer un proyecto similar para mi terreno o empresa?',
    answer:
      'Sí, nos adaptamos tanto a terrenos y residencias particulares como a naves industriales, locales y desarrollos corporativos.',
  },
  {
    question: '¿Qué necesito para cotizar algo parecido?',
    answer:
      'Solo la ubicación aproximada (municipio o enlace de Google Maps) y una idea del tamaño o de lo que planeas construir o medir.',
  },
  {
    question: '¿Cuánto tardan en enviarme la cotización?',
    answer:
      'Te respondemos sin ningún costo en menos de 48 horas hábiles por WhatsApp o correo electrónico.',
  },
  {
    question: '¿Emiten factura y atienden a empresas?',
    answer:
      'Sí, facturamos y trabajamos tanto con familias y propietarios particulares como con constructoras, negocios y empresas.',
  },
  {
    question: '¿En qué zonas atienden?',
    answer:
      'Cubrimos todo el Estado de México y CDMX, con atención frecuente en Naucalpan, Huixquilucan, Atizapán de Zaragoza, Tlalnepantla y municipios aledaños.',
  },
];

function WhatsAppIcon({ className = 'w-5 h-5 shrink-0' }: { className?: string }) {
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

function ProjectDetailSkeleton() {
  return (
    <Layout>
      <section className="bg-light-surface border-b border-light-outline-variant pt-section-md pb-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin animate-pulse flex flex-col gap-gutter-lg">
          <div className="h-4 w-56 rounded bg-light-surface-container-low" />
          <div className="flex flex-col gap-gutter-sm max-w-3xl">
            <div className="h-4 w-36 rounded bg-light-surface-container-low" />
            <div className="h-12 w-4/5 rounded bg-light-surface-container-low" />
            <div className="h-6 w-2/3 rounded bg-light-surface-container-low" />
          </div>
          <div className="aspect-[16/9] w-full rounded-lg bg-light-surface-container-low" />
        </div>
      </section>
      <section className="bg-light-surface-container-low py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin animate-pulse grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="h-56 rounded-lg bg-light-surface" />
            <div className="h-56 rounded-lg bg-light-surface" />
            <div className="h-56 rounded-lg bg-light-surface" />
            <div className="h-56 rounded-lg bg-light-surface" />
          </div>
          <div className="lg:col-span-5 h-72 rounded-lg bg-light-surface" />
        </div>
      </section>
    </Layout>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [cmsProject, setCmsProject] = useState<ProyectoDetalleCMS | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setCmsProject(null);
    setLightbox(null);
    window.scrollTo(0, 0);

    sanityClient
      .fetch<ProyectoDetalleCMS | null>(PROYECTO_BY_SLUG_QUERY, { slug })
      .then((data) => {
        if (!cancelled) {
          setCmsProject(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Error cargando detalle del proyecto:', err);
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight' && lightbox.items.length > 1) {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      } else if (e.key === 'ArrowLeft' && lightbox.items.length > 1) {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox]);

  if (loading) {
    return <ProjectDetailSkeleton />;
  }

  const fallback = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!cmsProject && !fallback) {
    return (
      <Layout>
        <section className="bg-light-surface py-section-lg">
          <div className="max-w-3xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              404 · Proyecto no encontrado
            </span>
            <h1 className="font-display text-display-md text-light-on-surface">
              No encontramos el proyecto solicitado
            </h1>
            <Link
              to={ROUTES.projects}
              className="mt-gutter-sm inline-flex items-center gap-gutter-sm rounded bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg"
            >
              <span>Volver al portafolio</span>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const title = cmsProject?.title ?? fallback?.title ?? '';
  const subtitle = cmsProject?.subtitle ?? fallback?.subtitle ?? '';
  const description = cmsProject?.description ?? fallback?.description ?? '';
  const categoryLabel = cmsProject?.categoryLabel ?? fallback?.categoryLabel ?? 'Proyecto realizado';
  const metricsLabel = cmsProject?.metricsLabel ?? fallback?.metricsLabel ?? '';
  const coordinatesBadge = cmsProject?.coordinatesBadge ?? fallback?.coordinatesBadge;
  const viewerParam = cmsProject?.viewerProjectParam ?? fallback?.viewerProjectParam;

  const mainImage =
    resolveSanityImage(cmsProject?.image, 1600) ??
    fallback?.image ??
    STITCH_IMAGES.meridianCampus;

  const fallbackPool = getFallbackImagePool(mainImage, slug);

  const whatsappUrl = buildWhatsAppUrl(
    `Hola, estoy interesado en un proyecto similar a ${title || slug}`
  );

  // Entregables visuales (soporta string[] actual y objetos con imagen desde Sanity)
  const entregables: AlcanceItem[] = cmsProject?.alcanceTecnico?.length
    ? cmsProject.alcanceTecnico.map((item, idx) => {
        const fallbackImg = fallbackPool[idx % fallbackPool.length];
        if (typeof item === 'string') {
          return { titulo: item, imagen: fallbackImg, alt: item };
        }
        return {
          titulo: item.titulo,
          descripcion: item.descripcion,
          formato: item.formato,
          imagen: resolveSanityImage(item.imagen, 900) ?? fallbackImg,
          alt: item.titulo,
          caption: item.titulo,
        };
      })
    : getDefaultDeliverables(fallbackPool);

  const entregablesLightboxItems: LightboxImage[] = entregables.map((e) => ({
    url: e.imagen,
    alt: e.alt ?? e.titulo,
    caption: e.caption ?? (e.descripcion ? `${e.titulo} — ${e.descripcion}` : e.titulo),
  }));

  // Galería del proyecto (usa 3 respaldos distintos al hero si aún no hay fotos en Sanity)
  const rawGaleria: LightboxImage[] = (cmsProject?.galeria ?? []).flatMap(
    (foto, idx) => {
      const url = resolveSanityImage(foto.asset ? foto : foto.url, 1200);
      if (!url) return [];
      return [{
        url,
        alt: foto.alt ?? foto.caption ?? `${title} — Vista ${idx + 1}`,
        caption: foto.caption ?? `${title} · Fotografía ${idx + 1}`,
      }];
    }
  );

  const galeriaFotos: LightboxImage[] = rawGaleria.length
    ? rawGaleria
    : [
        {
          url: fallbackPool[0 % fallbackPool.length],
          alt: `${title} — Trabajo en campo`,
          caption: 'Medición y verificación directa en el terreno',
        },
        {
          url: fallbackPool[1 % fallbackPool.length],
          alt: `${title} — Avance del proyecto`,
          caption: 'Seguimiento detallado de cada etapa',
        },
        {
          url: fallbackPool[2 % fallbackPool.length],
          alt: `${title} — Revisión y control`,
          caption: 'Revisión de niveles y detalles finales',
        },
      ];

  const featuredGallery = galeriaFotos.slice(0, 3);
  const extraGallery = galeriaFotos.slice(3);

  const faqs = cmsProject?.faqs?.length ? cmsProject.faqs : DEFAULT_FAQS;

  const relatedProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== slug).slice(0, 3);

  const activeLightboxImage = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <Layout
      seo={cmsProject?.seo}
      seoTitle={title ? `${title} — ${CONTACT.brandName}` : undefined}
      seoDescription={description}
      seoImage={mainImage}
    >
      {/* 1. Encabezado del Proyecto */}
      <section className="bg-light-surface border-b border-light-outline-variant pt-section-md pb-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-variant"
          >
            <Link to={ROUTES.projects} className="hover:text-light-primary transition-colors">
              Portafolio
            </Link>
            <span>/</span>
            <span className="text-light-primary">{title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-3xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                {categoryLabel}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                {title}
              </h1>
              {subtitle && (
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {subtitle}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-gutter-sm shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta-sheen inline-flex items-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary hover:bg-light-tertiary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors"
              >
                <WhatsAppIcon />
                <span>Cotizar un proyecto similar</span>
              </a>
              <Link
                to={ROUTES.quote}
                className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
              >
                <span>¿Prefieres por correo? Cotizar aquí</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightbox({
                items: [
                  {
                    url: mainImage,
                    alt: cmsProject?.imageAlt ?? title,
                    caption: subtitle ? `${title} — ${subtitle}` : title,
                  },
                ],
                index: 0,
              })
            }
            aria-label={`Ampliar imagen principal de ${title}`}
            className="group relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant shadow-sm cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <img
              src={mainImage}
              alt={cmsProject?.imageAlt ?? title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {coordinatesBadge && (
              <span className="absolute top-gutter-md right-gutter-md glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase tabular-nums">
                {coordinatesBadge}
              </span>
            )}
            <span
              className="material-symbols-outlined absolute bottom-4 right-4 rounded-full bg-white/90 text-light-primary p-1.5 text-title-md opacity-0 group-hover:opacity-100 transition-opacity"
              aria-hidden="true"
            >
              zoom_in
            </span>
          </button>
        </div>
      </section>

      {/* 2. Resumen, Entregables con imagen y Ficha lateral fija */}
      <section className="bg-light-surface-container-low py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Resumen del proyecto
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Así resolvimos este proyecto
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant whitespace-pre-line leading-relaxed text-pretty">
                {cmsProject?.descripcionCompleta ?? description}
              </p>
            </div>

            {/* Entregables visuales en cuadrícula 2×2 */}
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Resultados y documentación
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Lo que realizamos y entregamos
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Haz clic en cualquier vista previa para ampliar los detalles.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {entregables.map((item, idx) => {
                  const isOddLast =
                    entregables.length % 2 === 1 && idx === entregables.length - 1;
                  const numLabel = String(idx + 1).padStart(2, '0');

                  return (
                    <article
                      key={`${item.titulo}-${idx}`}
                      className={`glass-light rounded-lg overflow-hidden border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col shadow-sm ${
                        isOddLast ? 'sm:col-span-2 sm:flex-row' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            items: entregablesLightboxItems,
                            index: idx,
                          })
                        }
                        aria-label={`Ampliar entregable: ${item.titulo}`}
                        className={`group relative overflow-hidden bg-light-surface cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          isOddLast
                            ? 'aspect-[16/10] w-full border-b sm:aspect-auto sm:w-5/12 sm:min-h-[190px] sm:border-b-0 sm:border-r border-light-outline-variant'
                            : 'aspect-[16/10] w-full border-b border-light-outline-variant'
                        }`}
                      >
                        <img
                          src={item.imagen}
                          alt={item.alt ?? item.titulo}
                          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                            isOddLast ? 'sm:absolute sm:inset-0' : ''
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                        <span className="absolute top-3 left-3 rounded bg-white/90 px-2 py-0.5 font-mono text-xs text-light-primary shadow-sm">
                          {numLabel}
                        </span>
                        {item.formato && (
                          <span className="absolute bottom-3 left-3 rounded bg-light-primary/90 px-2 py-0.5 font-mono text-xs text-light-on-primary">
                            {item.formato}
                          </span>
                        )}
                        <span
                          className="material-symbols-outlined absolute bottom-3 right-3 rounded-full bg-white/90 text-light-primary p-1 text-base opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-hidden="true"
                        >
                          zoom_in
                        </span>
                      </button>

                      <div className="p-gutter-md flex flex-col justify-center gap-gutter-xs flex-1">
                        <div className="flex items-start gap-gutter-xs">
                          <span
                            className="material-symbols-outlined text-title-md text-light-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <h3 className="font-title text-title-md text-light-on-surface text-balance">
                            {item.titulo}
                          </h3>
                        </div>
                        {item.descripcion && (
                          <p className="font-body text-body-sm text-light-on-surface-variant pl-7 text-pretty">
                            {item.descripcion}
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Ficha Lateral compacta con sticky */}
          <aside className="lg:col-span-5 glass-light rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col gap-gutter-md shadow-sm lg:sticky lg:top-24">
            <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Datos clave del proyecto
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Resumen rápido de alcance y ubicación.
              </p>
            </div>

            <dl className="flex flex-col divide-y divide-light-outline-variant">
              {metricsLabel && (
                <div className="py-gutter-sm flex justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Tamaño y alcance
                  </dt>
                  <dd className="font-mono text-mono-sm text-light-primary text-right">
                    {metricsLabel}
                  </dd>
                </div>
              )}
              {cmsProject?.ubicacion && (
                <div className="py-gutter-sm flex justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Ubicación
                  </dt>
                  <dd className="font-mono text-mono-sm text-light-on-surface text-right">
                    {cmsProject.ubicacion}
                  </dd>
                </div>
              )}
              {cmsProject?.cliente && (
                <div className="py-gutter-sm flex justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Tipo de cliente
                  </dt>
                  <dd className="font-mono text-mono-sm text-light-on-surface text-right">
                    {cmsProject.cliente}
                  </dd>
                </div>
              )}
              {coordinatesBadge && (
                <div className="py-gutter-sm flex justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Referencia GPS
                  </dt>
                  <dd className="font-mono text-mono-sm text-light-on-surface text-right">
                    {coordinatesBadge}
                  </dd>
                </div>
              )}
              <div className="py-gutter-sm flex justify-between gap-gutter-md">
                <dt className="font-body text-body-sm text-light-on-surface-variant">
                  Cotización similar
                </dt>
                <dd className="font-mono text-mono-sm text-light-primary text-right">
                  Sin costo · 48 h
                </dd>
              </div>
            </dl>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta-sheen inline-flex items-center justify-center gap-gutter-sm rounded bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <WhatsAppIcon />
              <span>Solicitar proyecto similar</span>
            </a>

            {viewerParam && (
              <Link
                to={`${ROUTES.viewer3d}?project=${viewerParam}`}
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-sm font-label text-label-md hover:border-light-primary transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  view_in_ar
                </span>
                <span>Explorar en Visor 3D</span>
              </Link>
            )}

            <div className="flex flex-col items-center gap-1 pt-1 text-center">
              <Link
                to={ROUTES.quote}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
              >
                ¿Prefieres enviarnos correo?{' '}
                <span className="font-label text-light-primary underline underline-offset-2">
                  Cotizar en la web →
                </span>
              </Link>
              <span className="font-mono text-xs text-light-on-surface-variant">
                Sin compromiso · Respuesta en menos de 48 h
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Galería del proyecto (Bento Grid) */}
      <section className="bg-light-surface border-t border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Galería fotográfica
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Así quedó este proyecto
              </h2>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-md md:text-right text-pretty">
              Selecciona cualquier fotografía para ampliarla y recorrer la galería completa.
            </p>
          </div>

          {featuredGallery.length === 1 && (
            <figure className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <button
                type="button"
                onClick={() => setLightbox({ items: galeriaFotos, index: 0 })}
                className="group relative block w-full aspect-[21/9] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <img
                  src={featuredGallery[0].url}
                  alt={featuredGallery[0].alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                {featuredGallery[0].caption && (
                  <span className="absolute bottom-4 left-4 right-14 text-left font-body text-body-md text-white">
                    {featuredGallery[0].caption}
                  </span>
                )}
                <span
                  className="material-symbols-outlined absolute bottom-4 right-4 rounded-full bg-white/90 text-light-primary p-1.5 text-title-md opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                >
                  zoom_in
                </span>
              </button>
            </figure>
          )}

          {featuredGallery.length === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {featuredGallery.map((foto, idx) => (
                <figure
                  key={`${foto.url}-${idx}`}
                  className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low"
                >
                  <button
                    type="button"
                    onClick={() => setLightbox({ items: galeriaFotos, index: idx })}
                    className="group relative block w-full aspect-[16/10] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <img
                      src={foto.url}
                      alt={foto.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                    <span className="absolute top-3 left-3 rounded bg-white/90 px-2 py-0.5 font-mono text-xs text-light-primary">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {foto.caption && (
                      <span className="absolute bottom-3 left-3 right-12 text-left font-body text-body-sm text-white">
                        {foto.caption}
                      </span>
                    )}
                    <span
                      className="material-symbols-outlined absolute bottom-3 right-3 rounded-full bg-white/90 text-light-primary p-1 text-base opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      zoom_in
                    </span>
                  </button>
                </figure>
              ))}
            </div>
          )}

          {featuredGallery.length >= 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
              <figure className="lg:col-span-7 lg:row-span-2 rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                <button
                  type="button"
                  onClick={() => setLightbox({ items: galeriaFotos, index: 0 })}
                  aria-label={`Ampliar foto: ${featuredGallery[0].caption ?? featuredGallery[0].alt}`}
                  className="group relative block w-full h-full aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <img
                    src={featuredGallery[0].url}
                    alt={featuredGallery[0].alt}
                    className="lg:absolute lg:inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <span className="absolute top-4 left-4 rounded bg-white/90 px-2.5 py-0.5 font-mono text-xs text-light-primary shadow-sm">
                    01 · Destacada
                  </span>
                  {featuredGallery[0].caption && (
                    <span className="absolute bottom-4 left-4 right-14 text-left font-title text-title-md text-white text-balance">
                      {featuredGallery[0].caption}
                    </span>
                  )}
                  <span
                    className="material-symbols-outlined absolute bottom-4 right-4 rounded-full bg-white/90 text-light-primary p-1.5 text-title-md opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    zoom_in
                  </span>
                </button>
              </figure>

              {featuredGallery.slice(1, 3).map((foto, offsetIdx) => {
                const idx = offsetIdx + 1;
                return (
                  <figure
                    key={`${foto.url}-${idx}`}
                    className="lg:col-span-5 rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low"
                  >
                    <button
                      type="button"
                      onClick={() => setLightbox({ items: galeriaFotos, index: idx })}
                      aria-label={`Ampliar foto: ${foto.caption ?? foto.alt}`}
                      className="group relative block w-full h-full aspect-[16/9] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <img
                        src={foto.url}
                        alt={foto.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <span className="absolute top-3 left-3 rounded bg-white/90 px-2 py-0.5 font-mono text-xs text-light-primary shadow-sm">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {foto.caption && (
                        <span className="absolute bottom-3 left-3 right-12 text-left font-body text-body-sm text-white text-pretty">
                          {foto.caption}
                        </span>
                      )}
                      <span
                        className="material-symbols-outlined absolute bottom-3 right-3 rounded-full bg-white/90 text-light-primary p-1 text-base opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      >
                        zoom_in
                      </span>
                    </button>
                  </figure>
                );
              })}
            </div>
          )}

          {extraGallery.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              {extraGallery.map((foto, offsetIdx) => {
                const idx = offsetIdx + 3;
                return (
                  <figure
                    key={`${foto.url}-${idx}`}
                    className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low"
                  >
                    <button
                      type="button"
                      onClick={() => setLightbox({ items: galeriaFotos, index: idx })}
                      aria-label={`Ampliar foto: ${foto.caption ?? foto.alt}`}
                      className="group relative block w-full aspect-[16/10] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <img
                        src={foto.url}
                        alt={foto.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 rounded bg-white/90 px-2 py-0.5 font-mono text-xs text-light-primary shadow-sm">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {foto.caption && (
                        <span className="absolute bottom-3 left-3 right-12 text-left font-body text-body-sm text-white">
                          {foto.caption}
                        </span>
                      )}
                      <span
                        className="material-symbols-outlined absolute bottom-3 right-3 rounded-full bg-white/90 text-light-primary p-1 text-base opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      >
                        zoom_in
                      </span>
                    </button>
                  </figure>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Preguntas frecuentes */}
      <section className="bg-light-surface-container-low border-t border-light-outline-variant py-section-md">
        <div className="max-w-4xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs text-center">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Resolvemos tus dudas
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="glass-light rounded-lg px-gutter-lg border border-light-outline-variant divide-y divide-light-outline-variant shadow-sm">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-gutter-md">
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors">
                  <span>{faq.question}</span>
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="mt-gutter-sm font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Cobertura local */}
      <section className="bg-light-surface border-t border-light-outline-variant py-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-center sm:text-left">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-2xl text-light-secondary shrink-0"
              aria-hidden="true"
            >
              location_on
            </span>
            <p className="font-body text-body-md text-light-on-surface">
              Atención para empresas y particulares en{' '}
              <span className="font-label text-light-primary">
                Naucalpan, Huixquilucan, Atizapán, Tlalnepantla
              </span>{' '}
              y todo el {CONTACT.coverage}.
            </p>
          </div>
          <Link
            to={ROUTES.quote}
            className="shrink-0 inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
          >
            <span>Cotización sin costo</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>

      {/* 6. Proyectos relacionados */}
      {relatedProjects.length > 0 && (
        <section className="bg-light-surface-container-low border-t border-light-outline-variant py-section-md">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Más trabajo realizado
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Proyectos relacionados
                </h2>
              </div>
              <Link
                to={ROUTES.projects}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors"
              >
                <span>Ver portafolio completo</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`${ROUTES.projects}/${rel.slug}`}
                  className="glass-light rounded-lg overflow-hidden border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col justify-between group shadow-sm"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface border-b border-light-outline-variant">
                    <img
                      src={rel.image ?? STITCH_IMAGES.meridianCampus}
                      alt={rel.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-xs">
                      {rel.categoryLabel && (
                        <span className="font-mono text-mono-sm text-light-secondary uppercase">
                          {rel.categoryLabel}
                        </span>
                      )}
                      <h3 className="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                        {rel.title}
                      </h3>
                      {(rel.subtitle || rel.description) && (
                        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty line-clamp-2">
                          {rel.subtitle || rel.description}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary">
                      <span>Ver proyecto</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox con navegación */}
      {activeLightboxImage && lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxImage.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Cerrar imagen"
            className="absolute top-4 right-4 rounded-full bg-white/15 hover:bg-white/25 text-white p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="material-symbols-outlined text-2xl" aria-hidden="true">
              close
            </span>
          </button>

          {lightbox.items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index - 1 + prev.items.length) % prev.items.length,
                        }
                      : null
                  );
                }}
                aria-label="Imagen anterior"
                className="absolute left-3 sm:left-6 rounded-full bg-white/15 hover:bg-white/25 text-white p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  chevron_left
                </span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index + 1) % prev.items.length,
                        }
                      : null
                  );
                }}
                aria-label="Siguiente imagen"
                className="absolute right-3 sm:right-6 rounded-full bg-white/15 hover:bg-white/25 text-white p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </>
          )}

          <figure
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl max-h-[90vh] flex flex-col items-center gap-3"
          >
            <img
              src={activeLightboxImage.url}
              alt={activeLightboxImage.alt}
              className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />
            <div className="flex flex-col items-center gap-1 text-center">
              {activeLightboxImage.caption && (
                <figcaption className="text-sm text-white/95 max-w-2xl">
                  {activeLightboxImage.caption}
                </figcaption>
              )}
              {lightbox.items.length > 1 && (
                <span className="font-mono text-xs text-white/65">
                  {lightbox.index + 1} / {lightbox.items.length}
                </span>
              )}
            </div>
          </figure>
        </div>
      )}
    </Layout>
  );
}