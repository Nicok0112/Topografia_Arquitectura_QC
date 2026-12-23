import { useEffect, useState } from 'react';
import { sanityClient, urlFor } from '../lib/sanity';

interface SiteSettingsCMS {
  nombreSitio?: string;
  logo?: { asset?: unknown; alt?: string };
  favicon?: { asset?: unknown };
  copyright?: string;
  redesSociales?: Array<{ _key?: string; plataforma?: string; url?: string }>;
  seoTituloDefault?: string;
  seoDescripcionDefault?: string;
  seoImagenDefault?: { asset?: unknown };
}

export interface SocialLink {
  plataforma: string;
  url: string;
}

export interface ResolvedSiteSettings {
  siteName: string;
  logoUrl: string;
  logoAlt: string;
  copyright: string;
  socialLinks: SocialLink[];
  seoTitle: string;
  seoDescription: string;
  seoImageUrl: string;
  loading: boolean;
}

const EMPTY_SETTINGS: ResolvedSiteSettings = {
  siteName: '',
  logoUrl: '',
  logoAlt: '',
  copyright: '',
  socialLinks: [],
  seoTitle: '',
  seoDescription: '',
  seoImageUrl: '',
  loading: true,
};

const SITE_SETTINGS_QUERY = `*[_id == "configuracionSitio"][0]{
  nombreSitio,
  logo,
  favicon,
  copyright,
  redesSociales,
  seoTituloDefault,
  seoDescripcionDefault,
  seoImagenDefault
}`;

let cachedSettings: ResolvedSiteSettings | null = null;
let inflightPromise: Promise<ResolvedSiteSettings> | null = null;

function loadSiteSettings(): Promise<ResolvedSiteSettings> {
  if (cachedSettings) return Promise.resolve(cachedSettings);
  if (inflightPromise) return inflightPromise;

  inflightPromise = sanityClient
    .fetch<SiteSettingsCMS | null>(SITE_SETTINGS_QUERY)
    .then((data) => {
      const resolved: ResolvedSiteSettings = {
        siteName: data?.nombreSitio ?? '',
        logoUrl: data?.logo?.asset ? urlFor.image(data.logo).height(160).url() : '',
        logoAlt: data?.logo?.alt || data?.nombreSitio || '',
        copyright: data?.copyright ?? '',
        socialLinks: (data?.redesSociales ?? [])
          .filter((r): r is { plataforma: string; url: string } => Boolean(r?.plataforma && r?.url))
          .map((r) => ({ plataforma: r.plataforma, url: r.url })),
        seoTitle: data?.seoTituloDefault ?? '',
        seoDescription: data?.seoDescripcionDefault ?? '',
        seoImageUrl: data?.seoImagenDefault?.asset
          ? urlFor.image(data.seoImagenDefault).width(1200).height(630).url()
          : '',
        loading: false,
      };

      if (data?.favicon?.asset) {
        const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
        if (iconLink) {
          iconLink.href = urlFor.image(data.favicon).width(128).height(128).url();
        }
      }

      cachedSettings = resolved;
      return resolved;
    })
    .catch((err) => {
      console.error('Error cargando configuracionSitio desde Sanity:', err);
      inflightPromise = null; // Permite reintentar si falla la red
      return { ...EMPTY_SETTINGS, loading: false };
    });

  return inflightPromise;
}

export function useSiteSettings(): ResolvedSiteSettings {
  const [settings, setSettings] = useState<ResolvedSiteSettings>(
    () => cachedSettings ?? EMPTY_SETTINGS
  );

  useEffect(() => {
    let cancelled = false;
    loadSiteSettings().then((resolved) => {
      if (!cancelled) setSettings(resolved);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return settings;
}