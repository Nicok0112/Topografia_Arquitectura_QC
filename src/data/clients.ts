import { urlFor } from '../lib/sanity';

export type ClienteN = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface ClienteItem {
  n: ClienteN;
  nombre?: string;
  logo: string;
}

const CLIENTE_NUMS: ClienteN[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const imagenUrl = (imagen: any) =>
  imagen ? urlFor.image(imagen).width(400).url() : null;

export function getClientes(cms?: Record<string, any>): ClienteItem[] {
  return CLIENTE_NUMS.flatMap((n): ClienteItem[] => {
    const logo = imagenUrl(cms?.[`cliente${n}Logo`]);

    return logo
      ? [{ n, nombre: cms?.[`cliente${n}Nombre`] as string | undefined, logo }]
      : [];
  });
}