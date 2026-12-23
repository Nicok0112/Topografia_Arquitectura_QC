import { defineArrayMember, defineField, defineType } from 'sanity';
import { seoField } from './shared/seoField';

export const servicesPageType = defineType({
  name: 'servicios',
  title: 'Página Catálogo de Servicios',
  type: 'document',
  groups: [
    { name: 'header', title: 'Cabecera', default: true },
    { name: 'tabs', title: 'Pestañas de Servicios' },
    { name: 'entregables', title: 'Tabla de Entregables' },
    { name: 'catalogo', title: 'Catálogo por Categoría' },
    { name: 'cta', title: 'Cierre / Consulta a Medida' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'headerTag',
      title: 'Etiqueta de cabecera',
      type: 'string',
      group: 'header',
      initialValue: 'Nuestros Servicios · Estado de México y CDMX',
    }),
    defineField({
      name: 'headerTitulo',
      title: 'Título principal',
      type: 'string',
      group: 'header',
      initialValue: 'Topografía, arquitectura y control de obra para tu proyecto',
    }),
    defineField({
      name: 'headerDescripcion',
      title: 'Descripción de cabecera',
      type: 'text',
      rows: 3,
      group: 'header',
      initialValue:
        'Un solo equipo para medir tu terreno, diseñar tus espacios y cuidar que cada etapa de tu obra quede al milímetro.',
    }),
    defineField({
      name: 'tabs',
      title: 'Pestañas de especialidades',
      type: 'array',
      group: 'tabs',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'servicioTab',
          fields: [
            defineField({
              name: 'id',
              title: 'Identificador de pestaña',
              type: 'string',
              options: {
                list: [
                  { title: 'Medición de Terrenos (Topografía)', value: 'surveying' },
                  { title: 'Escaneo 3D y Drones', value: 'lidar' },
                  { title: 'Diseño Arquitectónico y 3D', value: 'architecture' },
                  { title: 'Control y Supervisión en Obra', value: 'construction' },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: 'tabLabel', title: 'Nombre de la pestaña', type: 'string' }),
            defineField({ name: 'eyebrow', title: 'Etiqueta superior', type: 'string' }),
            defineField({ name: 'title', title: 'Título', type: 'string' }),
            defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 3 }),
            defineField({ name: 'badge1', title: 'Etiqueta imagen 1', type: 'string' }),
            defineField({ name: 'badge2', title: 'Etiqueta imagen 2', type: 'string' }),
            defineField({
              name: 'highlights',
              title: 'Puntos destacados',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({ name: 'title', title: 'Título', type: 'string' }),
                    defineField({ name: 'text', title: 'Descripción', type: 'text', rows: 2 }),
                  ],
                }),
              ],
            }),
            defineField({
              name: 'specs',
              title: 'Datos clave',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({ name: 'label', title: 'Dato', type: 'string' }),
                    defineField({ name: 'value', title: 'Valor', type: 'string' }),
                    defineField({
                      name: 'accent',
                      title: 'Destacar en color primario',
                      type: 'boolean',
                      initialValue: false,
                    }),
                  ],
                }),
              ],
            }),
            defineField({ name: 'primaryCtaLabel', title: 'Texto botón primario', type: 'string' }),
            defineField({ name: 'secondaryCtaLabel', title: 'Texto botón secundario', type: 'string' }),
            defineField({ name: 'faqTitle', title: 'Título de preguntas frecuentes', type: 'string' }),
            defineField({
              name: 'faqs',
              title: 'Preguntas frecuentes',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({ name: 'question', title: 'Pregunta', type: 'string' }),
                    defineField({ name: 'answer', title: 'Respuesta', type: 'text', rows: 2 }),
                  ],
                  preview: {
                    select: { title: 'question', subtitle: 'answer' },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: 'tabLabel', subtitle: 'title' },
          },
        }),
      ],
    }),
    defineField({
      name: 'entregablesTag',
      title: 'Etiqueta de entregables',
      type: 'string',
      group: 'entregables',
    }),
    defineField({
      name: 'entregablesTitulo',
      title: 'Título de entregables',
      type: 'string',
      group: 'entregables',
    }),
    defineField({
      name: 'entregablesBtnVisor',
      title: 'Texto botón hacia Visor 3D',
      type: 'string',
      group: 'entregables',
    }),
    defineField({
      name: 'entregablesFilas',
      title: 'Filas de entregables',
      type: 'array',
      group: 'entregables',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'entregableFila',
          fields: [
            defineField({ name: 'entregable', title: '¿Qué entregamos?', type: 'string' }),
            defineField({ name: 'formatos', title: 'Formatos (ej. PDF, DWG, 3D)', type: 'string' }),
            defineField({ name: 'precision', title: 'Precisión o detalle', type: 'string' }),
            defineField({ name: 'tiempo', title: 'Plazo estimado', type: 'string' }),
            defineField({
              name: 'secondaryAccent',
              title: 'Acento secundario',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {
            select: { title: 'entregable', subtitle: 'formatos' },
          },
        }),
      ],
    }),
    defineField({
      name: 'catalogoTag',
      title: 'Etiqueta del catálogo',
      type: 'string',
      group: 'catalogo',
    }),
    defineField({
      name: 'catalogoTitulo',
      title: 'Título del catálogo',
      type: 'string',
      group: 'catalogo',
    }),
    defineField({
      name: 'catalogoDescripcion',
      title: 'Descripción del catálogo',
      type: 'text',
      rows: 2,
      group: 'catalogo',
    }),
    defineField({
      name: 'ctaTag',
      title: 'Etiqueta de cierre',
      type: 'string',
      group: 'cta',
      initialValue: '¿Buscas algo específico?',
    }),
    defineField({
      name: 'ctaTitulo',
      title: 'Título de cierre',
      type: 'string',
      group: 'cta',
      initialValue: '¿No ves exactamente lo que necesitas? Cuéntanos tu proyecto',
    }),
    defineField({
      name: 'ctaDescripcion',
      title: 'Descripción de cierre',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Cada terreno y cada obra tienen retos distintos. Si necesitas un trabajo puntual o combinar varias especialidades, escríbenos y armamos el alcance a tu medida.',
    }),
    defineField({
      name: 'ctaEspecialidades',
      title: 'Ejemplos de trabajos especializados (etiquetas)',
      description:
        'Ej. Testigos reflejantes, As-Built de tubería PEAD, Patios de maniobras, Lotificaciones.',
      type: 'array',
      group: 'cta',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'ctaBotonTexto',
      title: 'Texto del botón principal',
      type: 'string',
      group: 'cta',
      initialValue: 'Preguntar por mi proyecto',
    }),
    { ...seoField, group: 'seo' },
  ],
  preview: {
    select: { title: 'headerTitulo' },
    prepare({ title }) {
      return {
        title: 'Página Catálogo de Servicios',
        subtitle: title || 'Sin título configurado',
      };
    },
  },
});

