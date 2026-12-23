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