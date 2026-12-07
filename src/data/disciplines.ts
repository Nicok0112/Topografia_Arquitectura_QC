import { STITCH_IMAGES } from './assets';

export interface DisciplineData {
  slug: 'topografia' | 'arquitectura' | 'construccion';
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  imageBadgeLeft: string;
  imageBadgeRight: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  paramsTitle: string;
  params: { label: string; value: string; accent?: boolean }[];
  capabilitiesTitle: string;
  capabilities: { icon: string; title: string; description: string }[];
  methodologyTitle: string;
  methodology: { title: string; description: string }[];
  deliverablesTitle: string;
  deliverables: { name: string; formats: string; standard: string; turnaround: string }[];
  faqs: { question: string; answer: string }[];
  finalHeading: string;
  finalText: string;
}

export const DISCIPLINES_DATA: Record<DisciplineData['slug'], DisciplineData> = {
  topografia: {
    slug: 'topografia',
    breadcrumbLabel: 'Topografía',
    eyebrow: 'Disciplina 01 · Geomática y Control de Campo',
    title: 'Topografía de precisión y cartografía técnica',
    subtitle:
      'Levantamientos planimétricos, altimétricos, deslindes catastrales y escaneo LiDAR UAV enlazados a redes geodésicas oficiales para eliminar incertidumbre antes de proyectar o construir.',
    ctaLabel: 'Cotizar levantamiento',
    image: STITCH_IMAGES.surveyingField,
    imageAlt: 'Brigada de topografía operando equipo GNSS RTK en campo',
    imageBadgeLeft: 'Red GNSS RTK · WGS84 / UTM',
    imageBadgeRight: '±2.0 mm',
    overviewTitle: 'Certeza física y jurídica desde el primer día en el predio',
    overviewParagraphs: [
      'Un proyecto arquitectónico o una obra civil solo es tan confiable como su base topográfica. Nuestro departamento de geomática captura la realidad física del terreno —pendientes, colindancias, infraestructura existente y escurrimientos— para evitar sobrecostos en cimentación, invasiones de lindero o ajustes tardíos en obra.',
      'Trabajamos en conjunto con nuestra área de arquitectura y construcción, entregando modelos digitales listos para integrarse directamente en Civil 3D, Revit y trámites catastrales o notariales.',
    ],
    paramsTitle: 'Parámetros Operativos',
    params: [
      { label: 'Tolerancia planimétrica', value: '±2.0 mm', accent: true },
      { label: 'Sistema de referencia', value: 'ITRF08 / WGS84 UTM' },
      { label: 'Equipos principales', value: 'Estación total, GNSS RTK, LiDAR UAV' },
      { label: 'Tiempo de entrega base', value: '3 – 5 días hábiles' },
    ],
    capabilitiesTitle: 'Alcance completo en levantamiento, control y cartografía',
    capabilities: [
      {
        icon: 'my_location',
        title: 'Levantamiento planimétrico y altimétrico',
        description:
          'Registro de linderos físicos, curvas de nivel cada 0.25 m o 0.50 m, vialidades, arbolado, registros e infraestructura existente.',
      },
      {
        icon: 'pin_drop',
        title: 'Deslindes y poligonales catastrales',
        description:
          'Cotejo de escritura contra ocupación real, cálculo de superficies analíticas, subdivisiones, fusiones y colocación de mojoneras.',
      },
      {
        icon: 'radar',
        title: 'LiDAR UAV y fotogrametría',
        description:
          'Nubes de puntos clasificadas bajo vegetación densa (>300 pts/m²), ortomosaicos georreferenciados y modelos digitales de elevación.',
      },
      {
        icon: 'straighten',
        title: 'Trazo y replanteo de obra',
        description:
          'Materialización de ejes estructurales, bancos de nivel, límites de excavación, pernos de anclaje y verificación de verticalidad.',
      },
      {
        icon: 'landscape',
        title: 'Cálculo volumétrico de terracerías',
        description:
          'Cuantificación periódica de cortes, rellenos y acarreos mediante comparación de superficies TIN para validar estimaciones.',
      },
      {
        icon: 'fact_check',
        title: 'Levantamientos As-Built',
        description:
          'Documentación geométrica final de estructuras y redes ejecutadas para cierre de obra y actualización de modelos BIM.',
      },
    ],
    methodologyTitle: 'Cuatro etapas con trazabilidad de campo a gabinete',
    methodology: [
      {
        title: 'Revisión documental y planeación',
        description:
          'Análisis de escritura, ubicación satelital, restricciones de vuelo y definición de la red de control geodésico.',
      },
      {
        title: 'Levantamiento en campo',
        description:
          'Establecimiento de vértices de apoyo GNSS RTK, radiación con estación total y vuelos LiDAR/fotogrametría según cobertura.',
      },
      {
        title: 'Procesamiento y control de calidad',
        description:
          'Ajuste de poligonales, clasificación de nube de puntos, generación de curvas de nivel y validación de tolerancias.',
      },
      {
        title: 'Entrega técnica y acompañamiento',
        description:
          'Emisión de planos CAD/PDF firmados, superficies 3D y sesión de revisión con tu equipo de diseño o gestoría.',
      },
    ],
    deliverablesTitle: 'Formatos, tolerancias y documentación incluida',
    deliverables: [
      {
        name: 'Plano topográfico plani-altimétrico',
        formats: 'DWG, DXF, PDF Firmado',
        standard: '±2.0 mm / Curvas 0.25 m',
        turnaround: '3 – 5 días hábiles',
      },
      {
        name: 'Nube de puntos LiDAR y superficie TIN',
        formats: 'LAS, LAZ, XML, GeoTIFF',
        standard: '300+ pts/m² · ±15 mm',
        turnaround: '5 – 7 días hábiles',
      },
      {
        name: 'Cuadro de construcción y memoria descriptiva',
        formats: 'PDF Sellado, CSV UTM',
        standard: 'WGS84 / ITRF08',
        turnaround: 'Incluido en entrega',
      },
      {
        name: 'Reporte de trazo o volumetría en obra',
        formats: 'PDF, DWG Comparativo',
        standard: '±1.5 mm en ejes',
        turnaround: '24 – 48 horas',
      },
    ],
    faqs: [
      {
        question: '¿Qué documentos necesitan antes de acudir a medir mi terreno?',
        answer:
          'Copia de escritura o clave catastral, ubicación aproximada (pin de mapa) y planos previos si existen. Si el predio aún está en proceso de regularización, podemos levantar la ocupación física actual.',
      },
      {
        question: '¿Sus planos topográficos y deslindes tienen validez notarial y municipal?',
        answer:
          'Sí. Cada plano se entrega con cuadro de construcción en coordenadas UTM oficiales, simbología normativa y firma de responsable técnico para trámites de catastro, notaría o licencia.',
      },
      {
        question: '¿Cuándo conviene usar LiDAR UAV en lugar de estación total únicamente?',
        answer:
          'En terrenos mayores a 1 hectárea, laderas pronunciadas o predios con vegetación densa, el LiDAR UAV acelera la captura y penetra el follaje, siempre apoyado con puntos de control GNSS RTK en tierra.',
      },
      {
        question: '¿Entregan archivos compatibles con Civil 3D y Revit?',
        answer:
          'Sí. Todos los levantamientos incluyen archivos DWG georreferenciados con superficie 3D / TIN y puntos CSV listos para vincularse en Civil 3D o Revit sin conversiones adicionales.',
      },
    ],
    finalHeading: '¿Listo para levantar o deslindar tu terreno?',
    finalText:
      'Comparte la ubicación o superficie aproximada de tu predio y recibe una propuesta con alcance, equipo asignado y tiempos de entrega.',
  },
  arquitectura: {
    slug: 'arquitectura',
    breadcrumbLabel: 'Arquitectura y BIM',
    eyebrow: 'Disciplina 02 · Ingeniería Espacial y Arquitectura',
    title: 'Diseño arquitectónico integrado a la topografía real',
    subtitle:
      'Proyectamos complejos comerciales, naves industriales y residencias a la medida directamente sobre el levantamiento verificado del terreno con coordinación BIM LOD 350.',
    ctaLabel: 'Iniciar proyecto arquitectónico',
    image: STITCH_IMAGES.architectureStudio,
    imageAlt: 'Planos arquitectónicos y revisión de modelo BIM 3D en estudio',
    imageBadgeLeft: 'BIM 3D Federado · LOD 350',
    imageBadgeRight: 'RVT / IFC / DWG',
    overviewTitle: 'Arquitectura proyectada sobre curvas de nivel verificadas',
    overviewParagraphs: [
      'Diseñar sin considerar la altimetría y poligonal exacta genera sobrecostos de cimentación y rediseños en obra. Nuestro estudio proyecta directamente sobre el modelo digital del terreno para aprovechar pendientes, orientaciones solares y normatividad local.',
      'Integramos modelos BIM federados en Revit e IFC con ingenierías estructurales, eléctricas e hidráulicas para entregar expedientes ejecutivos listos para licencia y licitación.',
    ],
    paramsTitle: 'Especificaciones BIM y Entregables',
    params: [
      { label: 'Nivel de detalle BIM', value: 'LOD 300 – 350', accent: true },
      { label: 'Formatos de entrega', value: 'RVT, IFC, DWG, PDF' },
      { label: 'Tiempo estimado', value: '3 – 6 semanas' },
      { label: 'Visualización', value: 'Modelo web 3D interactivo' },
    ],
    capabilitiesTitle: 'Alcance arquitectónico de concepto a proyecto ejecutivo',
    capabilities: [
      {
        icon: 'architecture',
        title: 'Anteproyecto y partido arquitectónico',
        description:
          'Zonificación, implantación sobre pendientes, análisis de asoleamiento y volumetría 3D adaptada al predio.',
      },
      {
        icon: 'view_in_ar',
        title: 'Coordinación BIM LOD 350',
        description:
          'Federación de especialidades estructurales y MEP con detección de interferencias y cuantificación de obra.',
      },
      {
        icon: 'description',
        title: 'Planos ejecutivos y constructivos',
        description:
          'Plantas, cortes, fachadas, detalles constructivos, herrería, carpintería y catálogos de acabados.',
      },
      {
        icon: 'domain',
        title: 'Planes maestros y lotificaciones',
        description:
          'Diseño urbano y comercial de parques industriales, patios de maniobras y desarrollos habitacionales.',
      },
      {
        icon: 'fact_check',
        title: 'Expedientes de licencia y gestoría',
        description:
          'Integración de láminas normativas, memorias de cálculo y seguimiento ante autoridades municipales.',
      },
      {
        icon: 'home_work',
        title: 'Levantamientos arquitectónicos As-Built',
        description:
          'Digitalización fiel de inmuebles existentes para remodelaciones, ampliaciones o regularización patrimonial.',
      },
    ],
    methodologyTitle: 'Cuatro fases de diseño con validación continua',
    methodology: [
      {
        title: 'Lectura del sitio y programa',
        description:
          'Integración del levantamiento topográfico con necesidades espaciales, presupuesto y normatividad urbana.',
      },
      {
        title: 'Anteproyecto y volumetría 3D',
        description:
          'Exploración de distribución y fachadas sobre el modelo del terreno con recorridos en el Visor 3D.',
      },
      {
        title: 'Desarrollo BIM y especialidades',
        description:
          'Coordinación estructural e instalaciones en Revit para eliminar cruces antes de iniciar la obra.',
      },
      {
        title: 'Emisión de proyecto ejecutivo',
        description:
          'Entrega de planos constructivos sellados, modelos IFC/RVT y paquete documental para licencias.',
      },
    ],
    deliverablesTitle: 'Documentos técnicos y modelos incluidos',
    deliverables: [
      {
        name: 'Proyecto ejecutivo arquitectónico',
        formats: 'DWG, PDF Sellado',
        standard: 'Plantas, cortes y detalles',
        turnaround: '3 – 6 semanas',
      },
      {
        name: 'Modelo BIM federado',
        formats: 'RVT, IFC',
        standard: 'LOD 300 – 350',
        turnaround: 'Incluido en entrega',
      },
      {
        name: 'Cuantificación y catálogo de conceptos',
        formats: 'XLSX, PDF',
        standard: 'Extracción directa BIM',
        turnaround: '4 – 6 semanas',
      },
      {
        name: 'Expediente para licencia de construcción',
        formats: 'PDF Firmado, DWG',
        standard: 'Normativa municipal vigente',
        turnaround: 'Según municipio',
      },
    ],
    faqs: [
      {
        question: '¿Qué ventaja tiene contratar topografía y arquitectura en un solo equipo?',
        answer:
          'Evita desfases de coordenadas o rediseños de cimentación. Nuestros arquitectos proyectan directamente sobre el modelo topográfico verificado desde el primer día.',
      },
      {
        question: '¿Puedo revisar mi proyecto en 3D antes de cerrar los planos ejecutivos?',
        answer:
          'Sí. Cada proyecto arquitectónico incluye revisiones en modelo 3D para validar integración al terreno, asoleamiento y proporciones espaciales.',
      },
      {
        question: '¿Coordinan planos estructurales y de instalaciones?',
        answer:
          'Sí. Federamos especialidades estructurales, eléctricas e hidráulicas dentro del entorno BIM para emitir un paquete constructivo unificado.',
      },
    ],
    finalHeading: '¿Planeas construir o remodelar con base técnica sólida?',
    finalText:
      'Compártenos la ubicación de tu predio y programa de necesidades para enviarte una propuesta de levantamiento y diseño arquitectónico.',
  },
  construccion: {
    slug: 'construccion',
    breadcrumbLabel: 'Construcción y Supervisión',
    eyebrow: 'Disciplina 03 · Ejecución en Campo y Control Geométrico',
    title: 'Construcción, trazo y supervisión técnica de obra',
    subtitle:
      'Supervisamos obra civil, ejecución estructural y avance de terracerías desde la excavación hasta el cierre As-Built combinando residencia de obra con estación total.',
    ctaLabel: 'Solicitar cotización de obra',
    image: STITCH_IMAGES.constructionSupervision,
    imageAlt: 'Ingeniero supervisando obra de concreto y acero con control topográfico',
    imageBadgeLeft: 'Supervisión · Control Estructural y MEP',
    imageBadgeRight: '±1.5 mm en ejes',
    overviewTitle: 'Control geométrico continuo del proyecto ejecutivo a la obra',
    overviewParagraphs: [
      'Aseguramos que cada eje, nivel de losa, zapata, perno de anclaje e infraestructura subterránea se ejecute dentro de tolerancia milimétrica respecto al modelo BIM autorizado.',
      'Realizamos tanto brigadas bajo demanda con respuesta en 24 horas como residencia y auditoría periódica de volúmenes de terracerías para constructoras y desarrolladores.',
    ],
    paramsTitle: 'Parámetros de Supervisión en Sitio',
    params: [
      { label: 'Control de ejes / plomo', value: '±1.5 mm', accent: true },
      { label: 'Movilización de brigada', value: 'Aviso 24 h' },
      { label: 'Frecuencia de supervisión', value: 'Diaria / Semanal' },
      { label: 'Entregables', value: 'Bitácoras, DWG, PDF Sellado' },
    ],
    capabilitiesTitle: 'Servicios de control y supervisión en sitio',
    capabilities: [
      {
        icon: 'straighten',
        title: 'Trazo de ejes y bancos de nivel',
        description:
          'Replanteo de cimentaciones, columnas, muros, anclas metálicas y niveles de piso terminado con estación total.',
      },
      {
        icon: 'visibility',
        title: 'Supervisión topográfica independiente',
        description:
          'Auditoría a contratistas de terracerías y estructura mediante reportes comparativos de desviación geométrica.',
      },
      {
        icon: 'track_changes',
        title: 'Monitoreo con testigos reflejantes',
        description:
          'Control de desplazamientos, plomos y asentamientos diferenciales en excavaciones profundas y colindancias.',
      },
      {
        icon: 'route',
        title: 'Control de infraestructura y redes',
        description:
          'Trazo y levantamiento As-Built de tuberías PEAD, drenaje pluvial, agua potable y vialidades internas.',
      },
    ],
    methodologyTitle: 'Secuencia de control en obra activa',
    methodology: [
      {
        title: 'Validación de planos y red base',
        description:
          'Establecimiento de monumentos y bancos de nivel protegidos fuera del área de excavación.',
      },
      {
        title: 'Trazo y liberación de etapas',
        description:
          'Marcación previa a colados, desplantes y montaje estructural con verificación de tolerancias.',
      },
      {
        title: 'Auditoría periódica de avance',
        description:
          'Medición volumétrica de cortes y rellenos, plomos verticales y nivelación de losas.',
      },
      {
        title: 'Cierre geométrico As-Built',
        description:
          'Entrega de expediente final conforme a obra ejecutada para terminación y recepción.',
      },
    ],
    deliverablesTitle: 'Reportes y documentación de supervisión',
    deliverables: [
      {
        name: 'Reportes comparativos de desviación',
        formats: 'PDF, DWG',
        standard: '±1.5 mm en ejes estructurales',
        turnaround: '24 horas post-medición',
      },
      {
        name: 'Certificación volumétrica de terracerías',
        formats: 'PDF Firmado, XML, DWG',
        standard: 'Comparativa TIN periódica',
        turnaround: '24 – 48 horas',
      },
      {
        name: 'Expediente As-Built de cierre',
        formats: 'DWG, RVT, PDF Sellado',
        standard: 'Superposición proyecto vs obra',
        turnaround: 'Al cierre de etapa',
      },
    ],
    faqs: [
      {
        question: '¿Ofrecen tanto construcción llave en mano como supervisión independiente?',
        answer:
          'Sí. Podemos ejecutar la obra completa en proyectos residenciales y comerciales o fungir como supervisión técnica independiente auditando a terceros.',
      },
      {
        question: '¿En cuánto tiempo puede acudir una brigada a una obra activa?',
        answer:
          'En proyectos con iguala comercial y obras en la zona metropolitana y centro del país, nuestras brigadas se movilizan en un plazo de 24 horas.',
      },
      {
        question: '¿Certifican volúmenes de terracerías antes de autorizar estimaciones?',
        answer:
          'Sí. Realizamos levantamientos periódicos con LiDAR UAV y GNSS para calcular metros cúbicos exactos de corte y relleno y emitir dictámenes firmados.',
      },
    ],
    finalHeading: '¿Necesitas control topográfico o supervisión en tu obra?',
    finalText:
      'Compártenos el programa de obra y ubicación para asignarte una brigada o esquema de supervisión técnica a la medida.',
  },
};
