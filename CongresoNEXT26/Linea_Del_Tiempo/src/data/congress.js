// Fuentes: tarjetas de información y evidencias fotográficas almacenadas en CongresoNEXT26,
// además del programa oficial "Programa de Actividades Congreso NEXT UTXJ 2026.pdf".
// Los apuntes son una síntesis elaborada para esta memoria digital; no transcriben literalmente
// las intervenciones de los ponentes ni documentan demostraciones no verificables.

export const asset = (path) => {
  const embedded = typeof globalThis !== 'undefined' ? globalThis.__NEXT26_ASSETS__?.[path] : null;
  return embedded || `${import.meta.env.BASE_URL}${path}`;
};

export const student = {
  university: 'Universidad Tecnológica de Xicotepec de Juárez (UTXJ)',
  program: 'Ingeniería en Tecnologías de la Información e Innovación Digital',
  name: 'Yazmin Ariana Esquivel Marquez',
  enrollment: '240235',
  group: '7A-IDGDS',
  semester: 'Séptimo cuatrimestre',
  subject: 'Optativa I. Bases de Datos en la Nube',
  teacher: 'M.T.I. Marco A. Ramírez Hernández',
  event: 'Congreso NEXT26',
  year: '2026',
};

export const days = [
  {
    id: 'lunes',
    label: 'Lunes',
    date: '23 de noviembre de 2026',
    short: '23 NOV',
    status: 'participation',
    note: 'Jornada de conferencias virtuales.',
  },
  {
    id: 'martes',
    label: 'Martes',
    date: '24 de noviembre de 2026',
    short: '24 NOV',
    status: 'no-assignment',
    note: 'Sin actividades asignadas: no fui seleccionada para asistir este día.',
  },
  {
    id: 'miercoles',
    label: 'Miércoles',
    date: '25 de noviembre de 2026',
    short: '25 NOV',
    status: 'participation',
    note: 'Jornada presencial en el Centro Cultural Xicotepec.',
  },
  {
    id: 'jueves',
    label: 'Jueves',
    date: '26 de noviembre de 2026',
    short: '26 NOV',
    status: 'participation',
    note: 'Conferencia magistral y taller presencial en laboratorio.',
  },
  {
    id: 'viernes',
    label: 'Viernes',
    date: '27 de noviembre de 2026',
    short: '27 NOV',
    status: 'participation',
    note: 'Jornada de conferencias magistrales en Cancha Techada.',
  },
];

const mk = (data) => ({
  status: 'attended',
  speaker: { name: 'Información no disponible en la evidencia', degree: '', role: 'Ponente' },
  evidence: [],
  tags: [],
  ...data,
});

