# Historias de Usuario — Topografía & Arquitectura QC

Documento de producto y experiencia de usuario para el sitio web de **Topografía & Arquitectura QC**. Organizado por épicas de negocio, con roles reales (desarrolladores comerciales, propietarios particulares, ingenieros/arquitectos y mesa técnica) y criterios de aceptación verificables.

---

## Épica 1: Descubrimiento y Conversión en Página Principal

### HU-01 · Diferenciación de alcance para Empresas y Particulares
- **Prioridad:** Alta
- **Como** desarrollador inmobiliario o propietario de un lote privado,  
  **quiero** identificar desde los primeros segundos si el estudio atiende proyectos de mi escala,  
  **para** saber si puedo cotizar tanto un parque industrial como una residencia unifamiliar sin perder tiempo.
- **Criterios de aceptación:**
  1. El héroe presenta claramente los servicios de topografía de precisión, LiDAR, diseño arquitectónico BIM y gestión de licencias.
  2. La sección de rutas de audiencia muestra dos carriles diferenciados: *Comercial e Infraestructura* y *Residencial y Lotes Privados*.
  3. Al hacer clic en *"Solicitar propuesta comercial"* o *"Solicitar cotización residencial"*, la página desplaza al formulario y preselecciona automáticamente el tipo de cliente correspondiente (`Empresa` o `Particular`).

### HU-02 · Recorrido guiado hacia la solicitud de cotización
- **Prioridad:** Alta
- **Como** visitante interesado en conocer la capacidad técnica antes de contactar,  
  **quiero** contar con señales visuales claras del avance de lectura y accesos directos a la cotización,  
  **para** decidir en qué momento solicitar presupuesto sin tener que buscar el formulario manualmente.
- **Criterios de aceptación:**
  1. La barra superior incluye una línea de progreso que avanza conforme el usuario se desplaza hacia la sección de cotización.
  2. El héroe muestra una señal de desplazamiento (*"Explora el proceso · Cotiza en 48 h"*) y botones principales con contraste alto.
  3. Al superar el héroe y mientras el formulario no sea visible, aparece un acceso flotante discreto (*"Cotiza tu proyecto en 48 h"*) que desaparece al llegar al formulario.
  4. Al activar un enlace hacia el formulario, éste muestra un pulso visual de enfoque y los pasos previos (`01`, `02`, `03`) se presentan en secuencia.

### HU-03 · Solicitud de cotización con respuesta en 48 horas
- **Prioridad:** Alta
- **Como** cliente potencial,  
  **quiero** enviar la ubicación de mi predio, superficie aproximada y disciplina requerida en un formulario breve,  
  **para** recibir un alcance técnico y presupuesto claro en un plazo máximo de 48 horas.
- **Criterios de aceptación:**
  1. El formulario permite elegir tipo de cliente (`Empresa` / `Particular`), servicio requerido, nombre o razón social, correo electrónico y ubicación/superficie.
  2. Al seleccionar una disciplina en la sección de servicios (*Topografía*, *Arquitectura*, *Control y Supervisión*), el selector del formulario se preconfigura con esa opción.
  3. Antes de enviar, el usuario visualiza el enlace directo al *Aviso de Privacidad* y *Términos y Condiciones*.
  4. Al enviar el formulario con datos válidos, se muestra una confirmación inmediata en pantalla sin recargar la página.

---

## Épica 2: Catálogo de Servicios y Fichas Técnicas

### HU-04 · Exploración estructurada de los 12 servicios especializados
- **Prioridad:** Alta
- **Como** ingeniero residente o coordinador de proyecto,  
  **quiero** navegar por las tres categorías principales (*Topografía y control geométrico*, *Infraestructura e ingeniería*, *Arquitectura y levantamientos*),  
  **para** ubicar rápidamente el servicio específico que requiere mi obra.
- **Criterios de aceptación:**
  1. El menú *Servicios* de la barra superior despliega las 3 categorías y los 12 servicios con acceso en un clic tanto en escritorio como en el menú móvil.
  2. La página de catálogo general agrupa todos los servicios con descripciones claras y enlaces a cada ficha individual.

### HU-05 · Consulta de alcance y entregables por servicio
- **Prioridad:** Media
- **Como** responsable de licitaciones o propietario particular,  
  **quiero** revisar el detalle técnico, metodología de campo/gabinete y entregables de un servicio específico (por ejemplo, *Deslinde y Rectificación*, *As-Built de Tubería PEAD* o *Planos Arquitectónicos*),  
  **para** validar que cumple con los requisitos normativos y municipales de mi proyecto.
- **Criterios de aceptación:**
  1. Cada una de las 12 páginas de servicio presenta objetivos, equipo utilizado, entregables en formatos estándar (`DWG`, `LAS`, `RVT`, `IFC`, `PDF`) y casos de aplicación.
  2. Todas las fichas mantienen la misma barra de navegación, pie de página y llamado directo a cotización.

---

## Épica 3: Portafolio de Obras y Visor Espacial 3D / BIM

### HU-06 · Validación mediante proyectos reales ejecutados
- **Prioridad:** Media
- **Como** cliente corporativo o inversionista,  
  **quiero** consultar casos reales con métricas de superficie, datum/coordenadas y resultados obtenidos,  
  **para** evaluar la experiencia del estudio en proyectos similares al mío.
