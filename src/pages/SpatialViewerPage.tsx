import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ROUTES } from '../data/navigation';
import { sanityClient, urlFor } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';
import { Visor3D, MODEL_IDS, MODEL_NAMES, type ModelId } from '../components/Visor3D';
import { getScrollBehavior } from '../lib/motion';

interface Visor3dCMS {
  headerTag?: string;
  headerTitulo?: string;
  headerDescripcion?: string;
  tipologias?: {
    modelo: ModelId;
    badge?: string;
    titulo?: string;
    descripcion?: string;
    imagen?: any;
    condicion?: string;
    estrategia?: string;
    criterio?: string;
    coordenadas?: string;
  }[];
  planosTag?: string;
  planosTitulo?: string;
  planosDescripcion?: string;
  planos?: { etiqueta: string; titulo?: string; imagen?: any }[];
  variablesTitulo?: string;
  variables?: { nombre: string; respuesta?: string }[];
  disenosTag?: string;
  disenosTitulo?: string;
  disenosDescripcion?: string;
  procesoTag?: string;
  procesoTitulo?: string;
  pasos?: { titulo: string; texto?: string }[];
  seo?: SanitySeoData;
}

const VISOR3D_QUERY = `*[_type == "visor3d"][0]`;

const modelFromParam = (value: string | null): ModelId | null =>
  value && MODEL_IDS.includes(value as ModelId) ? (value as ModelId) : null;

const eyebrowClass = 'font-mono text-mono-sm text-light-secondary uppercase';
const h2Class = 'font-display text-display-md-mobile md:text-display-md text-balance';
const containerClass = 'max-w-7xl mx-auto px-gutter-lg md:px-page-margin';
const toolClass =
  'rounded border px-gutter-sm py-gutter-xs font-mono text-mono-sm transition-colors';
const toolIdle =
  'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary';
const toolActive = 'border-light-primary bg-light-primary text-light-on-primary';
const ctaClass =
  'inline-flex items-center justify-center rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-light-tertiary transition-colors';