export const activities = [
  // ------------------------------- LUNES ---------------------------------
  mk({
    id: 'lun-01',
    day: 'lunes',
    time: '09:00 – 10:00',
    title: 'De las Palabras a la Inteligencia Artificial: PLN en Español',
    type: 'conference',
    modality: 'Conferencia virtual',
    location: 'Sesión virtual del congreso',
    speaker: { name: 'Dr. Víctor Giovanni Morales Trujillo', degree: 'Dr.', role: 'Ponente' },
    programCard: asset('images/programa/lunes-01.png'),
    summary:
      'Introducción al procesamiento de lenguaje natural en español a partir de la gran cantidad de texto que se genera en publicaciones, comentarios, reseñas, noticias y mensajes.',
    notes: {
      theme: 'Procesamiento de lenguaje natural (PLN) aplicado al español.',
      paragraphs: [
        'La conferencia situó el PLN dentro de un contexto de información textual masiva: millones de personas producen diariamente publicaciones, comentarios, reseñas, noticias, mensajes y documentos. El reto central es cómo convertir ese texto en información útil para análisis, búsqueda, resumen o generación de respuestas.',
        'En español, el tratamiento del lenguaje exige considerar la variación dialectal, la ambigüedad, las contracciones y la riqueza morfológica. Antes de aplicar un modelo, el texto suele normalizarse, dividirse en unidades o tokens y representarse de forma numérica para que un algoritmo pueda encontrar patrones. La calidad de esas etapas previas influye directamente en los resultados.',
        'También conviene distinguir entre comprender un texto y generarlo. Un sistema puede clasificar opiniones, extraer entidades o responder preguntas, pero su desempeño depende de los datos con los que se construyó y de una evaluación adecuada. Por eso la revisión humana y la medición de errores siguen siendo parte del trabajo, aun cuando se utilicen modelos de lenguaje avanzados.',
      ],
      concepts: [
        { term: 'Tokenización', text: 'División del texto en unidades mínimas (palabras, subpalabras o caracteres) para su procesamiento.' },
        { term: 'Corpus', text: 'Conjunto de textos que sirve como base para entrenar o evaluar un modelo de lenguaje.' },
        { term: 'Representación vectorial', text: 'Conversión de palabras o fragmentos en vectores numéricos que capturan relaciones semánticas.' },
        { term: 'Evaluación', text: 'Medición sistemática de precisión, cobertura y errores antes de usar un modelo en un caso real.' },
      ],
      applications:
        'El PLN permite construir buscadores internos, analizar reseñas de clientes, resumir documentos, detectar temas recurrentes y dar soporte mediante asistentes conversacionales. En una organización, estas capacidades ahorran tiempo de lectura y ayudan a encontrar información en grandes repositorios de texto.',
      career:
        'Como estudiante de tecnologías de la información, esta temática conecta directamente con el almacenamiento y consulta de datos: un sistema de PLN necesita bases de datos, canalizaciones de ingesta y consultas eficientes para trabajar con texto real.',
      reflection:
        'Me llamó la atención que la inteligencia artificial empiece con algo tan cotidiano como las palabras. Ver el texto como un dato que puede limpiarse, organizarse y analizarse me ayudó a comprender mejor la relación entre mis materias de bases de datos y los modelos de lenguaje.',
    },
    evidence: [
      {
        src: asset('images/evidencias/lunes/evidencia-lunes-01.png'),
        alt: 'Diapositiva sobre información textual en la era digital y estadísticas de uso de Internet y redes sociales',
        caption: 'Diapositiva de la conferencia: información textual en la era digital (DIGITAL 2025).',
      },
    ],
    tags: ['PLN', 'Español', 'Datos textuales'],
  }),
  mk({
    id: 'lun-02',
    day: 'lunes',
    time: '10:00 – 11:00',
    title: 'Innovación digital con Inteligencia Artificial responsable e inclusiva: sesgos algorítmicos, transparencia y representación equitativa',
    type: 'conference',
    modality: 'Conferencia virtual',
    location: 'Sesión virtual del congreso',
    speaker: { name: 'Dra. Yenny Villuendas-Rey', degree: 'Dra.', role: 'Ponente' },
    programCard: asset('images/programa/lunes-02.png'),
    summary:
      'Reflexión sobre el uso de la IA en decisiones de alto impacto y la necesidad de evaluar sesgos, transparencia y representación equitativa.',
    notes: {
      theme: 'Inteligencia artificial responsable, sesgos algorítmicos e inclusión.',
      paragraphs: [
        'La evidencia de la sesión muestra ámbitos donde la IA ya participa en decisiones de alto impacto: salud, servicios públicos, educación, seguridad y empleo. Cuando un sistema influye en el acceso a oportunidades o derechos, el rigor de evaluación y supervisión debe ser mayor que en una aplicación recreativa.',
        'Un sesgo algorítmico puede aparecer cuando los datos de entrenamiento representan de forma desproporcionada a ciertos grupos o cuando la variable objetivo refleja desigualdades previas. El resultado no es neutral solo por ser automático: la automatización puede ampliar capacidades, pero también amplificar consecuencias.',
        'La transparencia implica poder explicar para qué se usa un sistema, con qué datos se construyó y qué límites tiene. La representación equitativa requiere revisar quién está presente en los datos y quién podría verse afectado. Estas revisiones deberían formar parte del diseño y no realizarse al final del proyecto.',
      ],
      concepts: [
        { term: 'Sesgo algorítmico', text: 'Desviación sistemática en los resultados de un modelo, originada en datos, variables o decisiones de diseño.' },
        { term: 'Transparencia', text: 'Capacidad de documentar y explicar el propósito, los datos, el funcionamiento y las limitaciones de un sistema.' },
        { term: 'Representación equitativa', text: 'Presencia equilibrada de los grupos afectados en los datos y en las pruebas del modelo.' },
        { term: 'Supervisión humana', text: 'Revisión periódica de las decisiones automatizadas para detectar errores o impactos no previstos.' },
      ],
      applications:
        'Estos principios se aplican al filtrar currículums, priorizar atención médica, otorgar apoyos públicos o diseñar tutorías automáticas. En cada caso, conviene medir resultados por grupo, documentar criterios y mantener una vía de revisión humana.',
      career:
        'Mi formación en bases de datos en la nube también implica cuidar la calidad y procedencia de los datos. Esta conferencia me recuerda que una consulta o un modelo solo serán confiables si se cuestiona qué información contiene y a quién representa.',
      reflection:
        'Esta temática me permitió reflexionar sobre la responsabilidad que acompaña a las decisiones tecnológicas. Como futura ingeniera, quiero que mis soluciones sean funcionales, pero también explicables y respetuosas con las personas.',
    },
    evidence: [
      {
        src: asset('images/evidencias/lunes/evidencia-lunes-02.png'),
        alt: 'Diapositiva sobre la participación de la inteligencia artificial en decisiones de alto impacto en salud, educación, empleo y seguridad',
        caption: 'Diapositiva sobre IA en decisiones de alto impacto y necesidad de supervisión.',
      },
    ],
    tags: ['IA responsable', 'Sesgos', 'Inclusión'],
  }),
  mk({
    id: 'lun-03',
    day: 'lunes',
    time: '11:00 – 12:00',
    title: 'No se acabó el futuro: cómo trabajar con IA, LLMs y agentes sin quedarte atrás',
    type: 'conference',
    modality: 'Conferencia virtual',
    location: 'Sesión virtual del congreso',
    speaker: { name: 'Mtra. Erika Vilches', degree: 'Mtra.', role: 'Ponente', affiliation: 'Microsoft' },
    programCard: asset('images/programa/lunes-03.png'),
    summary:
      'Panorama práctico sobre el trabajo con modelos de lenguaje y agentes de IA en entornos profesionales en cambio constante.',
    notes: {
      theme: 'Modelos de lenguaje y agentes de IA como herramientas de trabajo.',
      paragraphs: [
        'La conferencia plantea que la inteligencia artificial ya no es un tema exclusivo de laboratorios: forma parte de flujos de trabajo cotidianos. Los modelos de lenguaje ayudan a redactar, resumir, programar y explorar ideas, siempre que se les dé una instrucción clara y se verifiquen sus resultados.',
        'Un agente de IA combina un modelo con herramientas, memoria y decisiones simples sobre qué paso dar después. A diferencia de una respuesta aislada, un agente puede encadenar acciones: buscar información, procesarla y preparar una salida. Esa capacidad aumenta la utilidad, pero también la necesidad de definir límites y puntos de control.',
        'Mantenerse al día no significa adoptar cada herramienta nueva sin criterio. Implica entender qué problema resuelve, qué datos consume, qué errores puede cometer y cómo se integra con los procesos existentes. El aprendizaje continuo y la práctica son tan importantes como la herramienta misma.',
      ],
      concepts: [
        { term: 'LLM', text: 'Modelo de lenguaje de gran escala capaz de generar y comprender texto a partir de patrones aprendidos.' },
        { term: 'Agente de IA', text: 'Sistema que usa un modelo para planear pasos y utilizar herramientas con un objetivo determinado.' },
        { term: 'Ingeniería de instrucciones', text: 'Diseño de consignas claras, contextualizadas y verificables para obtener mejores resultados.' },
        { term: 'Verificación humana', text: 'Contraste de las salidas del modelo con fuentes y criterios propios antes de aceptarlas.' },
      ],
      applications:
        'Los agentes pueden apoyar la documentación técnica, la revisión de consultas SQL, la preparación de reportes y la automatización de tareas repetitivas. La clave está en empezar con procesos pequeños, medir el beneficio y ampliar solo cuando la salida sea confiable.',
      career:
        'Para mi carrera, representa una oportunidad para usar la IA como apoyo sin delegar el análisis. En bases de datos, por ejemplo, puedo emplearla para entender esquemas o sugerir consultas, pero la validación final debe ser propia.',
      reflection:
        'Me gustó que el título invitara a no quedarse atrás sin caer en la idea de que la IA lo reemplaza todo. Comprendo que aprender a formular buenas preguntas y a revisar respuestas es una habilidad profesional que vale la pena desarrollar.',
    },
    evidence: [
      {
        src: asset('images/evidencias/lunes/evidencia-lunes-03.png'),
        alt: 'Captura de la sesión virtual en Workplace con la lista de participantes y la conferencia en curso',
        caption: 'Captura de la sesión virtual correspondiente a las 11:00 a. m.',
      },
    ],
    tags: ['LLMs', 'Agentes', 'Productividad'],
  }),
  mk({
    id: 'lun-04',
    day: 'lunes',
    time: '13:00 – 14:00',
    title: 'Hackeando mentes: la ingeniería social y su impacto en México',
    type: 'conference',
    modality: 'Conferencia virtual',
    location: 'Sesión virtual del congreso',
    speaker: { name: 'MGTI. Ricardo Luis Ignacio Sánchez', degree: 'MGTI.', role: 'Ponente' },
    programCard: asset('images/programa/lunes-04.png'),
    summary:
      'Análisis de la ingeniería social como vector de ataque y de su impacto en usuarios y organizaciones en México.',
    notes: {
      theme: 'Ingeniería social y seguridad del factor humano.',
      paragraphs: [
        'La ingeniería social no ataca principalmente un servidor, sino la confianza de las personas. Un mensaje urgente, una identidad falsa o una solicitud que parece legítima pueden llevar a revelar credenciales, abrir archivos o autorizar operaciones. El componente técnico existe, pero el engaño es el centro del ataque.',
        'Entre las formas más comunes están el phishing, los mensajes dirigidos a una persona o equipo, las llamadas con pretextos y el uso de información pública para construir un perfil creíble. La prevención combina tecnología —verificación de dos factores, filtros y control de accesos— con educación digital y procedimientos claros para reportar incidentes.',
        'El impacto en México se vincula con la transformación digital de servicios, bancos, comercios y trámites. A medida que más actividades pasan a canales digitales, también aumenta la superficie de engaño. Por eso la seguridad debe enseñarse como una práctica cotidiana y no solo como un tema de especialistas.',
      ],
      concepts: [
        { term: 'Phishing', text: 'Mensaje fraudulento que suplant a una organización para obtener datos o inducir una acción.' },
        { term: 'Spear phishing', text: 'Ataque dirigido a una persona o grupo, elaborado con información específica sobre la víctima.' },
        { term: 'Autenticación multifactor', text: 'Verificación adicional além de la contraseña para reducir el riesgo de accesos no autorizados.' },
        { term: 'Cultura de seguridad', text: 'Hábitos compartidos de prevención, reporte y respuesta ante señales de riesgo digital.' },
      ],
      applications:
        'En la vida real, estos conocimientos ayudan a revisar remitentes, evitar enlaces sospechosos, proteger credenciales y diseñar campañas de concientización en escuelas o empresas. También orientan la configuración de accesos y la respuesta ante incidentes.',
      career:
        'La ciberseguridad complementa mi interés por las bases de datos: proteger la información implica controlar quién la consulta, cómo se autentica y qué acciones se registran. Esta conferencia conectó ambos temas para mí.',
      reflection:
        'Reconocí que el eslabón más vulnerable puede ser una decisión apresurada frente a una pantalla. Me propongo revisar con más calma los mensajes que piden datos urgentes y compartir estas precauciones con mis compañeros.',
    },
    evidence: [
      {
        src: asset('images/evidencias/lunes/evidencia-lunes-04.png'),
        alt: 'Captura de la conferencia virtual sobre ingeniería social y su impacto en México',
        caption: 'Captura de la sesión con el título de la conferencia y los participantes.',
      },
    ],
    tags: ['Ciberseguridad', 'Ingeniería social', 'Phishing'],
  }),
  mk({
    id: 'lun-05',
    day: 'lunes',
    time: '14:00 – 15:00',
    title: 'Ask Me Anything: pregunta lo que quieras a un ex-Googler y emprendedor en IA responsable',
    type: 'conference',
    modality: 'Conferencia virtual',
    location: 'Sesión virtual del congreso',
    speaker: { name: 'Dr. Héctor Manuel Pérez Urbina', degree: 'Dr.', role: 'Ponente' },
    programCard: asset('images/programa/lunes-05.png'),
    summary:
      'Sesión de preguntas abiertas sobre trayectoria profesional, desarrollo de software, emprendimiento e inteligencia artificial responsable.',
    notes: {
      theme: 'Trayectoria profesional, IA responsable y aprendizaje continuo.',
      paragraphs: [
        'El formato de preguntas abiertas permitió relacionar la experiencia profesional con las inquietudes de estudiantes de desarrollo y gestión de software. Las preguntas visibles en la evidencia giraban en torno al consejo que se daría a uno mismo años atrás, el papel de la IA en el trabajo del programador y qué diferencia a un profesional en un contexto donde el conocimiento se democratiza.',
        'Una idea central es que aprender a dirigir una IA no sustituye comprender los fundamentos. Saber programar, modelar datos y analizar problemas sigue siendo importante para reconocer cuando una respuesta es incorrecta o inapropiada. La herramienta amplía capacidades, pero el criterio sigue siendo humano.',
        'La inteligencia artificial responsable aparece como una decisión de diseño: qué datos se usan, qué impacto se espera y cómo se comunica el funcionamiento del sistema. El emprendimiento, por su parte, exige combinar visión tecnológica con atención a las necesidades reales de las personas.',
      ],
      concepts: [
        { term: 'IA responsable', text: 'Diseño y uso de sistemas de IA con atención a impacto social, privacidad, transparencia y equidad.' },
        { term: 'Pensamiento crítico', text: 'Capacidad de evaluar una respuesta tecnológica en lugar de aceptarla por parecer automática.' },
        { term: 'Aprendizaje continuo', text: 'Actualización deliberada de conocimientos ante cambios rápidos de herramientas y métodos.' },
        { term: 'Mentoría', text: 'Transmisión de experiencia para ayudar a otras personas a tomar decisiones de carrera.' },
      ],
      applications:
        'En proyectos reales, este enfoque ayuda a decidir cuándo incorporar IA, cómo documentar su uso y qué revisiones aplicar antes de publicar una funcionalidad. También sirve para planear una carrera combinando formación técnica, comunicación y ética.',
      career:
        'Esta sesión me ayudó a pensar mi perfil profesional más allá de una lista de herramientas. Me interesa desarrollar habilidades técnicas y, al mismo tiempo, criterio para elegir cuándo y cómo usar la IA.',
      reflection:
        'Aprecié que las preguntas fueran honestas sobre dudas y errores. Me recordó que crecer profesionalmente también consiste en reconocer lo que aún no sé y buscar perspectivas distintas.',
    },
    evidence: [
      {
        src: asset('images/evidencias/lunes/evidencia-lunes-05.png'),
        alt: 'Captura de la sesión Ask Me Anything con el nombre del ponente y preguntas del chat',
        caption: 'Captura del chat y de la presentación de la sesión de preguntas abiertas.',
      },
    ],
    tags: ['Trayectoria', 'IA responsable', 'Mentoría'],
  }),
  mk({
    id: 'lun-06',
    day: 'lunes',
    time: '15:00 – 16:00',
    title: 'IA en entornos de desarrollo reales',
    type: 'conference',
    modality: 'Conferencia virtual',
    location: 'Sesión virtual del congreso',
    speaker: { name: 'Ing. Irving Jahir Ramírez Flores', degree: 'Ing.', role: 'Ponente' },
    programCard: asset('images/programa/lunes-06.png'),
    summary:
      'Uso de asistentes de IA dentro de flujos de desarrollo de software, con atención a la revisión de código y a la integración en equipos.',
    notes: {
      theme: 'Asistentes de IA aplicados al ciclo de desarrollo de software.',
      paragraphs: [
        'En un entorno real de desarrollo, la IA aparece en tareas como completar código, explicar fragmentos, generar pruebas o revisar posibles errores. Su valor depende del contexto que se le proporcione: un repositorio documentado y una instrucción precisa producen mejores resultados que una solicitud aislada.',
        'La conferencia invita a pensar la IA como apoyo al equipo y no como reemplazo de la revisión. El código sugerido debe analizarse, probarse y ajustarse a los estándares del proyecto. También hay que considerar la privacidad del código y de los datos que se comparten con una herramienta externa.',
        'La integración con pipelines de integración y entrega continuos permite que la revisión automatizada sea una capa más de control. Aun así, las decisiones de arquitectura, seguridad y negocio siguen requiriendo criterio humano y comunicación entre las personas del equipo.',
      ],
      concepts: [
        { term: 'Asistente de código', text: 'Herramienta que sugiere, completa o explica código dentro del entorno de desarrollo.' },
        { term: 'Revisión de código', text: 'Análisis colaborativo de cambios para detectar defectos y mantener calidad.' },
        { term: 'CI/CD', text: 'Integración y entrega continuas: automatización de pruebas, construcción y despliegue.' },
        { term: 'Privacidad del código', text: 'Control sobre qué fragmentos de código o datos se envían a servicios externos.' },
      ],
      applications:
        'Puede aplicarse para acelerar la comprensión de un proyecto heredado, crear pruebas iniciales, documentar funciones y detectar patrones repetitivos. Siempre con revisión posterior y sin exponer información sensible.',
      career:
        'Me interesa llevar esta mirada a mis proyectos: usar la IA para ganar tiempo en tareas repetitivas, pero fortalecer mi capacidad de programar y depurar por mi cuenta. Es una habilidad que complementa mis estudios de bases de datos y desarrollo.',
      reflection:
        'Entendí que la rapidez no basta si no hay calidad. La conferencia me dejó una idea clara: la IA puede proponer, pero la ingeniera responsable de validar y comprender el resultado soy yo.',
    },
    evidence: [
      {
        src: asset('images/evidencias/lunes/evidencia-lunes-06.png'),
        alt: 'Captura de la conferencia IA en entornos de desarrollo reales con el nombre del ponente',
        caption: 'Captura de la sesión y del chat de participantes.',
      },
    ],
    tags: ['Desarrollo', 'Copilotos', 'Calidad de código'],
  }),
  mk({
    id: 'lun-07',
    day: 'lunes',
    time: '16:00 – 17:00',
    title: 'Multimodal Architecture for Mobile Robot Navigation Combining Natural Language Commands and Learning from Demonstration',
    type: 'conference',
    modality: 'Conferencia virtual',
    location: 'Sesión virtual del congreso',
    speaker: { name: 'Mtro. Alexander Agudelo Cárdenas', degree: 'Mtro.', role: 'Ponente' },
    programCard: asset('images/programa/lunes-07.png'),
    summary:
      'Arquitectura multimodal para la navegación de robots móviles que combina comandos en lenguaje natural y aprendizaje por demostración.',
    notes: {
      theme: 'Robótica móvil, lenguaje natural y aprendizaje por demostración.',
      paragraphs: [
        'La propuesta describe cómo un robot puede recibir instrucciones en lenguaje natural y combinarlas con otras señales, como imágenes o datos de sensores, para navegar. La multimodalidad consiste precisamente en integrar distintas formas de información en una sola decisión.',
        'El aprendizaje por demostración permite que el sistema adquiera conductas a partir de ejemplos proporcionados por una persona. En lugar de programar cada movimiento, se muestran trayectorias o acciones y el modelo aprende patrones que después puede generalizar. Esto resulta útil en tareas donde es más fácil demostrar que describir reglas exhaustivas.',
        'La navegación requiere también ubicación, mapeo y evitación de obstáculos. La investigación en esta área muestra cómo la inteligencia artificial se traslada del análisis de datos a sistemas que perciben y actúan en el mundo físico. Los desafíos incluyen seguridad, errores de percepción y la interpretación correcta de órdenes ambiguas.',
      ],
      concepts: [
        { term: 'Arquitectura multimodal', text: 'Sistema que integra texto, imagen y datos de sensores para tomar decisiones.' },
        { term: 'Learning from Demonstration', text: 'Aprendizaje a partir de ejemplos de ejecución proporcionados por un experto.' },
        { term: 'Mapeo y localización', text: 'Construcción de un mapa del entorno y determinación de la posición del robot en él.' },
        { term: 'Control reactivo', text: 'Ajustes de movimiento en tiempo real para evitar obstáculos y cumplir la instrucción.' },
      ],
      applications:
        'Este tipo de arquitecturas puede aplicarse como asistentes en almacenes, recorridos guiados, inspección industrial o robots de servicio. La posibilidad de dar instrucciones en lenguaje natural reduce la barrera técnica para quienes operan el sistema.',
      career:
        'Aunque mi carrera está más enfocada en datos y software, esta conferencia amplió mi visión sobre dónde se integra la inteligencia artificial. Un robot que navega también genera, consulta y interpreta datos, por lo que la infraestructura de información sigue siendo relevante.',
      reflection:
        'Fue una de las charlas más visuales para mí. Me hizo pensar que la innovación no solo ocurre en aplicaciones de texto, sino también en sistemas que interactúan con espacios reales y requieren precisión y seguridad.',
    },
    evidence: [
      {
        src: asset('images/evidencias/lunes/evidencia-lunes-07.png'),
        alt: 'Captura de la conferencia sobre arquitectura multimodal para navegación de robots móviles',
        caption: 'Captura de la sesión con el título de la ponencia y participantes.',
      },
    ],
    tags: ['Robótica', 'Multimodalidad', 'Lenguaje natural'],
  }),
  mk({
    id: 'lun-08',
    day: 'lunes',
    time: '17:00 – 18:00',
    title: 'Análisis de datos para la toma de decisiones estratégicas',
    type: 'conference',
    modality: 'Conferencia virtual',
    location: 'Sesión virtual del congreso',
    speaker: { name: 'Dra. Lesly Katherin Herrera Riveros', degree: 'Dra.', role: 'Ponente' },
    programCard: asset('images/programa/lunes-08.png'),
    summary:
      'Cómo transformar datos en información útil para decisiones estratégicas en organizaciones.',
    notes: {
      theme: 'Análisis de datos e inteligencia de negocios para decisiones estratégicas.',
      paragraphs: [
        'La conferencia abordó el recorrido que va de los datos crudos a una decisión: recolección, limpieza, integración, análisis y comunicación de resultados. Sin esa cadena, los indicadores pueden ser engañosos o simplemente no responder la pregunta que la organización necesita responder.',
        'Un indicador útil debe estar alineado con un objetivo concreto. No basta con mostrar cifras; hay que definir qué se mide, con qué periodicidad y qué acción se tomará cuando el valor cambie. La visualización ayuda a detectar tendencias, pero también puede ocultar detalles si se elige mal el tipo de gráfico.',
        'En decisiones estratégicas, el análisis combina datos cuantitativos con contexto. Por eso es importante documentar supuestos, explicar limitaciones y contrastar los resultados con la experiencia del equipo. La analítica no decide por la organización: reduce la incertidumbre para que las personas decidan mejor.',
      ],
      concepts: [
        { term: 'Inteligencia de negocios', text: 'Conjunto de procesos y herramientas para convertir datos en información para gestión.' },
        { term: 'KPI', text: 'Indicador clave de desempeño que mide el avance hacia un objetivo.' },
        { term: 'ETL', text: 'Extracción, transformación y carga de datos desde fuentes originales hacia un almacén analítico.' },
        { term: 'Visualización', text: 'Representación gráfica de datos para comunicar patrones y tendencias.' },
      ],
      applications:
        'El análisis de datos se usa para priorizar recursos, evaluar campañas, controlar inventarios, medir desempeño académico o detectar oportunidades de mejora en procesos. En todos los casos, la pregunta de negocio debe ir antes que la gráfica.',
      career:
        'Esta ponencia conecta fuertemente con mi asignatura de Bases de Datos en la Nube: entender cómo se modela, consulta y prepara la información es el primer paso para cualquier análisis serio.',
      reflection:
        'Me quedé con la idea de que un dato sin contexto no es una decisión. Me interesa seguir aprendiendo a construir consultas y paneles que realmente ayuden a responder preguntas concretas.',
    },
    evidence: [
      {
        src: asset('images/evidencias/lunes/evidencia-lunes-08.png'),
        alt: 'Captura de la conferencia Análisis de datos para la toma de decisiones estratégicas',
        caption: 'Captura de la sesión con el nombre de la ponente y el título de la conferencia.',
      },
    ],
    tags: ['Analítica', 'Bases de datos', 'Toma de decisiones'],
  }),

  // ------------------------------ MIÉRCOLES ------------------------------
  mk({
    id: 'mie-01',
    day: 'miercoles',
    time: '09:00 – 09:50',
    title: 'Análisis de la marcha humana basado en inteligencia artificial y ambientes virtuales',
    type: 'conference',
    modality: 'Conferencia presencial',
    location: 'Centro Cultural Xicotepec',
    speaker: { name: 'Dr. Juan Carlos González Islas', degree: 'Dr.', role: 'Ponente' },
    programCard: asset('images/programa/miercoles-01.png'),
    summary:
      'Estudio de patrones de marcha mediante inteligencia artificial y entornos virtuales, con aplicación en análisis clínico y de movimiento.',
    notes: {
      theme: 'Análisis de movimiento humano con IA y ambientes virtuales.',
      paragraphs: [
        'La marcha humana contiene información sobre equilibrio, fuerza, coordinación y posibles alteraciones. Analizarla de forma manual requiere observación especializada; por eso resulta atractivo usar sensores, visión por computadora y modelos que detecten patrones de forma sistemática.',
        'La evidencia de la sesión muestra ejemplos de reconocimiento de marcha y del uso de ejes y sensadores para capturar movimiento. Los datos pueden provenir de cámaras, plataformas de presión o dispositivos inerciales. Después de extraer características —ritmo, longitud del paso, simetría— un modelo puede clasificar patrones o compararlos con referencias.',
        'Los ambientes virtuales añaden la posibilidad de presentar estímulos controlados y repetibles mientras se registra la respuesta de la persona. Esto permite estudiar el movimiento en condiciones estandarizadas. La combinación de IA y realidad virtual abre líneas de trabajo en rehabilitación, evaluación funcional y servicios de salud.',
      ],
      concepts: [
        { term: 'Visión por computadora', text: 'Análisis automático de imágenes o video para detectar movimiento y postura.' },
        { term: 'Sensores inerciales', text: 'Dispositivos que miden aceleración y rotación para registrar el movimiento corporal.' },
        { term: 'Extracción de características', text: 'Cálculo de variables representativas a partir de datos crudos de movimiento.' },
        { term: 'Ambiente virtual', text: 'Escenario digital controlado para presentar estímulos y observar respuestas.' },
      ],
      applications:
        'Esta línea de trabajo puede ayudar en la detección temprana de alteraciones de la marcha, el seguimiento de rehabilitación y el diseño de intervenciones personalizadas. También tiene usos en análisis deportivo y ergonomía.',
      career:
        'Me mostró que el análisis de datos no siempre ocurre en una hoja de cálculo: también puede trabajarse con señales de movimiento. Como estudiante de bases de datos, veo la necesidad de almacenar series temporales y metadatos clínicos de forma organizada.',
      reflection:
        'Me sorprendió que una actividad tan cotidiana como caminar pueda convertirse en información valiosa. Reflexiono sobre el potencial de la tecnología para apoyar la salud cuando se usa con rigor y respeto a la privacidad.',
    },
    evidence: [
      {
        src: asset('images/conferencias/miercoles-01.jpeg'),
        alt: 'Diapositiva sobre reconocimiento de marcha atáxica y ejes de movimiento durante la conferencia',
        caption: 'Diapositiva de la conferencia sobre análisis de la marcha y sensores de movimiento.',
      },
    ],
    tags: ['IA', 'Visión', 'Salud'],
  }),
  mk({
    id: 'mie-02',
    day: 'miercoles',
    time: '09:50 – 10:40',
    title: 'Estado actual de la Inteligencia Artificial',
    type: 'conference',
    modality: 'Conferencia presencial',
    location: 'Centro Cultural Xicotepec',
    speaker: { name: 'Dr. Félix Agustín Castro Espinoza', degree: 'Dr.', role: 'Ponente' },
    programCard: asset('images/programa/miercoles-02.png'),
    summary:
      'Panorama general del desarrollo de la inteligencia artificial, sus capacidades actuales y sus desafíos.',
    notes: {
      theme: 'Panorama actual de la inteligencia artificial y sus implicaciones.',
      paragraphs: [
        'La conferencia ofrece una visión de conjunto sobre cómo ha evolucionado la inteligencia artificial hasta convertirse en una tecnología presente en productos y servicios cotidianos. El avance se explica en gran medida por la disponibilidad de datos, la capacidad de cómputo y mejoras en arquitecturas de modelos.',
        'Entre las capacidades más visibles están la generación de texto, imágenes y código, así como la asistencia en tareas de análisis. Sin embargo, estas herramientas tienen límites: pueden inventar información, reflejar sesgos y carecer de comprensión del contexto real. Reconocer esos límites es parte de usarlas bien.',
        'El estado actual de la IA también implica cambios en la forma de trabajar. Se requieren perfiles que sepan formular problemas, preparar datos, evaluar modelos y comunicar resultados. La conversación sobre IA ya no pertenece solo a especialistas: involucra a educadores, gestores, profesionales de la salud y usuarios en general.',
      ],
      concepts: [
        { term: 'Modelos fundacionales', text: 'Modelos entrenados con grandes volúmenes de datos y adaptables a múltiples tareas.' },
        { term: 'IA generativa', text: 'Ramificación de la IA enfocada en crear texto, imágenes, audio o código.' },
        { term: 'Transformers', text: 'Arquitectura de redes neuronales muy utilizada en modelos de lenguaje.' },
        { term: 'Evaluación de modelos', text: 'Proceso de medir calidad, seguridad y fiabilidad antes del despliegue.' },
      ],
      applications:
        'El panorama permite identificar oportunidades en atención al cliente, educación, análisis documental, programación y salud. La decisión de adopción debe partir de una necesidad concreta y de una evaluación de riesgos.',
      career:
        'Esta charla me ayudó a ubicar los temas vistos en la jornada virtual dentro de un panorama más amplio. Mi formación en tecnologías de la información debe combinar habilidades técnicas con comprensión de tendencias y límites.',
      reflection:
        'Me di cuenta de que estar actualizada no significa conocer todas las herramientas, sino entender los principios que explican por qué funcionan y cuándo conviene usarlas.',
    },
    evidence: [
      {
        src: asset('images/conferencias/miercoles-02.jpeg'),
        alt: 'Fotografía de la conferencia Estado Actual de la Inteligencia Artificial con el ponente Félix Castro',
        caption: 'Registro fotográfico de la conferencia sobre el estado actual de la IA.',
      },
    ],
    tags: ['IA', 'Tendencias', 'Modelos fundacionales'],
  }),
  mk({
    id: 'mie-03',
    day: 'miercoles',
    time: '10:40 – 11:30',
    title: 'Conectar, proteger y evolucionar: seguridad informática en la era de la inteligencia artificial',
    type: 'conference',
    modality: 'Conferencia presencial',
    location: 'Centro Cultural Xicotepec',
    speaker: { name: 'Ing. Sergio Cruz Molina', degree: 'Ing.', role: 'Ponente' },
    programCard: asset('images/programa/miercoles-03.png'),
    summary:
      'Seguridad informática frente a nuevas formas de ataque y defensa derivadas del uso de inteligencia artificial.',
    notes: {
      theme: 'Ciberseguridad en un contexto de inteligencia artificial.',
      paragraphs: [
        'Conectar sistemas implica aumentar superficies de exposición: más aplicaciones, más usuarios y más integraciones. Proteger esos entornos requiere controlar identidades, accesos, datos y comunicaciones. Evolucionar significa adaptar las defensas cuando cambian las amenazas.',
        'La inteligencia artificial aparece en ambos lados. Puede ayudar a detectar anomalías, analizar grandes volúmenes de eventos o automatizar respuestas, pero también puede utilizarse para generar mensajes engañosos o buscar vulnerabilidades con mayor rapidez. Por eso la seguridad ya no puede basarse solo en firmas conocidas.',
        'Un enfoque práctico combina arquitecturas de confianza limitada, autenticación fuerte, registro de actividad y revisión continua. La confidencialidad, integridad y disponibilidad siguen siendo los objetivos centrales, pero deben evaluarse en sistemas dinámicos donde los datos viajan entre servicios y nubes.',
      ],
      concepts: [
        { term: 'Zero Trust', text: 'Modelo de seguridad que no asume confianza automática dentro o fuera de la red.' },
        { term: 'Detección de anomalías', text: 'Identificación de comportamientos inusuales a partir de patrones históricos.' },
        { term: 'Gestión de identidades', text: 'Control de cuentas, credenciales y permisos a lo largo del ciclo de vida del usuario.' },
        { term: 'Tríada CIA', text: 'Confidencialidad, integridad y disponibilidad: objetivos fundamentales de la seguridad.' },
      ],
      applications:
        'Estos principios se aplican al diseñar redes, configurar bases de datos en la nube, revisar permisos, responder a incidentes y formar a usuarios. Un buen registro de accesos facilita investigar cualquier evento sospechoso.',
      career:
        'Para mi formación es una pieza clave: una base de datos en la nube debe estar protegida, monitorizada y respaldada. Esta conferencia conectó la seguridad con la arquitectura de datos que estoy estudiando.',
      reflection:
        'Entendí que proteger no es instalar una sola herramienta, sino mantener una disciplina de revisión. Me interesa profundizar en cómo auditar accesos y diseñar políticas de seguridad desde el inicio de un proyecto.',
    },
    evidence: [
      {
        src: asset('images/conferencias/miercoles-03.jpeg'),
        alt: 'Diapositiva "Conectar, proteger y evolucionar: seguridad informática en la era de la inteligencia artificial"',
        caption: 'Diapositiva de la conferencia sobre seguridad informática e inteligencia artificial.',
      },
    ],
    tags: ['Ciberseguridad', 'Zero Trust', 'IA'],
  }),
  mk({
    id: 'mie-04',
    day: 'miercoles',
    time: '12:00 – 12:50',
    title: 'Machine Learning: aplicaciones en la salud',
    type: 'conference',
    modality: 'Conferencia presencial',
    location: 'Centro Cultural Xicotepec',
    speaker: { name: 'Dra. Abril Valeria Uriarte Arcia', degree: 'Dra.', role: 'Ponente' },
    programCard: asset('images/programa/miercoles-04.png'),
    summary:
      'Aplicaciones de aprendizaje automático en el área de la salud y consideraciones para su uso responsable.',
    notes: {
      theme: 'Aprendizaje automático aplicado a problemas de salud.',
      paragraphs: [
        'El aprendizaje automático puede apoyar la detección de patrones en imágenes médicas, historiales clínicos, señales fisiológicas y datos de laboratorio. Estas aplicaciones no sustituyen al personal de salud, pero pueden ayudar a priorizar revisiones o encontrar señales que pasen desapercibidas.',
        'La construcción de un modelo clínico exige definir con precisión la pregunta: qué se quiere predecir, en qué población y con qué consecuencias de un error. La calidad de los datos es crítica, porque registros incompletos o etiquetas inconsistentes pueden producir resultados engañosos.',
        'La validación debe realizarse con datos independientes y considerar métricas adecuadas al contexto. En salud, un falso negativo y un falso positivo tienen impactos distintos. La interpretabilidad y la privacidad de la información son requisitos indispensables antes de pensar en una implementación real.',
      ],
      concepts: [
        { term: 'Aprendizaje supervisado', text: 'Entrenamiento de modelos a partir de ejemplos con etiqueta conocida.' },
        { term: 'Características clínicas', text: 'Variables extraídas de historiales, imágenes o señales que alimentan al modelo.' },
        { term: 'Validación', text: 'Prueba del modelo con datos no vistos para estimar su comportamiento real.' },
        { term: 'Métricas clínicas', text: 'Medidas como sensibilidad y especificidad que ayudan a evaluar el impacto de errores.' },
      ],
      applications:
        'Los usos incluyen apoyo en el diagnóstico por imagen, estratificación de riesgos, seguimiento de enfermedades y optimización de recursos hospitalarios. Siempre bajo supervisión profesional y con datos tratados de forma confidencial.',
      career:
        'Esta conferencia me permite conectar mis intereses en bases de datos con un dominio exigente: los datos clínicos requieren integridad, trazabilidad y cuidado ético. Es un ejemplo claro de por qué la calidad del dato importa tanto como el algoritmo.',
      reflection:
        'Me quedó claro que en salud la tecnología debe apoyar, no sustituir, el juicio profesional. Como futura ingeniera, asumo que la responsabilidad incluye preguntar siempre cómo se validó un modelo y qué datos se utilizaron.',
    },
    evidence: [
      {
        src: asset('images/conferencias/miercoles-04.jpeg'),
        alt: 'Diapositiva "Machine Learning: aplicaciones en la salud" con el nombre de la ponente',
        caption: 'Diapositiva de la conferencia sobre aprendizaje automático aplicado a la salud.',
      },
    ],
    tags: ['Machine Learning', 'Salud', 'Validación'],
  }),
  mk({
    id: 'mie-05',
    day: 'miercoles',
    time: '12:50 – 13:40',
    title: 'La transición hacia el diagnóstico médico aumentado por IA',
    type: 'conference',
    modality: 'Conferencia presencial',
    location: 'Centro Cultural Xicotepec',
    speaker: { name: 'Dr. Antonio Alarcón Paredes', degree: 'Dr.', role: 'Ponente' },
    programCard: asset('images/programa/miercoles-05.png'),
    summary:
      'Cómo la inteligencia artificial puede integrarse en los procesos de diagnóstico médico como apoyo a la decisión clínica.',
    notes: {
      theme: 'Diagnóstico médico aumentado e integración de IA en la práctica clínica.',
      paragraphs: [
        'La idea de diagnóstico aumentado describe un modelo de colaboración: la inteligencia artificial procesa información y presenta opciones o alertas, mientras que el especialista integra ese resultado con su experiencia y el contexto del paciente. El objetivo es ampliar capacidades, no eliminar la decisión humana.',
        'Para que esta colaboración funcione, el sistema debe entregarse dentro del flujo de trabajo clínico. Un modelo aislado que no se conecta con los registros o que interrumpe la consulta tiene poco impacto real. La interoperabilidad entre sistemas y la claridad de la información presentada son tan relevantes como la precisión del algoritmo.',
        'También importa la interpretabilidad: el profesional necesita entender en qué se basa una recomendación para aceptarla o descartarla. La privacidad, el consentimiento y la trazabilidad de los datos forman parte del diseño. Una implementación responsable contempla seguimiento posterior y mecanismos para detectar errores.',
      ],
      concepts: [
        { term: 'Apoyo a la decisión clínica', text: 'Sistema que presenta información o sugerencias para apoyar, no reemplazar, al especialista.' },
        { term: 'Interpretabilidad', text: 'Posibilidad de comprender las razones y variables detrás de una recomendación.' },
        { term: 'Interoperabilidad', text: 'Capacidad de distintos sistemas de salud para intercambiar información de manera coherente.' },
        { term: 'Humano en el bucle', text: 'Diseño que mantiene a la persona responsable de revisar y validar la salida automatizada.' },
      ],
      applications:
        'Puede aplicarse en la lectura de estudios de imagen, la detección de riesgos a partir de historiales y la priorización de casos. La integración con bases de datos clínicas es esencial para que la información esté disponible en el momento adecuado.',
      career:
        'Esta ponencia conecta directamente con mi interés por los datos en la nube: un sistema de apoyo clínico necesita almacenamiento seguro, acceso controlado y consultas rápidas. Me ayuda a entender la infraestructura detrás de una aplicación médica.',
      reflection:
        'Me gustó el concepto de "aumentado" porque reconoce el valor humano. Me interesa que la tecnología que estudie pueda fortalecer el trabajo profesional sin perder de vista la responsabilidad ética.',
    },
    evidence: [
      {
        src: asset('images/conferencias/miercoles-05.jpeg'),
        alt: 'Registro fotográfico vertical de la conferencia sobre diagnóstico médico aumentado por IA',
        caption: 'Registro fotográfico de la conferencia sobre diagnóstico médico aumentado.',
      },
    ],
    tags: ['Salud digital', 'Diagnóstico', 'Interpretabilidad'],
  }),
  mk({
    id: 'mie-06',
    day: 'miercoles',
    time: '13:40 – 14:30',
    title: 'Descifrando el sueño: el impacto de la Inteligencia Artificial en la Apnea Obstructiva',
    type: 'conference',
    modality: 'Conferencia presencial',
    location: 'Centro Cultural Xicotepec',
    speaker: { name: 'Dr. Elías Jesús Ventura Molina', degree: 'Dr.', role: 'Ponente' },
    programCard: asset('images/programa/miercoles-06.png'),
    summary:
      'Conferencia programada sobre el uso de inteligencia artificial en el análisis del sueño y la apnea obstructiva.',
    status: 'cancelled',
    cancellation: 'No se realizó la conferencia por problemas técnicos, según el registro "No se puedo realizar la conferencia.txt" de la carpeta original.',
    notes: null,
    tags: ['No realizada'],
  }),

  // ------------------------------- JUEVES --------------------------------
  mk({
    id: 'jue-01',
    day: 'jueves',
    time: '09:00',
    title: 'Construyendo tu ventaja desde cero',
    type: 'conference',
    modality: 'Conferencia magistral',
    location: 'Cancha Techada',
    speaker: { name: 'Adolfo Lazzari', degree: '', role: 'Ponente' },
    programCard: asset('images/programa/jueves-conferencia.png'),
    summary:
      'Conferencia magistral sobre la construcción de una ventaja profesional desde los primeros pasos de la formación.',
    notes: {
      theme: 'Desarrollo profesional y aprendizaje deliberado.',
      paragraphs: [
        'La idea de construir una ventaja desde cero remite a la construcción de habilidades que no aparecen de manera automática: requieren práctica, reflexión y tiempo. En el ámbito tecnológico, esa ventaja puede estar en la capacidad de aprender rápido, comunicar ideas y resolver problemas con criterio.',
        'Una ventaja sostenible no depende de una sola herramienta, porque las herramientas cambian. Se construye con bases sólidas, proyectos que demuestran lo aprendido y disposición para revisar el propio trabajo. La práctica deliberada —enfocarse en lo que aún no se domina y medir el progreso— es más útil que repetir solo lo ya conocido.',
        'También importa la forma de presentar el trabajo: documentar procesos, explicar decisiones y compartir resultados permite que otras personas comprendan lo que se sabe hacer. Esa comunicación convierte el conocimiento individual en una oportunidad de colaboración.',
      ],
      concepts: [
        { term: 'Aprendizaje deliberado', text: 'Práctica enfocada en mejorar aspectos concretos con retroalimentación y medición.' },
        { term: 'Mentalidad de crecimiento', text: 'Comprensión de que las habilidades pueden desarrollarse con esfuerzo y estrategia.' },
        { term: 'Portafolio', text: 'Conjunto organizado de proyectos que evidencia habilidades y decisiones técnicas.' },
        { term: 'Marca personal', text: 'Forma clara y coherente de comunicar intereses, experiencias y contribuciones.' },
      ],
      applications:
        'Estas ideas se aplican al planear la carrera: elegir proyectos relevantes, documentarlos, pedir retroalimentación y participar en espacios de aprendizaje como congresos o talleres.',
      career:
        'Me sirve para pensar mi siguiente paso académico: no basta con aprobar materias; necesito construir evidencias de lo que aprendo y explicarlas con claridad en un portafolio.',
      reflection:
        'La conferencia me motivó a ver mi formación como un proceso activo. Mi ventaja no será una herramienta que conozca hoy, sino la disciplina de seguir aprendiendo y mostrando lo que construyo.',
    },
    evidence: [
      {
        src: asset('images/conferencias/jueves-conferencia-01.jpeg'),
        alt: 'Fotografía de la conferencia magistral con el escenario del Congreso NEXT26 y la UTXJ',
        caption: 'Registro de la conferencia magistral del jueves.',
      },
      {
        src: asset('images/conferencias/jueves-conferencia-02.jpeg'),
        alt: 'Fotografía del Congreso NEXT26 con letreros de UTXJ, Puebla y Educación',
        caption: 'Registro del ambiente del congreso durante la jornada del jueves.',
      },
    ],
    tags: ['Desarrollo profesional', 'Aprendizaje', 'Portafolio'],
  }),
  mk({
    id: 'jue-02',
    day: 'jueves',
    time: '14:00 – 18:00',
    title: 'Houston, tenemos un bug: pruebas automatizadas y observabilidad en una app real, caso de uso OrbitaKids',
    type: 'workshop',
    modality: 'Taller presencial',
    location: 'Laboratorio 1',
    speaker: { name: 'Ing. René Jesús Nochebuena Guerrero', degree: 'Ing.', role: 'Tallerista' },
    programCard: asset('images/programa/jueves-taller.png'),
    summary:
      'Taller presencial sobre pruebas automatizadas y observabilidad aplicadas a una aplicación real con el caso de uso OrbitaKids.',
    notes: {
      theme: 'Pruebas automatizadas y observabilidad en una aplicación real.',
      paragraphs: [
        'El título del taller resume una situación frecuente: cuando una aplicación falla, necesitamos detectar el problema rápido y entender su origen. Las pruebas automatizadas ayudan a comprobar que el código sigue cumpliendo lo esperado después de cada cambio, mientras que la observabilidad permite inspeccionar qué ocurre mientras la aplicación está en ejecución.',
        'En las evidencias se aprecian registros de ejecución, archivos de un proyecto con fecha 2026-11-26 y una tarjeta de acceso de OrbitaKids. A partir de esos elementos puede asociarse el caso de uso con una aplicación con usuarios reales, donde es necesario revisar errores, comportamientos y trazas sin depender únicamente de probar manualmente cada pantalla.',
        'Una estrategia de pruebas suele combinar pruebas unitarias, de integración y de extremo a extremo. La observabilidad se apoya en registro de eventos, métricas y trazas que responden qué pasó, dónde pasó y con qué impacto. No se trata de acumular datos, sino de generar señales útiles para diagnosticar y prevenir fallos.',
      ],
      concepts: [
        { term: 'Pruebas automatizadas', text: 'Verificaciones ejecutadas por software para comprobar comportamientos esperados del código.' },
        { term: 'Observabilidad', text: 'Capacidad de comprender el estado interno de un sistema a partir de sus salidas: logs, métricas y trazas.' },
        { term: 'Registro de eventos', text: 'Registro cronológico de acciones y errores que facilita la investigación de incidentes.' },
        { term: 'Integración continua', text: 'Práctica de ejecutar pruebas y construcciones automáticas tras cada cambio en el repositorio.' },
      ],
      applications:
        'Estas prácticas se aplican al desarrollar aplicaciones web, servicios y bases de datos: detectar regresiones, revisar fallos en producción, medir tiempos de respuesta y dar seguimiento a incidentes. En un caso como OrbitaKids, ayudarían a mantener una experiencia estable para sus usuarios.',
      career:
        'Este taller es de los que más conectan con mi carrera. Aprender a probar y observar sistemas complementa mis conocimientos de bases de datos y desarrollo, y me da una visión más profesional de cómo se sostiene una aplicación en la práctica.',
      reflection:
        'Me gustó que el enfoque fuera una aplicación real y no un ejercicio aislado. Comprendí que la calidad no se verifica al final, sino que se construye con pruebas y señales de observación desde el inicio.',
    },
    evidence: [
      {
        src: asset('images/talleres/jueves-taller-01.jpeg'),
        alt: 'Registros de ejecución y archivos de proyecto mostrados durante el taller de pruebas y observabilidad',
        caption: 'Consola y registros de ejecución revisados durante el taller.',
      },
      {
        src: asset('images/talleres/jueves-taller-02.jpeg'),
        alt: 'Pantalla de código y consulta SQL durante el taller presencial',
        caption: 'Pantalla de trabajo con código y consulta SQL.',
      },
      {
        src: asset('images/talleres/jueves-taller-03.jpeg'),
        alt: 'Registro fotográfico del espacio de trabajo del taller en el laboratorio',
        caption: 'Registro del entorno de trabajo del laboratorio.',
      },
      {
        src: asset('images/talleres/jueves-taller-04.jpeg'),
        alt: 'Tarjeta de acceso de OrbitaKids con datos de usuario, PIN y referencia al congreso NEXT26',
        caption: 'Tarjeta de acceso de OrbitaKids utilizada como caso de uso del taller.',
      },
    ],
    tags: ['Pruebas', 'Observabilidad', 'Calidad'],
  }),

  // ------------------------------- VIERNES -------------------------------
  mk({
    id: 'vie-01',
    day: 'viernes',
    time: '09:00 – 10:30',
    title: 'Sí todo está saliendo bien, algo estás haciendo mal',
    type: 'conference',
    modality: 'Conferencia magistral',
    location: 'Cancha Techada',
    speaker: { name: 'Rafa Carbajal', degree: '', role: 'Ponente' },
    programCard: asset('images/programa/viernes-01.png'),
    summary: 'Conferencia magistral programada para abrir la jornada del viernes.',
    status: 'cancelled',
    cancellation: 'No se realizó la conferencia por problemas familiares del ponente, según el registro "No se puedo realizar la conferencia.txt" de la carpeta original.',
    notes: null,
    tags: ['No realizada'],
  }),
  mk({
    id: 'vie-02',
    day: 'viernes',
    time: '10:30 – 11:00',
    title: 'Transformar en grande',
    type: 'conference',
    modality: 'Conferencia magistral',
    location: 'Cancha Techada',
    speaker: { name: 'Carrillo González', degree: '', role: 'Ponente', note: 'El programa oficial no muestra título ni ponente en esta fila; se conserva la información legible en la tarjeta original.' },
    programCard: asset('images/programa/viernes-02.png'),
    summary:
      'Conferencia magistral vinculada a la transformación y al impacto de las ideas tecnológicas en contextos educativos y sociales.',
    notes: {
      theme: 'Transformación digital y escalabilidad de las ideas.',
      paragraphs: [
        'El título de la conferencia invita a pensar la transformación como un proceso que requiere escala: una idea útil debe poder aplicarse más allá de un caso particular. En tecnología, escalar implica que una solución mantenga su valor cuando aumentan los usuarios, los datos o los contextos de uso.',
        'La evidencia fotográfica muestra un escenario del congreso con presencia de Educación y de la UTXJ, lo que permite asociar el tema con la innovación en entornos educativos. Transformar también supone gestionar el cambio: comprender qué proceso se mejora, quiénes participan y qué resultados se esperan.',
        'Una transformación exitosa combina visión y operación. La visión define el propósito; la operación convierte ese propósito en pasos concretos, recursos y mediciones. Sin seguimiento, una iniciativa puede quedarse en una presentación atractiva pero sin impacto sostenido.',
      ],
      concepts: [
        { term: 'Transformación digital', text: 'Reorganización de procesos y servicios con apoyo de tecnología para generar nuevo valor.' },
        { term: 'Escalabilidad', text: 'Capacidad de un sistema o idea de crecer sin perder eficacia.' },
        { term: 'Gestión del cambio', text: 'Conducción ordenada de la transición de una organización o comunidad hacia nuevas formas de trabajar.' },
        { term: 'Medición de impacto', text: 'Seguimiento de resultados que permiten saber si una iniciativa cumplió su propósito.' },
      ],
      applications:
        'Estas ideas se aplican en proyectos educativos, plataformas de servicio y modernización de procesos internos. Escalar una solución implica revisar arquitectura, datos y formación de los usuarios.',
      career:
        'Me interesa comprender cómo una solución técnica puede pasar de un prototipo a algo útil para más personas. En mi carrera, eso significa considerar bases de datos, rendimiento y experiencia de usuario desde el inicio.',
      reflection:
        'Me quedé con la idea de que transformar no es solo crear algo nuevo, sino lograr que funcione en la vida real. Es una perspectiva que quiero aplicar en mis proyectos académicos.',
    },
    evidence: [
      {
        src: asset('images/ponentes/viernes-02.jpeg'),
        alt: 'Fotografía de la conferencia Transformar en grande con el escenario del Congreso NEXT26',
        caption: 'Registro fotográfico de la conferencia magistral de las 10:30 a. m.',
      },
    ],
    tags: ['Transformación', 'Innovación', 'Educación'],
  }),
  mk({
    id: 'vie-03',
    day: 'viernes',
    time: '11:00 – 11:30',
    title: '¿IA-tu sabes?',
    type: 'conference',
    modality: 'Conferencia magistral',
    location: 'Cancha Techada',
    speaker: { name: 'L.S.C.A. Raúl Eduardo González Argote', degree: 'L.S.C.A.', role: 'Ponente' },
    programCard: asset('images/programa/viernes-03.png'),
    summary:
      'Conferencia magistral sobre alfabetización en inteligencia artificial y el uso informado de sus herramientas.',
    notes: {
      theme: 'Alfabetización en inteligencia artificial.',
      paragraphs: [
        'El juego de palabras del título conduce a una pregunta sencilla pero importante: ¿qué sabemos realmente sobre la inteligencia artificial que utilizamos? Muchas personas la usan a diario sin distinguir entre un buscador, un asistente conversacional y un modelo generativo.',
        'La alfabetización en IA implica comprender qué hace una herramienta, qué datos necesita y qué no debe esperarse de ella. También incluye nociones básicas de privacidad: qué información se comparte en una instrucción y cómo evitar exponer datos personales o confidenciales.',
        'Un uso informado combina curiosidad y cautela. Probar herramientas permite descubrir utilidades, pero contrastar resultados y reconocer errores evita depositar una confianza excesiva. Esta actitud es especialmente importante en educación, donde la IA puede apoyar el aprendizaje si se usa como apoyo y no como sustituto del esfuerzo propio.',
      ],
      concepts: [
        { term: 'Alfabetización en IA', text: 'Conocimientos básicos para comprender, usar y evaluar sistemas de inteligencia artificial.' },
        { term: 'Instrucción o prompt', text: 'Texto con el que se guía a un modelo de lenguaje para obtener una respuesta.' },
        { term: 'Privacidad', text: 'Protección de la información personal o sensible al interactuar con herramientas digitales.' },
        { term: 'Espíritu crítico', text: 'Disposición a verificar y cuestionar las respuestas generadas automáticamente.' },
      ],
      applications:
        'Sirve para enseñar a estudiantes y usuarios a formular preguntas útiles, identificar información inventada y decidir cuándo una herramienta de IA es adecuada para una tarea.',
      career:
        'Esta conferencia complementa las charlas técnicas anteriores: antes de usar modelos avanzados, necesito una base conceptual clara que me permita explicarlos y usarlos con responsabilidad.',
      reflection:
        'Me reconocí en la pregunta del título: uso herramientas de IA, pero todavía tengo mucho que aprender sobre su funcionamiento. Tomarlo como una materia de estudio continuo me parece el mejor camino.',
    },
    evidence: [
      {
        src: asset('images/ponentes/viernes-03.jpeg'),
        alt: 'Fotografía del ponente Raúl Eduardo González Argote durante su conferencia magistral',
        caption: 'Registro de la conferencia ¿IA-tu sabes?.',
      },
    ],
    tags: ['Alfabetización', 'IA', 'Educación'],
  }),
  mk({
    id: 'vie-04',
    day: 'viernes',
    time: '11:30 – 12:00',
    title: 'Copilotos en el Aula: Código, Algoritmos y el Futuro de la Educación con IA',
    type: 'conference',
    modality: 'Conferencia magistral',
    location: 'Cancha Techada',
    speaker: { name: 'Ing. Fernando Alberto Aguilar Cano', degree: 'Ing.', role: 'Ponente', note: 'El programa oficial no indica ponente en esta fila; el nombre se transcribió de una tarjeta con resolución limitada y conviene verificarlo.' },
    programCard: asset('images/programa/viernes-04.png'),
    summary:
      'Reflexión sobre el uso de copilotos de IA en la enseñanza de código y algoritmos.',
    notes: {
      theme: 'Copilotos de IA en la enseñanza de programación.',
      paragraphs: [
        'La presencia de asistentes de IA en el aula cambia la forma en que los estudiantes se acercan al código. Un copiloto puede explicar un concepto, sugerir una solución o ayudar a entender un error, pero también puede dar una respuesta que parezca correcta sin que el estudiante comprenda el proceso.',
        'Enseñar algoritmos con IA requiere mantener el pensamiento computacional en el centro: descomponer un problema, identificar patrones, diseñar pasos y evaluar resultados. La herramienta puede actuar como andamiaje, siempre que se pida al estudiante explicar, modificar y probar lo generado.',
        'El futuro de la educación con IA no puede medirse solo por la velocidad para entregar tareas. También debe considerar qué habilidades se desarrollan: lectura de código, depuración, comunicación y juicio ético. La evaluación tendrá que adaptarse para medir comprensión y no solo producto final.',
      ],
      concepts: [
        { term: 'Copiloto', text: 'Asistente que acompaña una actividad y propone apoyo sin asumir la responsabilidad del resultado.' },
        { term: 'Andamiaje', text: 'Apoyo temporal que permite avanzar en una tarea mientras se desarrolla la habilidad.' },
        { term: 'Pensamiento computacional', text: 'Forma de abordar problemas mediante descomposición, patrones, abstracción y algoritmos.' },
        { term: 'Depuración', text: 'Proceso de localizar y corregir errores en un programa.' },
      ],
      applications:
        'En clase, un copiloto puede ayudar a revisar ejercicios, generar ejemplos o explicar mensajes de error. Fuera del aula, apoya la documentación y la exploración de soluciones, siempre con verificación del estudiante.',
      career:
        'Me interesa usar IA para aprender, pero sin saltarme la comprensión de los fundamentos. Esta charla me recuerda que explicar por qué funciona una solución es tan importante como obtenerla.',
      reflection:
        'Me pareció un tema muy cercano a mi experiencia como estudiante. Agradezco que se hable de copilotos como apoyo y no como atajo: mi objetivo es aprender a programar, no solo a pedir código.',
    },
    evidence: [
      {
        src: asset('images/ponentes/viernes-04.jpeg'),
        alt: 'Fotografía de la conferencia Copilotos en el Aula durante la jornada del viernes',
        caption: 'Registro de la conferencia sobre copilotos en el aula.',
      },
    ],
    tags: ['Educación', 'Copilotos', 'Algoritmos'],
  }),
  mk({
    id: 'vie-05',
    day: 'viernes',
    time: '12:45 – 13:30',
    title: '¿De qué escuela vienes?',
    type: 'conference',
    modality: 'Conferencia magistral',
    location: 'Cancha Techada',
    speaker: { name: 'I.T.I.C. Rodolfo J. Cuevas Cabrera', degree: 'I.T.I.C.', role: 'Ponente' },
    programCard: asset('images/programa/viernes-05.png'),
    summary:
      'Conferencia magistral sobre formación, primer empleo y decisiones que construyen una trayectoria profesional.',
    notes: {
      theme: 'Formación profesional, primer empleo y aprendizaje a lo largo de la carrera.',
      paragraphs: [
        'La pregunta del título aparece en contextos profesionales para indagar no solo el nombre de una institución, sino el tipo de formación que una persona recibió: qué habilidades prácticas desarrolló, qué proyectos realizó y cómo aprendió a trabajar con otros.',
        'Las diapositivas visibles en la evidencia aluden al primer empleo, a salir a ver qué existe y a la importancia de conocer el entorno antes de decidir. Esto resalta que la formación no termina en el aula: observar cómo trabajan otros profesionales ayuda a entender qué competencias se requieren realmente.',
        'Una trayectoria se construye con decisiones sucesivas. Algunas se planean y otras surgen de oportunidades inesperadas; en ambos casos, la capacidad de aprender y adaptarse marca la diferencia. Mantener una actitud abierta a la mentoría y a la experimentación es parte del crecimiento profesional.',
      ],
      concepts: [
        { term: 'Formación continua', text: 'Aprendizaje sostenido a lo largo de la vida profesional.' },
        { term: 'Primer empleo', text: 'Primera inserción laboral, donde se conjugan conocimientos académicos y habilidades prácticas.' },
        { term: 'Aprendizaje situado', text: 'Aprendizaje que ocurre al participar en contextos reales de trabajo.' },
        { term: 'Resiliencia', text: 'Capacidad de adaptarse y seguir adelante ante cambios o dificultades.' },
      ],
      applications:
        'Estas ideas ayudan a preparar entrevistas, elegir proyectos, buscar mentoría y diseñar un plan de desarrollo profesional realista durante la universidad y después de ella.',
      career:
        'Me interesa aprovechar mi última etapa académica para construir proyectos y experiencias que puedan servirme en mi primer empleo. También quiero aprender de profesionales con trayectorias distintas a la mía.',
      reflection:
        'La conferencia me hizo pensar en qué quiero que se recuerde de mi formación. Más que el nombre de la escuela, me gustaría que se reconociera mi capacidad de aprender, adaptarme y aportar en un equipo.',
    },
    evidence: [
      {
        src: asset('images/ponentes/viernes-05.jpeg'),
        alt: 'Fotografía de la conferencia ¿De qué escuela vienes? con el ponente Rodolfo Cuevas',
        caption: 'Registro de la conferencia magistral de las 12:45 p. m.',
      },
      {
        src: asset('images/ponentes/viernes-05-1.jpeg'),
        alt: 'Diapositiva con la frase "Tú no eres un chico de..." durante la conferencia',
        caption: 'Diapositiva sobre expectativas y primer empleo.',
      },
      {
        src: asset('images/ponentes/viernes-05-2.jpeg'),
        alt: 'Diapositiva con tres consejos titulada "Tres cosas lo que a mí me sirvió"',
        caption: 'Diapositiva con recomendaciones profesionales.',
      },
    ],
    tags: ['Carrera', 'Primer empleo', 'Formación'],
  }),
  mk({
    id: 'vie-06',
    day: 'viernes',
    time: '13:30 – 14:15',
    title: 'Del Código al Dato: Construyendo la Tecnología del Futuro',
    type: 'conference',
    modality: 'Conferencia magistral',
    location: 'Cancha Techada',
    speaker: { name: 'Ing. Uriel Arturo Leal Romero', degree: 'Ing.', role: 'Ponente' },
    programCard: asset('images/programa/viernes-06.png'),
    summary:
      'Relación entre desarrollo de software y gobierno de los datos para construir tecnología con valor a largo plazo.',
    notes: {
      theme: 'Del código al dato: infraestructura para la tecnología del futuro.',
      paragraphs: [
        'Toda aplicación produce datos: registros de usuario, eventos, transacciones y resultados. El código define qué se hace con ellos, pero la calidad del sistema depende de cómo se modelan, almacenan y consultan. Pasar del código al dato significa reconocer que la información es un activo que debe diseñarse con intención.',
        'Una arquitectura orientada a datos considera fuentes, transformaciones, almacenamiento y consumidores. Las canalizaciones ETL o ELT preparan la información para análisis y aplicaciones. Si las reglas de calidad no se definen desde el inicio, los errores se propagan hacia reportes y modelos posteriores.',
        'La tecnología del futuro requiere que desarrolladores y analistas trabajen con un lenguaje común. Comprender esquemas, contratos de datos y trazabilidad permite construir servicios que puedan evolucionar sin perder confiabilidad. La nube facilita escalar, pero también exige decisiones deliberadas sobre costos, seguridad y acceso.',
      ],
      concepts: [
        { term: 'Ingeniería de datos', text: 'Diseño y mantenimiento de canalizaciones y almacenes que hacen posible el uso confiable de datos.' },
        { term: 'ETL/ELT', text: 'Procesos de extracción, transformación y carga de datos entre sistemas.' },
        { term: 'Calidad de datos', text: 'Exactitud, completitud, consistencia y vigencia de la información.' },
        { term: 'Trazabilidad', text: 'Registro del origen y transformaciones de cada dato a lo largo del sistema.' },
      ],
      applications:
        'Se aplica en plataformas analíticas, sistemas de recomendación, reportes financieros y cualquier servicio que dependa de información historizada. Un buen diseño de datos reduce reprocesos y facilita auditorías.',
      career:
        'Es una de las conferencias más alineadas con mi asignatura. Me ayuda a ver que mi futuro trabajo no solo será escribir consultas, sino diseñar cómo la información llega, se transforma y se entrega a quien la necesita.',
      reflection:
        'Me quedé con una frase que resume mi aprendizaje: el dato también se programa. Quiero fortalecer mis habilidades en modelado y pipelines porque ahí se construye la base de cualquier solución tecnológica confiable.',
    },
    evidence: [
      {
        src: asset('images/ponentes/viernes-06.jpeg'),
        alt: 'Fotografía de la conferencia Del Código al Dato: Construyendo la Tecnología del Futuro',
        caption: 'Registro de la conferencia sobre código, datos y tecnología del futuro.',
      },
    ],
    tags: ['Datos', 'Arquitectura', 'Nube'],
  }),
  mk({
    id: 'vie-07',
    day: 'viernes',
    time: '14:15 – 15:00',
    title: 'Más Allá del Producto: Personas, Procesos e Innovación',
    type: 'conference',
    modality: 'Conferencia magistral',
    location: 'Cancha Techada',
    speaker: { name: 'I.T.I.C. Edith Calva Pacheco', degree: 'I.T.I.C.', role: 'Ponente' },
    programCard: asset('images/programa/viernes-07.png'),
    summary:
      'La innovación como resultado de la interacción entre personas, procesos y productos, no solo del desarrollo técnico.',
    notes: {
      theme: 'Innovación centrada en personas y procesos.',
      paragraphs: [
        'Un producto tecnológico no existe de forma aislada: surge dentro de una organización, es usado por personas y se mantiene mediante procesos. Mirar más allá del producto implica preguntar quién lo necesita, cómo se adopta y qué cambia en la rutina de quienes lo utilizan.',
        'La innovación suele confundirse con la novedad, pero su valor está en resolver una necesidad de mejor manera. Para lograrlo, se requiere escuchar a los usuarios, probar ideas con las personas y ajustar el proceso de trabajo. Las decisiones de diseño tienen impacto en la carga de trabajo y en la experiencia de las personas.',
        'Los procesos sostenibles convierten una idea aislada en una capacidad repetible. Documentar, medir y compartir aprendizajes permite que la innovación no dependa de una sola persona. En una carrera tecnológica, esta mirada ayuda a pasar de programar funcionalidades a diseñar soluciones completas.',
      ],
      concepts: [
        { term: 'Gestión de la innovación', text: 'Organización de ideas, pruebas y recursos para convertir oportunidades en soluciones.' },
        { term: 'Diseño centrado en personas', text: 'Enfoque que parte de las necesidades y experiencias de quienes usarán una solución.' },
        { term: 'Procesos', text: 'Secuencias de actividades y decisiones que hacen repetible y medible el trabajo.' },
        { term: 'Cultura organizacional', text: 'Conjunto de hábitos y valores que influyen en cómo se innova y se colabora.' },
      ],
      applications:
        'Se aplica al diseñar productos digitales, mejorar procesos internos, gestionar equipos y planear adopción tecnológica. También ayuda a comunicar el valor de una solución a distintos públicos.',
      career:
        'Me recuerda que mi rol no se limitará a desarrollar código. Para crear soluciones útiles debo entender procesos, escuchar a las personas y saber explicar el valor de lo que construyo.',
      reflection:
        'Esta conferencia amplió mi idea de innovación. Ahora la entiendo como un trabajo colectivo que combina tecnología, comunicación y atención a las personas, no solo como una aplicación nueva.',
    },
    evidence: [
      {
        src: asset('images/ponentes/viernes-07.jpeg'),
        alt: 'Fotografía de la conferencia Más Allá del Producto: Personas, Procesos e Innovación',
        caption: 'Registro de la conferencia magistral sobre personas, procesos e innovación.',
      },
      {
        src: asset('images/ponentes/viernes-07-1.jpeg'),
        alt: 'Fotografía de un reconocimiento durante la jornada del viernes',
        caption: 'Registro del espacio de reconocimientos del congreso.',
      },
    ],
    tags: ['Innovación', 'Procesos', 'Personas'],
  }),
  mk({
    id: 'vie-08',
    day: 'viernes',
    time: '15:00 – 15:45',
    title: 'Ecosistemas Digitales',
    type: 'conference',
    modality: 'Conferencia magistral',
    location: 'Cancha Techada',
    speaker: { name: 'M.B.A. Perla Salcedo Sánchez', degree: 'M.B.A.', role: 'Ponente' },
    programCard: asset('images/programa/viernes-08.png'),
    summary:
      'Cierre de la jornada con una mirada sistémica sobre plataformas, actores y relaciones en los ecosistemas digitales.',
    notes: {
      theme: 'Ecosistemas digitales y relaciones entre plataformas, datos y actores.',
      paragraphs: [
        'Un ecosistema digital está formado por plataformas, servicios, datos, usuarios y organizaciones que interactúan. Ninguna solución tecnológica funciona por completo de manera aislada: necesita integrarse con otros sistemas y adaptarse a reglas compartidas.',
        'Las plataformas actúan como puntos de encuentro donde distintos actores crean valor. Las interfaces y las API permiten que un servicio consuma funciones de otro, mientras que la gobernanza define qué datos se comparten, bajo qué permisos y con qué responsabilidades. Una mala decisión de interoperabilidad puede limitar el crecimiento de todo el ecosistema.',
        'Pensar en ecosistemas también implica considerar la sostenibilidad: quién mantiene cada componente, cómo se financia y qué pasa cuando una parte falla. La confianza de los usuarios depende de la seguridad, la transparencia y la continuidad del servicio.',
      ],
      concepts: [
        { term: 'Ecosistema digital', text: 'Red de actores, plataformas y servicios que interactúan para crear valor.' },
        { term: 'Plataforma', text: 'Infraestructura que permite a distintos participantes ofrecer o consumir servicios.' },
        { term: 'API', text: 'Interfaz que permite la comunicación entre aplicaciones de forma definida.' },
        { term: 'Gobernanza de datos', text: 'Reglas y responsabilidades sobre acceso, uso y calidad de la información.' },
      ],
      applications:
        'Este enfoque se aplica en servicios digitales, marketplaces, plataformas educativas y sistemas públicos integrados. Permite diseñar interfaces que faciliten la colaboración entre organizaciones.',
      career:
        'Como futura ingeniera, veo que mis conocimientos en bases de datos y nube son una pieza de estos ecosistemas. Aprender a integrar servicios y gobernar datos me ayudará a participar en proyectos más amplios.',
      reflection:
        'La última conferencia me dejó una visión de conjunto del congreso: la tecnología se vuelve valiosa cuando distintas piezas trabajan juntas. Me motiva a seguir aprendiendo no solo herramientas, sino también cómo se conectan.',
    },
    evidence: [
      {
        src: asset('images/ponentes/viernes-08.jpeg'),
        alt: 'Fotografía de la conferencia Ecosistemas Digitales durante el cierre del congreso',
        caption: 'Registro de la conferencia de cierre de la jornada.',
      },
      {
        src: asset('images/ponentes/viernes-08-1.jpeg'),
        alt: 'Fotografía del escenario del Congreso NEXT26 durante la conferencia Ecosistemas Digitales',
        caption: 'Registro del escenario del cierre del congreso.',
      },
    ],
    tags: ['Ecosistemas', 'Plataformas', 'Gobernanza'],
  }),
];

