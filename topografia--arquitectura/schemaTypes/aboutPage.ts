import { defineArrayMember, defineField, defineType } from 'sanity';
import { seoField } from './shared/seoField';

export const aboutPageType = defineType({
  name: 'nosotros',
  title: 'Página Nosotros',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'quienes', title: 'Quiénes Somos' },
    { name: 'experiencia', title: 'Experiencia y Métricas' },
    { name: 'especialidades', title: 'Especialidades' },
    { name: 'metodologia', title: 'Metodología' },
    { name: 'cobertura', title: 'Cobertura Geográfica' },
    { name: 'proyectos', title: 'Proyectos Destacados' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // HERO
    defineField({
      name: 'heroTag',
      title: 'Etiqueta de cabecera',
      type: 'string',
      group: 'hero',
      initialValue: 'Firma Técnica · Naucalpan, Estado de México',
    }),
    defineField({
      name: 'heroTitulo',
      title: 'Título principal',
      type: 'string',
      group: 'hero',
      initialValue: 'Precisión geométrica y diseño arquitectónico en un solo equipo',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroDescripcion',
      title: 'Descripción de cabecera',
      type: 'text',
      rows: 3,
      group: 'hero',
    }),
    defineField({
      name: 'heroImagen',
      title: 'Imagen principal',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Texto alternativo', type: 'string' }),
      ],
    }),
    defineField({
      name: 'heroBadge',
      title: 'Etiqueta sobre imagen',
      type: 'string',
      group: 'hero',
      initialValue: '+10 Años · 14 Estados',
    }),

    // QUIENES SOMOS
    defineField({
      name: 'quienesTag',
      title: 'Etiqueta de sección',
      type: 'string',
      group: 'quienes',
      initialValue: 'Quiénes Somos',
    }),
    defineField({
      name: 'quienesTitulo',
      title: 'Título',
      type: 'string',
      group: 'quienes',
    }),
    defineField({
      name: 'quienesParrafo1',
      title: 'Párrafo 1',
      type: 'text',
      rows: 3,
      group: 'quienes',
    }),
    defineField({
      name: 'quienesParrafo2',
      title: 'Párrafo 2',
      type: 'text',
      rows: 3,
      group: 'quienes',
    }),
    defineField({
      name: 'quienesParrafo3',
      title: 'Párrafo 3',
      type: 'text',
      rows: 3,
      group: 'quienes',
    }),
    defineField({
      name: 'quienesImagen',
      title: 'Imagen de sección',
      type: 'image',
      group: 'quienes',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Texto alternativo', type: 'string' }),
      ],
    }),

    // EXPERIENCIA Y MÉTRICAS
    defineField({
      name: 'expTag',
      title: 'Etiqueta de experiencia',
      type: 'string',
      group: 'experiencia',
      initialValue: 'Trayectoria Comprobada',
    }),
    defineField({
      name: 'expTitulo',
      title: 'Título de experiencia',
      type: 'string',
      group: 'experiencia',
    }),
    defineField({
      name: 'expDescripcion',
      title: 'Descripción de experiencia',
      type: 'text',
      rows: 3,
      group: 'experiencia',
    }),
    defineField({
      name: 'metricas',
      title: 'Métricas destacadas',
      type: 'array',
      group: 'experiencia',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'metricaNosotros',
          fields: [
            defineField({ name: 'valor', title: 'Valor (ej. +10, +200, 14)', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'titulo', title: 'Título', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'descripcion', title: 'Descripción', type: 'text', rows: 2 }),
          ],
          preview: {
            select: { title: 'valor', subtitle: 'titulo' },
          },
        }),
      ],
    }),

    // ESPECIALIDADES
    defineField({
      name: 'espTag',
      title: 'Etiqueta de especialidades',
      type: 'string',
      group: 'especialidades',
      initialValue: 'Áreas de Especialidad',
    }),
    defineField({
      name: 'espTitulo',
      title: 'Título de especialidades',
      type: 'string',
      group: 'especialidades',
    }),
    defineField({
      name: 'especialidades',
      title: 'Tarjetas de especialidades',
      type: 'array',
      group: 'especialidades',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'especialidadItem',
          fields: [
            defineField({ name: 'tag', title: 'Etiqueta (ej. 01 · Topografía)', type: 'string' }),
            defineField({ name: 'titulo', title: 'Título', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'descripcion', title: 'Descripción', type: 'text', rows: 3 }),
            defineField({ name: 'ctaLabel', title: 'Texto del botón', type: 'string' }),
            defineField({ name: 'imagen', title: 'Imagen', type: 'image', options: { hotspot: true } }),
          ],
          preview: {
            select: { title: 'titulo', subtitle: 'tag', media: 'imagen' },
          },
        }),
      ],
    }),

    // METODOLOGÍA
    defineField({
      name: 'metTag',
      title: 'Etiqueta de metodología',
      type: 'string',
      group: 'metodologia',
      initialValue: 'Proceso de Trabajo',
    }),
    defineField({
      name: 'metTitulo',
      title: 'Título de metodología',
      type: 'string',
      group: 'metodologia',
    }),
    defineField({
      name: 'metDescripcion',
      title: 'Descripción de metodología',
      type: 'text',
      rows: 2,
      group: 'metodologia',
    }),
    defineField({
      name: 'etapas',
      title: 'Etapas de metodología',
      type: 'array',
      group: 'metodologia',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'etapaMetodologia',
          fields: [
            defineField({ name: 'stage', title: 'Etiqueta (ej. ETAPA 01)', type: 'string' }),
            defineField({ name: 'title', title: 'Título', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'text', title: 'Descripción', type: 'text', rows: 2 }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'stage' },
          },
        }),
      ],
    }),

    // COBERTURA
    defineField({
      name: 'coberturaTag',
      title: 'Etiqueta de cobertura',
      type: 'string',
      group: 'cobertura',
      initialValue: 'Cobertura Nacional',
    }),
    defineField({
      name: 'coberturaTitulo',
      title: 'Título de cobertura',
      type: 'string',
      group: 'cobertura',
    }),
    defineField({
      name: 'coberturaDescripcion',
      title: 'Descripción de cobertura',
      type: 'text',
      rows: 3,
      group: 'cobertura',
    }),

    // PROYECTOS
    defineField({
      name: 'proyectosTag',
      title: 'Etiqueta de proyectos',
      type: 'string',
      group: 'proyectos',
      initialValue: 'Casos Recientes',
    }),
    defineField({
      name: 'proyectosTitulo',
      title: 'Título de proyectos',
      type: 'string',
      group: 'proyectos',
    }),
    { ...seoField, group: 'seo' },
  ],
  preview: {
    select: { title: 'heroTitulo' },
    prepare({ title }) {
      return {
        title: 'Página Nosotros',
        subtitle: title || 'Sin título configurado',
      };
    },
  },
});
