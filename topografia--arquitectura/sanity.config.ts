import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';

const SINGLETON_TYPES = new Set([
  'configuracionSitio',
  'inicio',
  'nosotros',
  'servicios',
  'proyectosPage',
  'blogPage',
  'visor3d',
]);

const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore']);

export default defineConfig({
  name: 'default',
  title: 'Topografia & Arquitectura',

  projectId: 'yxxkx8sp',
  dataset: 'datos_pagina_web',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenido')
          .items([
            S.listItem()
              .title('Configuración del Sitio')
              .id('configuracionSitio')
              .child(
                S.document()
                  .schemaType('configuracionSitio')
                  .documentId('configuracionSitio'),
              ),
            S.divider(),
            S.listItem()
              .title('Página de Inicio')
              .id('inicio')
              .child(S.document().schemaType('inicio').documentId('inicio')),
            S.listItem()
              .title('Página Nosotros')
              .id('nosotros')
              .child(S.document().schemaType('nosotros').documentId('nosotros')),
            S.listItem()
              .title('Página de Servicios')
              .id('servicios')
              .child(S.document().schemaType('servicios').documentId('servicios')),
            S.listItem()
              .title('Página de Proyectos')
              .id('proyectosPage')
              .child(
                S.document()
                  .schemaType('proyectosPage')
                  .documentId('proyectosPage'),
              ),
            S.listItem()
              .title('Página del Blog')
              .id('blogPage')
              .child(S.document().schemaType('blogPage').documentId('blogPage')),
            S.listItem()
              .title('Visor 3D')
              .id('visor3d')
              .child(S.document().schemaType('visor3d').documentId('visor3d')),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (item) => !SINGLETON_TYPES.has(item.getId() ?? ''),
            ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },

  document: {
    actions: (input, context) =>
      SINGLETON_TYPES.has(context.schemaType)
        ? input.filter(({ action }) => action && SINGLETON_ACTIONS.has(action))
        : input,
  },
});