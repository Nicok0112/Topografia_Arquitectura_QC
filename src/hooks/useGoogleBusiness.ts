import { useEffect, useState } from 'react';
import type { TestimonioItem } from '../components/Testimonios';

export interface GoogleBusinessData {
  configured: boolean;
  name?: string;
  ratingPromedio?: number;
  totalResenas?: number;
  googleMapsUrl?: string;
  fotoNegocioUrl?: string;
  direccion?: string;
  telefono?: string;
  horarios: string[];
  location?: { lat: number; lng: number };
  testimonios: TestimonioItem[];
}

const EMPTY_DATA: GoogleBusinessData = {
  configured: false,
  horarios: [],
  testimonios: [],
};

let cachedData: GoogleBusinessData | null = null;
let inflightPromise: Promise<GoogleBusinessData> | null = null;

function loadGoogleBusiness(): Promise<GoogleBusinessData> {
  if (cachedData) return Promise.resolve(cachedData);
  if (inflightPromise) return inflightPromise;

  inflightPromise = fetch('/api/google-reviews')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data) return EMPTY_DATA;

      const resolved: GoogleBusinessData = {
        configured: Boolean(data.configured),
        name: typeof data.name === 'string' ? data.name : undefined,
        ratingPromedio: typeof data.ratingPromedio === 'number' ? data.ratingPromedio : undefined,
        totalResenas: typeof data.totalResenas === 'number' ? data.totalResenas : undefined,
        googleMapsUrl: typeof data.googleMapsUrl === 'string' ? data.googleMapsUrl : undefined,
        fotoNegocioUrl: typeof data.fotoNegocioUrl === 'string' ? data.fotoNegocioUrl : undefined,
        direccion: typeof data.direccion === 'string' ? data.direccion : undefined,
        telefono: typeof data.telefono === 'string' ? data.telefono : undefined,
        horarios: Array.isArray(data.horarios) ? data.horarios : [],
        location:
          data.location &&
          typeof data.location.lat === 'number' &&
          typeof data.location.lng === 'number'
            ? { lat: data.location.lat, lng: data.location.lng }
            : undefined,
        testimonios: Array.isArray(data.testimonios) ? data.testimonios : [],
      };

      cachedData = resolved;
      return resolved;
    })
    .catch(() => EMPTY_DATA);

  return inflightPromise;
}

export function parseGoogleHours(horarios: string[]): [string, string][] {
  return horarios.map((entry) => {
    const idx = entry.indexOf(':');
    if (idx === -1) return [entry, ''];
    const day = entry.slice(0, idx).trim();
    const capitalized = day.charAt(0).toUpperCase() + day.slice(1);
    const hours = entry.slice(idx + 1).trim();
    return [capitalized, hours];
  });
}

export function formatCoordsLabel(location?: { lat: number; lng: number }): string | undefined {
  if (!location) return undefined;
  const ns = location.lat >= 0 ? 'N' : 'S';
  const ew = location.lng >= 0 ? 'E' : 'W';
  return `${Math.abs(location.lat).toFixed(3)}° ${ns} · ${Math.abs(location.lng).toFixed(3)}° ${ew}`;
}

export function useGoogleBusiness(): GoogleBusinessData {
  const [data, setData] = useState<GoogleBusinessData>(() => cachedData ?? EMPTY_DATA);

  useEffect(() => {
    let cancelled = false;
    loadGoogleBusiness().then((resolved) => {
      if (!cancelled) setData(resolved);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}
