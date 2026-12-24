import { defineArrayMember, defineField, defineType } from 'sanity';

export const precisionSection = defineType({
  name: 'precisionSection',
  title: 'Sección: Precisión y Obra',
  type: 'object',
  fields: [
    defineField({
      name: 'tag',
      title: 'Etiqueta de sección',
      type: 'string',
      description: 'Ej.: 05 / PRECISIÓN Y OBRA',
    }),
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      description: 'Ej.: Control milimétrico del terreno al plano ejecutivo',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      description: 'Párrafo técnico alineado a la derecha del encabezado.',
    }),
    defineField({
      name: 'conCorteDiagonal',
      title: 'Corte diagonal superior',
      type: 'boolean',
      description: 'Superpone la esquina superior derecha sobre la sección anterior.',
      initialValue: true,
    }),
    defineField({
      name: 'metricas',
      title: 'Métricas editoriales',
      type: 'array',
      description: 'Entre 1 y 3 columnas separadas por líneas divisorias.',
      validation: (Rule) => Rule.required().min(1).max(3),
      of: [
        defineArrayMember({
          name: 'metricaItem',
          title: 'Métrica',
          type: 'object',
          fields: [
            defineField({
              name: 'valor',
              title: 'Valor destacado',
              type: 'string',
              description: 'Ej.: ±2 mm, 24 h o DWG · RVT',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'etiqueta',
              title: 'Etiqueta',
              type: 'string',
              description: 'Texto corto en mayúsculas. Ej.: TOLERANCIA EN TRAZO DE EJES',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'descripcion',
              title: 'Descripción',
              type: 'text',
              rows: 2,
            }),
          ],
          preview: {
            select: {
              title: 'valor',
              subtitle: 'etiqueta',
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'titulo',
      subtitle: 'tag',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Precisión y Obra',
        subtitle: subtitle || 'Sección editorial de métricas',
      };
    },
  },
});