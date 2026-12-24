import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { ROUTES } from '../data/navigation';
import { sanityClient, urlFor } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';

type BlogTopic = 'topografia' | 'arquitectura' | 'construccion' | 'tecnologia';

interface PortableTextMarkDef {
  _key: string;
  _type: string;
  href?: string;
}

interface PortableTextSpan {
  _key?: string;
  _type?: string;
  text?: string;
  marks?: string[];
}

interface PortableTextBlock {
  _key?: string;
  _type: string;
  style?: string;
  listItem?: string;
  children?: PortableTextSpan[];
  markDefs?: PortableTextMarkDef[];
  asset?: any;
  alt?: string;
  caption?: string;
}

interface ArticuloDetalleCMS {
  title: string;
  slug: { current: string };
  topic?: BlogTopic;
  fechaPublicacion?: string;
  readTime?: string;
  autor?: string;
  image?: any;
  imageAlt?: string;
  excerpt?: string;
  contenido?: PortableTextBlock[];
  seo?: SanitySeoData;
}

interface RelatedArticuloCMS {
  _id: string;
  title: string;
  slug: string;
  topic?: BlogTopic;
  image?: any;
  imageAlt?: string;
  readTime?: string;
}

interface ArticuloDetalleQueryResult {
  articulo: ArticuloDetalleCMS | null;
  relacionados: RelatedArticuloCMS[];
}

type ContentNode =
  | { kind: 'block'; block: PortableTextBlock; idx: number }
  | {
      kind: 'list';
      listType: 'bullet' | 'number';
      items: { block: PortableTextBlock; idx: number }[];
    };

const TOPIC_LABELS: Record<BlogTopic, string> = {
  topografia: 'Topografía',
  arquitectura: 'Arquitectura',
  construccion: 'Construcción',
  tecnologia: 'Tecnología',
};

const ARTICULO_DETALLE_QUERY = `{
  "articulo": *[_type == "articulo" && slug.current == $slug][0],
  "relacionados": *[_type == "articulo" && defined(slug.current) && slug.current != $slug]
    | order(destacado desc, fechaPublicacion desc)[0...6]{
      _id,
      title,
      "slug": slug.current,
      topic,
      image,
      imageAlt,
      readTime
    }
}`;

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function renderSpans(block: PortableTextBlock, keyPrefix: string) {
  const markDefs = block.markDefs ?? [];

  return (block.children ?? []).map((span, spanIdx) => {
    let node: ReactNode = span.text ?? '';
    const spanKey = span._key ?? `${keyPrefix}-span-${spanIdx}`;
    const marks = span.marks ?? [];

    marks.forEach((mark) => {
      if (mark === 'strong') {
        node = <strong className="font-semibold text-light-on-surface">{node}</strong>;
      } else if (mark === 'em') {
        node = <em>{node}</em>;
      } else if (mark === 'code') {
        node = (
          <code className="font-mono text-mono-sm bg-light-surface-container-low px-gutter-xs py-0.5 rounded text-light-primary">
            {node}
          </code>
        );
      } else {
        const def = markDefs.find((m) => m._key === mark);
        if (def?._type === 'link' && def.href) {
          const href = def.href.trim();
          const isSafe =
            href.startsWith('https://') ||
            href.startsWith('http://') ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:') ||
            href.startsWith('/');
          if (isSafe) {
            const isExternal = href.startsWith('http://') || href.startsWith('https://');
            node = (
              <a
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="text-light-primary underline decoration-light-secondary/60 underline-offset-2 hover:text-light-secondary transition-colors"
              >
                {node}
              </a>
            );
          }
        }
      }
    });

    return <Fragment key={spanKey}>{node}</Fragment>;
  });
}

