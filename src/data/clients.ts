import { urlFor } from '../lib/sanity';
import { ROUTES } from './navigation';

export type ClienteN = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface ClienteItem {
  n: number;
  nombre: string;
  logo?: string | null;
  sector?: string;
  servicio?: string;
  href?: string;
}

const CLIENTE_NUMS: ClienteN[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const imagenUrl = (imagen: any) =>
  imagen ? urlFor.image(imagen).width(400).url() : null;

/**
 * Clientes reales que aparecen en testimonios y proyectos del sitio.
 * Se usan cuando el documento "inicio" de Sanity todavía no tiene clientes cargados.
 */
const DEFAULT_CLIENTES: ClienteItem[] = [
  {
    n: 1,
    nombre: 'CONSYDE GR',
    sector: 'Nave industrial',
    servicio: 'Control topográfico de ejes y niveles de piso industrial.',
  },
  {
    n: 2,
    nombre: 'D&R Diseños & Realización',
    sector: 'Arquitectura y BIM',
    servicio: 'Levantamiento del predio y desarrollo ejecutivo en DWG y Revit.',
  },
  {
    n: 3,
    nombre: 'Estabilizaciones del Bajío',
    sector: 'Obra civil y terraplenes',
    servicio: 'Control de cortes, niveles de rasante y planos As-Built.',
  },
  {
    n: 4,
    nombre: 'Labmétricas',
    sector: 'Laboratorio y oficinas',
    servicio: 'Anteproyecto arquitectónico y diseño de espacios.',
    href: ROUTES.projectDetail('labmetricas-anteproyecto-laboratorio'),
  },
  {
    n: 5,
    nombre: 'Terralago',
    sector: 'Desarrollo residencial',
    servicio: 'Control topográfico y urbanización en ladera.',
    href: ROUTES.projectDetail('terralago-lomas-verdes'),
  },
];

export function getClientes(cms?: Record<string, any>): ClienteItem[] {
  const desdeCms = CLIENTE_NUMS.flatMap((n): ClienteItem[] => {
    const nombre = (cms?.[`cliente${n}Nombre`] as string | undefined)?.trim();
    const logo = imagenUrl(cms?.[`cliente${n}Logo`]);

    if (!nombre && !logo) return [];

    return [{ n, nombre: nombre || `Cliente ${n}`, logo }];
  });

  return desdeCms.length > 0 ? desdeCms : DEFAULT_CLIENTES;
}