export const serviceType = defineType({
  name: 'servicio',
  title: 'Servicio (Detalle)',
  type: 'document',
  groups: [
    { name: 'general', title: 'Información General', default: true },
    { name: 'galeria', title: 'Galería de Fotos' },
    { name: 'alcance', title: 'Descripción y Datos Clave' },
    { name: 'entregables', title: 'Lo que te entregamos' },
    { name: 'faqs', title: 'Preguntas y CTA' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Nombre del servicio',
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
      name: 'categoria',
      title: 'Categoría',
      type: 'string',
      group: 'general',
      options: {
        list: [
          { title: 'Topografía y Medición de Terrenos', value: 'topografia' },
          { title: 'Control y Supervisión en Obra', value: 'infraestructura' },
          { title: 'Arquitectura y Diseño 3D', value: 'arquitectura' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'orden',
      title: 'Orden en catálogo',
      type: 'number',
      group: 'general',
      initialValue: 1,
    }),
    defineField({
      name: 'badge',
      title: 'Etiqueta corta (ej. Topografía · Medición de terrenos)',
      type: 'string',
      group: 'general',
    }),
    defineField({
      name: 'summary',
      title: 'Resumen corto (se muestra en el encabezado)',
      type: 'text',
      rows: 3,
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'imagenPrincipal',
      title: 'Imagen principal',
      type: 'image',
      group: 'general',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Texto alternativo (SEO)', type: 'string' }),
        defineField({ name: 'caption', title: 'Pie de foto', type: 'string' }),
      ],
    }),
    defineField({
      name: 'galeria',
      title: 'Galería de fotos del servicio',
      description: 'Las primeras 3 imágenes se acomodan en la vista destacada (1 grande y 2 a la derecha).',
      type: 'array',
      group: 'galeria',
      options: { layout: 'grid' },
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Texto alternativo (SEO)', type: 'string' }),
            defineField({ name: 'caption', title: 'Descripción breve de la foto', type: 'string' }),
          ],
          preview: {
            select: { title: 'caption', subtitle: 'alt', media: 'asset' },
          },
        }),
      ],
    }),
    defineField({
      name: 'overviewHeading',
      title: 'Subtítulo de descripción',
      type: 'string',
      group: 'alcance',
    }),
    defineField({
      name: 'descripcionCompleta',
      title: '¿Qué incluye este servicio? (Descripción completa)',
      type: 'text',
      rows: 5,
      group: 'alcance',
    }),
    defineField({
      name: 'specs',
      title: 'Datos clave (barra lateral)',
      type: 'array',
      group: 'alcance',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Dato (ej. Precisión en campo)', type: 'string' }),
            defineField({ name: 'value', title: 'Valor (ej. Al milímetro ±2 mm)', type: 'string' }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'value' },
          },
        }),
      ],
    }),
    defineField({
      name: 'aplicaciones',
      title: 'Aplicaciones principales',
      type: 'array',
      group: 'alcance',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Aplicación', type: 'string' }),
            defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 2 }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'scopeItems',
      title: 'Puntos de alcance',
      type: 'array',
      group: 'alcance',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'entregables',
      title: 'Lo que te entregamos (con imagen)',
      description: 'Procura cargar 2 o 4 elementos para que la cuadrícula 2×2 se vea simétrica.',
      type: 'array',
      group: 'entregables',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'entregableItem',
          fields: [
            defineField({
              name: 'titulo',
              title: 'Título del entregable',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'descripcion',
              title: 'Descripción breve (sin tecnicismos)',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'formato',
              title: 'Etiqueta de formato (ej. DWG · PDF, Modelo 3D)',
              type: 'string',
            }),
            defineField({
              name: 'imagen',
              title: 'Imagen o vista previa del entregable',
              type: 'image',
              options: { hotspot: true },
              fields: [
                defineField({ name: 'alt', title: 'Texto alternativo', type: 'string' }),
                defineField({ name: 'caption', title: 'Pie de foto (al ampliar)', type: 'string' }),
              ],
            }),
          ],
          preview: {
            select: {
              title: 'titulo',
              subtitle: 'formato',
              media: 'imagen',
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'faqs',
      title: 'Preguntas frecuentes',
      type: 'array',
      group: 'faqs',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'question',
              title: 'Pregunta',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'answer',
              title: 'Respuesta',
              type: 'text',
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: 'question', subtitle: 'answer' },
          },
        }),
      ],
    }),
    defineField({
      name: 'ctaHeading',
      title: 'Título de llamado a la acción',
      type: 'string',
      group: 'faqs',
      initialValue: 'Solicita tu cotización sin costo en 48 h',
    }),
    defineField({
      name: 'ctaText',
      title: 'Texto de llamado a la acción',
      type: 'text',
      rows: 2,
      group: 'faqs',
    }),
    { ...seoField, group: 'seo' },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'categoria',
      media: 'imagenPrincipal',
    },
  },
});