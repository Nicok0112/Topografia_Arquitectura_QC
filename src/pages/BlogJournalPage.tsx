import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { BLOG_ARTICLES, BlogTopic } from '../data/blog';
import { ROUTES } from '../data/navigation';

type TopicFilter = 'all' | BlogTopic;

const TOPIC_TABS: { id: TopicFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'topografia', label: 'Topografía' },
  { id: 'arquitectura', label: 'Arquitectura' },
  { id: 'construccion', label: 'Construcción' },
  { id: 'tecnologia', label: 'Tecnología' },
];

export function BlogJournalPage() {
  const [topic, setTopic] = useState<TopicFilter>('all');
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);

  const featured = BLOG_ARTICLES[0];
  const restArticles = BLOG_ARTICLES.slice(1);

  const showFeatured = topic === 'all' || featured.topic === topic;
  const visibleRest =
    topic === 'all' ? restArticles : restArticles.filter((a) => a.topic === topic);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Ingresa un correo electrónico válido.');
      return;
    }
    setEmailError(null);
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <Layout>
      {/* 1. Cabecera del Blog */}
      <section className="bg-light-surface pt-section-md pb-gutter-xl border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Publicación Técnica · Topografía &amp; Arquitectura QC
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              EDICIÓN 2026
            </span>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-3xl">
              Conocimiento que transforma proyectos.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Artículos, análisis y conocimientos sobre topografía, arquitectura, construcción e
              innovación tecnológica.
            </p>
          </div>

          {/* 3. Categorías de Artículos */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <div
              className="flex flex-wrap items-center gap-gutter-lg"
              role="tablist"
              aria-label="Filtrar artículos por categoría"
            >
              {TOPIC_TABS.map((t) => {
                const active = topic === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTopic(t.id)}
                    className={`whitespace-nowrap font-label text-label-lg border-b-2 pb-gutter-xs transition-colors duration-state-change ${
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
              Artículos de muestra
            </span>
          </div>
        </div>
      </section>

      {/* 2. Artículo Destacado */}
      {showFeatured && (
        <section data-reveal className="bg-light-surface pt-section-sm pb-section-md">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
            <article className="journal-entry group grid grid-cols-1 lg:grid-cols-12 rounded-sm overflow-hidden border border-light-outline-variant bg-light-primary text-light-on-primary">
              <div className="lg:col-span-5 p-gutter-xl lg:p-page-margin flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm border-b border-light-on-primary/20 pb-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                      {featured.topicLabel} · Artículo destacado
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-primary/75 uppercase">
                      Muestra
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
                      Artículo de muestra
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
                    <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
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
                  className="w-full h-full object-cover editorial-img"
                />
              </Link>
            </article>
          </div>
        </section>
      )}

      {/* 4. Últimos Artículos */}
      <section data-reveal className={`bg-light-surface pb-section-lg ${showFeatured ? '' : 'pt-section-sm'}`}>
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant">
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Últimos artículos
            </h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
              {visibleRest.length} artículos visibles · Contenido de muestra
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-section-sm">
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
                      {article.topicLabel} · Muestra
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
      </section>

      {/* 5. Boletín Técnico */}
      <section data-reveal className="bg-light-surface-container-low border-t border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Boletín Técnico
            </span>
            <h2 className="font-display text-headline-lg text-light-on-surface text-balance">
              Manténgase informado sobre nuevas publicaciones.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-xl">
              Reciba un aviso discreto cuando publiquemos nuevos artículos sobre topografía,
              arquitectura y tecnología aplicada, o comuníquese directamente con nuestro equipo.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-gutter-sm">
              <label htmlFor="newsletter-email" className="sr-only">
                Correo electrónico
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                placeholder="nombre@empresa.com"
                className="min-w-0 flex-1 rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              <button
                type="submit"
                className="shrink-0 whitespace-nowrap inline-flex items-center justify-center rounded bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg btn-depth hover:bg-brand-navy transition-colors duration-state-change"
              >
                <span>Suscribirse</span>
              </button>
            </form>
            {emailError && (
              <span className="font-body text-body-sm text-light-error" role="alert">
                {emailError}
              </span>
            )}
            <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
              <span
                className={`font-body text-body-sm ${
                  subscribedEmail ? 'text-light-primary' : 'text-light-on-surface-variant'
                }`}
                role="status"
              >
                {subscribedEmail
                  ? `Registro de muestra confirmado para ${subscribedEmail}.`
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
