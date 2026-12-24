import type { ServiceOption } from './services';

export const CONTACT = {
  brandName: 'Topografía & Arquitectura QC',
  locationShort: 'Naucalpan, Edo. de Méx.',
  coverage: 'Estado de México y CDMX',
  email: 'qc.topografia@gmail.com',
  phoneDisplay: '+52 55 4942 4337',
  phoneHref: 'tel:+525549424337',
  whatsappNumber: '525549424337',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const SERVICE_LABELS: Record<ServiceOption, string> = {
  surveying: 'Topografía y Deslindes',
  architecture: 'Diseño Arquitectónico y BIM',
  construction: 'Supervisión Topográfica y Control en Obra',
  combined: 'Proyecto Integral (Topografía + Arquitectura)',
};

export function buildQuoteWhatsAppUrl({
  clientType,
  serviceOption,
  name,
  email,
  details,
}: {
  clientType: 'commercial' | 'residential';
  serviceOption: ServiceOption;
  name: string;
  email: string;
  details: string;
}): string {
  const clientLabel =
    clientType === 'commercial'
      ? 'Empresa / Comercial'
      : 'Particular / Residencial';
  const lines = [
    'Hola, solicito una cotización desde el sitio web de Topografía & Arquitectura QC:',
    `• Tipo de cliente: ${clientLabel}`,
    `• Disciplina: ${SERVICE_LABELS[serviceOption]}`,
    `• Nombre / Empresa: ${name.trim()}`,
    `• Correo: ${email.trim()}`,
    details.trim() ? `• Detalles del proyecto: ${details.trim()}` : null,
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join('\n'));
}