// Programa oficial transcrito del PDF proporcionado por la estudiante. Esta vista es documental:
// no implica participación personal. La agenda "Mi participación" se mantiene separada.
const op = (day, attendance, entries) =>
  entries.map((entry) => ({
    day,
    attendance,
    kind: 'conference',
    speakers: [],
    meta: '',
    ...entry,
  }));

export const officialProgram = [
  ...op('lunes', 'attended', [
    { time: '09:00 – 10:00', title: 'De las Palabras a la Inteligencia Artificial: PLN en Español', speakers: ['Dr. Víctor Giovanni Morales Trujillo'], meta: 'Conferencia virtual' },
    { time: '10:00 – 11:00', title: 'Innovación digital con Inteligencia Artificial responsable e inclusiva: sesgos algorítmicos, transparencia y representación equitativa', speakers: ['Dra. Yenny Villuendas-Rey'], meta: 'Conferencia virtual' },
    { time: '11:00 – 12:00', title: 'No se acabó el futuro: cómo trabajar con IA, LLMs y agentes sin quedarte atrás', meta: 'Conferencia virtual' },
    { time: '12:00 – 13:00', title: 'Receso', kind: 'break', attendance: 'neutral' },
    { time: '13:00 – 14:00', title: 'Hackeando Mentes: La ingeniería Social y su impacto en México', speakers: ['MGTI. Ricardo Luis Ignacio Sánchez'], meta: 'Conferencia virtual' },
    { time: '14:00 – 15:00', title: 'Ask Me Anything: Pregunta lo que quieras a un Ex-Googler y emprendedor en IA Responsable', meta: 'Conferencia virtual' },
    { time: '15:00 – 16:00', title: 'IA en entornos de desarrollo reales', speakers: ['Ing. Irving Jahir Ramirez Flores'], meta: 'Conferencia virtual' },
    { time: '16:00 – 17:00', title: 'Multimodal Architecture for Mobile Robot Navigation Combining Natural Language Commands and Learning from Demonstration', speakers: ['Mtro. Alexander Agudelo Cardenas'], meta: 'Conferencia virtual' },
    { time: '17:00 – 18:00', title: 'Análisis de datos para la toma de decisiones estratégicas', speakers: ['Dra. Lesly Katherin Herrera Riveros'], meta: 'Conferencia virtual' },
  ]),
  ...op('martes', 'not-attended', [
    { time: '09:00 – 10:00', title: 'Que nadie robe tu sonrisa', meta: 'Conferencia magistral · Cancha Techada' },
    { time: '09:00 – 13:00', title: 'Construcciones de aplicaciones Web modernas con Django y MySQL', kind: 'workshop', speakers: ['Dr. Franco Rojas López'], meta: 'Taller presencial · Lab 1' },
    { time: '09:00 – 12:00', title: 'Uso de GitHub para control de versiones y manejo de código', kind: 'workshop', speakers: ['I.T.I.C. Luis Alberto Flores Velázquez'], meta: 'Taller presencial · Lab 2' },
    { time: '09:00 – 12:00', title: 'Máster class de robótica con IA', kind: 'workshop', speakers: ['Dr. Omar Arturo Dominguez Ramírez'], meta: 'Taller presencial · Lab 3' },
    { time: '09:00 – 12:00', title: 'Fundamentos de DFMA para la innovación', kind: 'workshop', speakers: ['Dr. Eduardo Alvarado Santos'], meta: 'Taller presencial · Lab 4' },
    { time: '09:00 – 12:00', title: 'Inkscape: diseño gráfico vectorial', kind: 'workshop', speakers: ['M.T.I. Ricardo Luna Santos'], meta: 'Taller presencial · Lab 6' },
    { time: '12:00 – 13:00', title: 'Receso', kind: 'break', attendance: 'neutral' },
    { time: '12:00 – 15:00', title: 'Anatomía de una idea: Un recorrido por el proceso creativo de la ilustración', kind: 'workshop', speakers: ['Lic. Fernanda Flores Negrete'], meta: 'Taller presencial · Lab 6' },
    { time: '13:00 – 17:00', title: 'Programar es lo fácil, lo difícil es entender qué quiere el cliente', kind: 'workshop', speakers: ['Ing. Daniel Abinadab Arista Romero'], meta: 'Taller presencial · Lab Idiomas' },
    { time: '13:00 – 17:00', title: 'Evitando el desvelo: Armando tu infraestructura segura y disponible', kind: 'workshop', speakers: ['Ing. Iván Ernesto López Flores'], meta: 'Taller presencial · Lab 1' },
    { time: '13:00 – 17:00', title: 'Error 500: tic, tac, $$', kind: 'workshop', speakers: ['Ing. Noé Aguilar Farias'], meta: 'Taller presencial · Lab 3' },
    { time: '13:00 – 17:00', title: 'De Junior a Arquitecto de Software', kind: 'workshop', speakers: ['Ing. Luis Alejandro Gómez Santillán'], meta: 'Taller presencial · Lab 4' },
  ]),
  ...op('miercoles', 'attended', [
    { time: '09:00 – 09:50', title: 'Análisis de la marcha humana basado en inteligencia artificial y ambientes virtuales', speakers: ['Dr. Juan Carlos González Islas'], meta: 'Conferencia presencial · Centro Cultural Xicotepec' },
    { time: '09:50 – 10:40', title: 'Estado Actual de la Inteligencia Artificial', speakers: ['Dr. Felix Agustín Castro Espinoza'], meta: 'Conferencia presencial · Centro Cultural Xicotepec' },
    { time: '10:40 – 11:30', title: 'Conectar, proteger y evolucionar: seguridad informática en la era de la inteligencia artificial', speakers: ['Ing. Sergio Cruz Molina'], meta: 'Conferencia presencial · Centro Cultural Xicotepec' },
    { time: '11:30 – 12:00', title: 'Receso', kind: 'break', attendance: 'neutral' },
    { time: '12:00 – 12:50', title: 'Machine Learning: aplicaciones en la salud', speakers: ['Dra. Abril Valeria Uriarte Arcia'], meta: 'Conferencia presencial · Centro Cultural Xicotepec' },
    { time: '12:50 – 13:40', title: 'La transición hacia el diagnóstico Médico Aumentado por IA', speakers: ['Dr. Antonio Alarcón Paredes'], meta: 'Conferencia presencial · Centro Cultural Xicotepec' },
    { time: '13:40 – 14:30', title: 'Descifrando el sueño: El impacto de la Inteligencia Artificial en la Apnea Obstructiva', speakers: ['Dr. Elías Jesús Ventura Molina'], meta: 'Conferencia presencial · Centro Cultural Xicotepec', attendance: 'cancelled' },
  ]),
  ...op('jueves', 'not-attended', [
    { time: '07:00 – 11:00', title: 'Conociendo BigQuery y SQL en la nube', kind: 'workshop', speakers: ['Ing. Ángel Iván Pérez Morales'], meta: 'Taller presencial · Lab 3' },
    { time: '08:00 – 10:00', title: 'Ingeniería de Prompts y LLMs: Integración de Modelos de Lenguaje Avanzados en Aplicaciones con Python (I)', kind: 'workshop', speakers: ['M.C.I.C. Alan Carlos Curiel Consuelos', 'M.C.C. Antonello Garibaldi Rodríguez', 'D.C.C. Emmanuel Alejandro Ruiz Fonseca'], meta: 'Taller presencial · Lab 1' },
    { time: '08:00 – 10:00', title: 'De los Datos a la Predicción: Construcción de Modelos de Machine Learning con Scikit-Learn (I)', kind: 'workshop', speakers: ['D.C.C. Gerardo Acevedo Sánchez', 'D.C.C. Rodolfo Salgado Rivera', 'Dr. Cornelio Yáñez Márquez — Investigador del Centro de Investigación en Computación, IPN'], meta: 'Taller presencial · Lab 2' },
    { time: '09:00', title: 'Construyendo tu ventaja desde cero', attendance: 'attended', meta: 'Conferencia magistral · Cancha Techada' },
    { time: '11:00 – 13:00', title: 'Ingeniería de Prompts y LLMs: Integración de Modelos de Lenguaje Avanzados en Aplicaciones con Python (II)', kind: 'workshop', speakers: ['M.C.I.C. Alan Carlos Curiel Consuelos', 'M.C.C. Antonello Garibaldi Rodríguez', 'D.C.C. Emmanuel Alejandro Ruiz Fonseca'], meta: 'Taller presencial · Lab 1' },
    { time: '11:00 – 13:00', title: 'De los Datos a la Predicción: Construcción de Modelos de Machine Learning con Scikit-Learn (II)', kind: 'workshop', speakers: ['D.C.C. Gerardo Acevedo Sánchez', 'D.C.C. Rodolfo Salgado Rivera', 'Dr. Cornelio Yáñez Márquez — Investigador del Centro de Investigación en Computación, IPN'], meta: 'Taller presencial · Lab 2' },
    { time: '13:00 – 17:00', title: 'Pensamiento Computacional Práctico: Decisiones, Bucles y Modularidad', kind: 'workshop', speakers: ['M.T.I. Cupertino Luna Trejo'], meta: 'Taller presencial · Lab 2' },
    { time: '13:00 – 16:00', title: 'Del Concepto al Prototipo: Diseño UI/UX Ágil con Inteligencia Artificial', kind: 'workshop', speakers: ['Ing. Arantxa Pérez Castillo'], meta: 'Taller presencial · Lab 6' },
    { time: '14:00 – 18:00', title: 'Houston, tenemos un bug: pruebas automatizadas y observabilidad en una app real, caso de uso OrbitaKids', kind: 'workshop', speakers: ['Ing. René Jesús Nochebuena Guerrero'], meta: 'Taller presencial · Lab 1', attendance: 'attended' },
  ]),
  ...op('viernes', 'attended', [
    { time: '09:00 – 10:30', title: 'Sí todo está saliendo bien, algo estás haciendo mal', attendance: 'cancelled', meta: 'Conferencia magistral · Cancha Techada' },
    { time: '09:00', title: '6ª Demostración de Proyectos Integradores 2026', kind: 'demo', speakers: ['Área de Tecnologías de la Información'], meta: 'Demostración · Cancha Techada', attendance: 'unknown' },
    { time: '10:30 – 11:00', title: 'Conferencia magistral (sin título en el programa oficial)', meta: 'Conferencia magistral · Cancha Techada' },
    { time: '11:00 – 11:30', title: '¿IA-tu sabes?', speakers: ['L.S.C.A. Raúl Eduardo Gonzalez Argote'], meta: 'Conferencia magistral · Cancha Techada' },
    { time: '11:30 – 12:00', title: 'Copilotos en el Aula: Código, Algoritmos y el Futuro de la Educación con IA', meta: 'Conferencia magistral · Cancha Techada' },
    { time: '12:00 – 12:30', title: 'Receso', kind: 'break', attendance: 'neutral' },
    { time: '12:45 – 13:30', title: '¿De qué escuela vienes?', speakers: ['I.T.I.C. Rodolfo J. Cuevas Cabrera'], meta: 'Conferencia magistral · Cancha Techada' },
    { time: '13:30 – 14:15', title: 'Del Código al Dato: Construyendo la Tecnología del Futuro', speakers: ['Ing. Uriel Arturo Leal Romero'], meta: 'Conferencia magistral · Cancha Techada' },
    { time: '14:15 – 15:00', title: 'Más Allá del Producto: Personas, Procesos e Innovación', speakers: ['I.T.I.C. Edith Calva Pacheco'], meta: 'Conferencia magistral · Cancha Techada' },
    { time: '15:00 – 15:45', title: 'Ecosistemas Digitales', speakers: ['M.B.A. Perla Salcedo Sánchez'], meta: 'Conferencia magistral · Cancha Techada' },
    { time: '15:45', title: 'Clausura', kind: 'closure', attendance: 'neutral' },
  ]),
];

