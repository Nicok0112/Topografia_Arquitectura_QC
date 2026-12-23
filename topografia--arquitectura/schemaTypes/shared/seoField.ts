import { defineField } from 'sanity';

export const seoField = defineField({
  name: 'seo',
  title: 'SEO y Redes Sociales',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título SEO',
      type: 'string',
      description: 'Título mostrado en Google y al compartir (ideal 50–60 caracteres).',
      validation: (rule) => rule.max(70).warning('Se recomienda máximo 60–70 caracteres.'),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción SEO',
      type: 'text',
      rows: 3,
      description: 'Resumen para buscadores y vista previa al compartir (ideal 140–160 caracteres).',
      validation: (rule) => rule.max(170).warning('Se recomienda máximo 160 caracteres.'),
    }),
    defineField({
      name: 'imagen',
      title: 'Imagen Open Graph (compartir)',
      type: 'image',
      options: { hotspot: true },
      description: 'Recomendado 1200 × 630 px para WhatsApp, LinkedIn y Facebook.',
    }),
    defineField({
      name: 'noIndex',
      title: 'Ocultar de buscadores (noindex)',
      type: 'boolean',
      initialValue: false,
    }),
  ],
});
