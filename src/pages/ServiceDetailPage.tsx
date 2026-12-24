import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { buildWhatsAppUrl } from '../data/contact';
import { ROUTES } from '../data/navigation';
import { sanityClient } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';
import { useDialogFocus } from '../hooks/useDialogFocus';

interface ImagenCMS {
  url?: string;
  alt?: string;
  caption?: string;
}

interface EntregableCMS {
  titulo: string;
  descripcion?: string;
  formato?: string;
  imagen?: ImagenCMS;
}

interface EntregableItem {
  titulo: string;
  descripcion?: string;
  formato?: string;
  imagen: string;
  alt?: string;
  caption?: string;
}

interface AplicacionCMS {
  title: string;
  description?: string;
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

interface RelatedServiceCMS {
  title: string;
  slug: string;
  categoria?: 'topografia' | 'infraestructura' | 'arquitectura';
  badge?: string;
  summary?: string;
}

interface ServicioDetalleCMS {
  title: string;
  slug: { current: string };
  categoria?: 'topografia' | 'infraestructura' | 'arquitectura';
  badge?: string;
  summary: string;
  imagenPrincipal?: ImagenCMS;
  galeria?: ImagenCMS[];
  overviewHeading?: string;
  descripcionCompleta?: string;
  specs?: { label: string; value: string }[];
  aplicaciones?: AplicacionCMS[];
  scopeItems?: string[];
  entregables?: (string | EntregableCMS)[];
  faqs?: FaqItem[];
  ctaHeading?: string;
  ctaText?: string;
  seo?: SanitySeoData;
}

interface ServicePageQueryResult {
  servicio: ServicioDetalleCMS | null;
  otrosServicios: RelatedServiceCMS[];
}

const SERVICIO_PAGE_QUERY = `{
  "servicio": *[_type == "servicio" && slug.current == $slug][0]{
    ...,
    "imagenPrincipal": imagenPrincipal{..., "url": asset->url},
    "galeria": galeria[]{..., "url": asset->url},
    "entregables": select(
      defined(entregables[0].titulo) => entregables[]{
        ...,
        "imagen": imagen{..., "url": asset->url}
      },
      entregables
    )
  },
  "otrosServicios": *[_type == "servicio" && defined(slug.current) && slug.current != $slug]
    | order(title asc){
      title,
      "slug": slug.current,
      categoria,
      badge,
      summary
    }
}`;

const CATEGORY_LABELS: Record<string, string> = {
  topografia: 'Topografía y medición de terrenos',
  infraestructura: 'Infraestructura y proyectos de obra',
  arquitectura: 'Arquitectura y planos',
};

const DEFAULT_SPECS_BY_CATEGORY: Record<string, { label: string; value: string }[]> = {
  topografia: [
    { label: 'Precisión en campo', value: 'Al milímetro (±2 mm)' },
    { label: '¿Qué recibes?', value: 'Planos digitales e impresos (PDF)' },
    { label: 'Cobertura', value: 'Estado de México y CDMX' },
    { label: 'Tiempo de cotización', value: 'Menos de 48 h (sin costo)' },
  ],
  arquitectura: [
    { label: 'Visualización', value: 'Modelos 3D antes de construir' },
    { label: '¿Qué recibes?', value: 'Planos listos para construir y PDF' },
    { label: 'Enfoque', value: 'Residencial, comercial e industrial' },
    { label: 'Tiempo de cotización', value: 'Menos de 48 h (sin costo)' },
  ],
  infraestructura: [
    { label: 'Precisión en obra', value: 'Control al milímetro (±2 mm)' },
    { label: '¿Qué recibes?', value: 'Trazo, niveles y planos finales' },
    { label: 'Cobertura', value: 'Estado de México y CDMX' },
    { label: 'Tiempo de cotización', value: 'Menos de 48 h (sin costo)' },
  ],
};

function getDefaultDeliverables(
  categoryId: string,
  heroImage: string
): EntregableItem[] {
  const secondaryImage = STITCH_IMAGES.surveyingField;

  if (categoryId === 'arquitectura') {
    return [
      {
        titulo: 'Diseño y distribución de espacios',
        descripcion:
          'Propuesta funcional adaptada a las medidas reales de tu terreno y presupuesto.',
        formato: 'Planos · PDF',
        imagen: heroImage,
      },
      {
        titulo: 'Vistas y modelo 3D',
        descripcion:
          'Recorre visualmente cómo quedará tu proyecto antes de iniciar la obra.',
        formato: 'Imágenes · 3D',
        imagen: secondaryImage,
      },
      {
        titulo: 'Planos listos para construir',
        descripcion:
          'Información clara y acotada para que tu equipo de obra trabaje sin dudas.',
        formato: 'DWG · PDF',
        imagen: secondaryImage,
      },
      {
        titulo: 'Cuadro general de áreas',
        descripcion:
          'Resumen fácil de leer con metros cuadrados por nivel y por espacio.',
        formato: 'PDF',
        imagen: heroImage,
      },
    ];
  }

  if (categoryId === 'infraestructura') {
    return [
      {
        titulo: 'Trazo exacto en el terreno',
        descripcion:
          'Marcación física de ejes y puntos clave para arrancar sobre bases firmes.',
        formato: 'En sitio',
        imagen: secondaryImage,
      },
      {
        titulo: 'Verificación de niveles al milímetro',
        descripcion:
          'Revisión periódica durante el avance para evitar desniveles o retrabajos.',
        formato: 'Reporte · PDF',
        imagen: heroImage,
      },
      {
        titulo: 'Registro fotográfico de avances',
        descripcion:
          'Respaldo visual ordenado de cada etapa verificada en la obra.',
        formato: 'PDF',
        imagen: heroImage,
      },
      {
        titulo: 'Planos de obra terminada',
        descripcion:
          'Versión final actualizada con las medidas reales de lo que se construyó.',
        formato: 'DWG · PDF',
        imagen: secondaryImage,
      },
    ];
  }

  return [
    {
      titulo: 'Plano de medidas reales',
      descripcion:
        'Dimensiones exactas de tu terreno listas para diseñar o construir sin errores.',
      formato: 'DWG · PDF',
      imagen: heroImage,
    },
    {
      titulo: 'Límites y colindancias claras',
      descripcion:
        'Identificación precisa de dónde empieza y termina tu propiedad.',
      formato: 'Plano · Fotos',
      imagen: secondaryImage,
    },
    {
      titulo: 'Forma y desniveles del terreno',
      descripcion:
        'Representación clara de pendientes para aprovechar mejor cada metro cuadrado.',
      formato: 'Modelo · PDF',
      imagen: secondaryImage,
    },
    {
      titulo: 'Reporte visual de campo',
      descripcion:
        'Explicación sencilla acompañada de fotografías reales tomadas durante la visita.',
      formato: 'PDF',
      imagen: heroImage,
    },
  ];
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: '¿Qué necesito para cotizar?',
    answer:
      'Solo la ubicación aproximada (municipio o enlace de Google Maps) y una idea del tamaño o lo que quieres hacer. No te preocupes si aún no tienes planos.',
  },
  {
    question: '¿Cuánto tardan en enviarme la cotización?',
    answer:
      'Te respondemos sin ningún costo en menos de 48 horas hábiles por WhatsApp o correo.',
  },
  {
    question: '¿Necesito estar presente el día que visitan el terreno?',
    answer:
      'No es obligatorio, solo requerimos acceso libre a la propiedad o que alguien nos abra para poder tomar las medidas.',
  },
  {
    question: '¿Emiten factura y atienden a empresas?',
    answer:
      'Sí, facturamos y trabajamos tanto con familias y propietarios particulares como con constructoras, negocios y desarrollos corporativos.',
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

function ServiceDetailSkeleton() {
  return (
    <Layout>
      <section className="bg-light-primary text-light-on-primary py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin animate-pulse flex flex-col gap-gutter-xl">
          <div className="h-4 w-56 bg-light-on-primary/15" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="h-4 w-40 bg-light-on-primary/15" />
              <div className="h-12 w-4/5 bg-light-on-primary/15" />
              <div className="h-5 w-full bg-light-on-primary/15" />
              <div className="h-5 w-2/3 bg-light-on-primary/15" />
              <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
                <div className="h-12 w-52 bg-light-on-primary/15" />
                <div className="h-12 w-44 bg-light-on-primary/15" />
              </div>
            </div>
            <div className="lg:col-span-5 aspect-[16/11] bg-light-on-primary/15" />
          </div>
        </div>
      </section>
      <section className="bg-light-surface-variant/50 py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin animate-pulse grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="h-56 bg-light-surface" />
            <div className="h-56 bg-light-surface" />
            <div className="h-56 bg-light-surface" />
            <div className="h-56 bg-light-surface" />
          </div>
          <div className="lg:col-span-5 h-72 bg-light-surface" />
        </div>
      </section>
    </Layout>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [cmsService, setCmsService] = useState<ServicioDetalleCMS | null>(null);
  const [relatedServices, setRelatedServices] = useState<RelatedServiceCMS[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const lightboxRef = useDialogFocus<HTMLDivElement>(Boolean(lightbox));

  useEffect(() => {
    if (!slug) {
      setCmsService(null);
      setRelatedServices([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setCmsService(null);
    setRelatedServices([]);
    setLightbox(null);
    window.scrollTo(0, 0);

    sanityClient
      .fetch<ServicePageQueryResult>(SERVICIO_PAGE_QUERY, { slug })
      .then((data) => {
        if (cancelled) return;

        const current = data?.servicio ?? null;
        const currentCategory = current?.categoria;

        const sortedRelated = [...(data?.otrosServicios ?? [])]
          .sort((a, b) => {
            const aMatch = currentCategory && a.categoria === currentCategory ? 1 : 0;
            const bMatch = currentCategory && b.categoria === currentCategory ? 1 : 0;
            return bMatch - aMatch;
          })
          .slice(0, 3);

        setCmsService(current);
        setRelatedServices(sortedRelated);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error cargando detalle del servicio:', err);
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
    return <ServiceDetailSkeleton />;
  }

  if (!cmsService) {
    return (
      <Layout>
        <section className="bg-light-surface py-section">
          <div className="max-w-3xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
            <span className="font-mono text-xs text-light-secondary uppercase">
              404 · Servicio no encontrado
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              No encontramos el servicio solicitado
            </h1>
            <Link
              to={ROUTES.services}
              className="mt-gutter-sm inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md font-label text-label-lg"
            >
              <span>Volver a todos los servicios</span>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const title = cmsService.title;
  const summary = cmsService.summary ?? '';
  const categoryId = cmsService.categoria ?? 'topografia';
  const eyebrowBadge =
    cmsService.badge ??
    (cmsService.categoria ? CATEGORY_LABELS[cmsService.categoria] : undefined) ??
    'Resumen del Servicio';

  const heroImage = cmsService.imagenPrincipal?.url ?? STITCH_IMAGES.surveyingField;
  const heroAlt = cmsService.imagenPrincipal?.alt ?? title;

  const whatsappUrl = buildWhatsAppUrl(
    `Hola, estoy interesado por el servicio de ${title || slug}`
  );

  // Galería del servicio (si aún no suben fotos en Sanity, usa 3 espacios temporales de respaldo)
  const rawGaleria: ImagenCMS[] = (cmsService.galeria ?? []).filter((f) => Boolean(f?.url));
  const galeriaFotos: LightboxImage[] = rawGaleria.length
    ? rawGaleria.map((f, idx) => ({
        url: f.url!,
        alt: f.alt ?? `${title} — Foto ${idx + 1}`,
        caption: f.caption ?? `Etapa ${idx + 1} · ${title}`,
      }))
    : [
        {
          url: STITCH_IMAGES.surveyingField,
          alt: `${title} — Trabajo en campo`,
          caption: 'Levantamiento y revisión directa en la propiedad',
        },
        {
          url: heroImage,
          alt: `${title} — Equipo y precisión`,
          caption: 'Equipo calibrado para mediciones al milímetro',
        },
        {
          url: STITCH_IMAGES.surveyingField,
          alt: `${title} — Entrega de resultados`,
          caption: 'Revisión final y planos listos para tu proyecto',
        },
      ];

  const specs = cmsService.specs?.length
    ? cmsService.specs
    : DEFAULT_SPECS_BY_CATEGORY[categoryId] ?? DEFAULT_SPECS_BY_CATEGORY.topografia;

  // Entregables con imagen en cada tarjeta (soporta objetos nuevos y string[] previo de Sanity)
  const entregables: EntregableItem[] = cmsService.entregables?.length
    ? cmsService.entregables.map((item, idx) => {
        const fallbackImg = idx % 2 === 0 ? heroImage : STITCH_IMAGES.surveyingField;
        if (typeof item === 'string') {
          return {
            titulo: item,
            imagen: fallbackImg,
            alt: item,
          };
        }
        return {
          titulo: item.titulo,
          descripcion: item.descripcion,
          formato: item.formato,
          imagen: item.imagen?.url ?? fallbackImg,
          alt: item.imagen?.alt ?? item.titulo,
          caption: item.imagen?.caption ?? item.titulo,
        };
      })
    : getDefaultDeliverables(categoryId, heroImage);

  const entregablesLightboxItems: LightboxImage[] = entregables.map((e) => ({
    url: e.imagen,
    alt: e.alt ?? e.titulo,
    caption: e.caption ?? (e.descripcion ? `${e.titulo} — ${e.descripcion}` : e.titulo),
  }));

  const overviewHeading = cmsService.overviewHeading ?? '¿Qué incluye este servicio?';
  const descripcionCompleta = cmsService.descripcionCompleta;
  const scopeItems = (cmsService.scopeItems ?? []).filter(Boolean);
  const aplicaciones = (cmsService.aplicaciones ?? []).filter((a) => Boolean(a?.title));

  // FAQs alineadas con el esquema de Sanity (question / answer)
  const faqs = cmsService.faqs?.length ? cmsService.faqs : DEFAULT_FAQS;

  const activeLightboxImage = lightbox ? lightbox.items[lightbox.index] : null;
  const featuredGallery = galeriaFotos.slice(0, 3);
  const extraGallery = galeriaFotos.slice(3);

  return (
    <Layout
      seo={cmsService.seo}
      seoTitle={title ? `${title} — Topografía & Arquitectura QC` : undefined}
      seoDescription={summary}
      seoImage={heroImage}
    >
      <section className="relative overflow-hidden bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-gutter-xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-gutter-sm font-mono text-xs text-light-on-primary/70"
          >
            <Link to={ROUTES.services} className="hover:text-light-on-primary transition-colors">
              Servicios
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-primary">{title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="font-mono text-xs text-light-on-primary/70 uppercase">
                {eyebrowBadge}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
                {title}
              </h1>
              <p className="font-body text-body-lg leading-relaxed text-light-on-primary/80 text-pretty max-w-2xl">
                {summary}
              </p>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta-sheen inline-flex items-center gap-gutter-sm border border-light-secondary bg-light-secondary text-light-on-secondary hover:bg-light-on-primary hover:text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
                >
                  <WhatsAppIcon />
                  <span>Cotizar este servicio</span>
                </a>
                <Link
                  to={ROUTES.services}
                  className="inline-flex items-center gap-gutter-sm border border-light-on-primary/40 bg-transparent text-light-on-primary px-gutter-lg py-gutter-md font-label text-label-lg hover:bg-light-on-primary/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary"
                >
                  <span>Ver todos los servicios</span>
                </Link>
              </div>
              <Link
                to={ROUTES.quote}
                className="w-fit inline-flex items-center gap-gutter-sm font-body text-body-md text-light-on-primary/75 hover:text-light-on-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary"
              >
                <span>¿Prefieres recibir la propuesta por correo? Cotizar aquí</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightbox({
                  items: [
                    {
                      url: heroImage,
                      alt: heroAlt,
                      caption: cmsService.imagenPrincipal?.caption ?? title,
                    },
                  ],
                  index: 0,
                })
              }
              aria-label={`Ampliar imagen principal de ${title}`}
              className="lg:col-span-5 group relative aspect-[16/11] overflow-hidden bg-light-surface-variant cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
            >
              <img
                src={heroImage}
                alt={heroAlt}
                width={1200}
                height={825}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-light-primary/50 via-transparent to-transparent" aria-hidden="true" />
              <span
                className="material-symbols-outlined absolute bottom-gutter-md right-gutter-md bg-light-surface text-light-primary p-gutter-sm text-title-md opacity-100 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                aria-hidden="true"
              >
                zoom_in
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-light-surface-variant/50 py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            {(descripcionCompleta || scopeItems.length > 0) && (
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <span className="font-mono text-xs text-light-secondary uppercase">
                    Alcance del servicio
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                    {overviewHeading}
                  </h2>
                  {descripcionCompleta && (
                    <p className="font-body text-body-md text-light-on-surface-variant whitespace-pre-line leading-relaxed text-pretty">
                      {descripcionCompleta}
                    </p>
                  )}
                </div>

                {scopeItems.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md">
                    {scopeItems.map((scopeItem, idx) => (
                      <li
                        key={`${scopeItem}-${idx}`}
                        className="flex items-start gap-gutter-sm font-body text-body-md leading-relaxed text-light-on-surface"
                      >
                        <span
                          className="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check
                        </span>
                        <span className="text-pretty">{scopeItem}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {aplicaciones.length > 0 && (
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <span className="font-mono text-xs text-light-secondary uppercase">
                    Casos de uso
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                    ¿Para qué proyectos aplica?
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {aplicaciones.map((app, idx) => (
                    <div
                      key={`${app.title}-${idx}`}
                      className="bg-light-surface p-gutter-lg border border-light-surface-variant flex flex-col gap-gutter-md"
                    >
                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {app.title}
                      </h3>
                      {app.description && (
                        <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant text-pretty">
                          {app.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Entregables visuales en cuadrícula 2×2 */}
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-mono text-xs text-light-secondary uppercase">
                  Documentación y resultados
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Lo que te entregamos
                </h2>
                <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                  Haz clic en cualquier vista previa para ampliar los detalles.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                {entregables.map((item, idx) => {
                  const isOddLast =
                    entregables.length % 2 === 1 && idx === entregables.length - 1;
                  const numLabel = String(idx + 1).padStart(2, '0');

                  return (
                    <article
                      key={`${item.titulo}-${idx}`}
                      className={`bg-light-surface overflow-hidden border border-light-surface-variant hover:border-light-primary transition-colors flex flex-col ${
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
                        className={`group relative overflow-hidden bg-light-surface-variant cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          isOddLast
                            ? 'aspect-[16/10] w-full border-b border-light-surface-variant sm:aspect-auto sm:w-5/12 sm:min-h-[190px] sm:border-b-0 sm:border-r'
                            : 'aspect-[16/10] w-full border-b border-light-surface-variant'
                        }`}
                      >
                        <img
                          src={item.imagen}
                          alt={item.alt ?? item.titulo}
                          width={1200}
                          height={750}
                          loading="lazy"
                          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                            isOddLast ? 'sm:absolute sm:inset-0' : ''
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                        <span className="absolute top-gutter-md left-gutter-md bg-light-surface/90 px-gutter-sm py-gutter-xs font-mono text-xs text-light-primary">
                          {numLabel}
                        </span>
                        {item.formato && (
                          <span className="absolute bottom-gutter-md left-gutter-md bg-light-primary/90 px-gutter-sm py-gutter-xs font-mono text-xs text-light-on-primary">
                            {item.formato}
                          </span>
                        )}
                        <span
                          className="material-symbols-outlined absolute bottom-gutter-md right-gutter-md bg-light-surface text-light-primary p-gutter-sm text-title-md opacity-100 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                          aria-hidden="true"
                        >
                          zoom_in
                        </span>
                      </button>

                      <div className="p-gutter-lg flex flex-col justify-center gap-gutter-md flex-1">
                        <div className="flex items-start gap-gutter-sm">
                          <span
                            className="material-symbols-outlined text-title-md text-light-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <h3 className="font-title text-title-lg text-light-on-surface text-balance">
                            {item.titulo}
                          </h3>
                        </div>
                        {item.descripcion && (
                          <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant pl-7 text-pretty">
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

          <aside className="lg:col-span-5 bg-light-surface p-gutter-lg md:p-gutter-xl border border-light-surface-variant flex flex-col gap-gutter-lg lg:sticky lg:top-24">
            <div className="flex flex-col gap-gutter-sm border-b border-light-surface-variant pb-gutter-md">
              <span className="font-mono text-xs text-light-secondary uppercase">
                Datos clave del servicio
              </span>
              <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                Resumen rápido antes de pedir tu presupuesto.
              </p>
            </div>

            <dl className="flex flex-col divide-y divide-light-surface-variant">
              {specs.map((spec, idx) => (
                <div
                  key={`${spec.label}-${idx}`}
                  className="py-gutter-md flex flex-col sm:flex-row sm:items-start sm:justify-between gap-gutter-xs sm:gap-gutter-md"
                >
                  <dt className="font-body text-sm text-light-on-surface-variant">
                    {spec.label}
                  </dt>
                  <dd className="font-mono text-xs text-light-primary sm:text-right sm:max-w-[60%]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta-sheen inline-flex items-center justify-center gap-gutter-sm border border-light-secondary bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg hover:bg-light-primary hover:border-light-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <WhatsAppIcon />
              <span>Cotizar este servicio</span>
            </a>

            <div className="flex flex-col items-center gap-gutter-sm pt-gutter-sm text-center">
              <Link
                to={ROUTES.quote}
                className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors"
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

      <section className="bg-light-surface border-t border-light-surface-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-mono text-xs text-light-secondary uppercase">
                Galería en campo y planos
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Así luce nuestro trabajo
              </h2>
            </div>
            <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant max-w-md md:text-right text-pretty">
              Selecciona cualquier fotografía para ampliarla y revisar cada detalle con mayor claridad.
            </p>
          </div>

          {featuredGallery.length === 1 && (
            <figure className="overflow-hidden border border-light-surface-variant bg-light-surface-variant">
              <button
                type="button"
                onClick={() => setLightbox({ items: galeriaFotos, index: 0 })}
                className="group relative block w-full aspect-[21/9] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <img
                  src={featuredGallery[0].url}
                  alt={featuredGallery[0].alt}
                  width={1400}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                {featuredGallery[0].caption && (
                  <span className="absolute bottom-4 left-4 right-14 text-left font-body text-body-md text-white">
                    {featuredGallery[0].caption}
                  </span>
                )}
                <span
                  className="material-symbols-outlined absolute bottom-gutter-md right-gutter-md bg-light-surface text-light-primary p-gutter-sm text-title-md opacity-100 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                  aria-hidden="true"
                >
                  zoom_in
                </span>
              </button>
            </figure>
          )}

          {featuredGallery.length === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {featuredGallery.map((foto, idx) => (
                <figure
                  key={`${foto.url}-${idx}`}
                  className="overflow-hidden border border-light-surface-variant bg-light-surface-variant"
                >
                  <button
                    type="button"
                    onClick={() => setLightbox({ items: galeriaFotos, index: idx })}
                    className="group relative block w-full aspect-[16/10] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <img
                      src={foto.url}
                      alt={foto.alt}
                      width={1200}
                      height={750}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                    <span className="absolute top-gutter-md left-gutter-md bg-light-surface/90 px-gutter-sm py-gutter-xs font-mono text-xs text-light-primary">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {foto.caption && (
                      <span className="absolute bottom-gutter-md left-gutter-md right-12 text-left font-body text-body-md text-white">
                        {foto.caption}
                      </span>
                    )}
                    <span
                      className="material-symbols-outlined absolute bottom-gutter-md right-gutter-md bg-light-surface text-light-primary p-gutter-sm text-title-md opacity-100 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
              <figure className="lg:col-span-7 lg:row-span-2 overflow-hidden border border-light-surface-variant bg-light-surface-variant">
                <button
                  type="button"
                  onClick={() => setLightbox({ items: galeriaFotos, index: 0 })}
                  aria-label={`Ampliar foto: ${featuredGallery[0].caption ?? featuredGallery[0].alt}`}
                  className="group relative block w-full h-full aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <img
                    src={featuredGallery[0].url}
                    alt={featuredGallery[0].alt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    className="lg:absolute lg:inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <span className="absolute top-gutter-md left-gutter-md bg-light-surface/90 px-gutter-sm py-gutter-xs font-mono text-xs text-light-primary">
                    01 · Destacada
                  </span>
                  {featuredGallery[0].caption && (
                    <span className="absolute bottom-gutter-md left-gutter-md right-14 text-left font-title text-title-lg text-white text-balance">
                      {featuredGallery[0].caption}
                    </span>
                  )}
                  <span
                    className="material-symbols-outlined absolute bottom-gutter-md right-gutter-md bg-light-surface text-light-primary p-gutter-sm text-title-md opacity-100 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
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
                    className="lg:col-span-5 overflow-hidden border border-light-surface-variant bg-light-surface-variant"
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
                        width={1200}
                        height={675}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <span className="absolute top-gutter-md left-gutter-md bg-light-surface/90 px-gutter-sm py-gutter-xs font-mono text-xs text-light-primary">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {foto.caption && (
                        <span className="absolute bottom-gutter-md left-gutter-md right-12 text-left font-body text-body-md text-white text-pretty">
                          {foto.caption}
                        </span>
                      )}
                      <span
                        className="material-symbols-outlined absolute bottom-gutter-md right-gutter-md bg-light-surface text-light-primary p-gutter-sm text-title-md opacity-100 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {extraGallery.map((foto, offsetIdx) => {
                const idx = offsetIdx + 3;
                return (
                  <figure
                    key={`${foto.url}-${idx}`}
                    className="overflow-hidden border border-light-surface-variant bg-light-surface-variant"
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
                        width={1200}
                        height={750}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <span className="absolute top-gutter-md left-gutter-md bg-light-surface/90 px-gutter-sm py-gutter-xs font-mono text-xs text-light-primary">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {foto.caption && (
                        <span className="absolute bottom-gutter-md left-gutter-md right-12 text-left font-body text-body-md text-white">
                          {foto.caption}
                        </span>
                      )}
                      <span
                        className="material-symbols-outlined absolute bottom-gutter-md right-gutter-md bg-light-surface text-light-primary p-gutter-sm text-title-md opacity-100 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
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

      <section className="bg-light-surface-variant border-t border-light-surface-variant py-section">
        <div className="max-w-4xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md text-center">
            <span className="font-mono text-xs text-light-secondary uppercase">
              Resolvemos tus dudas
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="bg-light-surface px-gutter-lg md:px-gutter-xl border border-light-surface-variant divide-y divide-light-surface-variant">
            {faqs.map((faq, idx) => (
              <details key={`${faq.question}-${idx}`} className="group py-gutter-lg">
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-lg text-light-on-surface hover:text-light-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                  <span>{faq.question}</span>
                  <span
                    className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="mt-gutter-md font-body text-body-md leading-relaxed text-light-on-surface-variant text-pretty">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light-surface border-t border-light-surface-variant py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col md:flex-row items-start justify-between gap-gutter-lg">
          <div className="flex items-start gap-gutter-md">
            <span
              className="material-symbols-outlined text-2xl text-light-secondary shrink-0"
              aria-hidden="true"
            >
              location_on
            </span>
            <div className="flex flex-col gap-gutter-sm">
              {cmsService.ctaHeading && (
                <h2 className="font-title text-title-lg text-light-on-surface">
                  {cmsService.ctaHeading}
                </h2>
              )}
              <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                {cmsService.ctaText || (
                  <>
                    Atención para empresas y particulares en{' '}
                    <span className="font-label text-light-primary">
                      Naucalpan, Huixquilucan, Atizapán, Tlalnepantla
                    </span>{' '}
                    y todo el Estado de México y CDMX.
                  </>
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-start md:justify-end gap-gutter-md shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta-sheen inline-flex items-center gap-gutter-sm border border-light-secondary bg-light-secondary text-light-on-secondary hover:bg-light-tertiary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Cotizar este servicio</span>
            </a>
            <Link
              to={ROUTES.quote}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span>Cotización sin costo</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="bg-light-surface-variant border-t border-light-surface-variant py-section">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-mono text-xs text-light-secondary uppercase">
                  Complementa tu proyecto
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Servicios relacionados
                </h2>
              </div>
              <Link
                to={ROUTES.services}
                className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span>Ver todos</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={ROUTES.serviceDetail(rel.slug)}
                  className="bg-light-surface p-gutter-lg md:p-gutter-xl border border-light-surface-variant hover:border-light-primary transition-colors flex flex-col justify-between gap-gutter-lg group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <span className="font-mono text-xs text-light-secondary uppercase">
                      {rel.badge ||
                        (rel.categoria ? CATEGORY_LABELS[rel.categoria] : undefined) ||
                        'Servicio'}
                    </span>
                    <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                      {rel.title}
                    </h3>
                    {rel.summary && (
                      <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant text-pretty line-clamp-3">
                        {rel.summary}
                      </p>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary">
                    <span>Ver servicio</span>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox con navegación */}
      {activeLightboxImage && lightbox && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxImage.alt}
          tabIndex={-1}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setLightbox(null);
          }}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-gutter-md"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Cerrar imagen"
            className="absolute top-4 right-4 rounded-full bg-white/15 hover:bg-white/25 text-white p-gutter-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
                className="absolute left-3 sm:left-6 rounded-full bg-white/15 hover:bg-white/25 text-white p-gutter-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
                className="absolute right-3 sm:right-6 rounded-full bg-white/15 hover:bg-white/25 text-white p-gutter-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
            <div className="flex flex-col items-center gap-gutter-xs text-center">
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