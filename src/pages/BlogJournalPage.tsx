import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { ROUTES } from '../data/navigation';
import { sanityClient, urlFor } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';

export type BlogTopic = 'topografia' | 'arquitectura' | 'construccion' | 'tecnologia';

type TopicFilter = 'all' | BlogTopic;

export interface BlogArticleSummary {
  slug: string;
  topic: BlogTopic;
  topicLabel: string;
  title: string;
  excerpt: string;
  readTime: string;
  dateLabel?: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

interface BlogPageCMS {
  headerTag?: string;
  edicionLabel?: string;
  headerTitulo?: string;
  headerDescripcion?: string;
  newsletterTitulo?: string;
  newsletterDescripcion?: string;
  seo?: SanitySeoData;
}

interface ArticuloCMS {
  _id: string;
  title: string;
  slug?: { current: string };
  destacado?: boolean;
  topic?: BlogTopic;
  fechaPublicacion?: string;
  readTime?: string;
  image?: any;
  imageAlt?: string;
  excerpt?: string;
}

interface BlogQueryResult {
  pagina: BlogPageCMS | null;
  articulos: ArticuloCMS[];
}

const TOPIC_LABELS: Record<BlogTopic, string> = {
  topografia: 'Topografía',
  arquitectura: 'Arquitectura',
  construccion: 'Construcción',
  tecnologia: 'Tecnología',
};

const TOPIC_TABS: { id: TopicFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'topografia', label: 'Topografía' },
  { id: 'arquitectura', label: 'Arquitectura' },
  { id: 'construccion', label: 'Construcción' },
  { id: 'tecnologia', label: 'Tecnología' },
];

const BLOG_QUERY = `{
  "pagina": *[_type == "blogPage"][0],
  "articulos": *[_type == "articulo" && defined(slug.current)]
    | order(destacado desc, fechaPublicacion desc){
      _id,
      title,
      slug,
      destacado,
      topic,
      fechaPublicacion,
      readTime,
      image,
      imageAlt,
      excerpt
    }
}`;

