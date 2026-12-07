/**
 * Textos de los bloques de cada página, en español (A1, fase 2).
 * Orden y nombres = wireframes de A2 (docs/ux/wireframes/). Mensajes = docs/contenido/mapa-de-mensajes.md.
 * Los metadatos SEO (title, description) están en src/content/paginas/es/.
 *
 * Reglas:
 * - Cifras tal cual, sin "+": solo las del PDF de marca.
 * - Datos simulados con comentario `DEMO:` (docs/datos-demo.md). Buscar: grep -rn "DEMO" src/i18n
 * - Lo que falta va como `TODO:` en un comentario; nunca se muestra "TODO" en pantalla.
 * - Tuteo en todo el sitio; "usted" en formularios y fichas del Laboratorio (datos-demo §5).
 * - {así} = valor que pone la plantilla.
 */
export const bloques = {
  inicio: {
    hero: {
      h1: 'Café de San Martín, de la finca a la taza.',
      bajada: 'Hijos de productores, formados con estándares internacionales, para transformar la caficultura de nuestra región.',
      fotosAlt: [
        'Grupo de jóvenes junto a las camas de secado de café, con montañas de San Martín al fondo', // TODO: ajustar si A5 recorta IMG 17 a camas de secado y montañas (sistema.md §7)
        'Sala de cata con paredes de ladrillo: el equipo cata café en una mesa larga',
        'Manos que sostienen cerezas de café maduras recién cosechadas',
      ],
    },
    presentacion: {
      titulo: 'Escuela y laboratorio de café, en Moyobamba.',
      texto: 'Casharpitas es tu aliado en calidad, formación y procesamiento de café especial, ya seas productor, cooperativa, tostador o alguien que quiere aprender.',
      lema: 'Poco floro, más acción, más café.',
      hechos: [
        { cifra: '150', texto: 'productores de CAPISAM con asesoría técnica ad honorem' },
        { cifra: '8', texto: 'jóvenes formados en catación y barismo que hoy trabajan en el sector café' },
        { cifra: 'Primera', texto: 'clasificación a Taza de Excelencia desde nuestra zona' },
      ],
      cta: 'Conoce nuestra historia',
    },
    manifiesto: {
      frases: [
        'Crecimos oyendo «si no estudias, terminarás cultivando café».',
        'Estudiamos café y volvimos a la finca.',
        'El café nunca fue el problema. La mirada que teníamos sobre él, sí.',
      ],
      firma: 'Casharpitas, Moyobamba',
      enlace: 'Por qué nos llamamos Casharpitas',
    },
    escuela: {
      sobretitulo: 'Escuela Café del Huerto',
      titulo: 'Certifícate en café sin salir de San Martín.',
      prueba: 'Organizamos las primeras certificaciones oficiales SCA en Moyobamba.',
      rutasTitulo: 'Cinco rutas, diez cursos',
    },
    laboratorio: {
      sobretitulo: 'Laboratorio',
      titulo: 'Del lote a la taza, y de vuelta a la finca.',
      bajada: 'Catamos tu café, encontramos qué lo frena y te acompañamos a corregirlo en campo.',
      resultado: 'Menos pérdidas. Más criterio. Más valor.',
      verServicios: 'Ver servicios',
      fotoAlt: 'Familia de productores de San Martín mostrando muestras de café verde', // IMG 09
    },
    cafe: {
      sobretitulo: 'Perro Bravo · el café de Casharpitas',
      titulo: 'Cinco ediciones. Un origen: San Martín.',
      escenaTitulo: 'De la cereza a la bolsa',
      escenaCapas: ['La etiqueta', 'El grano tostado', 'El grano oro', 'La cereza'],
      escenaAlt: 'La bolsa de Perro Bravo se abre en capas: etiqueta, grano tostado, grano oro y cereza de café',
    },
    nosotros: {
      titulo: 'Somos hijos de productores.',
      texto: 'Nacimos entre cafetales, estudiamos café y volvimos a la finca para mejorar y continuar el legado familiar.',
      nombre: 'Casharpitas es como se le dice en la región al café de descarte. Lo elegimos a propósito: ningún café merece llamarse malo.',
      cta: 'Conoce al equipo',
      fotoAlt: 'Grupo de alumnos con mandil junto al equipo de Casharpitas tras una jornada de cata', // IMG 05; TODO: ajustar si A5 elige otra foto de grupo
    },
    bandaCta: {
      titulo: '¿Tienes un lote?',
      texto: 'Catamos tu café y te decimos qué cambiar en la finca.',
      secundario: 'Dejar mis datos',
    },
  },

  /** Las 5 rutas aprobadas en la Puerta 1. La clave coincide con `route` de cada curso. */
  rutas: {
    'empieza-aqui': {
      nombre: 'Empieza aquí',
      linea: 'Para quien nunca ha estudiado café.',
      fotoAlt: 'Clase teórica de introducción al café con proyector en la escuela Café del Huerto', // TODO: ajustar si A5 elige otra foto definitiva
    },
    barra: {
      nombre: 'Barra',
      linea: 'Para quien quiere trabajar detrás de la barra.',
      fotoAlt: 'Práctica de barismo y preparación de café en barra durante un curso', // CURSOS/IMG 12–15
    },
    cata: {
      nombre: 'Cata',
      linea: 'Para quien quiere evaluar café como profesional.',
      fotoAlt: 'Jóvenes con mandiles catando café alrededor de una mesa en la escuela Café del Huerto', // ESCUELA/IMG 13
    },
    'tueste-y-cafe-verde': {
      nombre: 'Tueste y café verde',
      linea: 'Para quien compra, acopia o tuesta café.',
      fotoAlt: 'Análisis físico de granos de café verde sobre la mesa del laboratorio', // ESCUELA/IMG 06
    },
    'a-tu-medida': {
      nombre: 'A tu medida',
      linea: 'Para equipos, cooperativas e instituciones.',
      fotoAlt: 'Grupo de participantes al cierre de un curso de café en Moyobamba', // TODO: ajustar si A5 elige otra foto definitiva
    },
  },

  escuela: {
    hero: {
      sobretitulo: 'Escuela Café del Huerto · Moyobamba',
      h1: 'Certifícate en café sin salir de San Martín.',
      bajada: 'Cursos con certificación SCA y CQI, presenciales, en Moyobamba. Precio y fechas: consultar.',
      pruebas: [
        'Instructores autorizados por la SCA',
        'Primeras certificaciones oficiales SCA en Moyobamba',
        '8 jóvenes formados que hoy trabajan en el sector café',
      ],
      fotoAlt: 'Cafetería y aula con mural donde alumnos practican en la escuela Café del Huerto', // IMG 06
    },
    rutas: {
      titulo: 'Elige tu ruta',
      bajada: 'Empieza por lo que quieres hacer. Cada ruta te lleva a sus cursos.',
    },
    porDonde: {
      titulo: '¿Por dónde empiezo?',
      casos: [
        { caso: 'Nunca estudié café', respuesta: 'Empieza con Introduction to Coffee o con el nivel Foundation de cualquier curso SCA.', cursos: ['introduction-to-coffee'] },
        { caso: 'Trabajo en barra', respuesta: 'Barista Skills para el espresso y la leche; Brewing para los filtrados.', cursos: ['barista-skills', 'brewing'] },
        { caso: 'Quiero catar como profesional', respuesta: 'Coffee Cupping, luego CVA for Cuppers o Sensory Professional, y después Q Arabica Grader.', cursos: ['coffee-cupping', 'cva-for-cuppers', 'q-arabica-grader'] },
      ],
      cta: 'Te orientamos por WhatsApp',
    },
    comoEs: {
      titulo: 'Así se estudia con nosotros',
      puntos: [
        {
          titulo: 'En la barra',
          texto: 'Preparas, fallas y vuelves a preparar. Con la máquina enfrente, no en diapositivas.',
          fotoAlt: 'Alumna preparando café en la barra durante una clase práctica', // TODO: ajustar según la foto definitiva de A5
        },
        {
          titulo: 'En la mesa de cata',
          texto: 'Catas café de San Martín con protocolo, taza por taza.',
          fotoAlt: 'Tazas alineadas en la mesa de cata durante una evaluación con protocolo', // TODO: ajustar según la foto definitiva de A5
        },
        {
          titulo: 'En la finca',
          texto: 'Al lado del tanque de fermentación, del módulo de secado y de la mesa de selección.',
          fotoAlt: 'Recorrido práctico en una finca de café junto a camas de secado en San Martín', // TODO: ajustar según la foto definitiva de A5
        },
        {
          titulo: 'Con quien sabe',
          texto: 'Instructores autorizados por la SCA. Jens es docente autorizado en Postcosecha por el CQI.',
          fotoAlt: 'Instructor de Casharpitas guiando una sesión de catación con alumnos', // TODO: ajustar según la foto definitiva de A5
        },
      ],
      cupos: 'Cupos limitados por grupo.', // DEMO: datos-demo §6
      cta: 'Conoce al equipo',
      videoAlt: 'Cata de café: cucharas que prueban tazas en una mesa de cata',
    },
    tabla: {
      titulo: 'Todos los cursos',
      columnas: { curso: 'Curso', ruta: 'Ruta', entidad: 'Certifica', niveles: 'Niveles', duracion: 'Duración', modalidad: 'Modalidad' },
    },
    faq: [
      { p: '¿El certificado es oficial?', r: 'Sí. Somos instructores autorizados por la SCA y organizamos las primeras certificaciones oficiales SCA en Moyobamba. Los cursos SCA los certifica la Specialty Coffee Association; Q Arabica Grader, el Coffee Quality Institute (CQI).' },
      { p: '¿Necesito experiencia?', r: 'No. Empieza con Introduction to Coffee o con el nivel Foundation de cualquier curso SCA. Solo Q Arabica Grader pide experiencia previa en cata.', demo: true }, // DEMO: requisito de Q Arabica Grader (datos-demo §1)
      { p: '¿Cuánto cuesta y cuándo empieza?', r: 'Precio y fechas: consultar. Escríbenos por WhatsApp y te contamos la próxima fecha. Te respondemos en el día.', demo: true }, // DEMO: respuesta en el día (datos-demo §6)
      { p: '¿Cómo separo mi cupo?', r: 'Los cupos son limitados por grupo. Escríbenos por WhatsApp y separas tu vacante con un adelanto.', demo: true }, // DEMO: datos-demo §6
      { p: '¿Dónde son las clases?', r: 'En Moyobamba, en nuestra escuela Café del Huerto. Algunas prácticas son en finca.' }, // TODO: dirección exacta por confirmar
      { p: '¿Hacen cursos para empresas o cooperativas?', r: 'Sí. Armamos cursos a medida para cafeterías, cooperativas e instituciones, en nuestra escuela o donde está tu equipo.' },
      { p: '¿Sirve para conseguir trabajo?', r: 'Ocho jóvenes que formamos en catación y barismo hoy trabajan en empresas del sector café.' },
    ],
    bandaCta: {
      titulo: 'Separa tu cupo en el próximo grupo.',
    },
  },

  laboratorio: {
    hero: {
      sobretitulo: 'Laboratorio de café · Moyobamba',
      h1: 'Del lote a la taza, y de vuelta a la finca.',
      bajada: 'Catamos su café, encontramos qué lo frena y lo acompañamos a corregirlo en campo.',
      pruebas: [
        '150 productores de CAPISAM con asesoría técnica ad honorem',
        'Primera clasificación a Taza de Excelencia desde nuestra zona',
        'Certificación Q Processing Professional (CQI)',
      ],
      antes: 'Café verde',
      despues: 'Café tostado',
    },
    queHacemos: {
      titulo: 'Qué hacemos',
      bajada: 'No son consultorías de escritorio: es conocimiento práctico que se queda en su finca.',
      servicios: [
        { titulo: 'Catación y perfilamiento', texto: 'Catamos cada lote para convertir la taza en decisiones de mejora.' },
        { titulo: 'Evaluación de calidad por lote', texto: 'Revisamos el lote y su potencial comercial con estándares de calidad.' },
        { titulo: 'Mejora de postcosecha', texto: 'Fermentación controlada, secado técnico y menos mermas.' },
        { titulo: 'Acompañamiento a productores', texto: 'Asistencia en finca y seguimiento técnico, campaña tras campaña.' },
        { titulo: 'Formación práctica en campo', texto: 'Talleres donde se aprende haciendo, con las herramientas en la mano.' },
        { titulo: 'Capacitación a jóvenes', texto: 'Formación técnica y comercial para el relevo en el café.' },
      ],
      cta: 'Vea qué puede pedir hoy',
    },
    metodo: {
      titulo: 'Cómo trabajamos',
      pasos: [
        { titulo: 'Observamos en campo', texto: 'Empezamos donde nace la calidad: en el cafetal y en el beneficio.' },
        { titulo: 'Medimos en taza', texto: 'Catamos y medimos el potencial real del café.' },
        { titulo: 'Ajustamos procesos', texto: 'Corregimos con datos: fermentación, secado y manejo del lote.' },
        { titulo: 'Transferimos aprendizaje', texto: 'Su equipo se queda con el conocimiento para hacerlo solo.' },
      ],
      cierre: 'Menos pérdidas. Más criterio. Más valor.',
    },
    fichas: {
      titulo: 'Qué puede pedir hoy',
      comun: 'Sin volumen mínimo para el análisis; las asesorías se acuerdan por campaña. Trabajamos en todo el Perú con coordinación previa.', // DEMO: datos-demo §3
    },
    muestras: {
      titulo: 'Envíe su muestra',
      pasos: [
        'Prepare 1 kg de café pergamino o 350 g de café oro.',
        'Rotule la bolsa con su nombre, el lote, la variedad y el proceso.',
        'Envíela a nuestra dirección en Moyobamba y avísenos por WhatsApp.',
      ], // DEMO: datos-demo §3 (y TODO: dirección por confirmar)
      resultado: 'Recibe el informe en PDF en 5 días hábiles.', // DEMO: datos-demo §3
      cta: 'Avisar que envío mi muestra',
    },
    cafeVerde: {
      titulo: 'Café verde por consulta',
      texto: 'Lotes de café verde de los productores que acompañamos. Escríbanos y le contamos qué hay disponible.', // DEMO: datos-demo §3 (sin volúmenes ni puntajes)
      cta: 'Consulte lotes disponibles',
    },
    visitas: {
      titulo: 'Visítenos',
      texto: 'Conozca el laboratorio y Casharpitas Farm, nuestra parcela demostrativa. Con cita previa.', // DEMO: visitas con cita (datos-demo §3)
      cta: 'Agendar visita',
      fotoAlt: 'Grupo de productores y técnicos en una finca de café en San Martín',
    },
    resultados: {
      titulo: 'Lo que ya hicimos',
      hechos: [
        'Mejoramos la calidad y productividad de 150 productores de CAPISAM, con asesoría técnica ad honorem.',
        'Logramos clasificar por primera vez a Taza de Excelencia desde nuestra zona.',
        'Organizamos el primer concurso de catadores de San Martín.',
        'Acompañamos a productores en el procesamiento de café para exportación.',
        'Validamos prácticas en nuestra propia parcela demostrativa, Casharpitas Farm.',
      ],
      cta: 'Conozca al equipo',
      fotoAlt: 'Productoras de café y técnicos revisando muestras de café en campo en San Martín', // ASISTENCIA/IMG 18 o IMG 03/20; TODO: ajustar según foto final
    },
    faq: [
      { p: '¿Cuánto cuesta?', r: 'Depende del servicio y del volumen: consúltenos por WhatsApp. No hay volumen mínimo para el análisis de lote; las asesorías se acuerdan por campaña.', demo: true }, // DEMO: datos-demo §3
      { p: '¿Trabajan fuera de San Martín?', r: 'Sí. Hacemos asesorías y capacitaciones en todo el Perú, con coordinación previa. Las muestras pueden llegar desde cualquier lugar del país.', demo: true }, // DEMO: datos-demo §3
      { p: '¿Cómo envío una muestra?', r: 'Envíe 1 kg de pergamino o 350 g de café oro a nuestra dirección en Moyobamba, con su nombre, lote, variedad y proceso. Recibe el informe en PDF en 5 días hábiles.', demo: true }, // DEMO: datos-demo §3. TODO: dirección por confirmar
      { p: '¿Puedo conocerlos antes?', r: 'Sí. Visite el laboratorio y Casharpitas Farm con cita previa por WhatsApp.', demo: true }, // DEMO: datos-demo §3
      { p: '¿Venden café verde?', r: 'Sí, lotes de los productores que acompañamos, por consulta. Escríbanos y le contamos qué hay disponible.', demo: true }, // DEMO: datos-demo §3
      { p: '¿Tienen resultados reales?', r: 'Asesoramos a 150 productores de CAPISAM, logramos la primera clasificación a Taza de Excelencia desde nuestra zona y organizamos el primer concurso de catadores de San Martín.' },
    ],
    hablemos: {
      titulo: 'Hablemos de su lote',
      bajada: 'Cuéntenos qué café tiene y qué necesita. Le respondemos en el día.', // DEMO: respuesta en el día (datos-demo §6)
    },
  },

  cafe: {
    hero: {
      sobretitulo: 'Perro Bravo · el café de Casharpitas',
      h1: 'Cinco ediciones. Un origen: San Martín.',
      selector: 'Elige tu edición',
      logoAlt: 'Perro Bravo',
    },
    cualElijo: {
      titulo: '¿Cuál elijo?',
      opciones: [
        { gusto: 'Dulce y chocolatoso', edicion: 'old-times' },
        { gusto: 'Floral y delicado', edicion: 'floral' },
        { gusto: 'Frutal', edicion: 'funky' },
        { gusto: 'Dulce profundo', edicion: 'mieles-negras' },
        { gusto: 'Intenso', edicion: 'robusta' },
      ],
    },
    envios: {
      titulo: 'Envíos y pago',
      bloques: [
        { titulo: 'Envío a todo el Perú', texto: 'Por agencia, de 2 a 5 días hábiles. El costo depende del destino y te lo decimos al confirmar. En Moyobamba, sin costo.' },
        { titulo: 'En grano o molido', texto: 'Para filtro, espresso, prensa francesa o moka. Tú eliges.' },
        { titulo: 'Recién tostado', texto: 'Tostamos cada semana. La fecha de tueste va en cada bolsa.' },
        { titulo: 'Pago', texto: 'Transferencia o billetera digital. Lo coordinamos por WhatsApp.' },
      ], // DEMO: todo el bloque (datos-demo §2)
    },
    quienLoHace: {
      titulo: 'Quién lo hace',
      texto: 'Perro Bravo es la marca de café de Casharpitas. Lo respalda un equipo certificado en cata y tueste: Q Grader, Roasting Professional y Brewing Intermediate.',
      tueste: 'Lo tostamos cada semana en nuestro laboratorio de Moyobamba y lo envasa Línea Verde Remasa S.A.C.', // DEMO: quién tuesta (datos-demo §4)
      remate: 'Ningún café merece llamarse malo. Pruébalo.',
      ctaNosotros: 'Conoce a Casharpitas',
      ctaEscuela: '¿Quieres aprender a catar?',
      fotoAlt: 'Ramas de cafeto con cerezas maduras en una finca de San Martín',
    },
    faq: [
      { p: '¿Llega a mi ciudad?', r: 'Sí, enviamos a todo el Perú por agencia, de 2 a 5 días hábiles. El costo depende del destino y te lo decimos por WhatsApp al confirmar. En Moyobamba lo llevamos sin costo.', demo: true }, // DEMO: datos-demo §2
      { p: '¿En grano o molido?', r: 'Como prefieras: en grano o molido para filtro, espresso, prensa francesa o moka.', demo: true }, // DEMO: datos-demo §2
      { p: '¿Qué tan fresco es?', r: 'Tostamos cada semana y la fecha de tueste va en cada bolsa.', demo: true }, // DEMO: datos-demo §2
      { p: '¿Cómo pago?', r: 'Por transferencia o billetera digital; lo coordinamos por WhatsApp.', demo: true }, // DEMO: datos-demo §2
      { p: '¿Qué tiene que ver Perro Bravo con Casharpitas?', r: 'Perro Bravo es la marca de café de Casharpitas.' },
      { p: '¿«Casharpitas» no es café malo?', r: 'Así se le dice en la región al café de descarte, y usamos el nombre a propósito: ningún café merece llamarse malo. Pruébalo y nos cuentas.' },
    ],
    bandaCta: {
      titulo: 'Cinco ediciones. Un origen. Pide la tuya.',
    },
  },

  cafeEdicion: {
    preparar: { titulo: 'Cómo prepararlo', cta: 'Aprende a prepararlo en nuestra escuela' },
    bandaCta: { titulo: 'Pide {edicion} hoy.' },
    logoAlt: 'Perro Bravo',
    bolsaAlt: 'Bolsa de café Perro Bravo {edicion}, 250 g', // la imagen es un mockup IA o la bolsa del catálogo (aprobado para la demo)
  },

  cursoFicha: {
    bandaCta: { titulo: 'Separa tu cupo en {curso}.' },
    donde: 'Moyobamba, escuela Café del Huerto', // TODO: dirección exacta por confirmar
    galeriaAlt: [
      'Práctica de extracción y preparación de café en barra durante un curso',
      'Alumnos catando café con protocolo en la mesa de cata de Café del Huerto',
      'Evaluación física de muestras de café verde en clase',
      'Jornada práctica en una finca de café de San Martín',
    ], // TODO: ajustar según las 3–4 fotos definitivas que elija A5 por ruta o curso
  },

  nosotros: {
    hero: {
      h1: 'Somos hijos de productores de café.',
      bajada: 'Estudiamos café y volvimos a la finca.',
      fotoAlt: 'El equipo de Casharpitas y jóvenes caficultores en una finca de San Martín',
    },
    nombre: {
      titulo: 'Por qué «Casharpitas»',
      cta: 'Prueba nuestro café',
      fotoAlt: 'Manos que sostienen cerezas de café maduras',
    },
    logros: {
      titulo: 'Lo que hemos logrado',
      mapaAlt: 'Mapa simplificado de San Martín con Moyobamba marcado',
      hitos: [
        'Organizamos las primeras certificaciones oficiales SCA en Moyobamba.',
        'Organizamos el primer concurso de catadores de San Martín.',
        'Logramos clasificar por primera vez a Taza de Excelencia desde nuestra zona.',
        'Mejoramos la calidad y productividad de 150 productores de CAPISAM, con asesoría técnica ad honorem.',
        'Formamos 8 jóvenes en catación y barismo que hoy trabajan en empresas del sector café.',
        'Un alumno nuestro quedó en 3.er lugar en un concurso regional de catadores.',
        'Leslie Guerra, nuestra CEO, ganó un torneo macrorregional de filtrados en Cajamarca.',
        'Acompañamos a productores en el procesamiento de café para exportación.',
        'Participamos en ferias internacionales de café y nos formamos en Colombia.',
        'Tenemos nuestra parcela demostrativa, Casharpitas Farm, donde validamos prácticas en campo.',
      ], // TODO: años de cada hito (no se simulan)
    },
    equipo: {
      titulo: 'El equipo',
      bajada: 'Somos cinco personas entre calidad, formación, procesamiento y gestión. Hijos del café, formados en café y trabajando por el café.',
      certificacionesTitulo: 'Nuestras certificaciones',
      certificaciones: ['Licencia Q Grader', 'Sensory Professional (SCA)', 'Q Processing Professional (CQI)', 'Roasting Professional (SCA)', 'Brewing Intermediate (SCA)', 'Barista Intermediate (SCA)'],
      carruselAlt: [
        'El equipo de Casharpitas guiando una mesa de catación en la escuela Café del Huerto',
        'Asistencia técnica con productores evaluando muestras de café verde',
        'El equipo de Casharpitas en su stand durante una feria regional de café',
        'Premiación de un encuentro regional de café con el equipo de Casharpitas',
        'Recorrido del equipo junto a productores en una finca de San Martín',
        'Grupo de alumnos y docentes con mandiles al finalizar un curso en Moyobamba',
      ], // TODO: ajustar si A5 cambia la selección de fotos del carrusel (sin menores en primer plano)
    },
    pilares: {
      titulo: 'Lo que nos mueve',
      items: [
        { titulo: 'Calidad en taza', texto: 'Catamos cada lote para convertir la taza en decisiones de mejora.' },
        { titulo: 'Formación que aterriza', texto: 'Lo que se aprende en el aula se aplica en la finca.' },
        { titulo: 'Procesamiento preciso', texto: 'Fermentación y secado con control, no al azar.' },
        { titulo: 'Trazabilidad útil', texto: 'Registros por lote para repetir lo que funciona.' },
        { titulo: 'Relevo con orgullo', texto: 'Jóvenes que eligen quedarse en el café.' },
        { titulo: 'Más valor al mercado', texto: 'Un café mejor pagado para quien lo produce.' },
      ],
    },
    vision: {
      titulo: 'Hacia dónde vamos',
      items: [
        'Una escuela de catación y barismo permanente para productores, jóvenes y apasionados del café.',
        'Un laboratorio de uso gratuito para evaluar café y decidir con la taza.',
        'Competencias locales y nacionales que den orgullo al café de San Martín.',
        'Un centro de procesamiento más grande, con procesos estándar.',
        'Mejores oportunidades para nuestros socios a través del cooperativismo.',
      ], // Visión del PDF: rotular como meta, nunca como servicio actual
    },
    bandaCta: { titulo: '¿Qué te trae por aquí?' },
  },

  contacto: {
    hero: {
      h1: 'Hablemos de café.',
      bajada: 'Escríbenos por el canal que prefieras. Te respondemos en el día.', // DEMO: respuesta en el día (datos-demo §6)
    },
    formulario: { titulo: 'O déjanos tu mensaje' },
    donde: {
      titulo: 'Dónde estamos',
      texto: 'En Moyobamba, San Martín.',
      mapaAlt: 'Mapa de Moyobamba, San Martín',
      muestrasTitulo: 'Envío de muestras',
      muestrasTexto: 'Envía tus muestras a esta dirección, rotuladas con tu nombre, lote, variedad y proceso.', // DEMO: datos-demo §3. TODO: dirección por confirmar
      muestrasCta: 'Cómo enviar una muestra',
    },
    atajos: {
      titulo: 'Atajos',
      items: [
        { texto: '¿Quieres estudiar?', destino: 'Escuela' },
        { texto: '¿Tienes un lote?', destino: 'Laboratorio' },
        { texto: '¿Quieres café?', destino: 'Café' },
      ],
    },
  },

  gracias: {
    h1: '¡Recibimos tu mensaje!',
    texto: 'Te respondemos en el día.', // DEMO: datos-demo §6
    urgente: '¿Es urgente? Escríbenos por WhatsApp.',
    volver: 'Volver a {pagina}',
  },

  noEncontrada: {
    h1: 'Esta página no existe.',
    texto: 'O se fue a secar al sol. Elige tu puerta:',
    en: 'This page does not exist. Choose where to go:',
  },
} as const;
