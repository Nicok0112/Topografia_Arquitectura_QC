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

export async function onRequestGet(context) {
  const apiKey = context.env.GOOGLE_PLACES_API_KEY;
  const placeId = context.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return Response.json(
      {
        configured: false,
        name: null,
        ratingPromedio: null,
        totalResenas: null,
        googleMapsUrl: null,
        fotoNegocioUrl: null,
        direccion: null,
        telefono: null,
        horarios: [],
        location: null,
        testimonios: [],
      },
      { status: 200 }
    );
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(
      placeId
    )}?languageCode=es`;

    const response = await fetch(endpoint, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': FIELD_MASK,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Google Places API error:', response.status, errorText);
      return Response.json(
        {
          configured: true,
          error: 'No se pudieron obtener los datos de Google Maps.',
          testimonios: [],
        },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reviews = Array.isArray(data.reviews) ? data.reviews : [];
    const firstPhotoName = Array.isArray(data.photos) ? data.photos[0]?.name : null;

    const testimonios = reviews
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

    return Response.json(
      {
        configured: true,
        name: data.displayName?.text || null,
        ratingPromedio: typeof data.rating === 'number' ? data.rating : null,
        totalResenas: typeof data.userRatingCount === 'number' ? data.userRatingCount : null,
        googleMapsUrl: data.googleMapsUri || null,
        fotoNegocioUrl: firstPhotoName
          ? `/api/google-photo?name=${encodeURIComponent(firstPhotoName)}`
          : null,
        direccion: data.formattedAddress || null,
        telefono: data.nationalPhoneNumber || data.internationalPhoneNumber || null,
        horarios: Array.isArray(data.regularOpeningHours?.weekdayDescriptions)
          ? data.regularOpeningHours.weekdayDescriptions
          : [],
        location:
          typeof data.location?.latitude === 'number' &&
          typeof data.location?.longitude === 'number'
            ? { lat: data.location.latitude, lng: data.location.longitude }
            : null,
        testimonios,
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch (error) {
    console.error('Error al consultar Google Places API:', error);
    return Response.json(
      {
        configured: true,
        error: 'Error interno al consultar Google Maps.',
        testimonios: [],
      },
      { status: 500 }
    );
  }
}
