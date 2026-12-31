export async function onRequestGet(context) {
  const apiKey = context.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return new Response('Missing API key', { status: 404 });
  }

  const url = new URL(context.request.url);
  const name = url.searchParams.get('name');

  if (!name || !/^places\/[^/]+\/photos\/[^/]+$/.test(name)) {
    return new Response('Invalid photo name', { status: 400 });
  }

  try {
    const mediaUrl = `https://places.googleapis.com/v1/${name}/media?maxWidthPx=800`;
    const response = await fetch(mediaUrl, {
      headers: {
        'X-Goog-Api-Key': apiKey,
      },
    });

    if (!response.ok) {
      return new Response('Photo not found', { status: response.status });
    }

    const contentType = response.headers.get('content-type') || 'image/jpeg';
    return new Response(response.body, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch (error) {
    console.error('Error al obtener foto de Google Places:', error);
    return new Response('Error fetching photo', { status: 500 });
  }
}
