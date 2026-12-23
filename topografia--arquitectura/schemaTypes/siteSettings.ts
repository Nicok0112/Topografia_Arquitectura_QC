import { defineArrayMember, defineField, defineType } from 'sanity';

export const siteSettingsType = defineType({
  name: 'configuracionSitio',
  title: 'Configuración del Sitio',
  type: 'document',
  groups: [
    { name: 'marca', title: 'Marca e Identidad', default: true },
    { name: 'contacto', title: 'Contacto y Cobertura' },
    { name: 'navegacion', title: 'Navegación y Footer' },
    { name: 'seo', title: 'SEO Global' },
  ],
  fields: [
    defineField({
      name: 'nombreSitio',
      title: 'Nombre del sitio',
      type: 'string',
      group: 'marca',
      initialValue: 'Topografía & Arquitectura QC',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logotipo principal (Navbar y Footer)',
      type: 'image',
      group: 'marca',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo',
          type: 'string',
          initialValue: 'Topografía & Arquitectura QC',
        }),
      ],
    }),
    defineField({
      name: 'favicon',
      title: 'Isotipo / Favicon (pestaña del navegador)',
      type: 'image',
      group: 'marca',
      options: { hotspot: true },
    }),
    defineField({
      name: 'correo',
      title: 'Correo electrónico de contacto',
      type: 'email',
      group: 'contacto',
      initialValue: 'qc.topografia@gmail.com',
    }),
    defineField({
      name: 'telefono',
      title: 'Teléfono / WhatsApp',
      type: 'string',
      group: 'contacto',
      initialValue: '+52 55 4942 4337',
    }),
    defineField({
      name: 'baseOperativa',
      title: 'Base operativa',
      type: 'string',
      group: 'contacto',
      initialValue: 'Naucalpan, Estado de México',
    }),
    defineField({
      name: 'coberturaResumen',
      title: 'Resumen de cobertura',
      type: 'string',
      group: 'contacto',
      initialValue: 'Estado de México y CDMX',
    }),
    defineField({
      name: 'redesSociales',
      title: 'Redes sociales',
      type: 'array',
      group: 'contacto',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'redSocial',
          fields: [
            defineField({
              name: 'plataforma',
              title: 'Plataforma',
              type: 'string',
              options: {
                list: [
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'Instagram', value: 'instagram' },
                  { title: 'Facebook', value: 'facebook' },
                  { title: 'YouTube', value: 'youtube' },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: 'plataforma', subtitle: 'url' },
          },
        }),
      ],
    }),
    defineField({
      name: 'copyright',
      title: 'Texto de copyright en footer',
      type: 'string',
      group: 'navegacion',
      initialValue: '© 2026 TOPOGRAFÍA & ARQUITECTURA QC',
    }),
    defineField({
      name: 'seoTituloDefault',
      title: 'Título SEO por defecto',
      type: 'string',
      group: 'seo',
      initialValue: 'Topografía & Arquitectura QC | Topografía, As-Built y Obra',
      validation: (rule) =>
        rule.max(60).warning('Procura mantenerlo en 60 caracteres o menos para SEO.'),
    }),
    defineField({
      name: 'seoDescripcionDefault',
      title: 'Descripción SEO por defecto',
      type: 'text',
      rows: 3,
      group: 'seo',
      initialValue:
        'Levantamientos topográficos con estación total y GPS, control de obra, planos As-Built y anteproyectos arquitectónicos en Estado de México y CDMX.',
      validation: (rule) =>
        rule.max(160).warning('Procura mantenerlo en 160 caracteres o menos para SEO.'),
    }),
    defineField({
      name: 'seoImagenDefault',
      title: 'Imagen Open Graph por defecto',
      type: 'image',
      group: 'seo',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'nombreSitio', subtitle: 'baseOperativa' },
  },
});