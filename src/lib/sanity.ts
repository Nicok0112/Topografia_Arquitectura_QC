import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: 'yxxkx8sp',
  dataset: 'datos_pagina_web',
  apiVersion: '2025-01-01',
  useCdn: false,
});

export const urlFor = createImageUrlBuilder(sanityClient);