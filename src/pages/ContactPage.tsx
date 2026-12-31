import { FormEvent, useEffect, useRef, useState } from 'react';
import { Layout } from '../components/Layout';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildQuoteWhatsAppUrl, buildWhatsAppUrl } from '../data/contact';
import { sanityClient } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';
import { parseGoogleHours, useGoogleBusiness } from '../hooks/useGoogleBusiness';
import type { ServiceOption } from '../data/services';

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
  'inline-flex min-h-11 items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2';

const CONTACTO_QUERY = `*[_type == "contacto"] | order((_id == "contacto") desc, _updatedAt desc)[0]`;

const inputClass =
  'w-full rounded-none bg-white border border-light-primary/15 px-gutter-md py-3 font-body text-[14px] text-light-primary placeholder:text-light-primary/40 outline-none transition-colors focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary/25';

const labelClass = 'font-label text-label-md text-light-on-surface';

const ctaClass =
  'btn-cta-sheen btn-depth inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2';

export function ContactPage({ cms: initialCms }: { cms?: ContactoCMS }) {
  const [cms, setCms] = useState<ContactoCMS | undefined>(initialCms);
  const [clientType, setClientType] = useState<'commercial' | 'residential'>('commercial');
  const [serviceOption, setServiceOption] = useState<ServiceOption>('surveying');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formErrorField, setFormErrorField] = useState<'name' | 'email' | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const google = useGoogleBusiness();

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setFormError('Por favor ingresa tu nombre completo o razón social.');
      setFormErrorField('name');
      nameInputRef.current?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Por favor ingresa un correo electrónico válido.');
      setFormErrorField('email');
      emailInputRef.current?.focus();
      return;
    }

    setFormError(null);
    setFormErrorField(null);

    const url = buildQuoteWhatsAppUrl({ clientType, serviceOption, name, email, details });
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentUrl(url);
  };

  const telefono = google.telefono ?? cms?.telefono ?? '+52 55 4942 4337';
  const correo = cms?.correo ?? 'qc.topografia@gmail.com';
  const mapsUrl = google.googleMapsUrl ?? MAPS_URL;
  const horarios =
    google.horarios.length > 0 ? parseGoogleHours(google.horarios) : HORARIOS;

  const datos = [
    {
      icon: 'call',
      titulo: 'Teléfono',
      valor: telefono,
      href: `tel:${telefono.replace(/[^\d+]/g, '')}`,
    },
    { icon: 'mail', titulo: 'Correo', valor: correo, href: `mailto:${correo}` },
    {
      icon: 'location_on',
      titulo: 'Dirección',
      valor:
        google.direccion ??
        cms?.direccion ??
        'Morelos 27, AMPL, San Mateo\n53220 Naucalpan de Juárez, Méx.',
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
                      <a href={d.href} className="hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">{d.valor}</a>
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
                {horarios.map(([dia, horas]) => (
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
              <a href={buildWhatsAppUrl('Hola, ¿me podría dar más información?')} target="_blank" rel="noopener noreferrer" className={socialClass}>
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                WhatsApp
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={socialClass}>Facebook</a>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={socialClass}>Ver en Maps</a>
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
                  className="min-h-11 font-label text-label-lg text-light-primary hover:text-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  Editar mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                  {cms?.formTitulo ?? 'Cuéntanos sobre tu proyecto'}
                </h2>

                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-mono text-[10px] font-medium tracking-widest text-light-primary/70 uppercase">
                    ¿Quién solicita?
                  </span>
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    role="group"
                    aria-label="Tipo de solicitante"
                  >
                    {(
                      [
                        ['commercial', 'Empresa / Comercial'],
                        ['residential', 'Particular / Residencial'],
                      ] as const
                    ).map(([value, label]) => {
                      const isActive = clientType === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setClientType(value)}
                          className={`px-gutter-md py-3 border font-body text-[13px] tracking-wide text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                            isActive
                              ? 'border-light-primary bg-light-primary text-light-on-primary font-semibold'
                              : 'border-light-primary/20 bg-white/60 text-light-primary hover:border-light-primary font-medium'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <label
                    htmlFor="serviceOption"
                    className="font-mono text-[10px] font-medium tracking-widest text-light-primary/70 uppercase"
                  >
                    ¿Qué servicio necesitas?
                  </label>
                  <select
                    id="serviceOption"
                    name="serviceOption"
                    value={serviceOption}
                    onChange={(e) => setServiceOption(e.target.value as ServiceOption)}
                    className={inputClass}
                  >
                    {Object.entries(SERVICE_OPTIONS).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-sm">
                    <label
                      htmlFor="name"
                      className="font-mono text-[11px] font-medium text-light-primary"
                    >
                      Tu nombre o empresa *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      ref={nameInputRef}
                      aria-invalid={formErrorField === 'name'}
                      aria-describedby={formErrorField === 'name' ? 'contact-name-error' : undefined}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formErrorField === 'name') {
                          setFormError(null);
                          setFormErrorField(null);
                        }
                      }}
                      placeholder="Ej. Constructora Valle / Arq. Mendoza…"
                      className={inputClass}
                    />
                    {formErrorField === 'name' && (
                      <p id="contact-name-error" role="alert" className="font-mono text-[11px] text-light-secondary">
                        {formError}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-gutter-sm">
                    <label
                      htmlFor="email"
                      className="font-mono text-[11px] font-medium text-light-primary"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      spellCheck={false}
                      ref={emailInputRef}
                      aria-invalid={formErrorField === 'email'}
                      aria-describedby={formErrorField === 'email' ? 'contact-email-error' : undefined}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formErrorField === 'email') {
                          setFormError(null);
                          setFormErrorField(null);
                        }
                      }}
                      placeholder="Ej. nombre@empresa.com…"
                      className={inputClass}
                    />
                    {formErrorField === 'email' && (
                      <p id="contact-email-error" role="alert" className="font-mono text-[11px] text-light-secondary">
                        {formError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="details"
                    className="font-mono text-[11px] font-medium text-light-primary"
                  >
                    Ubicación del predio o alcance (opcional)
                  </label>
                  <input
                    id="details"
                    name="details"
                    type="text"
                    autoComplete="off"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Municipio, superficie aproximada o tipo de entrega (DWG, BIM, deslinde)…"
                    className={inputClass}
                  />
                </div>

                <div className="pt-gutter-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
                  <span className="hidden sm:block" aria-hidden="true" />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary font-body text-[14px] font-semibold tracking-wide transition-colors hover:bg-light-secondary active:opacity-90 cursor-pointer w-full sm:w-auto sm:ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Enviar por WhatsApp</span>
                    <span className="font-mono text-[15px]" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}