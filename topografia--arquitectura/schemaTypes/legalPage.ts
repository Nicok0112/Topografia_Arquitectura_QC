import { defineArrayMember, defineField, defineType } from 'sanity';
import { seoField } from './shared/seoField';

export const legalPageType = defineType({
  name: 'paginaLegal',
  title: 'Página Legal',
  type: 'document',
  fields: [
    defineField({
      name: 'tipo',
      title: 'Tipo de documento legal',
      type: 'string',
      options: {
        list: [
          { title: 'Aviso de Privacidad', value: 'aviso-privacidad' },
          { title: 'Términos y Condiciones', value: 'terminos-condiciones' },
        ],
        layout: 'radio',
      },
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
      name: 'eyebrow',
      title: 'Etiqueta superior',
      type: 'string',
      initialValue: 'Marco Legal · México',
    }),
    defineField({
      name: 'title',
      title: 'Título principal',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtítulo',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'metadataCards',
      title: 'Tarjetas de resumen (4 columnas)',
      type: 'array',
      validation: (rule) =>
        rule
          .max(4)
          .warning('El diseño está pensado para 4 tarjetas de resumen.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'legalMetaCard',
          fields: [
            defineField({
              name: 'etiqueta',
              title: 'Etiqueta (ej. RESPONSABLE)',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'valor',
              title: 'Valor',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: 'etiqueta', subtitle: 'valor' },
          },
        }),
      ],
    }),
    defineField({
      name: 'secciones',
      title: 'Cláusulas / Secciones del documento',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'clausulaLegal',
          fields: [
            defineField({
              name: 'anchorId',
              title: 'ID de ancla (ej. identidad, derechos-arco)',
              type: 'string',
              validation: (rule) =>
                rule.required().custom((value) => {
                  if (!value) return true;
                  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
                    ? true
                    : 'Usa solo minúsculas, números y guiones, sin espacios ni acentos.';
                }),
            }),
            defineField({ name: 'numero', title: 'Número (ej. 01)', type: 'string' }),
            defineField({ name: 'etiqueta', title: 'Etiqueta temática', type: 'string' }),
            defineField({
              name: 'titulo',
              title: 'Título de la cláusula',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'contenido',
              title: 'Contenido',
              type: 'array',
              of: [defineArrayMember({ type: 'block' })],
            }),
          ],
          preview: {
            select: { title: 'titulo', numero: 'numero', anchorId: 'anchorId' },
            prepare({ title, numero, anchorId }) {
              return {
                title: numero ? `${numero} · ${title}` : title,
                subtitle: anchorId ? `#${anchorId}` : 'Sin ancla',
              };
            },
          },
        }),
      ],
    }),
    seoField,
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'eyebrow',
    },
  },
});