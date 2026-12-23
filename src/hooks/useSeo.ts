import { useEffect } from 'react';
import { urlFor } from '../lib/sanity';
import { useSiteSettings } from './useSiteSettings';

export interface SanitySeoData {
  titulo?: string;
  descripcion?: string;
  imagen?: { asset?: unknown };
  noIndex?: boolean;
}

interface UseSeoOptions {
  seo?: SanitySeoData;
  fallbackTitle?: string;
  fallbackDescription?: string;
  fallbackImage?: string;
}

function setMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content?: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!content) {
    if (tag) tag.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function setCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

export function useSeo({ seo, fallbackTitle, fallbackDescription, fallbackImage }: UseSeoOptions = {}) {
  const siteSettings = useSiteSettings();

  useEffect(() => {
    const title = seo?.titulo || fallbackTitle || siteSettings.seoTitle;
    const description = seo?.descripcion || fallbackDescription || siteSettings.seoDescription;
    const imageUrl = seo?.imagen?.asset
      ? urlFor.image(seo.imagen).width(1200).height(630).url()
      : fallbackImage || siteSettings.seoImageUrl;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    document.title = title;
    setCanonicalLink(canonicalUrl);
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      seo?.noIndex ? 'noindex, nofollow' : 'index, follow'
    );
  }, [
    seo?.titulo,
    seo?.descripcion,
    seo?.imagen,
    seo?.noIndex,
    fallbackTitle,
    fallbackDescription,
    fallbackImage,
    siteSettings.seoTitle,
    siteSettings.seoDescription,
    siteSettings.seoImageUrl,
  ]);
}