export function SpatialViewerPage() {
  const [searchParams] = useSearchParams();
  const [cms, setCms] = useState<Visor3dCMS | null>(null);
  const [activeModel, setActiveModel] = useState<ModelId>(
    () => modelFromParam(searchParams.get('project')) ?? 'ladera'
  );
  const [planIndex, setPlanIndex] = useState(0);
  const [fetchError, setFetchError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  useEffect(() => {
    let cancelled = false;
    setFetchError(false);
    sanityClient
      .fetch<Visor3dCMS | null>(VISOR3D_QUERY)
      .then((data) => {
        if (!cancelled) setCms(data ?? null);
      })
      .catch((err) => {
        console.error('Error cargando Visor 3D desde Sanity:', err);
        if (!cancelled) setFetchError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  useEffect(() => {
    const requested = modelFromParam(searchParams.get('project'));
    if (requested) setActiveModel(requested);
  }, [searchParams]);

  const tipologias = (cms?.tipologias ?? []).filter((t) => MODEL_IDS.includes(t.modelo));
  const activeInfo = tipologias.find((t) => t.modelo === activeModel);
  const planos = cms?.planos ?? [];
  const plano = planos[planIndex] ?? planos[0];
  const variables = cms?.variables ?? [];
  const pasos = cms?.pasos ?? [];

  const names = Object.fromEntries(
    MODEL_IDS.map((id) => [id, tipologias.find((t) => t.modelo === id)?.titulo ?? MODEL_NAMES[id]])
  ) as Record<ModelId, string>;

  return (
    <Layout
      seo={cms?.seo}
      seoTitle="Visor 3D Espacial — Topografía & Arquitectura QC"
      seoDescription={cms?.headerDescripcion}
    >
      {/* Encabezado */}
      <section className="bg-light-surface border-b border-light-outline-variant py-gutter-xl">
        <div className={`${containerClass} flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg`}>
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className={eyebrowClass}>{cms?.headerTag ?? 'Exploración espacial'}</span>
            <h1 className={`${h2Class} text-light-on-surface`}>
              {cms?.headerTitulo ?? 'Visualiza el espacio antes de construir'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {cms?.headerDescripcion ??
                'Explora modelos y planos para comprender cómo se relacionan el terreno y el diseño.'}
            </p>
            {fetchError && (
              <div className="flex flex-col items-start gap-gutter-sm" role="status">
                <p className="font-body text-body-sm text-light-error">
                  El contenido adicional no está disponible en este momento.
                </p>
                <button
                  type="button"
                  onClick={() => setRetryCount((count) => count + 1)}
                  className="inline-flex min-h-11 items-center border border-light-primary px-gutter-md py-gutter-sm font-label text-label-md text-light-primary hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  Intentar de nuevo
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Visor3D
        model={activeModel}
        onModelChange={setActiveModel}
        names={names}
        coordinates={activeInfo?.coordenadas}
        details={[
          { label: 'Condición topográfica', value: activeInfo?.condicion },
          { label: 'Estrategia de desplante', value: activeInfo?.estrategia },
          { label: 'Criterio estructural', value: activeInfo?.criterio },
        ]}
      />
      <div className="flex justify-center bg-light-surface-container-low py-gutter-lg">
        <Link to={ROUTES.quote} className={ctaClass}>
          Cotizar diseño sobre mi terreno
        </Link>
      </div>

      {/* Planos */}
      {plano && (
        <section id="floor-plans" className="bg-light-surface border-b border-light-outline-variant py-section-md">
          <div className={`${containerClass} flex flex-col gap-gutter-xl`}>
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className={eyebrowClass}>{cms?.planosTag}</span>
              <h2 className={`${h2Class} text-light-on-surface`}>{cms?.planosTitulo}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{cms?.planosDescripcion}</p>
              <div className="flex flex-wrap gap-gutter-xs">
                {planos.map((p, idx) => (
                  <button
                    key={p.etiqueta}
                    type="button"
                    aria-pressed={plano === p}
                    onClick={() => setPlanIndex(idx)}
                    className={`${toolClass} ${plano === p ? toolActive : toolIdle}`}
                  >
                    {p.etiqueta}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-8 rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-primary uppercase">{plano.titulo}</span>
                {plano.imagen && (
                  <img
                    src={urlFor.image(plano.imagen).width(1200).url()}
                    alt={plano.titulo ?? plano.etiqueta}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="w-full h-auto"
                  />
                )}
              </div>

              {variables.length > 0 && (
                <div className="lg:col-span-4 glass-light rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <span className={eyebrowClass}>{cms?.variablesTitulo}</span>
                  <dl className="flex flex-col divide-y divide-light-outline-variant">
                    {variables.map((v) => (
                      <div key={v.nombre} className="py-gutter-sm flex justify-between gap-gutter-md">
                        <dt className="font-body text-body-sm text-light-on-surface-variant">{v.nombre}</dt>
                        <dd className="font-mono text-mono-sm text-light-primary text-right">{v.respuesta}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Tipologías */}
      {tipologias.length > 0 && (
        <section id="design-variety" className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
          <div className={`${containerClass} flex flex-col gap-gutter-xl`}>
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className={eyebrowClass}>{cms?.disenosTag}</span>
              <h2 className={`${h2Class} text-light-on-surface`}>{cms?.disenosTitulo}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">{cms?.disenosDescripcion}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
              {tipologias.map((card) => (
                <article
                  key={card.modelo}
                  className="group flex flex-col gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md"
                >
                  {card.imagen && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm">
                      <img
                        src={urlFor.image(card.imagen).width(1000).url()}
                        alt={card.titulo ?? MODEL_NAMES[card.modelo]}
                        width={1000}
                        height={625}
                        loading="lazy"
                        className="w-full h-full object-cover editorial-img"
                      />
                      {card.badge && (
                        <span className="absolute bottom-gutter-sm left-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                          {card.badge}
                        </span>
                      )}
                    </div>
                  )}
                  <h3 className="font-headline text-title-lg text-light-on-surface">{card.titulo}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{card.descripcion}</p>
                  <div className="mt-auto pt-gutter-sm flex justify-between gap-gutter-sm border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModel(card.modelo);
                        window.scrollTo({ top: 0, behavior: getScrollBehavior() });
                      }}
                      className="min-h-11 font-label text-label-md text-light-primary hover:text-light-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      Cargar en visor 3D
                    </button>
                    <Link to={ROUTES.quote} className="font-label text-label-md text-light-secondary hover:underline">
                      Cotizar similar →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Proceso */}
      {pasos.length > 0 && (
        <section id="topo-to-design" className="bg-light-primary text-light-on-primary py-section-md">
          <div className={`${containerClass} flex flex-col gap-gutter-xl`}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-on-primary/20">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                  {cms?.procesoTag}
                </span>
                <h2 className={`${h2Class} text-light-on-primary`}>{cms?.procesoTitulo}</h2>
              </div>
              <Link to={ROUTES.quote} className={ctaClass}>
                Cotizar levantamiento + diseño
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
              {pasos.map((paso, idx) => (
                <div key={paso.titulo} className="flex flex-col gap-gutter-xs border-l-2 border-light-secondary-container pl-gutter-md">
                  <span className="font-mono text-mono-sm text-light-secondary-container">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-headline text-title-md text-light-on-primary">{paso.titulo}</h3>
                  <p className="font-body text-body-sm text-light-on-primary/85">{paso.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}