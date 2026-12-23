import { urlFor } from '../lib/sanity';

export type N = 1 | 2 | 3;
export type ServiceOption = 'surveying' | 'architecture' | 'construction' | 'combined';

export interface ServicioItem {
  n: N;
  option: 'surveying' | 'architecture' | 'construction';
  tag?: string;
  titulo?: string;
  descripcion?: string;
  tags: string[];
  imagen: string | null;
  imagenAlt?: string;
}

export interface MetricaItem {
  n: N | 4;
  valor: number;
  prefijo: string;
  sufijo: string;
  texto?: string;
  imagen: string | null;
}

// Recorte 16:10, igual que el contenedor del componente
const imagenUrl = (imagen: any) =>
  imagen?.asset
    ? urlFor.image(imagen).width(960).height(600).fit('crop').auto('format').url()
    : null;

const metricaImagenUrl = (imagen: any) =>
  imagen ? urlFor.image(imagen).width(200).url() : null;

const SERVICE_OPTIONS: Array<'surveying' | 'architecture' | 'construction'> = [
  'surveying',
  'architecture',
  'construction',
];

export function getServicios(cms?: Record<string, any>): ServicioItem[] {
  return ([1, 2, 3] as const)
    .map((n) => ({
      n,
      option: SERVICE_OPTIONS[n - 1],
      tag: cms?.[`servicio${n}Tag`],
      titulo: cms?.[`servicio${n}Titulo`],
      descripcion: cms?.[`servicio${n}Descripcion`],
      tags: cms?.[`servicio${n}Tags`] ?? [],
      imagen: imagenUrl(cms?.[`servicio${n}Imagen`]),
      imagenAlt: cms?.[`servicio${n}Imagen`]?.alt,
    }))
    .filter((s): s is ServicioItem => Boolean(s.titulo));
}

export function getMetricas(cms?: Record<string, any>): MetricaItem[] {
  return ([1, 2, 3, 4] as const)
    .map((n) => ({
      n,
      valor: cms?.[`metrica${n}Valor`],
      prefijo: cms?.[`metrica${n}Prefijo`] ?? '',
      sufijo: cms?.[`metrica${n}Sufijo`] ?? '',
      texto: cms?.[`metrica${n}Texto`],
      imagen: metricaImagenUrl(cms?.[`metrica${n}Imagen`]),
    }))
    .filter((m) => m.valor != null);
}