import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const runtime = globalThis as unknown as {
  fetch: (
    url: string,
    init?: { headers?: Record<string, string> }
  ) => Promise<{
    ok: boolean;
    status: number;
    headers: { get: (name: string) => string | null };
    json: () => Promise<unknown>;
    arrayBuffer: () => Promise<ArrayBuffer>;
  }>;
  console: { error: (...args: unknown[]) => void };
};

const FIELD_MASK = [
  'displayName',
  'rating',
  'userRatingCount',
  'googleMapsUri',
  'formattedAddress',
  'nationalPhoneNumber',
  'internationalPhoneNumber',
  'regularOpeningHours.weekdayDescriptions',
  'location',
  'photos',
  'reviews',
].join(',');

function localGoogleReviewsPlugin(mode: string): Plugin {
  const env = loadEnv(mode, '.', '');

  return {
    name: 'local-google-reviews',
    configureServer(server) {
      server.middlewares.use('/api/google-photo', async (req, res) => {
        const apiKey = env.GOOGLE_PLACES_API_KEY;
        const rawUrl = (req as { url?: string }).url || '';
        const queryIdx = rawUrl.indexOf('?name=');
        const name =
          queryIdx !== -1 ? decodeURIComponent(rawUrl.slice(queryIdx + 6).split('&')[0]) : '';

        if (!apiKey || !name || !/^places\/[^/]+\/photos\/[^/]+$/.test(name)) {
          res.statusCode = 404;
          res.end('Not found');
          return;
        }

        try {
          const response = await runtime.fetch(
            `https://places.googleapis.com/v1/${name}/media?maxWidthPx=800`,
            { headers: { 'X-Goog-Api-Key': apiKey } }
          );
          if (!response.ok) {
            res.statusCode = response.status;
            res.end('Photo not found');
            return;
          }
          const buffer = await response.arrayBuffer();
          res.setHeader('Content-Type', response.headers.get('content-type') || 'image/jpeg');
          res.setHeader('Cache-Control', 'public, max-age=86400');
          res.end(new Uint8Array(buffer));
        } catch (error) {
          runtime.console.error('Error local Google Photo:', error);
          res.statusCode = 500;
          res.end('Error fetching photo');
        }
      });

      server.middlewares.use('/api/google-reviews', async (_req, res) => {
        const apiKey = env.GOOGLE_PLACES_API_KEY;
        const placeId = env.GOOGLE_PLACE_ID;

        res.setHeader('Content-Type', 'application/json; charset=utf-8');

        if (apiKey && placeId) {
          try {
            const response = await runtime.fetch(
              `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=es`,
              {
                headers: {
                  'X-Goog-Api-Key': apiKey,
                  'X-Goog-FieldMask': FIELD_MASK,
                },
              }
            );

            if (response.ok) {
              const data = (await response.json()) as {
                displayName?: { text?: string };
                rating?: number;
                userRatingCount?: number;
                googleMapsUri?: string;
                formattedAddress?: string;
                nationalPhoneNumber?: string;
                internationalPhoneNumber?: string;
                regularOpeningHours?: { weekdayDescriptions?: string[] };
                location?: { latitude?: number; longitude?: number };
                photos?: Array<{ name?: string }>;
                reviews?: Array<{
                  name?: string;
                  rating?: number;
                  relativePublishTimeDescription?: string;
                  text?: { text?: string };
                  originalText?: { text?: string };
                  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
                }>;
              };

              const testimonios = (data.reviews ?? [])
                .filter((r) => Boolean(r?.text?.text || r?.originalText?.text))
                .map((r, idx) => ({
                  _key: r.name || `google-review-${idx}`,
                  autor: r.authorAttribution?.displayName || 'Cliente verificado',
                  fotoUrl: r.authorAttribution?.photoUri || undefined,
                  cita: (r.text?.text || r.originalText?.text || '').trim(),
                  calificacion: typeof r.rating === 'number' ? r.rating : 5,
                  fecha: r.relativePublishTimeDescription || undefined,
                  categoria: 'Google Maps',
                  urlResena: r.authorAttribution?.uri || data.googleMapsUri || undefined,
                }));

              const firstPhotoName = data.photos?.[0]?.name;

              res.end(
                JSON.stringify({
                  configured: true,
                  name: data.displayName?.text ?? null,
                  ratingPromedio: data.rating ?? null,
                  totalResenas: data.userRatingCount ?? null,
                  googleMapsUrl: data.googleMapsUri ?? null,
                  fotoNegocioUrl: firstPhotoName
                    ? `/api/google-photo?name=${encodeURIComponent(firstPhotoName)}`
                    : null,
                  direccion: data.formattedAddress ?? null,
                  telefono: data.nationalPhoneNumber ?? data.internationalPhoneNumber ?? null,
                  horarios: data.regularOpeningHours?.weekdayDescriptions ?? [],
                  location:
                    typeof data.location?.latitude === 'number' &&
                    typeof data.location?.longitude === 'number'
                      ? { lat: data.location.latitude, lng: data.location.longitude }
                      : null,
                  testimonios,
                })
              );
              return;
            }
          } catch (error) {
            runtime.console.error('Error local Google Reviews:', error);
          }
        }

        res.end(
          JSON.stringify({
            configured: false,
            preview: true,
            name: 'Topografía y Arquitectura QC',
            ratingPromedio: 4.9,
            totalResenas: 38,
            googleMapsUrl: 'https://maps.google.com',
            direccion: null,
            telefono: null,
            horarios: [],
            location: null,
            testimonios: [
              {
                _key: 'preview-1',
                autor: 'Reseña de ejemplo (Vista previa local)',
                calificacion: 5,
                fecha: 'Hace 2 semanas',
                categoria: 'Google Maps',
                cita: 'Excelente precisión en el levantamiento topográfico y entrega puntual de planos en DWG.',
              },
              {
                _key: 'preview-2',
                autor: 'Reseña de ejemplo 2 (Vista previa local)',
                calificacion: 5,
                fecha: 'Hace 1 mes',
                categoria: 'Google Maps',
                cita: 'Muy buena atención en campo para el trazo de ejes y control de niveles de nuestra obra.',
              },
              {
                _key: 'preview-3',
                autor: 'Reseña de ejemplo 3 (Vista previa local)',
                calificacion: 5,
                fecha: 'Hace 2 meses',
                categoria: 'Google Maps',
                cita: 'Equipo profesional y confiable; resolvieron el deslinde y la planimetría sin contratiempos.',
              },
            ],
          })
        );
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), localGoogleReviewsPlugin(mode)],
}));
