import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { ROUTES } from '../data/navigation';

const STATES_COVERAGE = [
  { name: 'Estado de México', central: true },
  { name: 'Ciudad de México', central: true },
  { name: 'Nuevo León', central: false },
  { name: 'Morelos', central: false },
  { name: 'Oaxaca', central: false },
  { name: 'Guerrero', central: false },
  { name: 'Veracruz', central: false },
  { name: 'Puebla', central: false },
  { name: 'Nayarit', central: false },
  { name: 'Tamaulipas', central: false },
  { name: 'Hidalgo', central: false },
  { name: 'Tlaxcala', central: false },
  { name: 'San Luis Potosí', central: false },
  { name: 'Chiapas', central: false },
];

export function NosotrosPage() {
  return (
    <Layout>
      {/* 1. HERO — COMPANY IDENTITY */}
      <section className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant py-section-md lg:py-section-lg">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(#162B49 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              TOPOGRAFÍA · ARQUITECTURA · INGENIERÍA
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Precisión técnica. Visión arquitectónica.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Transformamos la información del terreno y los espacios construidos en soluciones
              técnicas para proyectos de arquitectura, ingeniería y desarrollo.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to={ROUTES.quote}
                className="inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>Solicitar cotización</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <a
                href="#quienes-somos"
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low"
              >
                <span>Conocer la firma</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant">
              <img
                src={STITCH_IMAGES.surveyingField}
                alt="Topógrafo operando estación total en campo con perspectiva de terreno abierto"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-gutter-md left-gutter-md glass-dark rounded px-gutter-md py-gutter-xs inline-flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-on-primary uppercase tabular-nums">
                  Medición en Campo · Documentación Técnica
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section
        data-reveal
        id="quienes-somos"
        className="bg-light-surface-container-low border-b border-light-outline-variant py-section-lg scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant">
              <img
                src={STITCH_IMAGES.draftingDesk}
                alt="Mesa de trabajo técnico con planos topográficos, levantamientos arquitectónicos y documentación"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Quiénes Somos
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Del dato medido en sitio al plano técnico ejecutable
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-md max-w-prose">
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                Topografía &amp; Arquitectura QC integra levantamiento topográfico, levantamiento
                arquitectónico, dibujo técnico especializado y diseño arquitectónico bajo un mismo
                criterio de precisión.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Colaboramos tanto con propietarios particulares como con empresas, desarrolladores y
                equipos de ingeniería en proyectos comerciales, residenciales e infraestructura.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Nuestro trabajo conecta directamente la medición física del terreno o inmueble con la
                documentación técnica y el desarrollo arquitectónico que requiere cada etapa del
                proyecto.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Propietarios Particulares
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Deslindes, verificación de superficies, levantamientos de inmuebles existentes y
                  planos arquitectónicos.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Comercial e Infraestructura
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Control geométrico, trazo de ejes, as-built de redes y documentación técnica para
                  naves, patios y lotificaciones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPERIENCE AND REACH */}
      <section data-reveal className="bg-light-primary text-light-on-primary py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pb-gutter-lg border-b border-light-on-primary/20">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                Experiencia y Alcance
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
                Trayectoria comprobada en campo y gabinete
              </h2>
            </div>
            <p className="font-body text-body-sm text-light-on-primary/80 max-w-md text-pretty">
              Cifras respaldadas por entregas reales en levantamientos topográficos, documentación
              arquitectónica y proyectos desarrollados en México.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl md:gap-0 md:divide-x md:divide-light-on-primary/20">
            <div className="flex flex-col gap-gutter-sm md:pr-gutter-xl">
              <span className="font-display text-display-lg-mobile md:text-display-lg text-light-secondary-container tabular-nums leading-none">
                +10
              </span>
              <h3 className="font-headline text-title-lg text-light-on-primary">
                Más de 10 años de experiencia
              </h3>
              <p className="font-body text-body-sm text-light-on-primary/75 text-pretty">
                Práctica continua en medición geodésica, topografía de obra, levantamientos
                arquitectónicos y dibujo técnico.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm md:px-gutter-xl pt-gutter-lg md:pt-0 border-t md:border-t-0 border-light-on-primary/20">
              <span className="font-display text-display-lg-mobile md:text-display-lg text-light-secondary-container tabular-nums leading-none">
                +200
              </span>
              <h3 className="font-headline text-title-lg text-light-on-primary">
                Más de 200 proyectos entregados
              </h3>
              <p className="font-body text-body-sm text-light-on-primary/75 text-pretty">
                Expedientes técnicos, planos ejecutivos y levantamientos entregados para terrenos,
                naves, campus e inmuebles.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm md:pl-gutter-xl pt-gutter-lg md:pt-0 border-t md:border-t-0 border-light-on-primary/20">
              <span className="font-display text-display-lg-mobile md:text-display-lg text-light-secondary-container tabular-nums leading-none">
                14
              </span>
              <h3 className="font-headline text-title-lg text-light-on-primary">
                Presencia en 14 estados de México
              </h3>
              <p className="font-body text-body-sm text-light-on-primary/75 text-pretty">
                Desplazamos brigadas técnicas en sitio en el centro, norte, golfo y sur del país
                según los requerimientos de cada encargo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SPECIALIZATION BANDS */}
      <section data-reveal className="bg-light-surface border-b border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-section-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Áreas de Especialización
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Tres disciplinas técnicas articuladas
              </h2>
            </div>
            <Link
              to={ROUTES.services}
              className="group inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explorar los 12 servicios</span>
              <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <article className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant">
              <img
                src={STITCH_IMAGES.totalStationOptical}
                alt="Estación total de alta precisión en levantamiento topográfico de control"
                className="w-full h-full object-cover editorial-img"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                01 · Topografía
              </span>
              <h3 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Levantamientos, control geométrico e infraestructura
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Ejecutamos levantamientos de terreno, verificación y rectificación de linderos, trazo
                de ejes, control de niveles, colocación de testigos reflejantes para monitoreo
                estructural y levantamientos de infraestructura y redes.
              </p>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <Link
                  to={ROUTES.services}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors"
                >
                  <span>Ver servicios de topografía</span>
                  <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </article>

          <article className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-section-sm border-t border-light-outline-variant">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md order-2 lg:order-1">
              <span className="font-mono text-mono-sm text-light-primary uppercase">
                02 · Levantamientos Arquitectónicos
              </span>
              <h3 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Documentación fiel de edificaciones existentes
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Levantamos inmuebles construidos para generar planos as-built actualizados: plantas
                arquitectónicas, fachadas, cortes, niveles de entrepiso y detalles técnicos para
                remodelación, regularización o gestión patrimonial.
              </p>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <Link
                  to={ROUTES.serviceDetail('topografico-arquitectonico')}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors"
                >
                  <span>Ver levantamientos arquitectónicos</span>
                  <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant order-1 lg:order-2">
              <img
                src={STITCH_IMAGES.irregularPavilion}
                alt="Documentación geométrica de estructura arquitectónica de concreto existente"
                className="w-full h-full object-cover editorial-img"
              />
            </div>
          </article>

          <article className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-section-sm border-t border-light-outline-variant">
            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant">
              <img
                src={STITCH_IMAGES.architectureStudio}
                alt="Desarrollo de proyecto arquitectónico y documentación ejecutiva"
                className="w-full h-full object-cover editorial-img"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                03 · Diseño Arquitectónico
              </span>
              <h3 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Desarrollo de proyectos y documentación ejecutiva
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Desarrollamos proyectos arquitectónicos y paquetes de planos integrados con la
                topografía real del sitio, listos para revisión técnica, coordinación entre
                especialidades y trámite de licencias.
              </p>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <Link
                  to={ROUTES.serviceDetail('planos-arquitectonicos')}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors"
                >
                  <span>Ver diseño y planos arquitectónicos</span>
                  <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 5. WORKING METHODOLOGY — 5 STAGES */}
      <section data-reveal className="bg-light-surface-container-low border-b border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end pb-gutter-lg border-b border-light-outline-variant">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Metodología de Trabajo
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Cómo abordamos cada encargo técnico
              </h2>
            </div>
            <p className="lg:col-span-5 font-body text-body-md text-light-on-surface-variant text-pretty">
              Cada proyecto presenta condiciones geométricas, normativas y de sitio distintas;
              adaptamos la secuencia técnica y el instrumental a los objetivos particulares de cada
              entrega.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-lg">
            {[
              {
                stage: 'ETAPA 01',
                title: 'Análisis de necesidades',
                text: 'Comprendemos los requerimientos del cliente, la naturaleza del predio o inmueble y el objetivo final de la documentación.',
                first: true,
              },
              {
                stage: 'ETAPA 02',
                title: 'Planeación técnica',
                text: 'Definimos el alcance específico, la precisión requerida, la referencia espacial y la información previa necesaria.',
              },
              {
                stage: 'ETAPA 03',
                title: 'Trabajo de campo',
                text: 'Ejecutamos los levantamientos topográficos, arquitectónicos o trazos correspondientes directamente en sitio.',
              },
              {
                stage: 'ETAPA 04',
                title: 'Procesamiento y desarrollo',
                text: 'Organizamos los datos recabados en gabinete y preparamos los planos, modelos técnicos o proyectos arquitectónicos.',
              },
              {
                stage: 'ETAPA 05',
                title: 'Entrega',
                text: 'Presentamos y entregamos la documentación técnica final verificada al cliente en formatos digitales e impresos.',
              },
            ].map((item) => (
              <div
                key={item.stage}
                className={`flex flex-col gap-gutter-sm pt-gutter-md ${
                  item.first ? 'border-t-2 border-light-secondary' : 'border-t border-light-outline-variant'
                }`}
              >
                <span
                  className={`font-mono text-mono-sm tabular-nums ${
                    item.first ? 'text-light-secondary' : 'text-light-primary'
                  }`}
                >
                  {item.stage}
                </span>
                <h3 className="font-headline text-title-md text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GEOGRAPHIC COVERAGE — 14 MEXICAN STATES */}
      <section data-reveal className="bg-light-surface border-b border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7">
            <div className="relative rounded-sm border border-light-outline-variant bg-light-surface-container-low p-gutter-lg md:p-gutter-xl overflow-hidden">
              <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant mb-gutter-md">
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  República Mexicana · Cobertura Operativa
                </span>
                <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                  14 ESTADOS
                </span>
              </div>

              <svg
                viewBox="0 0 800 520"
                className="w-full h-auto"
                role="img"
                aria-label="Mapa esquemático de México destacando presencia operativa en 14 estados"
              >
                <g stroke="#162B49" strokeOpacity="0.06" strokeWidth="0.75">
                  <line x1="0" y1="130" x2="800" y2="130" />
                  <line x1="0" y1="260" x2="800" y2="260" />
                  <line x1="0" y1="390" x2="800" y2="390" />
                  <line x1="200" y1="0" x2="200" y2="520" />
                  <line x1="400" y1="0" x2="400" y2="520" />
                  <line x1="600" y1="0" x2="600" y2="520" />
                </g>

                <path
                  d="M62 64 L118 76 L154 138 L138 164 L110 144 L96 96 Z M132 64 L236 74 L318 86 L382 146 L422 178 L452 214 L478 242 L486 286 L516 322 L564 344 L612 344 L634 316 L688 308 L728 318 L732 344 L710 382 L674 378 L650 398 L614 432 L582 432 L560 402 L512 406 L464 388 L412 374 L366 346 L316 312 L274 256 L226 208 L182 156 L142 118 Z"
                  fill="#1C314F"
                  fillOpacity="0.08"
                  stroke="#162B49"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />

                <g stroke="#162B49" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 3">
                  <line x1="448" y1="322" x2="438" y2="178" />
                  <line x1="448" y1="322" x2="476" y2="210" />
                  <line x1="448" y1="322" x2="418" y2="262" />
                  <line x1="448" y1="322" x2="312" y2="268" />
                  <line x1="448" y1="322" x2="516" y2="342" />
                  <line x1="448" y1="322" x2="594" y2="412" />
                </g>

                <circle cx="438" cy="178" r="6" fill="#1C314F" />
                <text x="450" y="182" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">Nuevo León</text>
                <circle cx="476" cy="210" r="5.5" fill="#1C314F" />
                <text x="488" y="214" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">Tamaulipas</text>
                <circle cx="418" cy="262" r="5.5" fill="#1C314F" />
                <text x="430" y="266" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">S.L.P.</text>
                <circle cx="312" cy="268" r="5.5" fill="#1C314F" />
                <text x="260" y="272" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">Nayarit</text>
                <circle cx="458" cy="298" r="4.5" fill="#162B49" />
                <circle cx="442" cy="322" r="7" fill="#9E7B4F" />
                <circle cx="452" cy="326" r="5" fill="#162B49" />
                <text x="352" y="318" fill="#9E7B4F" fontFamily="Spline Sans Mono, monospace" fontSize="10.5" fontWeight="600">EdoMéx / CDMX</text>
                <circle cx="470" cy="324" r="4.5" fill="#1C314F" />
                <circle cx="480" cy="336" r="5" fill="#1C314F" />
                <circle cx="448" cy="340" r="4.5" fill="#1C314F" />
                <circle cx="516" cy="342" r="5.5" fill="#1C314F" />
                <text x="526" y="344" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">Veracruz</text>
                <circle cx="428" cy="372" r="5.5" fill="#1C314F" />
                <text x="372" y="388" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">Guerrero</text>
                <circle cx="502" cy="392" r="5.5" fill="#1C314F" />
                <text x="488" y="410" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">Oaxaca</text>
                <circle cx="594" cy="412" r="6" fill="#1C314F" />
                <text x="606" y="416" fill="#162B49" fontFamily="Spline Sans Mono, monospace" fontSize="10">Chiapas</text>
              </svg>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Cobertura Geográfica
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Presencia en 14 estados de México
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Desplazamos brigadas técnicas y equipo topográfico a los proyectos donde se requiere
                levantamiento, control o documentación en sitio.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-gutter-xl gap-y-gutter-sm pt-gutter-md border-t border-light-outline-variant font-body text-body-sm text-light-on-surface">
              {STATES_COVERAGE.map((st) => (
                <div
                  key={st.name}
                  className="flex items-center gap-gutter-xs py-1 border-b border-light-outline-variant/60"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      st.central ? 'bg-light-secondary' : 'bg-light-primary'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{st.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. REPRESENTATIVE PROJECTS */}
      <section data-reveal className="bg-light-surface-container-low border-b border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Experiencia en Proyectos
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Obras y encargos representativos
              </h2>
            </div>
            <Link
              to={ROUTES.projects}
              className="group inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explorar todos los proyectos</span>
              <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
            <article className="group flex flex-col gap-gutter-sm lg:col-span-2">
              <Link
                to={ROUTES.projects}
                className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant block"
              >
                <img
                  src={STITCH_IMAGES.meridianCampus}
                  alt="Parque Industrial en Atizapán"
                  className="w-full h-full object-cover editorial-img"
                />
                <span className="absolute bottom-gutter-md left-gutter-md glass-dark rounded px-gutter-md py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                  Atizapán
                </span>
              </Link>
              <span className="font-mono text-mono-sm text-light-secondary uppercase pt-gutter-xs">
                Infraestructura Industrial
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Parque Industrial — Atizapán
              </h3>
            </article>

            <article className="group flex flex-col gap-gutter-sm">
              <Link
                to={ROUTES.projects}
                className="relative aspect-[4/3] lg:aspect-[10/9] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant block"
              >
                <img
                  src={STITCH_IMAGES.irregularPavilion}
                  alt="Hospital Ángeles México en Ciudad de México"
                  className="w-full h-full object-cover editorial-img"
                />
                <span className="absolute bottom-gutter-md left-gutter-md glass-dark rounded px-gutter-md py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                  Ciudad de México
                </span>
              </Link>
              <span className="font-mono text-mono-sm text-light-primary uppercase pt-gutter-xs">
                Equipamiento Hospitalario
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Hospital Ángeles México — Ciudad de México
              </h3>
            </article>

            <article className="group flex flex-col gap-gutter-sm">
              <Link
                to={ROUTES.projects}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant block"
              >
                <img
                  src={STITCH_IMAGES.courtyardHouse}
                  alt="ICEL Campus Lomas Verdes en Naucalpan"
                  className="w-full h-full object-cover editorial-img"
                />
                <span className="absolute bottom-gutter-md left-gutter-md glass-dark rounded px-gutter-md py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                  Naucalpan
                </span>
              </Link>
              <span className="font-mono text-mono-sm text-light-primary uppercase pt-gutter-xs">
                Infraestructura Educativa
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                ICEL Campus Lomas Verdes — Naucalpan
              </h3>
            </article>

            <article className="group flex flex-col gap-gutter-sm">
              <Link
                to={ROUTES.projects}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant block"
              >
                <img
                  src={STITCH_IMAGES.vistaVerde}
                  alt="Centro Recreativo Pascual en Teotihuacán"
                  className="w-full h-full object-cover editorial-img"
                />
                <span className="absolute bottom-gutter-md left-gutter-md glass-dark rounded px-gutter-md py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                  Teotihuacán
                </span>
              </Link>
              <span className="font-mono text-mono-sm text-light-secondary uppercase pt-gutter-xs">
                Desarrollo Recreativo
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Centro Recreativo Pascual — Teotihuacán
              </h3>
            </article>

            <article className="group flex flex-col gap-gutter-sm">
              <Link
                to={ROUTES.projects}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant block"
              >
                <img
                  src={STITCH_IMAGES.constructionSupervision}
                  alt="Nave Industrial en Tlalnepantla"
                  className="w-full h-full object-cover editorial-img"
                />
                <span className="absolute bottom-gutter-md left-gutter-md glass-dark rounded px-gutter-md py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                  Tlalnepantla
                </span>
              </Link>
              <span className="font-mono text-mono-sm text-light-primary uppercase pt-gutter-xs">
                Edificación Industrial
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Nave Industrial — Tlalnepantla
              </h3>
            </article>
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section data-reveal className="bg-light-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Siguiente Paso
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Conozcamos tu proyecto.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-xl">
              Cuéntanos qué necesitas y te ayudaremos a identificar la solución técnica adecuada.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-gutter-md">
            <Link
              to={ROUTES.quote}
              className="inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span>Solicitar cotización</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
            <Link
              to={ROUTES.services}
              className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low"
            >
              <span>Explorar servicios</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
