import { defineArrayMember, defineField, defineType } from 'sanity';
import { seoField } from './shared/seoField';

export const inicioType = defineType({
  name: 'inicio',
  title: 'Página de Inicio',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'audiencias', title: 'Audiencias' },
    { name: 'servicios', title: 'Servicios' },
    { name: 'metricas', title: 'Métricas' },
    { name: 'proyectos', title: 'Proyectos' },
    { name: 'cotizacion', title: 'Cotización' },
    { name: 'seo', title: 'SEO' },
  ],
  fieldsets: [
    { name: 'track1', title: 'Ruta 01 · Empresas', options: { collapsible: true, collapsed: false } },
    { name: 'track2', title: 'Ruta 02 · Particulares', options: { collapsible: true, collapsed: false } },
    { name: 'metrica1', title: 'Métrica 1', options: { columns: 2 } },
    { name: 'metrica2', title: 'Métrica 2', options: { columns: 2 } },
    { name: 'metrica3', title: 'Métrica 3', options: { columns: 2 } },
    { name: 'metrica4', title: 'Métrica 4', options: { columns: 2 } },
  ],
  fields: [
    // =========================================================================
    // HERO
    // =========================================================================
    defineField({
      name: 'heroTitulo',
      title: 'Título principal',
      type: 'string',
      group: 'hero',
      initialValue: 'Topografía de precisión y arquitectura contemporánea',
    }),
    defineField({
      name: 'heroSubtitulo',
      title: 'Subtítulo',
      type: 'text',
      rows: 3,
      group: 'hero',
      initialValue:
        'Desde levantamientos de linderos y nubes LiDAR de precisión milimétrica hasta diseño arquitectónico integral y gestión de licencias para desarrollos a gran escala y propietarios particulares.',
    }),
    defineField({
      name: 'heroBtnPrimario',
      title: 'Texto botón primario',
      type: 'string',
      group: 'hero',
      initialValue: 'Solicitar cotización',
    }),
    defineField({
      name: 'heroBtnSecundario',
      title: 'Texto botón secundario',
      type: 'string',
      group: 'hero',
      initialValue: 'Explorar servicios',
    }),
    defineField({
      name: 'heroScrollTexto',
      title: 'Texto indicador de scroll',
      type: 'string',
      group: 'hero',
      initialValue: 'Explora el proceso · Cotiza en 48 h',
    }),

    // =========================================================================
    // AUDIENCIAS
    // =========================================================================
    defineField({
      name: 'audienciasTag',
      title: 'Etiqueta de sección',
      type: 'string',
      group: 'audiencias',
      initialValue: 'Alcance a la Medida',
    }),
    defineField({
      name: 'audienciasTitulo',
      title: 'Título',
      type: 'string',
      group: 'audiencias',
      initialValue: 'Diseñado para desarrollos corporativos y propiedades privadas',
    }),
    defineField({
      name: 'audienciasDescripcion',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      group: 'audiencias',
      initialValue:
        'Ya sea que coordine un parque industrial de varias hectáreas o necesite verificar los linderos de una residencia unifamiliar, nuestro equipo se adapta a su proyecto.',
    }),

    // Track 1
    defineField({
      name: 'track1Tag',
      title: 'Etiqueta',
      type: 'string',
      group: 'audiencias',
      fieldset: 'track1',
      initialValue: '01 · Para Empresas',
    }),
    defineField({
      name: 'track1Titulo',
      title: 'Título',
      type: 'string',
      group: 'audiencias',
      fieldset: 'track1',
      initialValue: 'Comercial e Infraestructura',
    }),
    defineField({
      name: 'track1Subtitulo',
      title: 'Subtítulo',
      type: 'string',
      group: 'audiencias',
      fieldset: 'track1',
      initialValue: 'Desarrolladores, contratistas civiles y campus corporativos',
    }),
    defineField({
      name: 'track1Descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      group: 'audiencias',
      fieldset: 'track1',
      initialValue:
        'Redes de control GNSS/RTK de gran extensión, fotogrametría UAV en corredores, auditorías de movimiento de tierras y paquetes BIM ejecutivos para licencias.',
    }),
    defineField({
      name: 'track1Cta',
      title: 'Texto del botón (CTA)',
      type: 'string',
      group: 'audiencias',
      fieldset: 'track1',
      initialValue: 'Solicitar propuesta comercial',
    }),

    // Track 2
    defineField({
      name: 'track2Tag',
      title: 'Etiqueta',
      type: 'string',
      group: 'audiencias',
      fieldset: 'track2',
      initialValue: '02 · Para Particulares',
    }),
    defineField({
      name: 'track2Titulo',
      title: 'Título',
      type: 'string',
      group: 'audiencias',
      fieldset: 'track2',
      initialValue: 'Residencial y Lotes Privados',
    }),
    defineField({
      name: 'track2Subtitulo',
      title: 'Subtítulo',
      type: 'string',
      group: 'audiencias',
      fieldset: 'track2',
      initialValue: 'Propietarios, inversionistas privados y familias',
    }),
    defineField({
      name: 'track2Descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      group: 'audiencias',
      fieldset: 'track2',
      initialValue:
        'Deslinde catastral legal, subdivisión de terrenos, curvas de nivel para pendientes y proyectos arquitectónicos residenciales listos para trámite municipal.',
    }),
    defineField({
      name: 'track2Cta',
      title: 'Texto del botón (CTA)',
      type: 'string',
      group: 'audiencias',
      fieldset: 'track2',
      initialValue: 'Solicitar cotización residencial',
    }),

    // =========================================================================
    // SERVICIOS (CENTRALIZADOS POR REFERENCIA)
    // =========================================================================
    defineField({
      name: 'serviciosTag',
      title: 'Etiqueta de sección',
      type: 'string',
      group: 'servicios',
      initialValue: 'Disciplinas Base y Tecnología',
    }),
    defineField({
      name: 'serviciosTitulo',
      title: 'Título',
      type: 'string',
      group: 'servicios',
      initialValue: 'Topografía, levantamientos y diseño arquitectónico integrados',
    }),
    defineField({
      name: 'serviciosDescripcion',
      title: 'Descripción',
      type: 'text',
      rows: 2,
      group: 'servicios',
      initialValue:
        'Un solo equipo responsable desde el levantamiento inicial del terreno hasta planos ejecutivos firmados y supervisión en obra.',
    }),
    defineField({
      name: 'serviciosBtnVisor',
      title: 'Texto botón Visor 3D',
      type: 'string',
      group: 'servicios',
      initialValue: 'Abrir Visor 3D',
    }),
    defineField({
      name: 'serviciosDestacados',
      title: 'Servicios destacados',
      description: 'Elige hasta 4 servicios de tu catálogo. El orden aquí es el orden en la página de inicio.',
      type: 'array',
      group: 'servicios',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'servicio' }] })],
      validation: (rule) => rule.max(4).unique(),
    }),

    // =========================================================================
    // MÉTRICAS
    // =========================================================================
    defineField({
      name: 'metrica1Prefijo',
      title: 'Prefijo',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica1',
      initialValue: '±',
    }),
    defineField({
      name: 'metrica1Valor',
      title: 'Valor numérico',
      type: 'number',
      group: 'metricas',
      fieldset: 'metrica1',
      initialValue: 2,
    }),
    defineField({
      name: 'metrica1Sufijo',
      title: 'Sufijo',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica1',
      initialValue: ' mm',
    }),
    defineField({
      name: 'metrica1Texto',
      title: 'Descripción',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica1',
      initialValue: 'Receptores RTK-GNSS multibanda',
    }),

    defineField({
      name: 'metrica2Valor',
      title: 'Valor numérico',
      type: 'number',
      group: 'metricas',
      fieldset: 'metrica2',
      initialValue: 300,
    }),
    defineField({
      name: 'metrica2Sufijo',
      title: 'Sufijo',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica2',
      initialValue: ' pts/m²',
    }),
    defineField({
      name: 'metrica2Texto',
      title: 'Descripción',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica2',
      initialValue: 'Densidad de nube de puntos LiDAR',
    }),

    defineField({
      name: 'metrica3Prefijo',
      title: 'Prefijo',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica3',
      initialValue: '+',
    }),
    defineField({
      name: 'metrica3Valor',
      title: 'Valor numérico',
      type: 'number',
      group: 'metricas',
      fieldset: 'metrica3',
      initialValue: 10,
    }),
    defineField({
      name: 'metrica3Sufijo',
      title: 'Sufijo',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica3',
      initialValue: ' Años',
    }),
    defineField({
      name: 'metrica3Texto',
      title: 'Descripción',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica3',
      initialValue: 'Experiencia en campo y gabinete',
    }),

    defineField({
      name: 'metrica4Prefijo',
      title: 'Prefijo',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica4',
      initialValue: '+',
    }),
    defineField({
      name: 'metrica4Valor',
      title: 'Valor numérico',
      type: 'number',
      group: 'metricas',
      fieldset: 'metrica4',
      initialValue: 200,
    }),
    defineField({
      name: 'metrica4Texto',
      title: 'Descripción',
      type: 'string',
      group: 'metricas',
      fieldset: 'metrica4',
      initialValue: 'Proyectos entregados en 14 estados',
    }),

    // =========================================================================
    // PROYECTOS
    // =========================================================================
    defineField({
      name: 'proyectosTag',
      title: 'Etiqueta de sección',
      type: 'string',
      group: 'proyectos',
      initialValue: 'Obra Seleccionada',
    }),
    defineField({
      name: 'proyectosTitulo',
      title: 'Título',
      type: 'string',
      group: 'proyectos',
      initialValue: 'Proyectos comerciales y residenciales recientes',
    }),
    defineField({
      name: 'proyectosBtnPortafolio',
      title: 'Texto botón portafolio',
      type: 'string',
      group: 'proyectos',
      initialValue: 'Ver portafolio completo',
    }),

    defineField({
      name: 'proyectosDestacados',
      title: 'Proyectos destacados',
      description: 'Elige hasta 2 proyectos. El orden aquí es el orden en la página.',
      type: 'array',
      group: 'proyectos',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'proyecto' }] })],
      validation: (rule) => rule.max(2).unique(),
    }),

    // =========================================================================
    // CLIENTES
    // =========================================================================
    {
      name: 'clientesTag',
      title: 'Clientes - Etiqueta',
      type: 'string',
    },
    {
      name: 'clientesTitulo',
      title: 'Clientes - Título',
      type: 'string',
      initialValue: 'Empresas con las que hemos trabajado',
    },
    { name: 'cliente1Nombre', title: 'Cliente 1 - Nombre', type: 'string' },
    { name: 'cliente1Logo', title: 'Cliente 1 - Logo', type: 'image', options: { hotspot: true } },
    { name: 'cliente2Nombre', title: 'Cliente 2 - Nombre', type: 'string' },
    { name: 'cliente2Logo', title: 'Cliente 2 - Logo', type: 'image', options: { hotspot: true } },
    { name: 'cliente3Nombre', title: 'Cliente 3 - Nombre', type: 'string' },
    { name: 'cliente3Logo', title: 'Cliente 3 - Logo', type: 'image', options: { hotspot: true } },
    { name: 'cliente4Nombre', title: 'Cliente 4 - Nombre', type: 'string' },
    { name: 'cliente4Logo', title: 'Cliente 4 - Logo', type: 'image', options: { hotspot: true } },
    { name: 'cliente5Nombre', title: 'Cliente 5 - Nombre', type: 'string' },
    { name: 'cliente5Logo', title: 'Cliente 5 - Logo', type: 'image', options: { hotspot: true } },
    { name: 'cliente6Nombre', title: 'Cliente 6 - Nombre', type: 'string' },
    { name: 'cliente6Logo', title: 'Cliente 6 - Logo', type: 'image', options: { hotspot: true } },
    { name: 'cliente7Nombre', title: 'Cliente 7 - Nombre', type: 'string' },
    { name: 'cliente7Logo', title: 'Cliente 7 - Logo', type: 'image', options: { hotspot: true } },
    { name: 'cliente8Nombre', title: 'Cliente 8 - Nombre', type: 'string' },
    { name: 'cliente8Logo', title: 'Cliente 8 - Logo', type: 'image', options: { hotspot: true } },
    { name: 'cliente9Nombre', title: 'Cliente 9 - Nombre', type: 'string' },
    { name: 'cliente9Logo', title: 'Cliente 9 - Logo', type: 'image', options: { hotspot: true } },

    // =========================================================================
    // COTIZACIÓN
    // =========================================================================
    defineField({
      name: 'cotizacionTag',
      title: 'Etiqueta de sección',
      type: 'string',
      group: 'cotizacion',
      initialValue: 'Respuesta en 48 h · Evaluación Técnica',
    }),
    defineField({
      name: 'cotizacionTitulo',
      title: 'Título',
      type: 'string',
      group: 'cotizacion',
      initialValue: 'Solicitar cotización',
    }),
    defineField({
      name: 'cotizacionDescripcion',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      group: 'cotizacion',
      initialValue:
        'Selecciona el perfil de tu proyecto y el alcance requerido para preparar una propuesta a la medida.',
    }),
    { ...seoField, group: 'seo' },
  ],
  preview: {
    select: {
      title: 'heroTitulo',
    },
    prepare({ title }) {
      return {
        title: 'Página de Inicio',
        subtitle: title || 'Sin título configurado',
      };
    },
  },
});