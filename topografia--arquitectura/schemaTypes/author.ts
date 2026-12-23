import { defineField, defineType } from 'sanity';

export const authorType = defineType({
  name: 'autor',
  title: 'Autor / Especialista',
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre completo',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Identificador (slug)',
      type: 'slug',
      options: { source: 'nombre', maxLength: 96 },
    }),
    defineField({
      name: 'puesto',
      title: 'Cargo o especialidad',
      type: 'string',
      initialValue: 'Especialista en Topografía y Arquitectura',
    }),
    defineField({
      name: 'foto',
      title: 'Fotografía',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'biografia',
      title: 'Semblanza',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {
      title: 'nombre',
      subtitle: 'puesto',
      media: 'foto',
    },
  },
});