export function BlogJournalPage() {
  const [topic, setTopic] = useState<TopicFilter>('all');
  const [cmsArticles, setCmsArticles] = useState<ArticuloCMS[]>([]);
  const [pageCms, setPageCms] = useState<BlogPageCMS | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [email, setEmail] = useState('');
  const [subscriptionNotice, setSubscriptionNotice] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFetchError(false);

    sanityClient
      .fetch<BlogQueryResult>(BLOG_QUERY)
      .then((data) => {
        if (cancelled) return;
        setCmsArticles(Array.isArray(data?.articulos) ? data.articulos : []);
        setPageCms(data?.pagina ?? null);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error cargando artículos desde Sanity:', err);
        if (!cancelled) {
          setFetchError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const allArticles: BlogArticleSummary[] = cmsArticles
    .filter((a) => Boolean(a.slug?.current))
    .map((a) => {
      const safeTopic: BlogTopic =
        a.topic && a.topic in TOPIC_LABELS ? a.topic : 'topografia';

      return {
        slug: a.slug!.current,
        topic: safeTopic,
        topicLabel: TOPIC_LABELS[safeTopic],
        title: a.title,
        excerpt: a.excerpt ?? '',
        readTime: (a.readTime ?? '5 MIN DE LECTURA').toUpperCase(),
        dateLabel: a.fechaPublicacion,
        image: a.image
          ? urlFor.image(a.image).width(1200).url()
          : STITCH_IMAGES.surveyingField,
        imageAlt: a.image?.alt ?? a.imageAlt ?? a.title,
        featured: Boolean(a.destacado),
      };
    });

  const featured = allArticles.find((a) => a.featured) ?? allArticles[0];
  const restArticles = featured ? allArticles.filter((a) => a.slug !== featured.slug) : [];

  const showFeatured = Boolean(
    !loading && !fetchError && featured && (topic === 'all' || featured.topic === topic)
  );
  const visibleRest =
    topic === 'all' ? restArticles : restArticles.filter((a) => a.topic === topic);

  const totalLabel = loading
    ? 'Cargando artículos…'
    : fetchError
      ? 'Error al cargar'
      : `${allArticles.length} ${allArticles.length === 1 ? 'artículo disponible' : 'artículos disponibles'}`;

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Ingresa un correo electrónico válido.');
      emailInputRef.current?.focus();
      return;
    }
    setEmailError(null);
    setSubscriptionNotice(
      `Se preparó una solicitud para ${trimmed}. Envíala desde tu correo para completar la suscripción.`
    );
    window.location.href = `mailto:qc.topografia@gmail.com?subject=${encodeURIComponent('Suscripción a Boletín Técnico QC')}&body=${encodeURIComponent(`Hola, deseo recibir sus notas técnicas en el correo: ${trimmed}`)}`;
    setEmail('');
  };

  return (
    <Layout
      seo={pageCms?.seo}
      seoTitle="Blog Técnico — Topografía & Arquitectura QC"
      seoDescription={pageCms?.headerDescripcion}
    >
      {/* 1. Cabecera del Blog */}
      <section className="bg-light-surface pt-section-md pb-gutter-xl border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              {pageCms?.headerTag ?? 'Publicación Técnica · Topografía & Arquitectura QC'}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {pageCms?.edicionLabel ?? 'EDICIÓN 2026'}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-3xl">
              {pageCms?.headerTitulo ?? 'Conocimiento que transforma proyectos.'}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {pageCms?.headerDescripcion ??
                'Artículos, análisis y conocimientos sobre topografía, arquitectura, construcción e innovación tecnológica.'}
            </p>
          </div>

          {/* Categorías de Artículos */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filtrar artículos por categoría"
            >
              {TOPIC_TABS.map((t) => {
                const active = topic === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTopic(t.id)}
                    className={`inline-flex min-h-11 items-center whitespace-nowrap border-b-2 px-gutter-sm font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      active
                        ? 'text-light-primary border-light-secondary'
                        : 'text-light-on-surface-variant hover:text-light-primary border-transparent'
                    }`}
                  >
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
              {totalLabel}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Artículo Destacado y Últimos Artículos (siempre montado para data-reveal) */}
      <section data-reveal className="bg-light-surface pt-section-sm pb-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-section-md">
          {loading ? (
            <div role="status" aria-label="Cargando artículos" className="flex flex-col gap-section-md animate-pulse">
              <div className="grid grid-cols-1 lg:grid-cols-12 rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                <div className="lg:col-span-5 p-gutter-xl lg:p-page-margin flex flex-col justify-between gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="h-4 w-44 rounded bg-light-surface" />
                    <div className="h-10 w-5/6 rounded bg-light-surface" />
                    <div className="h-4 w-full rounded bg-light-surface" />
                    <div className="h-4 w-3/4 rounded bg-light-surface" />
                  </div>
                  <div className="h-4 w-32 rounded bg-light-surface" />
                </div>
                <div className="lg:col-span-7 min-h-[260px] lg:min-h-[440px] bg-light-surface" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-section-sm">
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-gutter-md border-b border-light-outline-variant pb-gutter-xl"
                  >
                    <div className="aspect-[16/10] w-full rounded-sm bg-light-surface-container-low" />
                    <div className="h-4 w-36 rounded bg-light-surface-container-low" />
                    <div className="h-7 w-4/5 rounded bg-light-surface-container-low" />
                    <div className="h-4 w-full rounded bg-light-surface-container-low" />
                  </div>
                ))}
              </div>
            </div>
          ) : fetchError ? (
            <div className="rounded-sm border border-light-outline-variant bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <span
                className="material-symbols-outlined text-display-md text-light-secondary"
                aria-hidden="true"
              >
                cloud_off
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                No pudimos cargar los artículos
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                No están disponibles en este momento. Inténtalo de nuevo en unos instantes.
              </p>
              <button
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
                className="inline-flex min-h-11 items-center justify-center border border-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-light-primary hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                Intentar de nuevo
              </button>
            </div>
          ) : (
            <>
              {/* Artículo Destacado */}
              {showFeatured && featured && (
                <article className="journal-entry group grid grid-cols-1 lg:grid-cols-12 rounded-sm overflow-hidden border border-light-outline-variant bg-light-primary text-light-on-primary">
                  <div className="lg:col-span-5 p-gutter-xl lg:p-page-margin flex flex-col justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-md">
                      <div className="flex items-center justify-between gap-gutter-sm border-b border-light-on-primary/20 pb-gutter-sm">
                        <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                          {featured.topicLabel} · Artículo destacado
                        </span>
                      </div>

                      <h2 className="font-display text-headline-lg text-light-on-primary text-balance">
                        <Link
                          to={ROUTES.blogArticle(featured.slug)}
                          className="hover:text-light-secondary-container transition-colors duration-state-change"
                        >
                          {featured.title}
                        </Link>
                      </h2>

                      <p className="font-body text-body-md text-light-on-primary/85 text-pretty">
                        {featured.excerpt}
                      </p>
                    </div>

                    <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-on-primary/20">
                      <div className="flex items-center justify-between gap-gutter-md">
                        <span className="font-mono text-mono-sm text-light-on-primary/80 uppercase">
                          {featured.dateLabel ?? 'EDICIÓN 2026'}
                        </span>
                        <span className="font-mono text-mono-sm text-light-secondary-container tabular-nums">
                          {featured.readTime}
                        </span>
                      </div>

                      <Link
                        to={ROUTES.blogArticle(featured.slug)}
                        className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-on-primary hover:text-light-secondary-container transition-colors duration-state-change"
                      >
                        <span>Leer artículo</span>
                        <span
                          className="material-symbols-outlined text-title-md arrow-shift"
                          aria-hidden="true"
                        >
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>

                  <Link
                    to={ROUTES.blogArticle(featured.slug)}
                    className="lg:col-span-7 relative min-h-[260px] lg:min-h-[440px] overflow-hidden bg-light-surface-container-low block"
                  >
                    <img
                      src={featured.image}
                      alt={featured.imageAlt}
                      width={1400}
                      height={875}
                      loading="lazy"
                      className="w-full h-full object-cover editorial-img"
                    />
                  </Link>
                </article>
              )}

              {/* Últimos Artículos o estado vacío */}
              {(!showFeatured || visibleRest.length > 0) && (
                <div className="flex flex-col gap-gutter-xl">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant">
                    <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                      Últimos artículos
                    </h2>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                      {visibleRest.length}{' '}
                      {visibleRest.length === 1 ? 'artículo visible' : 'artículos visibles'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-section-sm">
                    {!showFeatured && visibleRest.length === 0 && (
                      <div className="md:col-span-2 rounded-sm border border-light-outline-variant bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                        <span className="font-mono text-mono-sm text-light-secondary uppercase">
                          Publicación técnica en preparación
                        </span>
                        <h3 className="font-headline text-headline-md text-light-on-surface">
                          {topic === 'all'
                            ? 'Aún no hay artículos publicados'
                            : 'Aún no hay artículos publicados en esta categoría'}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                          Los artículos técnicos se publican desde Sanity Studio. Suscríbete abajo
                          o contáctanos si tienes alguna consulta técnica.
                        </p>
                      </div>
                    )}

                    {visibleRest.map((article) => (
                      <article
                        key={article.slug}
                        className="journal-entry group flex flex-col gap-gutter-md border-b border-light-outline-variant pb-gutter-xl"
                      >
                        <Link
                          to={ROUTES.blogArticle(article.slug)}
                          className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container-low block"
                        >
                          <img
                            src={article.image}
                            alt={article.imageAlt}
                            width={960}
                            height={600}
                            loading="lazy"
                            className="w-full h-full object-cover editorial-img"
                          />
                        </Link>
                        <div className="flex flex-col gap-gutter-xs">
                          <div className="flex items-center justify-between gap-gutter-sm">
                            <span
                              className={`font-mono text-mono-sm uppercase ${
                                article.topic === 'arquitectura' || article.topic === 'tecnologia'
                                  ? 'text-light-secondary'
                                  : 'text-light-primary'
                              }`}
                            >
                              {article.topicLabel}
                            </span>
                            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                              {article.readTime}
                            </span>
                          </div>
                          <h3 className="font-headline text-headline-md text-light-on-surface text-balance group-hover:text-light-primary transition-colors duration-state-change">
                            <Link to={ROUTES.blogArticle(article.slug)}>{article.title}</Link>
                          </h3>
                          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                            {article.excerpt}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 3. Boletín Técnico */}
      <section data-reveal className="bg-light-surface-container-low border-t border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Boletín Técnico
            </span>
            <h2 className="font-display text-headline-lg text-light-on-surface text-balance">
              {pageCms?.newsletterTitulo ?? 'Manténgase informado sobre nuevas publicaciones.'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-xl">
              {pageCms?.newsletterDescripcion ??
                'Reciba un aviso discreto cuando publiquemos nuevos artículos sobre topografía, arquitectura y tecnología aplicada, o comuníquese directamente con nuestro equipo.'}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row sm:items-start gap-gutter-sm">
              <div className="min-w-0 flex-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  Correo electrónico
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  spellCheck={false}
                  ref={emailInputRef}
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? 'newsletter-email-error' : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="Ej. nombre@empresa.com…"
                  className="min-h-11 w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus-visible:outline-none"
                />
                {emailError && (
                  <p id="newsletter-email-error" className="mt-gutter-xs font-body text-body-sm text-light-error" role="alert">
                    {emailError}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="min-h-11 shrink-0 whitespace-nowrap inline-flex items-center justify-center rounded bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg btn-depth hover:bg-brand-navy transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>Solicitar por correo</span>
              </button>
            </form>
            <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
              <span
                className={`font-body text-body-sm ${
                  subscriptionNotice ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
                role="status"
              >
                {subscriptionNotice
                  ? subscriptionNotice
                  : 'Sin envíos comerciales. Solo notas técnicas.'}
              </span>
              <Link
                to={ROUTES.quote}
                className="shrink-0 font-label text-label-md text-light-secondary hover:text-light-tertiary transition-colors duration-state-change"
              >
                <span>Contactar al estudio →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}