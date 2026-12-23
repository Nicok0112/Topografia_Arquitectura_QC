import { defineArrayMember, defineField, defineType } from 'sanity';
import { seoField } from './shared/seoField';

export const spatialExperienceType = defineType({
  name: 'visor3d',
  title: 'Página Visor 3D Espacial',
  type: 'document',
  fields: [
    defineField({
      name: 'headerTag',
      title: 'Etiqueta de cabecera',
      type: 'string',
      initialValue: 'Laboratorio Espacial · Modelos BIM y Terreno',
    }),
    defineField({
      name: 'headerTitulo',
      title: 'Título principal',
      type: 'string',
      initialValue: 'Visor 3D de tipologías adaptadas al terreno',
    }),
    defineField({
      name: 'headerDescripcion',
      title: 'Descripción',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'modelos',
      title: 'Modelos interactivos disponibles',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'modelo3d',
          fields: [
            defineField({
              name: 'id',
              title: 'Clave de modelo',
              type: 'string',
              options: {
                list: [
                  { title: 'Residencia en Ladera', value: 'ladera' },
                  { title: 'Casa Patio en Terreno Plano', value: 'patio' },
                  { title: 'Nave Modular y Patio Logístico', value: 'industrial' },
                  { title: 'Pabellón en Esquina Irregular', value: 'pabellon' },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: 'number', title: 'Número (ej. 01)', type: 'string' }),
            defineField({ name: 'badge', title: 'Distintivo técnico', type: 'string' }),
            defineField({ name: 'label', title: 'Nombre del modelo', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'area', title: 'Condición / Pendiente', type: 'string' }),
            defineField({ name: 'contour', title: 'Estrategia espacial', type: 'string' }),
            defineField({ name: 'lod', title: 'Solución estructural / LOD', type: 'string' }),
            defineField({ name: 'coords', title: 'Barra de parámetros técnicos', type: 'string' }),
            defineField({ name: 'description', title: 'Descripción de la tipología', type: 'text', rows: 3 }),
            defineField({
              name: 'image',
              title: 'Imagen de referencia',
              type: 'image',
              options: { hotspot: true },
              fields: [
                defineField({ name: 'alt', title: 'Texto alternativo', type: 'string' }),
              ],
            }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'badge', media: 'image' },
          },
        }),
      ],
    }),
    defineField({
      name: 'ctaTitulo',
      title: 'Título de cierre',
      type: 'string',
      initialValue: '¿Quieres visualizar tu proyecto sobre el levantamiento real de tu terreno?',
    }),
    defineField({
      name: 'ctaTexto',
      title: 'Texto de cierre',
      type: 'text',
      rows: 2,
    }),
    seoField,
  ],
  preview: {
    select: { title: 'headerTitulo' },
    prepare({ title }) {
      return {
        title: 'Página Visor 3D Espacial',
        subtitle: title || 'Sin título configurado',
      };
    },
  },
});