- **Criterios de aceptación:**
  1. La página principal destaca proyectos representativos (como *Centro Logístico y Corporativo Meridian* y *Residencia en Ladera Vista Verde*) con coordenadas, escala y resumen de entrega.
  2. El portafolio completo permite explorar proyectos por categoría y acceder al detalle técnico de cada obra.

### HU-07 · Inspección interactiva en el Visor 3D y BIM
- **Prioridad:** Media
- **Como** arquitecto o ingeniero estructural,  
  **quiero** abrir un visor espacial 3D para explorar nubes de puntos LiDAR y modelos BIM integrados,  
  **para** comprobar la calidad y precisión geométrica de los entregables digitales del estudio.
- **Criterios de aceptación:**
  1. El acceso al *Visor 3D* está disponible desde la sección de disciplinas de la página principal, el menú desplegable de servicios y el pie de página.
  2. La pantalla del visor permite alternar vistas/capas espaciales y muestra tolerancias y densidades de escaneo (`±2 mm`, `300 pts/m²`).

---

## Épica 4: Confianza, Conocimiento Técnico y Contacto

### HU-08 · Consulta de guías y artículos técnicos
- **Prioridad:** Baja
- **Como** propietario que va a construir por primera vez,  
  **quiero** leer artículos claros sobre qué es un levantamiento topográfico, qué contiene un plano y por qué hacer estudios preliminares,  
  **para** tomar decisiones informadas antes de contratar.
- **Criterios de aceptación:**
  1. La página principal previsualiza los 3 artículos recientes con fecha, categoría y enlace directo al detalle.
  2. La sección de blog y el detalle de artículo conservan la navegación principal y enlazan a cotización.

### HU-09 · Contacto directo con la mesa técnica
- **Prioridad:** Alta
- **Como** usuario con una urgencia de despliegue en campo,  
  **quiero** encontrar de inmediato el teléfono, correo electrónico, WhatsApp y dirección del estudio,  
  **para** comunicarme por el canal que prefiera.
- **Criterios de aceptación:**
  1. La sección de contacto muestra dirección física, horario de atención, teléfono (`tel:`), correo (`mailto:`), enlace directo a WhatsApp y coordenadas de sede.
  2. Los enlaces de teléfono, correo y WhatsApp son clicables en móvil y escritorio.

---

## Épica 5: Cumplimiento Legal, Privacidad y Accesibilidad

### HU-10 · Transparencia en privacidad, términos y uso de cookies
- **Prioridad:** Alta
- **Como** usuario que comparte datos de su predio o empresa,  
  **quiero** saber qué datos se recopilan, cómo se protegen y qué cookies utiliza el sitio,  
  **para** navegar y enviar mi solicitud con respaldo legal.
- **Criterios de aceptación:**
  1. El aviso de cookies informa que solo se utilizan cookies técnicas esenciales sin rastreadores publicitarios y guarda la elección en el navegador.
  2. Existen páginas dedicadas para *Aviso de Privacidad* y *Términos y Condiciones* accesibles desde el formulario, el banner de cookies y el pie de página.

### HU-11 · Experiencia responsiva y respeto a movimiento reducido
- **Prioridad:** Alta
- **Como** usuario que navega desde teléfono móvil o con preferencia de movimiento reducido activada,  
  **quiero** que el contenido se adapte sin desbordamientos y sin animaciones forzadas,  
  **para** leer y cotizar cómodamente desde cualquier dispositivo.
- **Criterios de aceptación:**
  1. Todas las páginas se adaptan a móvil (`390 px`), tableta y escritorio (`1280 px`) sin desbordamiento horizontal ni textos cortados.
  2. Cuando `prefers-reduced-motion: reduce` está activo, las animaciones de entrada, trazado SVG y destellos se desactivan manteniendo todo el contenido visible.

---

## Priorización de Backlog y Matriz de Trazabilidad

| Sprint | Historias | Objetivo del Incremento | Pantallas / Artefactos | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **Sprint 1** | `HU-01`, `HU-02`, `HU-03`, `HU-10`, `HU-11` | Conversión principal en landing, rutas Empresa/Particular, barra de progreso, acceso flotante a cotización, cookies esenciales y responsividad. | Página de Inicio Editorial, Aviso de Privacidad, Términos y Condiciones | Implementado y verificado |
| **Sprint 2** | `HU-04`, `HU-05`, `HU-06` | Propagación de señales de conversión (progreso de lectura, acceso flotante a cotización en 48 h, destello en CTA y revelación al scroll) a catálogo, 12 fichas de servicio y portafolio. | Servicios y Capacidades, 12 Fichas de Servicio, Portafolio de Proyectos | Implementado y verificado |
| **Sprint 3** | `HU-07`, `HU-08`, `HU-09` | Explorador 3D de tipologías arquitectónicas desde levantamientos, artículos técnicos del Blog, detalle de proyecto y página Nosotros con señales de conversión. | Explorador Espacial 3D, Blog Técnico, Detalle de Artículo, Detalle de Proyecto, Nosotros | Implementado y verificado |
