import { onRequestGet as getGoogleReviews } from './functions/api/google-reviews.js';
import { onRequestGet as getGooglePhoto } from './functions/api/google-photo.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/google-reviews') {
      return getGoogleReviews({ request, env, ctx });
    }

    if (url.pathname === '/api/google-photo') {
      return getGooglePhoto({ request, env, ctx });
    }

    return env.ASSETS.fetch(request);
  },
};
