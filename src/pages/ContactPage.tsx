import { FormEvent, useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { sanityClient } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';
import type { ServiceOption } from '../data/services';

const WHATSAPP_NUMBER = '525549424337';

const SERVICE_OPTIONS: Record<ServiceOption, string> = {
  surveying: 'Medición de terreno y límites (Topografía)',
  architecture: 'Diseño de casa, local o edificio (Arquitectura)',
  construction: 'Control y supervisión en obra',
  combined: 'Proyecto completo (Topografía + Arquitectura)',
};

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
];

const MAPS_URL =
  'https://www.google.com/maps/place/Topograf%C3%ADa+%26+Arquitectura+QC/@19.5042599,-99.2642528,17z';

const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3760.8692597726094!2d-99.2642528!3d19.504259899999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d2038b93040b6b%3A0xa02736eaaf43a7ae!2sTopograf%C3%ADa%20%26%20Arquitectura%20QC!5e0!3m2!1ses!2smx!4v1781025908198!5m2!1ses!2smx';

const FACEBOOK_URL = 'https://www.facebook.com/QC.TOPOGRAFIA';

const socialClass =
  'inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors';

const CONTACTO_QUERY = `*[_type == "contacto"] | order((_id == "contacto") desc, _updatedAt desc)[0]`;

const inputClass =
  'rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary';

const labelClass = 'font-label text-label-md text-light-on-surface';

const ctaClass =
  'btn-cta-sheen btn-depth inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2';

const whatsAppUrl = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export function ContactPage({ cms: initialCms }: { cms?: ContactoCMS }) {
  const [cms, setCms] = useState<ContactoCMS | undefined>(initialCms);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'surveying' as ServiceOption,
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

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

  const update = (field: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setFormError('Por favor ingresa tu nombre completo o razón social.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFormError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    setFormError(null);

    const lines = [
      'Hola, me pongo en contacto desde el sitio web de Topografía & Arquitectura QC:',
      `• Nombre / Empresa: ${form.name.trim()}`,
      `• Correo: ${form.email.trim()}`,
      form.phone.trim() ? `• Teléfono: ${form.phone.trim()}` : null,
      `• Servicio: ${SERVICE_OPTIONS[form.service]}`,
      form.message.trim() ? `• Mensaje: ${form.message.trim()}` : null,
    ].filter(Boolean);

    const url = whatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentUrl(url);
  };

  const telefono = cms?.telefono ?? '+52 55 4942 4337';
  const correo = cms?.correo ?? 'qc.topografia@gmail.com';

  const datos = [
    { icon: 'call', titulo: 'Teléfono', valor: telefono, href: `tel:${telefono.replace(/\s/g, '')}` },
    { icon: 'mail', titulo: 'Correo', valor: correo, href: `mailto:${correo}` },
    {
      icon: 'location_on',
      titulo: 'Dirección',
      valor: cms?.direccion ?? 'Morelos 27, AMPL, San Mateo\n53220 Naucalpan de Juárez, Méx.',
    },
  ];

  return (
    <Layout seo={cms?.seo}>
      <section id="contacto" className="bg-light-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl lg:gap-section-sm items-start">
          <div className="min-w-0 flex flex-col gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                {cms?.tag ?? 'Hablemos'}
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                {cms?.titulo ?? 'Contáctanos'}
              </h1>
              {cms?.descripcion && (
                <p className="font-body text-body-md text-light-on-surface-variant">{cms.descripcion}</p>
              )}
            </header>

            {datos.map((d) => (
              <div key={d.titulo} className="flex gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
                <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                  {d.icon}
                </span>
                <div className="min-w-0">
                  <h2 className={labelClass}>{d.titulo}</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant whitespace-pre-line break-words">
                    {d.href ? (
                      <a href={d.href} className="hover:text-light-primary">{d.valor}</a>
                    ) : (
                      d.valor
                    )}
                  </p>
                </div>
              </div>
            ))}
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg">
              <h2 className="font-mono text-mono-sm text-light-secondary uppercase">Horarios de atención</h2>
              <dl>
                {HORARIOS.map(([dia, horas]) => (
                  <div key={dia} className="flex justify-between gap-gutter-md py-gutter-sm border-b border-light-outline-variant font-body text-body-sm">
                    <dt className="text-light-on-surface-variant">{dia}</dt>
                    <dd className="text-light-on-surface font-medium">{horas}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="overflow-hidden rounded-lg border border-light-outline-variant">
              <iframe
                title="Ubicación de Topografía & Arquitectura QC"
                src={MAPS_EMBED_URL}
                className="block w-full h-56 border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-wrap gap-gutter-lg">
              <a href={whatsAppUrl('Hola, ¿me podría dar más información?')} target="_blank" rel="noopener noreferrer" className={socialClass}>
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                WhatsApp
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={socialClass}>Facebook</a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={socialClass}>Ver en Maps</a>
            </div>
          </div>

          <div className="min-w-0 glass-light rounded-lg p-gutter-lg md:p-gutter-xl border border-light-outline-variant">
            {sentUrl ? (
              <div className="text-center flex flex-col items-center gap-gutter-md">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Envía tu mensaje en WhatsApp
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-lg text-pretty">
                  Preparamos tu mensaje. Para que lo recibamos, envíalo en WhatsApp.
                </p>
                <a href={sentUrl} target="_blank" rel="noopener noreferrer" className={ctaClass}>
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Abrir WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSentUrl(null)}
                  className="font-label text-label-lg text-light-primary hover:text-light-secondary"
                >
                  Editar mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                  {cms?.formTitulo ?? 'Cuéntanos sobre tu proyecto'}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  {(
                    [
                      ['name', 'Tu nombre o empresa *', 'text', 'name'],
                      ['email', 'Correo electrónico *', 'email', 'email'],
                      ['phone', 'Teléfono', 'tel', 'tel'],
                    ] as const
                  ).map(([field, label, type, autoComplete]) => (
                    <div key={field} className="flex flex-col gap-gutter-xs">
                      <label htmlFor={field} className={labelClass}>{label}</label>
                      <input
                        id={field}
                        type={type}
                        autoComplete={autoComplete}
                        value={form[field]}
                        onChange={(e) => update(field, e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  ))}

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="service" className={labelClass}>Servicio</label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => update('service', e.target.value)}
                      className={inputClass}
                    >
                      {Object.entries(SERVICE_OPTIONS).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="message" className={labelClass}>Mensaje</label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    className={inputClass}
                  />
                </div>

                {formError && (
                  <p role="alert" className="font-body text-body-sm text-light-secondary font-medium">
                    {formError}
                  </p>
                )}

                <button type="submit" className={`${ctaClass} self-end`}>
                  Enviar por WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}