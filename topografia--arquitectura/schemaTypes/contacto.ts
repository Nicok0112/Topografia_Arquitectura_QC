import { defineField, defineType } from 'sanity';

export const contacto = defineType({
  name: 'contacto',
  title: 'Página de contacto',
  type: 'document',
  fields: [
    defineField({ name: 'tag', title: 'Etiqueta', type: 'string' }),
    defineField({ name: 'titulo', title: 'Título', type: 'string' }),
    defineField({ name: 'descripcion', title: 'Descripción', type: 'text', rows: 3 }),
    defineField({ name: 'formTitulo', title: 'Título del formulario', type: 'string' }),
    defineField({ name: 'telefono', title: 'Teléfono', type: 'string' }),
    defineField({
      name: 'correo',
      title: 'Correo electrónico',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({ name: 'direccion', title: 'Dirección', type: 'text', rows: 3 }),
    // Usa el mismo tipo "seo" que tu documento "inicio".
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
  preview: {
    prepare: () => ({ title: 'Página de contacto' }),
  },
});