export function BlogArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [cmsArticle, setCmsArticle] = useState<ArticuloDetalleCMS | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<RelatedArticuloCMS[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!slug) {
      setCmsArticle(null);
      setRelatedArticles([]);
      setFetchError(false);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setFetchError(false);
    setCmsArticle(null);
    setRelatedArticles([]);

    sanityClient
      .fetch<ArticuloDetalleQueryResult>(ARTICULO_DETALLE_QUERY, { slug })
      .then((data) => {
        if (cancelled) return;
        setCmsArticle(data?.articulo ?? null);
        setRelatedArticles(Array.isArray(data?.relacionados) ? data.relacionados : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error cargando detalle del artículo:', err);
        if (!cancelled) {
          setFetchError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug, retryCount]);

  if (loading) {
    return (
      <Layout>
        <section role="status" aria-label="Cargando artículo" className="bg-light-surface pt-section-sm pb-section-lg animate-pulse">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <div className="h-4 w-48 rounded bg-light-surface-container-low" />
              <div className="h-12 w-4/5 max-w-3xl rounded bg-light-surface-container-low" />
              <div className="h-5 w-2/3 max-w-2xl rounded bg-light-surface-container-low" />
            </div>
            <div className="aspect-[16/9] w-full rounded-sm bg-light-surface-container-low" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
              <div className="lg:col-span-4 h-40 rounded bg-light-surface-container-low" />
              <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                <div className="h-4 w-full rounded bg-light-surface-container-low" />
                <div className="h-4 w-11/12 rounded bg-light-surface-container-low" />
                <div className="h-4 w-5/6 rounded bg-light-surface-container-low" />
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (fetchError) {
    return (
      <Layout>
        <section className="bg-light-surface py-section-lg">
          <div className="max-w-3xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
            <span
              className="material-symbols-outlined text-display-md text-light-secondary"
              aria-hidden="true"
            >
              cloud_off
            </span>
            <h1 className="font-display text-display-md text-light-on-surface">
              No pudimos cargar el artículo
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              El artículo no está disponible en este momento. Inténtalo de nuevo en unos instantes.
            </p>
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="inline-flex min-h-11 items-center justify-center rounded bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              Intentar de nuevo
            </button>
            <Link
              to={ROUTES.blog}
              className="inline-flex min-h-11 items-center gap-gutter-sm rounded border border-light-outline-variant px-gutter-lg py-gutter-sm font-label text-label-lg text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span>Volver al blog técnico</span>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  if (!cmsArticle) {
    return (
      <Layout>
        <section className="bg-light-surface py-section-lg">
          <div className="max-w-3xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              404 · Artículo no encontrado
            </span>
            <h1 className="font-display text-display-md text-light-on-surface">
              No encontramos el artículo solicitado
            </h1>
            <Link
              to={ROUTES.blog}
              className="mt-gutter-sm inline-flex items-center gap-gutter-sm rounded bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg"
            >
              <span>Volver al blog técnico</span>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const title = cmsArticle.title;
  const excerpt = cmsArticle.excerpt ?? '';
  const topic: BlogTopic =
    cmsArticle.topic && cmsArticle.topic in TOPIC_LABELS ? cmsArticle.topic : 'topografia';
  const topicLabel = TOPIC_LABELS[topic];
  const readTime = (cmsArticle.readTime ?? '5 MIN DE LECTURA').toUpperCase();
  const autor = cmsArticle.autor ?? 'Equipo Editorial · Topografía & Arquitectura QC';
  const dateLabel = cmsArticle.fechaPublicacion ?? 'EDICIÓN 2026';
  const mainImage = cmsArticle.image
    ? urlFor.image(cmsArticle.image).width(1600).url()
    : STITCH_IMAGES.surveyingField;
  const imageAlt = cmsArticle.image?.alt ?? cmsArticle.imageAlt ?? title;

  const contentBlocks = cmsArticle.contenido ?? [];
  const hasCmsContent = contentBlocks.length > 0;

  // Genera IDs únicos para encabezados H2 y construye la tabla de contenido
  const headingCounts = new Map<string, number>();
  const blockHeadingIds = new Map<number, string>();
  const tocItems: { id: string; text: string }[] = [];

  contentBlocks.forEach((block, idx) => {
    if (block._type === 'block' && block.style === 'h2') {
      const text = (block.children ?? []).map((c) => c.text ?? '').join('').trim();
      if (!text) return;
      const baseId = slugifyHeading(text) || `seccion-${idx + 1}`;
      const count = headingCounts.get(baseId) ?? 0;
      headingCounts.set(baseId, count + 1);
      const uniqueId = count === 0 ? baseId : `${baseId}-${count + 1}`;
      blockHeadingIds.set(idx, uniqueId);
      tocItems.push({ id: uniqueId, text });
    }
  });

  // Agrupa elementos de lista consecutivos en <ul> / <ol>
  const groupedBlocks: ContentNode[] = [];
  contentBlocks.forEach((block, idx) => {
    if (block._type === 'block' && (block.listItem === 'bullet' || block.listItem === 'number')) {
      const text = (block.children ?? []).map((c) => c.text ?? '').join('').trim();
      if (!text) return;
      const prev = groupedBlocks[groupedBlocks.length - 1];
      if (prev && prev.kind === 'list' && prev.listType === block.listItem) {
        prev.items.push({ block, idx });
      } else {
        groupedBlocks.push({
          kind: 'list',
          listType: block.listItem,
          items: [{ block, idx }],
        });
      }
      return;
    }
    groupedBlocks.push({ kind: 'block', block, idx });
  });

  // Prioriza artículos relacionados de la misma categoría
  const related = [...relatedArticles]
    .sort((a, b) => Number(b.topic === topic) - Number(a.topic === topic))
    .slice(0, 2)
    .map((item) => {
      const itemTopic: BlogTopic =
        item.topic && item.topic in TOPIC_LABELS ? item.topic : 'topografia';
      return {
        slug: item.slug,
        title: item.title,
        topicLabel: TOPIC_LABELS[itemTopic],
        image: item.image
          ? urlFor.image(item.image).width(800).url()
          : STITCH_IMAGES.surveyingField,
        imageAlt: item.image?.alt ?? item.imageAlt ?? item.title,
      };
    });

  const handleCopyLink = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Layout
      seo={cmsArticle.seo}
      seoTitle={`${title} — Blog Técnico QC`}
      seoDescription={excerpt}
      seoImage={mainImage}
    >
      {/* 1. Navegación Breadcrumb + Cabecera del Artículo */}
      <header className="bg-light-surface pt-section-sm pb-gutter-xl border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm text-light-on-surface-variant"
          >
            <Link
              to={ROUTES.home}
              className="hover:text-light-primary transition-colors duration-state-change"
            >
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={ROUTES.blog}
              className="hover:text-light-primary transition-colors duration-state-change"
            >
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-secondary uppercase">{topicLabel}</span>
          </nav>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                {topicLabel}
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                · {dateLabel}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-4xl">
              {title}
            </h1>

            {excerpt && (
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-3xl text-pretty">
                {excerpt}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface">{autor}</span>
              <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                {readTime}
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
                href={`mailto:?subject=${encodeURIComponent(title)}`}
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

      {/* 2. Fotografía Principal de Portada */}
      <section className="bg-light-surface pt-gutter-xl pb-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
          <figure className="flex flex-col gap-gutter-sm">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-light-surface-container-low border border-light-outline-variant">
              <img
                src={mainImage}
                alt={imageAlt}
                width={1400}
                height={788}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-gutter-sm font-mono text-mono-sm text-light-on-surface-variant border-b border-light-outline-variant pb-gutter-sm">
              <span>FIG. 01 — {imageAlt.toUpperCase()}</span>
              <span>CATEGORÍA: {topicLabel.toUpperCase()}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 3. Contenido del Artículo + Barra Lateral */}
      <section className="bg-light-surface pb-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg border-t-2 lg:border-t-0 lg:border-r border-light-outline-variant pt-gutter-lg lg:pt-0 lg:pr-gutter-xl">
            {tocItems.length > 0 && (
              <nav aria-label="Tabla de contenido" className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Contenido del artículo
                </span>
                <ol className="flex flex-col gap-gutter-sm border-l border-light-outline-variant pl-gutter-md">
                  {tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
                      >
                        {String(idx + 1).padStart(2, '0')}. {item.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div
              className={`flex flex-col gap-gutter-xs ${
                tocItems.length > 0 ? 'pt-gutter-md border-t border-light-outline-variant' : ''
              }`}
            >
              <span className="font-mono text-mono-sm text-light-primary uppercase">
                Resumen de referencia
              </span>
              <div className="flex justify-between font-mono text-mono-sm text-light-on-surface-variant py-gutter-xs border-b border-light-outline-variant/60">
                <span>CATEGORÍA</span>
                <span className="text-light-on-surface uppercase">{topicLabel}</span>
              </div>
              <div className="flex justify-between font-mono text-mono-sm text-light-on-surface-variant py-gutter-xs border-b border-light-outline-variant/60">
                <span>ALCANCE</span>
                <span className="text-light-on-surface">CAMPO Y GABINETE</span>
              </div>
              <div className="flex justify-between font-mono text-mono-sm text-light-on-surface-variant py-gutter-xs">
                <span>LECTURA</span>
                <span className="text-light-on-surface">{readTime}</span>
              </div>
            </div>
          </aside>

          <article className="lg:col-span-8 max-w-prose flex flex-col gap-gutter-xl">
            {hasCmsContent ? (
              <div className="flex flex-col gap-gutter-md">
                {groupedBlocks.map((entry, groupIdx) => {
                  if (entry.kind === 'list') {
                    const ListTag = entry.listType === 'number' ? 'ol' : 'ul';
                    const listClass =
                      entry.listType === 'number'
                        ? 'list-decimal pl-gutter-lg flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant leading-relaxed'
                        : 'list-disc pl-gutter-lg flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant leading-relaxed';

                    return (
                      <ListTag key={`list-${groupIdx}`} className={listClass}>
                        {entry.items.map(({ block, idx }) => {
                          const itemKey = block._key ?? `li-${idx}`;
                          return (
                            <li key={itemKey} className="text-pretty">
                              {renderSpans(block, itemKey)}
                            </li>
                          );
                        })}
                      </ListTag>
                    );
                  }

                  const { block, idx } = entry;
                  const key = block._key ?? `block-${idx}`;

                  if (block._type === 'image' && block.asset) {
                    const blockAlt = block.alt ?? block.caption ?? title;
                    return (
                      <figure key={key} className="my-gutter-md flex flex-col gap-gutter-sm">
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container-low border border-light-outline-variant">
                          <img
                            src={urlFor.image(block.asset).width(1200).url()}
                            alt={blockAlt}
                            width={1200}
                            height={750}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {block.caption && (
                          <figcaption className="font-mono text-mono-sm text-light-on-surface-variant">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  }

                  if (block._type !== 'block') return null;

                  const plainText = (block.children ?? []).map((c) => c.text ?? '').join('');
                  if (!plainText.trim()) return null;

                  if (block.style === 'h2') {
                    return (
                      <h2
                        key={key}
                        id={blockHeadingIds.get(idx)}
                        className="font-display text-headline-lg text-light-on-surface text-balance pt-gutter-md border-t border-light-outline-variant scroll-mt-24"
                      >
                        {renderSpans(block, key)}
                      </h2>
                    );
                  }

                  if (block.style === 'h3') {
                    return (
                      <h3
                        key={key}
                        className="font-headline text-headline-md text-light-on-surface pt-gutter-xs"
                      >
                        {renderSpans(block, key)}
                      </h3>
                    );
                  }

                  if (block.style === 'blockquote') {
                    return (
                      <blockquote
                        key={key}
                        className="border-l-2 border-light-secondary pl-gutter-lg font-body text-body-lg text-light-on-surface italic"
                      >
                        {renderSpans(block, key)}
                      </blockquote>
                    );
                  }

                  return (
                    <p
                      key={key}
                      className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty"
                    >
                      {renderSpans(block, key)}
                    </p>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-sm border border-light-outline-variant bg-light-surface-container-low p-gutter-xl flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Contenido en edición
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Este artículo ya está publicado en Sanity, pero todavía no tiene bloques en el
                  campo <code>contenido</code>.
                </p>
              </div>
            )}

            <section className="mt-gutter-md pt-gutter-xl border-t-2 border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Sobre esta publicación
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Topografía &amp; Arquitectura QC
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant max-w-lg text-pretty">
                  Criterios técnicos de topografía, arquitectura y construcción para proyectos en
                  México.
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

      {/* 4. Artículos Relacionados */}
      {related.length > 0 && (
        <section className="bg-light-surface-container-low border-t border-light-outline-variant py-section-md">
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
                      width={960}
                      height={600}
                      loading="lazy"
                      className="w-full h-full object-cover editorial-img"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-mono-sm text-light-primary uppercase">
                      {item.topicLabel}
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
      )}

      {/* 5. CTA de Contacto */}
      <section className="bg-light-primary text-light-on-primary py-section-md">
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

export default BlogArticleDetailPage;