export const attendedActivities = activities.filter((a) => a.status === 'attended');
export const cancelledActivities = activities.filter((a) => a.status === 'cancelled');

export const stats = {
  conferences: attendedActivities.filter((a) => a.type === 'conference').length,
  workshops: attendedActivities.filter((a) => a.type === 'workshop').length,
  evidences: attendedActivities.reduce((sum, a) => sum + a.evidence.length, 0),
  participationDays: days.filter((d) => d.status === 'participation').length,
  noAssignmentDays: days.filter((d) => d.status === 'no-assignment').length,
  cancelled: cancelledActivities.length,
  programActivities: activities.length,
  officialProgramActivities: officialProgram.length,
};

export const interests = [
  {
    icon: 'sparkles',
    title: 'Inteligencia artificial e innovación',
    text: 'Uno de los temas que más despierta mi interés es la inteligencia artificial, debido a las posibilidades que ofrece para desarrollar soluciones innovadoras, automatizar procesos y transformar la manera en que interactuamos con la tecnología.',
    related: 'PLN, estado actual de la IA, LLMs y agentes.',
  },
  {
    icon: 'shield',
    title: 'Inteligencia artificial responsable',
    text: 'Me interesa comprender cómo se pueden desarrollar sistemas de inteligencia artificial que sean responsables, transparentes e inclusivos, considerando que las decisiones tecnológicas también pueden generar consecuencias sociales.',
    related: 'Sesgos algorítmicos, transparencia y representación equitativa.',
  },
  {
    icon: 'lock',
    title: 'Ciberseguridad',
    text: 'Considero que la ciberseguridad es un área fundamental para mi formación profesional, ya que proteger la información y comprender los riesgos digitales son habilidades indispensables en el desarrollo de sistemas tecnológicos.',
    related: 'Ingeniería social y seguridad informática en la era de la IA.',
  },
  {
    icon: 'code',
    title: 'Desarrollo de software',
    text: 'Me interesa conocer nuevas herramientas y metodologías que me permitan mejorar mis habilidades de programación y desarrollar aplicaciones más eficientes, funcionales y adaptadas a las necesidades de los usuarios.',
    related: 'IA en desarrollo, pruebas automatizadas y copilotos en el aula.',
  },
  {
    icon: 'chart',
    title: 'Análisis de datos y bases de datos',
    text: 'Me interesa convertir información en decisiones: modelar datos, consultarlos con rigor y construir canalizaciones que hagan confiable cada resultado. Es el núcleo de mi formación en bases de datos en la nube.',
    related: 'Análisis estratégico, del código al dato y ecosistemas digitales.',
  },
  {
    icon: 'heart',
    title: 'Tecnología aplicada a la salud',
    text: 'Me llama la atención que la inteligencia artificial pueda apoyar la detección de patrones, el análisis de movimiento y el diagnóstico médico sin perder el valor del juicio profesional y la privacidad de las personas.',
    related: 'Marcha humana, machine learning en salud y diagnóstico aumentado.',
  },
  {
    icon: 'refresh',
    title: 'Actualización profesional',
    text: 'Considero importante mantenerme actualizada ante los cambios tecnológicos, especialmente porque las herramientas, metodologías y competencias requeridas en el ámbito profesional evolucionan constantemente.',
    related: 'Trayectorias profesionales, formación continua y aprendizaje deliberado.',
  },
];

export const growthSteps = [
  'Fortalecer mis habilidades de programación.',
  'Aprender nuevas herramientas de inteligencia artificial.',
  'Mejorar mis conocimientos en bases de datos y ciberseguridad.',
  'Desarrollar proyectos tecnológicos personales.',
  'Construir un portafolio profesional.',
  'Participar en cursos, talleres y eventos tecnológicos.',
  'Mantener una formación continua.',
];
