import { buildWhatsAppUrl } from '../data/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

const WHATSAPP_FLOAT_URL = buildWhatsAppUrl(
  'Hola, me gustaría más información sobre sus servicios de topografía y arquitectura.'
);

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_FLOAT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      title="Escríbenos por WhatsApp"
      className="group fixed bottom-gutter-md right-gutter-md sm:bottom-gutter-lg sm:right-gutter-lg z-40 inline-flex rounded-full focus-visible:outline-none"
    >
      {/* Halo verde con brillo suave */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-full bg-[#25D366]/35 blur-md animate-pulse transition-colors duration-300 group-hover:bg-[#25D366]/60 motion-reduce:animate-none"
      />

      {/* Botón clásico de WhatsApp */}
      <span className="relative inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-4px_rgba(18,32,51,0.35),0_0_18px_2px_rgba(37,211,102,0.35)] ring-1 ring-white/25 transition-[transform,background-color] duration-200 group-hover:scale-105 group-hover:bg-[#20BD5A] group-active:scale-95 group-focus-visible:ring-2 group-focus-visible:ring-light-primary group-focus-visible:ring-offset-2">
        <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
      </span>
    </a>
  );
}
