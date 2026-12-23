import { defineField, defineType } from 'sanity';

export const categoryType = defineType({
  name: 'categoria',
  title: 'Categoría',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nombre de la categoría',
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
      name: 'tipo',
      title: 'Aplica a',
      type: 'string',
      options: {
        list: [
          { title: 'Servicios', value: 'servicio' },
          { title: 'Proyectos', value: 'proyecto' },
          { title: 'Artículos de Blog', value: 'articulo' },
        ],
        layout: 'radio',
      },
      initialValue: 'servicio',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'numero',
      title: 'Número / Código (ej. 01)',
      type: 'string',
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción breve',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'orden',
      title: 'Orden de visualización',
      type: 'number',
      initialValue: 1,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'tipo',
    },
  },
});
