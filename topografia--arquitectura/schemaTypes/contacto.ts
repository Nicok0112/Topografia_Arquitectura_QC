import { defineField, defineType } from 'sanity';
import { seoField } from './shared/seoField';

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
    seoField,
  ],
  preview: {
    prepare: () => ({ title: 'Página de contacto' }),
  },
});