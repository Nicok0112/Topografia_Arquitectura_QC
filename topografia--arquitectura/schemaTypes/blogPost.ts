import { defineArrayMember, defineField, defineType } from 'sanity';
import { seoField } from './shared/seoField';

export const blogPostType = defineType({
  name: 'articulo',
  title: 'Artículo de Blog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título del artículo',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Identificador (slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'destacado',
      title: 'Artículo destacado',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'topic',
      title: 'Tema',
      type: 'string',
      options: {
        list: [
          { title: 'Topografía', value: 'topografia' },
          { title: 'Arquitectura', value: 'arquitectura' },
          { title: 'Construcción', value: 'construccion' },
          { title: 'Tecnología', value: 'tecnologia' },
        ],
        layout: 'radio',
      },
      initialValue: 'topografia',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'fechaPublicacion',
      title: 'Fecha de publicación (ej. 14 OCT 2026)',
      type: 'string',
    }),
    defineField({
      name: 'readTime',
      title: 'Tiempo de lectura (ej. 5 MIN DE LECTURA)',
      type: 'string',
      initialValue: '5 MIN DE LECTURA',
    }),
    defineField({
      name: 'autor',
      title: 'Nombre del autor (texto)',
      type: 'string',
      initialValue: 'Equipo Editorial · Topografía & Arquitectura QC',
    }),
    defineField({
      name: 'autorRef',
      title: 'Autor (referencia)',
      type: 'reference',
      to: [{ type: 'autor' }],
    }),
    defineField({
      name: 'image',
      title: 'Imagen principal',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'imageAlt',
      title: 'Texto alternativo de imagen',
      type: 'string',
    }),
    defineField({
      name: 'excerpt',
      title: 'Extracto / Resumen',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'contenido',
      title: 'Contenido del artículo',
      type: 'array',
      of: [
        defineArrayMember({ type: 'block' }),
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
    seoField,
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'topic',
      media: 'image',
    },
  },
});

export const blogPageType = defineType({
  name: 'blogPage',
  title: 'Página Blog Técnico',
  type: 'document',
  fields: [
    defineField({
      name: 'headerTag',
      title: 'Etiqueta de cabecera',
      type: 'string',
      initialValue: 'Publicación Técnica · Topografía & Arquitectura QC',
    }),
    defineField({
      name: 'edicionLabel',
      title: 'Etiqueta de edición',
      type: 'string',
      initialValue: 'EDICIÓN 2026',
    }),
    defineField({
      name: 'headerTitulo',
      title: 'Título principal',
      type: 'string',
      initialValue: 'Conocimiento que transforma proyectos.',
    }),
    defineField({
      name: 'headerDescripcion',
      title: 'Descripción',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'newsletterTitulo',
      title: 'Título de suscripción',
      type: 'string',
      initialValue: 'Recibe nuestras notas técnicas',
    }),
    defineField({
      name: 'newsletterDescripcion',
      title: 'Descripción de suscripción',
      type: 'text',
      rows: 2,
    }),
    seoField,
  ],
  preview: {
    select: { title: 'headerTitulo' },
    prepare({ title }) {
      return {
        title: 'Página Blog Técnico',
        subtitle: title || 'Sin título configurado',
      };
    },
  },
});
