export interface ServiceSpec {
  label: string;
  value: string;
}

export interface ServiceApplication {
  title: string;
  description: string;
}

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceDeliverable {
  name: string;
  formats: string;
  content: string;
}

export interface ServiceRelatedProject {
  image: string;
  alt: string;
  title: string;
  description: string;
  href: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetailData {
  slug: string;
  breadcrumbCategory: string;
  badge: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  overviewEyebrow: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  specs: ServiceSpec[];
  applications: ServiceApplication[];
  scopeIntro: string;
  scopeItems: string[];
  methodology: ServiceStep[];
  deliverables: ServiceDeliverable[];
  equipmentHeading: string;
  equipmentText: string;
  relatedProjects: ServiceRelatedProject[];
  faqs: ServiceFaq[];
  ctaEyebrow: string;
  ctaHeading: string;
  ctaText: string;
}

export const SERVICES_DATA: ServiceDetailData[] = [
  {
    "slug": "testigos-reflejantes",
    "breadcrumbCategory": "Topografía y Control Geométrico",
    "badge": "Categoría 01 · Control Geométrico",
    "title": "Colocación de Testigos Reflejantes",
    "summary": "Instalación, georreferenciación y monitoreo periódico de testigos reflejantes para detectar desplazamientos estructurales, deformaciones y asentamientos diferenciales en edificaciones, puentes, excavaciones e infraestructura civil.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAg5yZnKfswwK-4jH3d9ffPPdnqxyt4ujvhLgPwFrxfbwiNvrJrJ5DoPP3o-_94Ee0bMDLazaQ_4Dw_MIyLjl5v3eeZHAmIEIWEeOVYihhaN30kn_tkIeMpRdVEXv2dfKvZNqVT6hdl2JYalPeyHR6ALvNL5YGHIy_2mQmSKzPfLx47ASNh2smcPhR0raTSDiFWIcZWlqdPXCthZ9qgUSBkuwwbeD3wgwcf63XkDvGxlup2h4RwfQ1SXotgTTiJ",
    "imageAlt": "Estación total orientada hacia testigos reflejantes en estructura",
    "imageCaption": "Monitoreo · Estación Total y Red de Control",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Detección temprana de movimientos estructurales y geotécnicos",
    "overviewParagraphs": [
      "El servicio consiste en la fijación estratégica de prismas o dianas reflejantes sobre elementos estructurales y colindancias, enlazados a bancos de nivel y puntos de control estables fuera de la zona de influencia. A partir de lecturas periódicas de alta precisión, se registran variaciones en coordenadas X, Y y Z a lo largo del tiempo.",
      "Resuelve la necesidad de contar con evidencia cuantitativa de estabilidad durante excavaciones profundas, obras colindantes o estructuras en operación, permitiendo a los responsables de ingeniería y arquitectura tomar decisiones preventivas oportunas."
    ],
    "specs": [
      {
        "label": "Instrumentación",
        "value": "Estación total y GPS diferencial"
      },
      {
        "label": "Lectura",
        "value": "Coordenadas X, Y, Z periódicas"
      },
      {
        "label": "Cobertura",
        "value": "14 estados de México"
      },
      {
        "label": "Base operativa",
        "value": "Naucalpan, Edo. de Méx."
      }
    ],
    "applications": [
      {
        "title": "Excavaciones profundas y muros milán",
        "description": "Seguimiento de desplazamientos laterales y asentamientos en predios vecinos durante procesos de excavación."
      },
      {
        "title": "Edificaciones y estructuras existentes",
        "description": "Control de verticalidad y deformaciones en columnas, losas, fachadas y cimentaciones."
      },
      {
        "title": "Puentes, taludes e infraestructura civil",
        "description": "Monitoreo geométrico periódico en estribos, pilas, muros de contención y zonas de ladera."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Reconocimiento técnico del sitio y definición de puntos de control fijos fuera de la zona de deformación.",
      "Colocación y fijación mecánica o adhesiva de testigos reflejantes en puntos críticos de la estructura.",
      "Georreferenciación inicial (lectura cero) mediante estación total y enlace con GPS/GNSS.",
      "Campañas periódicas de medición comparativa según la frecuencia requerida por el proyecto.",
      "Procesamiento de datos en software especializado y elaboración de reportes de desplazamiento e historial."
    ],
    "methodology": [
      {
        "title": "Red de control base",
        "description": "Ubicación de bancos de referencia estables fuera del área de trabajo para asegurar lecturas consistentes."
      },
      {
        "title": "Instalación y lectura cero",
        "description": "Colocación de testigos reflejantes en elementos clave y registro de coordenadas iniciales de referencia."
      },
      {
        "title": "Monitoreo periódico",
        "description": "Mediciones programadas con estación total para capturar variaciones planimétricas y altimétricas."
      },
      {
        "title": "Análisis y reporte",
        "description": "Comparativa contra la lectura base, historial de mediciones y entrega de planos e informes en CAD y PDF."
      }
    ],
    "deliverables": [
      {
        "name": "Plano de ubicación de testigos",
        "formats": "DWG, PDF",
        "content": "Localización exacta de cada testigo y bancos de referencia"
      },
      {
        "name": "Tabla de coordenadas",
        "formats": "CSV, XLSX, PDF",
        "content": "Valores X, Y, Z de lectura base y campañas subsecuentes"
      },
      {
        "name": "Reportes técnicos de monitoreo",
        "formats": "PDF",
        "content": "Análisis comparativo de desplazamientos y asentamientos"
      },
      {
        "name": "Historial de mediciones y documentación",
        "formats": "PDF, DWG",
        "content": "Registro cronológico completo y archivos CAD actualizados"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Control geométrico y monitoreo estructural en naves y plataformas.",
        "href": "../project-detail/ProjectDetail.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrBQ8nZ8eT6KEL63tAIU_kbh44mk-QmMGzRhvBAHKaCe4E6SgQPYFVYM_x48uAQk5eihfo5U5xRfr6w_zcLWqDv3fKL7jxAJ08dg9DsS1f_hjSfH7ydnuxoYgvCgbzXybSp734QUEmZFCJwMNf8HUEaxTb1vlEgjbRk_pdu5cFbL7whSsg7OXzM2l_B80TDfXGiDdEtWfVpV5IUnliOayAKFTSa2WVKLyxn2GRCR1pHUHRWZrlpJs5ti3UGsgNAhT47KCRo",
        "alt": "Pabellón Médico y de Investigación Alameda",
        "title": "Pabellón Médico y de Investigación Alameda",
        "description": "Seguimiento de niveles y referencia estructural en edificio técnico.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      }
    ],
    "faqs": [
      {
        "question": "¿Con qué frecuencia se realizan las lecturas de monitoreo?",
        "answer": "La periodicidad se define según la etapa de obra o nivel de riesgo: puede ser diaria, semanal, quincenal o mensual."
      },
      {
        "question": "¿Los testigos reflejantes dañan la fachada o estructura?",
        "answer": "No. Se utilizan dianas adhesivas o prismas con fijación puntual acorde al material del elemento monitoreado."
      },
      {
        "question": "¿Por qué es necesario establecer puntos de control externos?",
        "answer": "Porque garantizan que las variaciones medidas correspondan realmente a la estructura y no a movimientos del punto de estación."
      },
      {
        "question": "¿Qué formatos se entregan al finalizar cada campaña?",
        "answer": "Se entregan reportes técnicos en PDF, tablas comparativas de coordenadas y planos de ubicación en formato CAD (DWG)."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "deslinde-terreno",
    "breadcrumbCategory": "Topografía y Control Geométrico",
    "badge": "Categoría 01 · Control Geométrico",
    "title": "Deslinde y Rectificación de Terreno",
    "summary": "Medición perimetral de precisión, comparación contra antecedentes de escritura, verificación de colindancias, replanteo de vértices y colocación física de mojoneras para delimitar con claridad la superficie del predio.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDV6YcRI2QLm4XYqrojQT2GNXhl_xZOa_fny8LKYaMMWuw7BrkjaZ2N_4IA46zXjY4SGmH-dlPJDFmXcoSbJ2IR85G0go9GZT7U5a_-hk69ieWX3igaVJ2FOI6SZo4XAcjnGgbpvrCQHeWNHmaAkxBiqEheVLHwNCH_4qLkqi9CQ-zSLd8gbbsrPkE-LOJkezKYgpDX1ffI4LTDkX3Gj0Fu6iBVIahIpsWVg1RxwY7FQgzc89rDeopPSoa703_rcA",
    "imageAlt": "Levantamiento perimetral y deslinde con equipo GNSS en terreno",
    "imageCaption": "Campo · Poligonal y Colindancias",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Claridad física y documental sobre los límites del predio",
    "overviewParagraphs": [
      "El deslinde y rectificación de terreno consiste en levantar la poligonal física real del inmueble —bardas, cercas, vértices y colindancias— para contrastarla analíticamente contra las medidas y colindancias descritas en la escritura o antecedente documental.",
      "Resuelve discrepancias entre superficie física y registral, identifica posibles invasiones o afectaciones y materializa físicamente los vértices en sitio antes de operaciones de compraventa, subdivisión o inicio de proyecto."
    ],
    "specs": [
      {
        "label": "Equipos",
        "value": "Estación total y GPS diferencial"
      },
      {
        "label": "Sistema",
        "value": "Coordenadas georreferenciadas UTM"
      },
      {
        "label": "Cobertura",
        "value": "14 estados de México"
      },
      {
        "label": "Experiencia",
        "value": "Más de 200 proyectos"
      }
    ],
    "applications": [
      {
        "title": "Compraventa y due diligence inmobiliario",
        "description": "Verificación de superficie real y colindancias antes de cerrar una operación inmobiliaria."
      },
      {
        "title": "Aclaración de linderos con colindantes",
        "description": "Identificación objetiva de límites físicos cuando existen cercas irregulares o diferencias de medida."
      },
      {
        "title": "Preparación para trámites de rectificación",
        "description": "Generación de planos técnicos de respaldo para procesos notariales, catastrales o de regularización."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Revisión de antecedentes documentales (escritura, croquis previos o planos catastrales proporcionados por el cliente).",
      "Levantamiento topográfico de poligonal envolvente, vértices físicos, construcciones perimetrales y colindancias.",
      "Cotejo geométrico entre el levantamiento de campo y los datos de escritura.",
      "Replanteo de vértices en campo y colocación física de mojoneras o estacas de referencia.",
      "Elaboración de plano de deslinde georreferenciado con cuadro de construcción y memoria descriptiva."
    ],
    "methodology": [
      {
        "title": "Análisis documental",
        "description": "Revisión de escrituras, rumbos, distancias y colindancias previas para definir hipótesis de campo."
      },
      {
        "title": "Levantamiento perimetral",
        "description": "Medición con estación total y GPS/GNSS de todos los vértices, bardas y elementos existentes."
      },
      {
        "title": "Cotejo y ajuste",
        "description": "Comparación digital en software especializado para detectar diferencias de superficie o lindero."
      },
      {
        "title": "Amojonamiento y entrega",
        "description": "Replanteo físico de vértices en sitio y entrega de plano georreferenciado con documentación técnica."
      }
    ],
    "deliverables": [
      {
        "name": "Plano de deslinde georreferenciado",
        "formats": "DWG, PDF",
        "content": "Poligonal, colindancias, cuadro de construcción y superficie"
      },
      {
        "name": "Documentación técnica del levantamiento",
        "formats": "PDF",
        "content": "Memoria descriptiva y comparativa contra antecedente"
      },
      {
        "name": "Coordenadas y referencias de lindero",
        "formats": "CSV, PDF, DWG",
        "content": "Coordenadas UTM de vértices y puntos de control"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Delimitación de polígono industrial y verificación de colindancias.",
        "href": "../project-detail/ProjectDetail.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrBQ8nZ8eT6KEL63tAIU_kbh44mk-QmMGzRhvBAHKaCe4E6SgQPYFVYM_x48uAQk5eihfo5U5xRfr6w_zcLWqDv3fKL7jxAJ08dg9DsS1f_hjSfH7ydnuxoYgvCgbzXybSp734QUEmZFCJwMNf8HUEaxTb1vlEgjbRk_pdu5cFbL7whSsg7OXzM2l_B80TDfXGiDdEtWfVpV5IUnliOayAKFTSa2WVKLyxn2GRCR1pHUHRWZrlpJs5ti3UGsgNAhT47KCRo",
        "alt": "Trazo Carretero Sierra Norte",
        "title": "Trazo Carretero Sierra Norte",
        "description": "Poligonales georreferenciadas y control de derecho de vía.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      }
    ],
    "faqs": [
      {
        "question": "¿Qué información debo proporcionar para iniciar un deslinde?",
        "answer": "Copia de escritura o documento de propiedad, ubicación aproximada del predio y planos previos en caso de contar con ellos."
      },
      {
        "question": "¿Qué diferencia hay entre deslinde y rectificación de medidas?",
        "answer": "El deslinde ubica y materializa los límites del terreno en campo; la rectificación documenta técnicamente las diferencias encontradas respecto a la escritura."
      },
      {
        "question": "¿Colocan referencias físicas en los vértices del terreno?",
        "answer": "Sí, se realiza el replanteo de vértices y la colocación de mojoneras o señalización física según las condiciones del sitio."
      },
      {
        "question": "¿En qué formato se entrega el plano final?",
        "answer": "Se entrega en archivo digital CAD (DWG) y lámina PDF con cuadro de construcción y coordenadas georreferenciadas."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "areas-desplante",
    "breadcrumbCategory": "Topografía y Control Geométrico",
    "badge": "Categoría 01 · Control Geométrico",
    "title": "Levantamiento de Áreas y Desplante de Construcción",
    "summary": "Levantamiento detallado del área de trabajo, replanteo de la huella de edificación y traslado de niveles de referencia para asegurar que el proyecto arranque en su ubicación y elevación exactas.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBQ8nZ8eT6KEL63tAIU_kbh44mk-QmMGzRhvBAHKaCe4E6SgQPYFVYM_x48uAQk5eihfo5U5xRfr6w_zcLWqDv3fKL7jxAJ08dg9DsS1f_hjSfH7ydnuxoYgvCgbzXybSp734QUEmZFCJwMNf8HUEaxTb1vlEgjbRk_pdu5cFbL7whSsg7OXzM2l_B80TDfXGiDdEtWfVpV5IUnliOayAKFTSa2WVKLyxn2GRCR1pHUHRWZrlpJs5ti3UGsgNAhT47KCRo",
    "imageAlt": "Estación total calibrada para desplante de construcción",
    "imageCaption": "Obra · Huella y Bancos de Nivel",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Inicio de obra alineado al proyecto y al terreno real",
    "overviewParagraphs": [
      "Este servicio combina la medición detallada del área disponible —incluyendo restricciones, colindancias y niveles existentes— con el replanteo en campo del perímetro de desplante y la transferencia de bancos de nivel.",
      "Evita errores de ubicación desde la etapa de excavación y cimentación, asegurando que los paños, remetimientos y cotas de desplante correspondan fielmente al proyecto arquitectónico y estructural."
    ],
    "specs": [
      {
        "label": "Equipos",
        "value": "Estación total y GPS/GNSS"
      },
      {
        "label": "Entrega",
        "value": "Planos de sitio, secciones y bancos"
      },
      {
        "label": "Cobertura",
        "value": "14 estados de México"
      },
      {
        "label": "Experiencia",
        "value": "Más de 10 años"
      }
    ],
    "applications": [
      {
        "title": "Inicio de edificación residencial o comercial",
        "description": "Marcación de huella de desplante respetando restricciones frontales, laterales y niveles de banqueta."
      },
      {
        "title": "Naves industriales y plataformas",
        "description": "Ubicación exacta de área útil de desplante y cotas de rasante respecto a vialidades existentes."
      },
      {
        "title": "Ampliaciones en predios con obra previa",
        "description": "Verificación de áreas libres reales y niveles de piso terminado existentes antes de excavar."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Levantamiento de áreas libres, colindancias, vialidades de acceso y niveles existentes.",
      "Establecimiento de puntos de control y bancos de nivel protegidos fuera del área de excavación.",
      "Replanteo de vértices de desplante y paños exteriores conforme a planos de proyecto.",
      "Generación de secciones de terreno y documentación de referencias altimétricas."
    ],
    "methodology": [
      {
        "title": "Revisión de proyecto",
        "description": "Análisis de planos de conjunto y cotas de desplante para compatibilizar coordenadas."
      },
      {
        "title": "Control y bancos",
        "description": "Establecimiento de red de apoyo con GPS/GNSS y bancos de nivel fijos en sitio."
      },
      {
        "title": "Desplante en campo",
        "description": "Materialización de la huella de construcción y traslado de elevaciones con estación total."
      },
      {
        "title": "Entrega de respaldo",
        "description": "Emisión de planos de sitio, secciones, coordenadas de control y referencias de elevación."
      }
    ],
    "deliverables": [
      {
        "name": "Planos de sitio y desplante",
        "formats": "DWG, PDF",
        "content": "Ubicación de huella de proyecto respecto a linderos reales"
      },
      {
        "name": "Secciones de terreno",
        "formats": "DWG, PDF",
        "content": "Perfiles longitudinales y transversales del área de desplante"
      },
      {
        "name": "Puntos de control",
        "formats": "CSV, DWG, PDF",
        "content": "Coordenadas de vértices de apoyo y estaciones en campo"
      },
      {
        "name": "Referencias de elevación",
        "formats": "PDF, DWG",
        "content": "Ubicación y cota de bancos de nivel trasladados"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrA0nNh4urapOpRWpDxGIH-cTo9CHPm8ip7nRWrL7V2gRfhYo5wCOAkxLfcR36ImxgmY8vqy8UekC96NqiBYeAp4vuIKuBZ14Q0JG0bTLqaIPniXvOcAYhJ0uPr43ay3ToIKUlB-8VjvkdpkdqQY8xH2KMhZFcKzvLncDoAt_v_xkfZACK3kPcWMP2Z35CNhA3yqgyqa_mJnoRZ3SUBhPKfOPRU1i4MB_RYsg8whg6m4016eO_uF9vUsXCjECCRSTOtdxw",
        "alt": "Residencia en Ladera Vista Verde",
        "title": "Residencia en Ladera Vista Verde",
        "description": "Desplante preciso adaptado a pendiente natural y cotas de proyecto.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Replanteo de áreas de desplante para naves y patios.",
        "href": "../project-detail/ProjectDetail.html"
      }
    ],
    "faqs": [
      {
        "question": "¿Qué necesito tener listo antes de solicitar el desplante?",
        "answer": "El predio accesible y el archivo CAD del proyecto arquitectónico o de cimentación con cotas definidas."
      },
      {
        "question": "¿Por qué se colocan bancos de nivel fuera de la excavación?",
        "answer": "Para evitar que el movimiento de tierras destruya la referencia altimétrica durante el avance de la obra."
      },
      {
        "question": "¿Incluye el levantamiento previo del área?",
        "answer": "Sí, se verifica el área física disponible y se contrasta con la huella proyectada para detectar cualquier interferencia."
      },
      {
        "question": "¿Se entregan planos de respaldo después del trazo?",
        "answer": "Sí, se entregan planos de sitio, secciones, listado de puntos de control y referencias de elevación."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "trazo-ejes",
    "breadcrumbCategory": "Topografía y Control Geométrico",
    "badge": "Categoría 01 · Control Geométrico",
    "title": "Trazo de Ejes y Control de Niveles",
    "summary": "Materialización de ejes constructivos principales y secundarios, así como control altimétrico continuo para excavaciones, rellenos, cimentaciones, losas y montaje estructural.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBQ8nZ8eT6KEL63tAIU_kbh44mk-QmMGzRhvBAHKaCe4E6SgQPYFVYM_x48uAQk5eihfo5U5xRfr6w_zcLWqDv3fKL7jxAJ08dg9DsS1f_hjSfH7ydnuxoYgvCgbzXybSp734QUEmZFCJwMNf8HUEaxTb1vlEgjbRk_pdu5cFbL7whSsg7OXzM2l_B80TDfXGiDdEtWfVpV5IUnliOayAKFTSa2WVKLyxn2GRCR1pHUHRWZrlpJs5ti3UGsgNAhT47KCRo",
    "imageAlt": "Estación total verificando trazo de ejes estructurales en obra",
    "imageCaption": "Control · Ejes y Elevaciones en Campo",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Precisión geométrica durante todo el proceso constructivo",
    "overviewParagraphs": [
      "El trazo de ejes y control de niveles traslada las líneas teóricas del proyecto ejecutivo al terreno mediante coordenadas y referencias físicas claras sobre terreno, plantillas, cimbras o losas.",
      "Previene desviaciones acumulativas entre niveles, desfasamientos de columnas o zapatas y errores de espesor en excavaciones y rellenos, manteniendo alineada cada etapa con el diseño estructural."
    ],
    "specs": [
      {
        "label": "Equipos",
        "value": "Estación total de precisión"
      },
      {
        "label": "Cobertura",
        "value": "Ejes principales y secundarios"
      },
      {
        "label": "Control",
        "value": "Excavación, rellenos y losas"
      },
      {
        "label": "Base operativa",
        "value": "Naucalpan, Edo. de Méx."
      }
    ],
    "applications": [
      {
        "title": "Cimentaciones y excavaciones",
        "description": "Marcación de ejes de zapatas, contratrabes, pilas y niveles de fondo de excavación."
      },
      {
        "title": "Edificación vertical y losas",
        "description": "Traslado de ejes principales a cada entrepiso y control de niveles de cimbra y colado."
      },
      {
        "title": "Terracerías y plataformas",
        "description": "Control de cotas de corte, relleno y pendientes de proyecto en patios y vialidades."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Replanteo de ejes principales y secundarios con estación total sobre crucetas, plantillas o losas.",
      "Establecimiento y traslado de bancos de nivel y referencias de cota en cada frente de trabajo.",
      "Verificación geométrica de paños, intersecciones y niveles antes de colados o montajes.",
      "Documentación de puntos de control en campo y registro de referencias altimétricas."
    ],
    "methodology": [
      {
        "title": "Compatibilización CAD",
        "description": "Revisión de ejes estructurales y arquitectónicos para definir red de referencia en obra."
      },
      {
        "title": "Trazo de ejes base",
        "description": "Materialización de ejes principales con estación total sobre referencias protegidas."
      },
      {
        "title": "Control de niveles",
        "description": "Traslado de cotas para excavación, rellenos, plantillas y niveles de losa."
      },
      {
        "title": "Registro en campo",
        "description": "Entrega de referencias de elevación y puntos de control documentados para el equipo de obra."
      }
    ],
    "deliverables": [
      {
        "name": "Ejes trazados y referenciados",
        "formats": "Campo + DWG",
        "content": "Marcación física de ejes principales y secundarios"
      },
      {
        "name": "Referencias de elevación",
        "formats": "PDF, Campo",
        "content": "Bancos de nivel y cotas marcadas por frente de trabajo"
      },
      {
        "name": "Puntos de control en campo",
        "formats": "CSV, PDF, DWG",
        "content": "Coordenadas de estaciones y referencias auxiliares"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Trazo de ejes de naves industriales y control de niveles de piso.",
        "href": "../project-detail/ProjectDetail.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrACAEBxwZF5WmoLwMxmKfxVokXVDklh57RTBa6r43kpBwKpqNoY5QKNqjnZotzdzHXtoHmeOOq7z4WTSKyzrUQWyO8Rl3vMS2bJA1EVamas0BUWh6FHc4ScubmNczoaJsFEf8I8WHP05J_xfFfc_pYaqbmFgM7OPLQeBrw1AknIVETidxkDlnyw8NZwiW_ebvBW6lQLyZcrxooRzeo84u07qVy-oseLd3jG4-PntQmgPW_ywGSGHlmhe5VyuuV_3Qq2YKD3rbrY4Lg",
        "alt": "Pabellón Médico y de Investigación Alameda",
        "title": "Pabellón Médico y de Investigación Alameda",
        "description": "Control de ejes estructurales y niveles por entrepiso.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      }
    ],
    "faqs": [
      {
        "question": "¿En qué etapas de la obra se requiere el trazo de ejes?",
        "answer": "Desde la excavación y cimentación hasta cada nivel de losa, muros, columnas y montaje de estructura metálica."
      },
      {
        "question": "¿Cómo se protegen los ejes trazados durante la excavación?",
        "answer": "Se colocan referencias fuera de la zona de excavación (mojoneras o marcas en elementos fijos) para poder restituir cualquier eje."
      },
      {
        "question": "¿Trabajan sobre modelos o planos proporcionados por nuestro estructurista?",
        "answer": "Sí, utilizamos directamente los planos estructurales y arquitectónicos autorizados por el cliente."
      },
      {
        "question": "¿Qué equipo se utiliza para garantizar la alineación?",
        "answer": "Se emplean estaciones totales calibradas y equipos GPS/GNSS para el establecimiento de la red de apoyo."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "supervision-topografia",
    "breadcrumbCategory": "Topografía y Control Geométrico",
    "badge": "Categoría 01 · Control Geométrico",
    "title": "Supervisión de Topografía",
    "summary": "Supervisión técnica independiente en campo para verificar trazos constructivos, controlar elevaciones, validar el apego a proyecto y documentar oportunamente cualquier desviación detectada.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrACAEBxwZF5WmoLwMxmKfxVokXVDklh57RTBa6r43kpBwKpqNoY5QKNqjnZotzdzHXtoHmeOOq7z4WTSKyzrUQWyO8Rl3vMS2bJA1EVamas0BUWh6FHc4ScubmNczoaJsFEf8I8WHP05J_xfFfc_pYaqbmFgM7OPLQeBrw1AknIVETidxkDlnyw8NZwiW_ebvBW6lQLyZcrxooRzeo84u07qVy-oseLd3jG4-PntQmgPW_ywGSGHlmhe5VyuuV_3Qq2YKD3rbrY4Lg",
    "imageAlt": "Verificación topográfica y supervisión técnica en obra",
    "imageCaption": "Auditoría · Verificación y Control en Sitio",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Control imparcial y verificación geométrica continua",
    "overviewParagraphs": [
      "La supervisión de topografía actúa como respaldo técnico para propietarios, gerencias de proyecto y desarrolladores, auditando en sitio que los trazos, niveles y elementos ejecutados por contratistas coincidan con las tolerancias del proyecto.",
      "Reduce retrabajos costosos al detectar diferencias de alineación, desplomes o variaciones de cota antes de avanzar a etapas irreversibles como colados o montajes."
    ],
    "specs": [
      {
        "label": "Enfoque",
        "value": "Verificación independiente"
      },
      {
        "label": "Equipos",
        "value": "Estación total y GPS diferencial"
      },
      {
        "label": "Entregables",
        "value": "Reportes, bitácoras y observaciones"
      },
      {
        "label": "Experiencia",
        "value": "Más de 200 proyectos"
      }
    ],
    "applications": [
      {
        "title": "Obras comerciales e industriales",
        "description": "Auditoría geométrica de cimentaciones, anclas, columnas y niveles de losas industriales."
      },
      {
        "title": "Infraestructura y terracerías",
        "description": "Verificación de pendientes, espesores de plataforma y apego a rasantes de proyecto."
      },
      {
        "title": "Proyectos con múltiples contratistas",
        "description": "Control unificado de coordenadas y niveles para evitar desajustes entre especialidades."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Verificación en campo de ejes, paños, plomos y elevaciones ejecutadas.",
      "Revisión de bancos de nivel y puntos de control utilizados en la obra.",
      "Comparación de mediciones reales contra planos de proyecto en software especializado.",
      "Emisión de reportes de inspección, registros de verificación y observaciones técnicas."
    ],
    "methodology": [
      {
        "title": "Revisión de línea base",
        "description": "Validación de planos vigentes, coordenadas y bancos de nivel oficiales del proyecto."
      },
      {
        "title": "Inspección en sitio",
        "description": "Levantamiento de verificación con estación total y GPS/GNSS sobre frentes activos."
      },
      {
        "title": "Cotejo de desviaciones",
        "description": "Análisis comparativo en software CAD para cuantificar diferencias respecto al diseño."
      },
      {
        "title": "Reporte y seguimiento",
        "description": "Entrega de informes de inspección, registros de verificación y observaciones técnicas."
      }
    ],
    "deliverables": [
      {
        "name": "Reportes de inspección",
        "formats": "PDF",
        "content": "Resultados de verificación geométrica por frente o hito"
      },
      {
        "name": "Documentación de avance",
        "formats": "PDF, DWG",
        "content": "Planos comparativos de estado verificado contra proyecto"
      },
      {
        "name": "Registros de verificación",
        "formats": "PDF, CSV",
        "content": "Tablas de coordenadas y cotas medidas en sitio"
      },
      {
        "name": "Observaciones técnicas",
        "formats": "PDF",
        "content": "Listado puntual de desviaciones detectadas y recomendaciones"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Supervisión topográfica de plataformas, ejes y control As-Built.",
        "href": "../project-detail/ProjectDetail.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrBQ8nZ8eT6KEL63tAIU_kbh44mk-QmMGzRhvBAHKaCe4E6SgQPYFVYM_x48uAQk5eihfo5U5xRfr6w_zcLWqDv3fKL7jxAJ08dg9DsS1f_hjSfH7ydnuxoYgvCgbzXybSp734QUEmZFCJwMNf8HUEaxTb1vlEgjbRk_pdu5cFbL7whSsg7OXzM2l_B80TDfXGiDdEtWfVpV5IUnliOayAKFTSa2WVKLyxn2GRCR1pHUHRWZrlpJs5ti3UGsgNAhT47KCRo",
        "alt": "Trazo Carretero Sierra Norte",
        "title": "Trazo Carretero Sierra Norte",
        "description": "Verificación de seccionamiento y cumplimiento de rasantes.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      }
    ],
    "faqs": [
      {
        "question": "¿En qué se diferencia este servicio del trazo de ejes?",
        "answer": "El trazo materializa el proyecto; la supervisión audita de forma independiente que lo ejecutado o trazado en obra cumpla con el proyecto."
      },
      {
        "question": "¿Qué incluye un reporte de desviaciones?",
        "answer": "Incluye ubicación del elemento verificado, cota o coordenada de proyecto, medida real obtenida y diferencia detectada."
      },
      {
        "question": "¿Pueden realizar visitas programadas por hitos críticos?",
        "answer": "Sí, la supervisión puede programarse por etapas clave (cimentación, estructura, plataformas) o de manera periódica."
      },
      {
        "question": "¿El servicio implica ejecutar obra civil?",
        "answer": "No. Topografía & Arquitectura QC realiza supervisión y verificación topográfica técnica, no ejecución de construcción."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "as-built-pead",
    "breadcrumbCategory": "Infraestructura e Ingeniería",
    "badge": "Categoría 02 · Infraestructura e Ingeniería",
    "title": "As-Built de Tubería PEAD – Gas Natural",
    "summary": "Levantamiento georreferenciado y documentación técnica de redes instaladas de tubería de polietileno de alta densidad (PEAD) para gas natural, registrando trayectorias, diámetros, válvulas y cruces especiales.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBQ8nZ8eT6KEL63tAIU_kbh44mk-QmMGzRhvBAHKaCe4E6SgQPYFVYM_x48uAQk5eihfo5U5xRfr6w_zcLWqDv3fKL7jxAJ08dg9DsS1f_hjSfH7ydnuxoYgvCgbzXybSp734QUEmZFCJwMNf8HUEaxTb1vlEgjbRk_pdu5cFbL7whSsg7OXzM2l_B80TDfXGiDdEtWfVpV5IUnliOayAKFTSa2WVKLyxn2GRCR1pHUHRWZrlpJs5ti3UGsgNAhT47KCRo",
    "imageAlt": "Levantamiento topográfico de infraestructura y redes subterráneas",
    "imageCaption": "As-Built · Redes PEAD Georreferenciadas",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Registro exacto de redes subterráneas instaladas",
    "overviewParagraphs": [
      "El levantamiento As-Built de tubería PEAD captura la posición real en planta y elevación de la red de gas natural antes de tapar zanjas o al cierre de instalación, documentando accesorios, cambios de dirección, válvulas y cruces con otras instalaciones.",
      "Proporciona a operadores, ingenieros y desarrolladores planos confiables para operación, mantenimiento futuro, ampliaciones y prevención de daños por excavaciones posteriores."
    ],
    "specs": [
      {
        "label": "Especialidad",
        "value": "Tubería PEAD · Gas natural"
      },
      {
        "label": "Equipos",
        "value": "GPS diferencial y estación total"
      },
      {
        "label": "Formatos",
        "value": "DWG, PDF, Perfiles e Isométricos"
      },
      {
        "label": "Cobertura",
        "value": "14 estados de México"
      }
    ],
    "applications": [
      {
        "title": "Redes de distribución urbana o industrial",
        "description": "Documentación de zanja abierta de líneas principales y acometidas de gas natural."
      },
      {
        "title": "Cruces especiales y válvulas de seccionamiento",
        "description": "Registro milimétrico de profundidad, deflexiones y ubicación de cajas de válvulas."
      },
      {
        "title": "Cierre técnico de proyectos de infraestructura",
        "description": "Integración de planos As-Built, perfiles longitudinales e isométricos de la red instalada."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Levantamiento georreferenciado en coordenadas UTM de trayectoria de tubería, codos, tees, reducciones y válvulas.",
      "Registro de profundidades de instalación, diámetros nominales y cruces con drenaje, agua o ductos eléctricos.",
      "Elaboración de planos de planta As-Built, perfiles longitudinales y diagramas isométricos.",
      "Integración de paquete documental en formatos DWG y PDF."
    ],
    "methodology": [
      {
        "title": "Control geodésico",
        "description": "Establecimiento de puntos de apoyo GPS/GNSS a lo largo del trazo de la red."
      },
      {
        "title": "Levantamiento en zanja",
        "description": "Captura de coordenadas y elevaciones de lomo de tubo, válvulas y cruces especiales."
      },
      {
        "title": "Dibujo técnico",
        "description": "Procesamiento en software especializado para generar plantas, perfiles e isométricos."
      },
      {
        "title": "Entrega As-Built",
        "description": "Revisión de simbología y entrega de documentación completa en formatos DWG y PDF."
      }
    ],
    "deliverables": [
      {
        "name": "Planos As-Built en planta",
        "formats": "DWG, PDF",
        "content": "Trayectoria real georreferenciada, diámetros y simbología"
      },
      {
        "name": "Perfiles longitudinales",
        "formats": "DWG, PDF",
        "content": "Elevaciones de terreno, lomo de tubo y profundidades"
      },
      {
        "name": "Dibujos isométricos",
        "formats": "DWG, PDF",
        "content": "Detalle de arreglos, válvulas, accesorios y cruces"
      },
      {
        "name": "Documentación técnica integrada",
        "formats": "DWG, PDF",
        "content": "Paquete digital ordenado por tramo o sector"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Documentación de redes de infraestructura y registros subterráneos.",
        "href": "../project-detail/ProjectDetail.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDV6YcRI2QLm4XYqrojQT2GNXhl_xZOa_fny8LKYaMMWuw7BrkjaZ2N_4IA46zXjY4SGmH-dlPJDFmXcoSbJ2IR85G0go9GZT7U5a_-hk69ieWX3igaVJ2FOI6SZo4XAcjnGgbpvrCQHeWNHmaAkxBiqEheVLHwNCH_4qLkqi9CQ-zSLd8gbbsrPkE-LOJkezKYgpDX1ffI4LTDkX3Gj0Fu6iBVIahIpsWVg1RxwY7FQgzc89rDeopPSoa703_rcA",
        "alt": "Trazo Carretero Sierra Norte",
        "title": "Trazo Carretero Sierra Norte",
        "description": "Levantamiento de corredores lineales y cruces de infraestructura.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      }
    ],
    "faqs": [
      {
        "question": "¿Debe realizarse el levantamiento con la zanja abierta?",
        "answer": "Es lo recomendable para capturar directamente el lomo de tubo, accesorios y profundidad real antes del relleno."
      },
      {
        "question": "¿Qué detalles se registran además de la trayectoria?",
        "answer": "Diámetros, ubicación de válvulas, cambios de dirección, cruces especiales y referencias respecto a guarniciones o linderos."
      },
      {
        "question": "¿Se incluyen perfiles longitudinales e isométricos?",
        "answer": "Sí, ambos forman parte de los entregables estándar junto con los planos As-Built en DWG y PDF."
      },
      {
        "question": "¿Cómo se georreferencia la red?",
        "answer": "Mediante puntos de control con GPS diferencial y estación total referenciados a coordenadas UTM."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "infraestructura-urbanizacion",
    "breadcrumbCategory": "Infraestructura e Ingeniería",
    "badge": "Categoría 02 · Infraestructura e Ingeniería",
    "title": "Levantamiento de Infraestructura y Urbanización",
    "summary": "Levantamiento detallado de vialidades, banquetas, redes de drenaje, agua potable, alumbrado público y mobiliario urbano para actualizar cartografía y respaldar proyectos de ingeniería civil.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
    "imageAlt": "Infraestructura urbana, vialidades y entorno construido levantado con precisión",
    "imageCaption": "Urbanización · Base Cartográfica UTM",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Radiografía precisa del entorno urbano y sus redes",
    "overviewParagraphs": [
      "Consiste en la captura sistemática de todos los elementos superficiales y registros visibles de urbanización dentro de un polígono o corredor vial, vinculándolos a una red geodésica confiable.",
      "Permite a ingenieros, proyectistas y desarrolladores conocer exactamente dónde pasan los servicios existentes, sus niveles de rasante y la geometría real de calles y banquetas antes de proyectar ampliaciones o conexiones."
    ],
    "specs": [
      {
        "label": "Equipos",
        "value": "GPS diferencial y estación total"
      },
      {
        "label": "Referencia",
        "value": "Coordenadas UTM y puntos GPS"
      },
      {
        "label": "Base",
        "value": "Cartografía digital actualizada"
      },
      {
        "label": "Cobertura",
        "value": "14 estados de México"
      }
    ],
    "applications": [
      {
        "title": "Proyectos de modernización vial",
        "description": "Registro de anchos de arroyo, guarniciones, camellones, pendientes y registros existentes."
      },
      {
        "title": "Conexión de nuevos desarrollos",
        "description": "Ubicación precisa de pozos de visita, tomas de agua potable y posteria de alumbrado."
      },
      {
        "title": "Actualización de catastro técnico",
        "description": "Generación de bases cartográficas digitales ordenadas por capas en entorno CAD."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Establecimiento de red de puntos de control GPS/GNSS en el área de estudio.",
      "Levantamiento de vialidades, guarniciones, banquetas, accesos y rampas.",
      "Registro de brocales, pozos de visita, rejillas pluviales, válvulas de agua potable, postes y mobiliario urbano.",
      "Estructuración de base cartográfica digital georreferenciada en coordenadas UTM."
    ],
    "methodology": [
      {
        "title": "Red de apoyo GPS",
        "description": "Posicionamiento de puntos de control con GPS diferencial para amarrar el polígono a UTM."
      },
      {
        "title": "Captura de urbanización",
        "description": "Levantamiento detallado con estación total de vialidades, banquetas y mobiliario."
      },
      {
        "title": "Registro de redes",
        "description": "Ubicación y cota de tapas, registros de drenaje, agua potable y alumbrado público."
      },
      {
        "title": "Base cartográfica",
        "description": "Integración por capas en software especializado y entrega de coordenadas y planos."
      }
    ],
    "deliverables": [
      {
        "name": "Coordenadas UTM",
        "formats": "CSV, XLSX, PDF",
        "content": "Listado georreferenciado de puntos de control y detalles"
      },
      {
        "name": "Puntos de control GPS",
        "formats": "PDF, DWG",
        "content": "Monografías y ubicación de vértices de apoyo en sitio"
      },
      {
        "name": "Base cartográfica actualizada",
        "formats": "DWG, DXF, PDF",
        "content": "Plano integral organizado por capas de infraestructura"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrBQ8nZ8eT6KEL63tAIU_kbh44mk-QmMGzRhvBAHKaCe4E6SgQPYFVYM_x48uAQk5eihfo5U5xRfr6w_zcLWqDv3fKL7jxAJ08dg9DsS1f_hjSfH7ydnuxoYgvCgbzXybSp734QUEmZFCJwMNf8HUEaxTb1vlEgjbRk_pdu5cFbL7whSsg7OXzM2l_B80TDfXGiDdEtWfVpV5IUnliOayAKFTSa2WVKLyxn2GRCR1pHUHRWZrlpJs5ti3UGsgNAhT47KCRo",
        "alt": "Trazo Carretero Sierra Norte",
        "title": "Trazo Carretero Sierra Norte",
        "description": "Levantamiento vial, infraestructura existente y control geodésico.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Integración de vialidades de acceso, drenaje y plataformas.",
        "href": "../project-detail/ProjectDetail.html"
      }
    ],
    "faqs": [
      {
        "question": "¿Qué elementos urbanos se incluyen en el levantamiento?",
        "answer": "Vialidades, guarniciones, banquetas, registros de drenaje y agua potable, postes de alumbrado, señalética y mobiliario urbano."
      },
      {
        "question": "¿Se entregan los elementos separados por capas en CAD?",
        "answer": "Sí, la base cartográfica se organiza por capas temáticas para facilitar su uso en ingeniería y diseño."
      },
      {
        "question": "¿Las coordenadas están referenciadas a UTM?",
        "answer": "Sí, todo el levantamiento se vincula a coordenadas UTM mediante puntos de control GPS."
      },
      {
        "question": "¿Sirve para proyectar entronques o conexiones de servicios?",
        "answer": "Sí, aporta las cotas de rasante y ubicación exacta de infraestructura existente necesarias para proyectar conexiones."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "patio-maniobras",
    "breadcrumbCategory": "Infraestructura e Ingeniería",
    "badge": "Categoría 02 · Infraestructura e Ingeniería",
    "title": "Proyecto Integral de Patio de Maniobras",
    "summary": "Ingeniería y diseño geométrico integral para patios de maniobras industriales y logísticos, optimizando pendientes, escurrimientos pluviales, movimientos de tierra, cortes, rellenos y elevaciones finales.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
    "imageAlt": "Patio de maniobras industrial diseñado con control de pendientes y rasantes",
    "imageCaption": "Ingeniería · Geometría y Rasantes Industriales",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Operación logística fluida y drenaje eficiente",
    "overviewParagraphs": [
      "El proyecto integral de patio de maniobras parte del levantamiento del terreno existente para diseñar la geometría operativa, radios de giro, rasantes, pendientes transversales y longitudinales, así como el balance de cortes y rellenos.",
      "Resuelve problemas de encharcamientos, pendientes excesivas para transporte pesado y sobrecostos por movimientos de tierra mal calculados, entregando planos ejecutivos listos para trazo."
    ],
    "specs": [
      {
        "label": "Alcance",
        "value": "Terreno + Diseño geométrico"
      },
      {
        "label": "Cálculo",
        "value": "Cortes, rellenos y rasantes"
      },
      {
        "label": "Entregables",
        "value": "Planos ejecutivos con cotas"
      },
      {
        "label": "Experiencia",
        "value": "Más de 200 proyectos"
      }
    ],
    "applications": [
      {
        "title": "Centros de distribución y parques industriales",
        "description": "Diseño de áreas de carga, descarga, andenes y patios de estacionamiento para tractocamiones."
      },
      {
        "title": "Ampliación de patios operativos",
        "description": "Adecuación de pendientes y conexión con plataformas o vialidades existentes."
      },
      {
        "title": "Optimización de terracerías",
        "description": "Definición de plataformas balanceando volúmenes de corte y relleno en el predio."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Levantamiento topográfico detallado del terreno existente y niveles de vialidades o naves colindantes.",
      "Diseño geométrico de patios, carriles, radios de giro y áreas de maniobra.",
      "Definición de pendientes, desagües superficiales y niveles de proyecto.",
      "Cálculo de referencias de terracería (cortes y rellenos) y emisión de planos ejecutivos con elevaciones finales."
    ],
    "methodology": [
      {
        "title": "Levantamiento existente",
        "description": "Captura de altimetría, colindancias y puntos de descarga pluvial con estación total y GPS."
      },
      {
        "title": "Diseño geométrico",
        "description": "Definición de rasantes, pendientes de escurrimiento y geometría de circulación en software especializado."
      },
      {
        "title": "Cálculo de terracerías",
        "description": "Comparación de superficie natural contra proyecto para determinar cortes, rellenos y cotas."
      },
      {
        "title": "Planos ejecutivos",
        "description": "Emisión de láminas técnicas con elevaciones finales y referencias para replanteo en obra."
      }
    ],
    "deliverables": [
      {
        "name": "Levantamiento de terreno existente",
        "formats": "DWG, PDF",
        "content": "Planta topográfica con curvas de nivel y entorno"
      },
      {
        "name": "Diseño geométrico del patio",
        "formats": "DWG, PDF",
        "content": "Trazo en planta, pendientes y sentido de escurrimientos"
      },
      {
        "name": "Referencias de terracerías",
        "formats": "DWG, PDF, XLSX",
        "content": "Zonas de corte y relleno y comparativa de niveles"
      },
      {
        "name": "Planos ejecutivos con cotas finales",
        "formats": "DWG, PDF",
        "content": "Retícula de elevaciones finales listas para trazo en sitio"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Diseño de plataformas, patios de maniobra y control de rasantes.",
        "href": "../project-detail/ProjectDetail.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrBQ8nZ8eT6KEL63tAIU_kbh44mk-QmMGzRhvBAHKaCe4E6SgQPYFVYM_x48uAQk5eihfo5U5xRfr6w_zcLWqDv3fKL7jxAJ08dg9DsS1f_hjSfH7ydnuxoYgvCgbzXybSp734QUEmZFCJwMNf8HUEaxTb1vlEgjbRk_pdu5cFbL7whSsg7OXzM2l_B80TDfXGiDdEtWfVpV5IUnliOayAKFTSa2WVKLyxn2GRCR1pHUHRWZrlpJs5ti3UGsgNAhT47KCRo",
        "alt": "Trazo Carretero Sierra Norte",
        "title": "Trazo Carretero Sierra Norte",
        "description": "Ingeniería geométrica de rasantes y cálculo de terracerías.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      }
    ],
    "faqs": [
      {
        "question": "¿Incluye el levantamiento topográfico previo del terreno?",
        "answer": "Sí, el proyecto parte del levantamiento real del sitio para asegurar que las cotas y pendientes se integren al entorno."
      },
      {
        "question": "¿Se consideran los escurrimientos pluviales en el diseño?",
        "answer": "Sí, las pendientes y rasantes se diseñan para dirigir adecuadamente el agua superficial y evitar acumulaciones."
      },
      {
        "question": "¿Entregan las cotas finales listas para que la brigada las trace en obra?",
        "answer": "Sí, los planos ejecutivos incluyen retículas de niveles y elevaciones finales en formato CAD y PDF."
      },
      {
        "question": "¿Realizan la construcción física del pavimento o terracería?",
        "answer": "No. Nuestro alcance es el levantamiento, diseño geométrico, ingeniería de niveles y supervisión topográfica."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "lotificaciones",
    "breadcrumbCategory": "Infraestructura e Ingeniería",
    "badge": "Categoría 02 · Infraestructura e Ingeniería",
    "title": "Proyecto de Lotificaciones",
    "summary": "Planeación técnica de subdivisión de terrenos, incluyendo distribución óptima de lotes, trazo de vialidades, delimitación de áreas de donación y puntos de control topográfico.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDV6YcRI2QLm4XYqrojQT2GNXhl_xZOa_fny8LKYaMMWuw7BrkjaZ2N_4IA46zXjY4SGmH-dlPJDFmXcoSbJ2IR85G0go9GZT7U5a_-hk69ieWX3igaVJ2FOI6SZo4XAcjnGgbpvrCQHeWNHmaAkxBiqEheVLHwNCH_4qLkqi9CQ-zSLd8gbbsrPkE-LOJkezKYgpDX1ffI4LTDkX3Gj0Fu6iBVIahIpsWVg1RxwY7FQgzc89rDeopPSoa703_rcA",
    "imageAlt": "Planeación topográfica para proyecto de lotificación",
    "imageCaption": "Lotificación · Manzanas, Vialidades y Lotes",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Aprovechamiento ordenado de la superficie del predio",
    "overviewParagraphs": [
      "El proyecto de lotificaciones organiza geométricamente un predio matriz en manzanas, lotes individuales, vialidades y áreas de donación, calculando con exactitud frentes, fondos y superficies.",
      "Brinda a desarrolladores y propietarios una base técnica clara para evaluar la viabilidad comercial del terreno, preparar expedientes de subdivisión y replantear cada lote en campo."
    ],
    "specs": [
      {
        "label": "Alcance",
        "value": "Lotes, vialidades y donación"
      },
      {
        "label": "Equipos",
        "value": "GPS/GNSS y estación total"
      },
      {
        "label": "Entregables",
        "value": "Plano, cuadro de áreas y control"
      },
      {
        "label": "Cobertura",
        "value": "14 estados de México"
      }
    ],
    "applications": [
      {
        "title": "Desarrollos habitacionales o campestres",
        "description": "Definición de manzanas, lotes tipo, retornos y vialidades internas."
      },
      {
        "title": "Parques industriales o comerciales",
        "description": "Fraccionamiento de macrolotes con vialidades de acceso y áreas de servicio."
      },
      {
        "title": "Subdivisiones entre copropietarios",
        "description": "Partición exacta de un terreno garantizando superficies y accesos definidos."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Levantamiento o validación de la poligonal envolvente del predio matriz.",
      "Propuesta de trazo vial, secciones de calle, manzanas y distribución de lotes.",
      "Cuantificación precisa de áreas vendibles, vialidades y áreas de donación.",
      "Establecimiento de puntos de control topográfico para futuro replanteo de lotes."
    ],
    "methodology": [
      {
        "title": "Poligonal y topografía",
        "description": "Verificación de linderos, superficie real y pendientes del predio matriz."
      },
      {
        "title": "Trazo vial y lotificación",
        "description": "Diseño de distribución de lotes, vialidades y áreas de donación en software CAD."
      },
      {
        "title": "Cuadro de áreas",
        "description": "Cálculo analítico de superficies, frentes, fondos y porcentajes de aprovechamiento."
      },
      {
        "title": "Entrega técnica",
        "description": "Emisión de plano de lotificación, plano vial, cuadro de áreas y puntos de control."
      }
    ],
    "deliverables": [
      {
        "name": "Plano de lotificación",
        "formats": "DWG, PDF",
        "content": "Distribución general de manzanas, lotes y áreas de donación"
      },
      {
        "name": "Cuadro de áreas",
        "formats": "XLSX, PDF, DWG",
        "content": "Desglose analítico de superficies por lote, vialidad y donación"
      },
      {
        "name": "Plano de trazo vial",
        "formats": "DWG, PDF",
        "content": "Ejes de calle, anchos de sección, radios y alineamientos"
      },
      {
        "name": "Puntos de control topográfico",
        "formats": "CSV, DWG, PDF",
        "content": "Coordenadas UTM de referencia para replanteo en campo"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Distribución de macrolotes industriales y vialidades internas.",
        "href": "../project-detail/ProjectDetail.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrBQ8nZ8eT6KEL63tAIU_kbh44mk-QmMGzRhvBAHKaCe4E6SgQPYFVYM_x48uAQk5eihfo5U5xRfr6w_zcLWqDv3fKL7jxAJ08dg9DsS1f_hjSfH7ydnuxoYgvCgbzXybSp734QUEmZFCJwMNf8HUEaxTb1vlEgjbRk_pdu5cFbL7whSsg7OXzM2l_B80TDfXGiDdEtWfVpV5IUnliOayAKFTSa2WVKLyxn2GRCR1pHUHRWZrlpJs5ti3UGsgNAhT47KCRo",
        "alt": "Trazo Carretero Sierra Norte",
        "title": "Trazo Carretero Sierra Norte",
        "description": "Trazo geométrico vial y red de control topográfico.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      }
    ],
    "faqs": [
      {
        "question": "¿Pueden trabajar sobre la superficie mínima de lote que requiera nuestro proyecto?",
        "answer": "Sí, la distribución se adapta a los frentes, fondos y superficies objetivo del desarrollo y criterios aplicables."
      },
      {
        "question": "¿Incluye el cálculo de áreas de donación y vialidades?",
        "answer": "Sí, el cuadro de áreas desglosa con exactitud superficie útil, vialidades y áreas de donación."
      },
      {
        "question": "¿Se pueden replantear físicamente los lotes después?",
        "answer": "Sí, el proyecto incluye puntos de control topográfico en coordenadas UTM para estacar cada lote en campo cuando se requiera."
      },
      {
        "question": "¿En qué formatos se entrega el proyecto?",
        "answer": "Se entrega en DWG, PDF y tablas de áreas en formato editable."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "planos-arquitectonicos",
    "breadcrumbCategory": "Arquitectura y Levantamientos Arquitectónicos",
    "badge": "Categoría 03 · Arquitectura y Levantamientos",
    "title": "Planos Arquitectónicos",
    "summary": "Levantamiento arquitectónico de edificaciones existentes y elaboración de planos técnicos precisos para respaldar remodelaciones, ampliaciones, regularización de inmuebles y operaciones inmobiliarias.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrC_setXfIX9BptqJ6W2wPTozPkN_rmfrAUza1db2QcAWU2iBg36nGQk0970pWCZvqXm2hrrLzLcQTCCri8UwFAH3PU9ggVl8oP0F4zvFQSvxmxwkBptpPBdvt-Y3r5Un7MH2Bxqg3FGxn--Vp0RDM4HOL5sLJUTf3KFwbiXEs1JILq8NZ9fDg6oJ8KVtl4S7erwhd045mYir653ifH5BWzyesC0Tjhc_Co6qU4AjQYx0LHZna5V9v7bnEz2ZoC5PsENkXPgnQ",
    "imageAlt": "Elaboración de planos arquitectónicos de inmueble existente",
    "imageCaption": "Arquitectura · Levantamiento de Estado Actual",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Documentación fiel del estado actual de cualquier inmueble",
    "overviewParagraphs": [
      "Muchos inmuebles carecen de planos actualizados tras años de modificaciones o ampliaciones. Nuestro levantamiento arquitectónico mide in situ muros, vanos, alturas, niveles, escaleras y elementos estructurales para dibujarlos con rigor técnico.",
      "Brinda a propietarios, arquitectos e inversionistas una base exacta en formato digital para proyectar remodelaciones, calcular superficies reales o integrar expedientes técnicos."
    ],
    "specs": [
      {
        "label": "Alcance",
        "value": "Plantas, cortes y fachadas"
      },
      {
        "label": "Entregables",
        "value": "Planos digitales CAD y PDF"
      },
      {
        "label": "Experiencia",
        "value": "Más de 10 años"
      },
      {
        "label": "Base operativa",
        "value": "Naucalpan, Edo. de Méx."
      }
    ],
    "applications": [
      {
        "title": "Remodelación y ampliación",
        "description": "Base arquitectónica exacta para diseñar intervenciones sin sorpresas en sitio."
      },
      {
        "title": "Regularización y avalúos",
        "description": "Planos actualizados de construcción existente con cuadros de superficies por nivel."
      },
      {
        "title": "Operaciones de compraventa o renta",
        "description": "Documentación clara de áreas útiles, distribución espacial y alturas libres."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Medición detallada en sitio de plantas arquitectónicas, espesores de muro, puertas, ventanas y mobiliario fijo.",
      "Toma de alturas libres, niveles de entrepiso, azoteas y desarrollos de escaleras.",
      "Levantamiento de fachadas exteriores y elementos arquitectónicos relevantes.",
      "Dibujo técnico en software especializado con acotamientos, ejes, niveles y cuadros de áreas."
    ],
    "methodology": [
      {
        "title": "Visita y medición",
        "description": "Recorrido técnico del inmueble y medición sistemática de espacios, vanos y alturas."
      },
      {
        "title": "Verificación de niveles",
        "description": "Control de desniveles entre plantas y alturas totales mediante estación total o nivelación."
      },
      {
        "title": "Dibujo arquitectónico",
        "description": "Elaboración de plantas, cortes y fachadas en software CAD con estándares gráficos claros."
      },
      {
        "title": "Entrega digital",
        "description": "Revisión de superficies y entrega de planos arquitectónicos en DWG y PDF."
      }
    ],
    "deliverables": [
      {
        "name": "Plantas arquitectónicas",
        "formats": "DWG, PDF",
        "content": "Distribución por nivel con cotas, ejes y cuadro de áreas"
      },
      {
        "name": "Cortes arquitectónicos",
        "formats": "DWG, PDF",
        "content": "Secciones longitudinales y transversales con alturas libres"
      },
      {
        "name": "Fachadas",
        "formats": "DWG, PDF",
        "content": "Alzados exteriores con proporciones, vanos y niveles"
      },
      {
        "name": "Planos digitales editables",
        "formats": "DWG, PDF",
        "content": "Archivos listos para diseño de remodelación o archivo"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrA0nNh4urapOpRWpDxGIH-cTo9CHPm8ip7nRWrL7V2gRfhYo5wCOAkxLfcR36ImxgmY8vqy8UekC96NqiBYeAp4vuIKuBZ14Q0JG0bTLqaIPniXvOcAYhJ0uPr43ay3ToIKUlB-8VjvkdpkdqQY8xH2KMhZFcKzvLncDoAt_v_xkfZACK3kPcWMP2Z35CNhA3yqgyqa_mJnoRZ3SUBhPKfOPRU1i4MB_RYsg8whg6m4016eO_uF9vUsXCjECCRSTOtdxw",
        "alt": "Residencia en Ladera Vista Verde",
        "title": "Residencia en Ladera Vista Verde",
        "description": "Documentación arquitectónica y diseño espacial adaptado al sitio.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrC_setXfIX9BptqJ6W2wPTozPkN_rmfrAUza1db2QcAWU2iBg36nGQk0970pWCZvqXm2hrrLzLcQTCCri8UwFAH3PU9ggVl8oP0F4zvFQSvxmxwkBptpPBdvt-Y3r5Un7MH2Bxqg3FGxn--Vp0RDM4HOL5sLJUTf3KFwbiXEs1JILq8NZ9fDg6oJ8KVtl4S7erwhd045mYir653ifH5BWzyesC0Tjhc_Co6qU4AjQYx0LHZna5V9v7bnEz2ZoC5PsENkXPgnQ",
        "alt": "Pabellón Médico y de Investigación Alameda",
        "title": "Pabellón Médico y de Investigación Alameda",
        "description": "Planos arquitectónicos técnicos y coordinación de espacios.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      }
    ],
    "faqs": [
      {
        "question": "¿Qué tipo de inmuebles levantan?",
        "answer": "Casas habitación, departamentos, oficinas, locales comerciales, bodegas y naves industriales."
      },
      {
        "question": "¿Necesito tener planos antiguos para contratar el servicio?",
        "answer": "No, medimos directamente el estado actual del inmueble desde cero."
      },
      {
        "question": "¿Incluye el cálculo de metros cuadrados construidos?",
        "answer": "Sí, se entrega el cuadro de superficies detallado por planta y superficie total construida."
      },
      {
        "question": "¿Pueden entregar los archivos editables para mi arquitecto?",
        "answer": "Sí, se entregan en formato CAD (DWG) además de láminas PDF listas para imprimir."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "topografico-arquitectonico",
    "breadcrumbCategory": "Arquitectura y Levantamientos Arquitectónicos",
    "badge": "Categoría 03 · Arquitectura y Levantamientos",
    "title": "Levantamiento Topográfico para Proyecto Arquitectónico",
    "summary": "Levantamiento detallado del terreno natural y su entorno inmediato para dotar a arquitectos e ingenieros de información altimétrica y planimétrica exacta antes de iniciar el diseño.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDV6YcRI2QLm4XYqrojQT2GNXhl_xZOa_fny8LKYaMMWuw7BrkjaZ2N_4IA46zXjY4SGmH-dlPJDFmXcoSbJ2IR85G0go9GZT7U5a_-hk69ieWX3igaVJ2FOI6SZo4XAcjnGgbpvrCQHeWNHmaAkxBiqEheVLHwNCH_4qLkqi9CQ-zSLd8gbbsrPkE-LOJkezKYgpDX1ffI4LTDkX3Gj0Fu6iBVIahIpsWVg1RxwY7FQgzc89rDeopPSoa703_rcA",
    "imageAlt": "Levantamiento topográfico detallado para proyecto arquitectónico",
    "imageCaption": "Base de Diseño · Curvas de Nivel y MDT",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "La base indispensable para proyectar con el terreno a favor",
    "overviewParagraphs": [
      "Este levantamiento registra la forma real del predio, sus desniveles, curvas de nivel, colindancias, construcciones vecinas, arbolado relevante, banquetas y registros de servicios frente al lote.",
      "Evita diseñar proyectos desconectados de la pendiente real, reduciendo ajustes costosos en cimentación, rampas vehiculares y muros de contención cuando se pasa a etapa ejecutiva."
    ],
    "specs": [
      {
        "label": "Equipos",
        "value": "Estación total y GPS/GNSS"
      },
      {
        "label": "Entregables",
        "value": "Curvas, MDT, CAD y plano base"
      },
      {
        "label": "Cobertura",
        "value": "14 estados de México"
      },
      {
        "label": "Proyectos",
        "value": "Más de 200 entregados"
      }
    ],
    "applications": [
      {
        "title": "Diseño de vivienda en terreno con pendiente",
        "description": "Conocimiento exacto de desniveles y vistas para escalonar correctamente la arquitectura."
      },
      {
        "title": "Proyectos comerciales y corporativos",
        "description": "Integración precisa de accesos desde vialidad, niveles de banqueta y restricciones."
      },
      {
        "title": "Ingeniería estructural y de cimentación",
        "description": "Uso del Modelo Digital de Terreno para estimar profundidades de desplante y cortes."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Medición de poligonal física, ángulos, distancias y colindancias del predio.",
      "Captura densa de puntos de nivel para generar curvas de nivel confiables.",
      "Ubicación de árboles existentes, postes, registros, banquetas y paños de construcciones vecinas.",
      "Generación de Modelo Digital de Terreno (MDT) y plano topográfico base en CAD."
    ],
    "methodology": [
      {
        "title": "Control en campo",
        "description": "Establecimiento de estaciones y referencia GPS/GNSS en el sitio."
      },
      {
        "title": "Radiación de detalle",
        "description": "Captura de linderos, niveles de terreno, vialidad, arbolado y colindancias con estación total."
      },
      {
        "title": "Modelado del terreno",
        "description": "Generación de curvas de nivel y Modelo Digital de Terreno en software especializado."
      },
      {
        "title": "Entrega para diseño",
        "description": "Emisión de archivos CAD 2D/3D, MDT y plano base listo para arquitectos e ingenieros."
      }
    ],
    "deliverables": [
      {
        "name": "Curvas de nivel",
        "formats": "DWG, PDF",
        "content": "Representación altimétrica detallada del relieve del predio"
      },
      {
        "name": "Modelo Digital de Terreno (MDT)",
        "formats": "DWG, XML",
        "content": "Superficie 3D para trabajar cortes y plataformas en CAD/BIM"
      },
      {
        "name": "Archivos CAD editables",
        "formats": "DWG, DXF",
        "content": "Capas organizadas de linderos, niveles y detalles"
      },
      {
        "name": "Plano topográfico base",
        "formats": "PDF, DWG",
        "content": "Lámina técnica completa lista para arranque de proyecto"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrA0nNh4urapOpRWpDxGIH-cTo9CHPm8ip7nRWrL7V2gRfhYo5wCOAkxLfcR36ImxgmY8vqy8UekC96NqiBYeAp4vuIKuBZ14Q0JG0bTLqaIPniXvOcAYhJ0uPr43ay3ToIKUlB-8VjvkdpkdqQY8xH2KMhZFcKzvLncDoAt_v_xkfZACK3kPcWMP2Z35CNhA3yqgyqa_mJnoRZ3SUBhPKfOPRU1i4MB_RYsg8whg6m4016eO_uF9vUsXCjECCRSTOtdxw",
        "alt": "Residencia en Ladera Vista Verde",
        "title": "Residencia en Ladera Vista Verde",
        "description": "Diseño arquitectónico desarrollado directamente sobre curvas de nivel reales.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrC_setXfIX9BptqJ6W2wPTozPkN_rmfrAUza1db2QcAWU2iBg36nGQk0970pWCZvqXm2hrrLzLcQTCCri8UwFAH3PU9ggVl8oP0F4zvFQSvxmxwkBptpPBdvt-Y3r5Un7MH2Bxqg3FGxn--Vp0RDM4HOL5sLJUTf3KFwbiXEs1JILq8NZ9fDg6oJ8KVtl4S7erwhd045mYir653ifH5BWzyesC0Tjhc_Co6qU4AjQYx0LHZna5V9v7bnEz2ZoC5PsENkXPgnQ",
        "alt": "Pabellón Médico y de Investigación Alameda",
        "title": "Pabellón Médico y de Investigación Alameda",
        "description": "Base topográfica para integración de accesos y niveles de desplante.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      }
    ],
    "faqs": [
      {
        "question": "¿A qué intervalo se generan las curvas de nivel?",
        "answer": "Se ajustan a la pendiente del predio, comúnmente cada 0.25 m, 0.50 m o 1.00 m para reflejar fielmente el relieve."
      },
      {
        "question": "¿Incluye la ubicación de árboles y postes frente al terreno?",
        "answer": "Sí, se registran árboles relevantes, postes, registros de servicios y niveles de banqueta o calle."
      },
      {
        "question": "¿El MDT se puede importar a software BIM o Civil 3D?",
        "answer": "Sí, se entrega en formato CAD 3D compatible para vincular directamente la superficie en plataformas de diseño."
      },
      {
        "question": "¿También pueden realizar el diseño arquitectónico después?",
        "answer": "Sí, Topografía & Arquitectura QC integra servicios tanto de levantamiento como de diseño arquitectónico."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  },
  {
    "slug": "planos-arq-topograficos",
    "breadcrumbCategory": "Arquitectura y Levantamientos Arquitectónicos",
    "badge": "Categoría 03 · Arquitectura y Levantamientos",
    "title": "Planos Arquitectónicos y Topográficos",
    "summary": "Levantamiento integral arquitectónico y topográfico de una edificación existente y su terreno circundante, unificando plantas, cortes, fachadas y curvas de nivel en un solo expediente técnico.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrA0nNh4urapOpRWpDxGIH-cTo9CHPm8ip7nRWrL7V2gRfhYo5wCOAkxLfcR36ImxgmY8vqy8UekC96NqiBYeAp4vuIKuBZ14Q0JG0bTLqaIPniXvOcAYhJ0uPr43ay3ToIKUlB-8VjvkdpkdqQY8xH2KMhZFcKzvLncDoAt_v_xkfZACK3kPcWMP2Z35CNhA3yqgyqa_mJnoRZ3SUBhPKfOPRU1i4MB_RYsg8whg6m4016eO_uF9vUsXCjECCRSTOtdxw",
    "imageAlt": "Edificación existente integrada a su entorno topográfico",
    "imageCaption": "Integral · Arquitectura + Topografía",
    "overviewEyebrow": "Descripción del Servicio",
    "overviewHeading": "Un solo levantamiento unificado de edificio y terreno",
    "overviewParagraphs": [
      "Cuando un predio ya cuenta con construcción y se requiere intervenirlo, ampliarlo o regularizarlo, medir el edificio por separado del terreno suele generar desfasamientos de ejes y niveles. Este servicio integra ambos levantamientos bajo un mismo sistema de referencia.",
      "Entrega en un paquete coherente tanto la distribución interior y fachadas de la edificación como la poligonal, curvas de nivel y entorno del terreno que la contiene."
    ],
    "specs": [
      {
        "label": "Alcance",
        "value": "Edificio + Terreno circundante"
      },
      {
        "label": "Equipos",
        "value": "Estación total y GPS/GNSS"
      },
      {
        "label": "Entregables",
        "value": "Paquete técnico unificado"
      },
      {
        "label": "Experiencia",
        "value": "Más de 10 años"
      }
    ],
    "applications": [
      {
        "title": "Ampliación en predios con edificación existente",
        "description": "Integración exacta de nuevos volúmenes respetando niveles de piso y pendientes del terreno."
      },
      {
        "title": "Regularización integral de inmuebles",
        "description": "Documentación unificada de linderos de terreno y superficie construida real."
      },
      {
        "title": "Rehabilitación de conjuntos y haciendas",
        "description": "Registro completo de múltiples cuerpos construidos y su relación altimétrica con el predio."
      }
    ],
    "scopeIntro": "Cada intervención se ejecuta con brigadas especializadas desde nuestra base en Naucalpan, Estado de México, con cobertura en 14 estados del país.",
    "scopeItems": [
      "Levantamiento topográfico del predio completo: linderos, curvas de nivel, vialidades y áreas exteriores.",
      "Levantamiento arquitectónico completo de las edificaciones existentes: plantas, niveles, vanos y alturas.",
      "Vinculación altimétrica entre los niveles interiores de la construcción y el terreno natural.",
      "Elaboración de planos arquitectónicos, plano topográfico y documentación técnica integrada."
    ],
    "methodology": [
      {
        "title": "Red de referencia única",
        "description": "Establecimiento de estaciones y bancos de nivel comunes para exterior e interior."
      },
      {
        "title": "Levantamiento simultáneo",
        "description": "Captura topográfica del terreno y medición arquitectónica detallada de la edificación."
      },
      {
        "title": "Integración CAD",
        "description": "Ensamble de plantas, cortes y fachadas directamente sobre el plano topográfico en software especializado."
      },
      {
        "title": "Expediente integrado",
        "description": "Entrega de planos arquitectónicos, topográficos, curvas de nivel y documentación unificada."
      }
    ],
    "deliverables": [
      {
        "name": "Plantas arquitectónicas",
        "formats": "DWG, PDF",
        "content": "Distribución interior ligada a los linderos del terreno"
      },
      {
        "name": "Cortes y fachadas",
        "formats": "DWG, PDF",
        "content": "Secciones y alzados con relación de niveles respecto al predio"
      },
      {
        "name": "Plano topográfico y curvas de nivel",
        "formats": "DWG, PDF",
        "content": "Poligonal, relieves exteriores y entorno inmediato"
      },
      {
        "name": "Documentación técnica integrada",
        "formats": "DWG, PDF",
        "content": "Paquete unificado bajo un mismo sistema de coordenadas"
      }
    ],
    "equipmentHeading": "Instrumentación y procesamiento especializado",
    "equipmentText": "Para garantizar consistencia en cada medición y entrega digital, trabajamos con estaciones totales, receptores GPS / GNSS, GPS diferencial y software especializado de topografía, dibujo técnico CAD y modelado.",
    "relatedProjects": [
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrA0nNh4urapOpRWpDxGIH-cTo9CHPm8ip7nRWrL7V2gRfhYo5wCOAkxLfcR36ImxgmY8vqy8UekC96NqiBYeAp4vuIKuBZ14Q0JG0bTLqaIPniXvOcAYhJ0uPr43ay3ToIKUlB-8VjvkdpkdqQY8xH2KMhZFcKzvLncDoAt_v_xkfZACK3kPcWMP2Z35CNhA3yqgyqa_mJnoRZ3SUBhPKfOPRU1i4MB_RYsg8whg6m4016eO_uF9vUsXCjECCRSTOtdxw",
        "alt": "Residencia en Ladera Vista Verde",
        "title": "Residencia en Ladera Vista Verde",
        "description": "Integración precisa entre arquitectura escalonada y terreno natural.",
        "href": "../projects-portfolio/ProjectsPortfolio.html"
      },
      {
        "image": "https://lh3.googleusercontent.com/aida/ALJJyrDKcEJJkwaG0zjtgYTOORODTdDnjvukXKyintkQaKYm4NsXB4aQvOV8ckkORURujncE8Jvv0lYnsqWvar6RkNNOqTUIFmj_i4EGAJxmPG15sn2WiRVehbggickSNfwWwziC7kOhwqesKuo_QUje9dgTiX4EDTlnlW3yJsphJFaVHmlur8WJNmLH7I42_mmKvzKoYbAS35RqTJhuvHO9mtB3UlVuGUkMYLw8FEYugbaPOsX4JVUDBA2Ep1E5oB7vcmYmIw",
        "alt": "Centro Logístico y Corporativo Meridian",
        "title": "Centro Logístico y Corporativo Meridian",
        "description": "Unificación de levantamiento de naves, plataformas y polígono.",
        "href": "../project-detail/ProjectDetail.html"
      }
    ],
    "faqs": [
      {
        "question": "¿Qué ventaja tiene contratar ambos levantamientos juntos?",
        "answer": "Evita discrepancias entre la ubicación del edificio y los linderos del terreno, además de optimizar tiempos de visita en sitio."
      },
      {
        "question": "¿Los cortes muestran el perfil del terreno junto al edificio?",
        "answer": "Sí, al estar vinculados altimétricamente, los cortes reflejan con exactitud la relación entre pisos interiores y terreno natural."
      },
      {
        "question": "¿Sirve para proyectar una ampliación o segundo nivel?",
        "answer": "Sí, entrega la información completa necesaria para que el equipo de diseño proyecte sobre bases reales."
      },
      {
        "question": "¿En qué cobertura geográfica ofrecen este servicio?",
        "answer": "Contamos con base en Naucalpan, Estado de México, y cobertura en 14 estados del país."
      }
    ],
    "ctaEyebrow": "",
    "ctaHeading": "Solicita una cotización para tu proyecto",
    "ctaText": "Más de 200 proyectos entregados en 14 estados de México desde nuestra base en Naucalpan, Estado de México. Escríbenos a qc.topografia@gmail.com o contáctanos al +52 55 4942 4337."
  }
];

export function getServiceBySlug(slug: string): ServiceDetailData | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
