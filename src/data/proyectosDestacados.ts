import { urlFor } from '../lib/sanity';
 
/** Convierte las referencias de `inicio` al formato que usa la sección de proyectos. */
export function getProyectosDestacados(
  cms: Record<string, any> | undefined,
  rutaProyectos: string,
) {
  return (cms?.proyectosDestacados ?? [])
    .filter((p: any) => p?.title) // omite referencias sin publicar
    .map((p: any) => ({
      n: p._id as string,
      titulo: p.title as string,
      subtitulo: p.subtitle as string | undefined,
      descripcion: p.description as string | undefined,
      categoria: p.categoryLabel as string | undefined,
      badge: p.badgeText as string | undefined,
      coordenadas: p.coordinatesBadge as string | undefined,
      imagen: p.image?.asset
        ? urlFor.image(p.image).width(1280).height(720).fit('crop').auto('format').url()
        : null,
      imagenAlt: p.imageAlt as string | undefined,
      // Supuesto: la ficha vive en /<ruta de proyectos>/<slug>
      to:
        p.tieneFichaCompleta && p.slug?.current
          ? `${rutaProyectos}/${p.slug.current}`
          : rutaProyectos,
      linkLabel: p.tieneFichaCompleta ? 'Ver ficha completa' : 'Ver portafolio',
    }));
}
 