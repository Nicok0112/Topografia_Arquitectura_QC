import { useEffect, useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { sanityClient } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';
import { formatCoordsLabel, parseGoogleHours, useGoogleBusiness } from '../hooks/useGoogleBusiness';

const WHATSAPP_NUMBER = '525549424337';

export type ContactoCMS = {
  tag?: string;
  titulo?: string;
  descripcion?: string;
  formTitulo?: string;
  telefono?: string;
  correo?: string;
  direccion?: string;
  seo?: SanitySeoData;
};

const HORARIOS = [
  ['Lunes – Viernes', '8:00 AM – 6:00 PM'],
  ['Sábado', '8:00 AM – 2:00 PM'],
  ['Domingo', 'Cerrado'],
] as const;

const MAPS_URL =
  'https://www.google.com/maps/place/Topograf%C3%ADa+%26+Arquitectura+QC/@19.5042599,-99.2642528,17z';

const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3760.8692597726094!2d-99.2642528!3d19.504259899999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d2038b93040b6b%3A0xa02736eaaf43a7ae!2sTopograf%C3%ADa%20%26%20Arquitectura%20QC!5e0!3m2!1ses!2smx!4v1781025908198!5m2!1ses!2smx';

const FACEBOOK_URL = 'https://www.facebook.com/QC.TOPOGRAFIA';

const socialClass =
  "relative inline-flex items-center gap-1.5 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-light-surface after:transition-[width] after:duration-200 hover:after:w-full hover:text-light-surface transition-colors";

const CONTACTO_QUERY = `*[_type == "contacto"] | order((_id == "contacto") desc, _updatedAt desc)[0]`;

const whatsAppUrl = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Lee el documento "contacto" de Sanity y escucha sus cambios.
export function useContacto(initialCms?: ContactoCMS) {
  const [cms, setCms] = useState<ContactoCMS | undefined>(initialCms);

  useEffect(() => {
    if (initialCms) {
      setCms(initialCms);
      return;
    }

    let cancelled = false;

    const loadContent = async () => {
      try {
        const data = await sanityClient.fetch<ContactoCMS | null>(CONTACTO_QUERY);
        if (!cancelled && data) setCms(data);
      } catch (error) {
        console.error('Error cargando contenido de contacto desde Sanity:', error);
      }
    };

    loadContent();

    const subscription = sanityClient.listen(`*[_type == "contacto"]`).subscribe({
      next: () => {
        loadContent();
      },
      error: (error) => console.error('Error en la suscripción de Sanity:', error),
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [initialCms]);

  return cms;
}

interface ContactInfoProps {
  cms?: ContactoCMS;
  titleAs?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function ContactInfo({
  cms: initialCms,
  titleAs: Titulo = 'h2',
  className = '',
}: ContactInfoProps) {
  const cms = useContacto(initialCms);
  const google = useGoogleBusiness();

  const telefono = google.telefono ?? cms?.telefono ?? '+52 55 4942 4337';
  const correo = cms?.correo ?? 'qc.topografia@gmail.com';
  const direccion =
    google.direccion ?? cms?.direccion ?? 'Morelos 27, AMPL, San Mateo\n53220 Naucalpan de Juárez, Méx.';
  const mapsUrl = google.googleMapsUrl ?? MAPS_URL;
  const horarios =
    google.horarios.length > 0 ? parseGoogleHours(google.horarios) : [...HORARIOS];
  const coordsLabel = formatCoordsLabel(google.location) ?? '19.504° N · 99.264° W';

  const datos: {
    icon: string;
    titulo: string;
    valor: string;
    href?: string;
    tabular?: boolean;
  }[] = [
    {
      icon: 'call',
      titulo: 'Teléfono',
      valor: telefono,
      href: `tel:${telefono.replace(/[^\d+]/g, '')}`,
      tabular: true,
    },
    {
      icon: 'mail',
      titulo: 'Correo',
      valor: correo,
      href: `mailto:${correo}`,
    },
    {
      icon: 'location_on',
      titulo: 'Dirección',
      valor: direccion,
    },
  ];

  return (
    <div className={`min-w-0 flex flex-col gap-gutter-lg text-light-surface ${className}`}>
      <header className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-[10px] font-medium tracking-widest text-light-surface/80 uppercase">
          {cms?.tag ?? 'CONTÁCTANOS'}
        </span>
        <Titulo className="font-display font-semibold text-[22px] sm:text-[26px] leading-tight tracking-tight text-light-surface">
          {cms?.titulo ?? 'Oficina y atención directa'}
        </Titulo>
        {cms?.descripcion && (
          <p className="font-body text-[14px] leading-relaxed text-light-surface/85 pt-gutter-xs text-pretty">
            {cms.descripcion}
          </p>
        )}
      </header>

      {/* Lista de contacto con líneas finas de 1px */}
      <div className="divide-y divide-light-surface/20 border-y border-light-surface/20">
        {datos.map((d) => (
          <div key={d.titulo} className="py-3.5 flex items-start gap-3.5">
            <span
              className="material-symbols-outlined text-[18px] text-light-surface/85 mt-0.5 shrink-0"
              aria-hidden="true"
            >
              {d.icon}
            </span>
            <div className="min-w-0 flex flex-col gap-0.5">
              <span className="font-mono text-[10px] tracking-widest text-light-surface/75 uppercase">
                {d.titulo}
              </span>
              <p
                className={`font-body text-[14px] leading-snug text-light-surface/95 whitespace-pre-line break-words ${
                  d.tabular ? 'tabular-nums' : ''
                }`}
              >
                {d.href ? (
                  <a href={d.href} className="font-medium text-light-surface hover:underline">
                    {d.valor}
                  </a>
                ) : (
                  d.valor
                )}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Horarios de atención sin caja cerrada */}
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-mono text-[10px] font-medium tracking-widest text-light-surface/85 uppercase">
          Horarios de atención
        </span>
        <dl className="divide-y divide-light-surface/15 border-y border-light-surface/20 font-body text-[13px]">
          {horarios.map(([dia, horas]) => {
            const isCerrado = horas.toLowerCase().includes('cerrado');
            return (
              <div key={dia} className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                <dt className="text-light-surface/85">{dia}</dt>
                <dd
                  className={`font-mono tabular-nums ${
                    isCerrado ? 'text-light-surface/75' : 'font-medium text-light-surface'
                  }`}
                >
                  {horas}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>

      {/* Mapa real integrado con miras de esquina (0px) */}
      <div className="relative border border-light-surface/35 bg-light-primary/60 overflow-hidden">
        <span
          className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-light-surface z-20"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-light-surface z-20"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-light-surface z-20"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-light-surface z-20"
          aria-hidden="true"
        />

        <div className="relative w-full h-[220px] sm:h-[240px]">
          <iframe
            title="Ubicación de Topografía & Arquitectura QC"
            src={MAPS_EMBED_URL}
            className="block w-full h-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 bg-light-surface border border-light-primary/30 hover:border-light-secondary text-light-on-surface hover:text-light-secondary font-mono text-[10px] font-medium tracking-wider uppercase transition-colors"
          >
            <span>Abrir en Maps</span>
            <span aria-hidden="true">↗</span>
          </a>

          <div className="pointer-events-none absolute bottom-3 right-3 z-20 px-gutter-sm py-0.5 bg-light-surface/90 border border-light-primary/15 font-mono text-[9px] tracking-widest text-light-on-surface/80 uppercase tabular-nums">
            {coordsLabel} · LÁM. 09
          </div>
        </div>
      </div>

      {/* Enlaces rápidos inferiores */}
      <div className="flex flex-wrap items-center gap-gutter-lg font-mono text-[11px] tracking-wider uppercase text-light-surface/90">
        <a
          href={whatsAppUrl('Hola, ¿me podría dar más información?')}
          target="_blank"
          rel="noopener noreferrer"
          className={socialClass}
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href={FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={socialClass}
        >
          <span>Facebook</span>
          <span aria-hidden="true">↗</span>
        </a>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={socialClass}
        >
          <span>Ver en Maps</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}