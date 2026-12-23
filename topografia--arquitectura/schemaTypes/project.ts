import { defineArrayMember, defineField, defineType } from 'sanity';
import { seoField } from './shared/seoField';

export const projectType = defineType({
  name: 'proyecto',
  title: 'Proyecto',
  type: 'document',
  groups: [
    { name: 'general', title: 'Información General', default: true },
    { name: 'portafolio', title: 'Tarjeta de Portafolio' },
    { name: 'detalle', title: 'Ficha Técnica Completa' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Nombre del proyecto',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Identificador (slug)',
      type: 'slug',
      group: 'general',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      group: 'general',
      options: {
        list: [
          { title: 'Comercial e Industrial', value: 'commercial' },
          { title: 'Residencial', value: 'residential' },
          { title: 'Solo Topografía', value: 'surveying' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'number',
      title: 'Número de orden visible (ej. 01)',
      type: 'string',
      group: 'portafolio',
    }),
    defineField({
      name: 'orden',
      title: 'Orden numérico',
      type: 'number',
      group: 'portafolio',
      initialValue: 1,
    }),
    defineField({
      name: 'layoutStyle',
      title: 'Estilo en portafolio',
      type: 'string',
      group: 'portafolio',
      options: {
        list: [
          { title: 'Tarjeta estándar', value: 'card' },
          { title: 'Destacado superior', value: 'hero-top' },
          { title: 'Destacado inferior', value: 'hero-bottom' },
        ],
      },
      initialValue: 'card',
    }),
    defineField({
      name: 'categoryLabel',
      title: 'Etiqueta de categoría (ej. Proyecto Comercial · Destacado)',
      type: 'string',
      group: 'portafolio',
    }),
    defineField({
      name: 'metricsLabel',
      title: 'Etiqueta de métricas (ej. ±2.0 mm · 14 Semanas)',
      type: 'string',
      group: 'portafolio',
    }),
    defineField({
      name: 'badgeText',
      title: 'Distintivo técnico (ej. LiDAR + BIM · 42 Hectáreas)',
      type: 'string',
      group: 'portafolio',
    }),
    defineField({
      name: 'coordinatesBadge',
      title: 'Coordenadas (ej. 19.642° N · 99.210° O)',
      type: 'string',
      group: 'portafolio',
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtítulo',
      type: 'string',
      group: 'general',
    }),
    defineField({
      name: 'description',
      title: 'Descripción breve',
      type: 'text',
      rows: 3,
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Imagen principal',
      type: 'image',
      group: 'general',
      options: { hotspot: true },
    }),
    defineField({
      name: 'imageAlt',
      title: 'Texto alternativo de imagen',
      type: 'string',
      group: 'general',
    }),
    defineField({
      name: 'tieneFichaCompleta',
      title: 'Habilitar página de detalle',
      type: 'boolean',
      group: 'portafolio',
      initialValue: true,
    }),
    defineField({
      name: 'viewerProjectParam',
      title: 'Parámetro para Visor 3D (ej. meridian, vista-verde)',
      type: 'string',
      group: 'portafolio',
    }),

    // DETALLE
    defineField({
      name: 'estado',
      title: 'Estado del proyecto',
      type: 'string',
      group: 'detalle',
      options: {
        list: [
          { title: 'Finalizado', value: 'finalizado' },
          { title: 'En ejecución (actual)', value: 'en_ejecucion' },
        ],
        layout: 'radio',
      },
      initialValue: 'finalizado',
    }),
    defineField({
      name: 'faseActual',
      title: 'Fase o etapa actual (opcional)',
      description: 'Ej. Urbanización y control de terracerías, Anteproyecto en desarrollo.',
      type: 'string',
      group: 'detalle',
      hidden: ({ parent }) => parent?.estado !== 'en_ejecucion',
    }),
    defineField({
      name: 'ubicacion',
      title: 'Ubicación',
      type: 'string',
      group: 'detalle',
    }),
    defineField({
      name: 'cliente',
      title: 'Cliente / Sector',
      type: 'string',
      group: 'detalle',
    }),
    defineField({
      name: 'tecnologiaUtilizada',
      title: 'Equipos y software utilizados',
      type: 'array',
      group: 'detalle',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'descripcionCompleta',
      title: 'Descripción técnica extendida',
      type: 'text',
      rows: 5,
      group: 'detalle',
    }),
    defineField({
      name: 'alcanceTecnico',
      title: 'Alcance técnico ejecutado',
      type: 'array',
      group: 'detalle',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'entregable',
          fields: [
            defineField({
              name: 'titulo',
              title: 'Título',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({ name: 'descripcion', title: 'Descripción', type: 'text', rows: 2 }),
            defineField({ name: 'formato', title: 'Formato (ej. DWG · PDF)', type: 'string' }),
            defineField({
              name: 'imagen',
              title: 'Imagen',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: { select: { title: 'titulo', media: 'imagen' } },
        }),
      ],
    }),
    defineField({
      name: 'galeria',
      title: 'Galería del proyecto',
      type: 'array',
      group: 'detalle',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'caption', title: 'Pie de foto', type: 'string' }),
            defineField({ name: 'alt', title: 'Texto alternativo', type: 'string' }),
          ],
        }),
      ],
    }),
    { ...seoField, group: 'seo' },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'categoryLabel',
      media: 'image',
    },
  },
});

export const projectsPageType = defineType({
  name: 'proyectosPage',
  title: 'Página Portafolio de Proyectos',
  type: 'document',
  fields: [
    defineField({
      name: 'headerTag',
      title: 'Etiqueta de cabecera',
      type: 'string',
      initialValue: 'Obra Seleccionada · Más de 200 Proyectos',
    }),
    defineField({
      name: 'headerTitulo',
      title: 'Título principal',
      type: 'string',
      initialValue: 'Portafolio de proyectos y casos de campo',
    }),
    defineField({
      name: 'headerDescripcion',
      title: 'Descripción',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'ctaTitulo',
      title: 'Título de cierre',
      type: 'string',
      initialValue: '¿Tienes un terreno o proyecto en puerta?',
    }),
    defineField({
      name: 'ctaDescripcion',
      title: 'Descripción de cierre',
      type: 'text',
      rows: 2,
    }),
    seoField,
  ],
  preview: {
    select: { title: 'headerTitulo' },
    prepare({ title }) {
      return {
        title: 'Página Portafolio de Proyectos',
        subtitle: title || 'Sin título configurado',
      };
    },
  },
});