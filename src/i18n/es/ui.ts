/**
 * Etiquetas de interfaz en español (A1). Cabecera, pie, botones, formulario, accesibilidad.
 * Los textos de cada sección de página están en ./bloques.ts.
 * Datos simulados: comentario `DEMO:` (docs/datos-demo.md). Buscar con: grep -rn "DEMO" src/i18n
 * Marcadores {así} = valores que pone la plantilla (curso, edición, precio…).
 */
export const ui = {
  sitio: {
    nombre: 'Casharpitas',
    lema: 'Poco floro, más acción, más café.',
    descripcionCorta: 'Escuela y laboratorio de café de San Martín.',
    perroBravo: 'Perro Bravo',
    perroBravoNota: 'Perro Bravo es la marca de café de Casharpitas.',
  },

  a11y: {
    saltarAlContenido: 'Saltar al contenido',
    menuPrincipal: 'Menú principal',
    abrirMenu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
    migas: 'Estás en',
    pausarCarrusel: 'Pausar el carrusel',
    reanudarCarrusel: 'Reanudar el carrusel',
    pausarVideo: 'Pausar el video',
    reproducirVideo: 'Reproducir el video',
    rutasNav: 'Rutas de aprendizaje',
    enEstaPagina: 'En esta página',
    campoTrampa: 'No completes este campo',
    anterior: 'Anterior',
    siguiente: 'Siguiente',
    diapositiva: 'Foto {n} de {total}',
    compararCafe: 'Comparar café verde y café tostado',
    abreEnNuevaPestana: '(se abre en una pestaña nueva)',
    abreWhatsapp: '(abre WhatsApp)',
    inicio: 'Casharpitas, ir al inicio',
  },

  idioma: {
    etiqueta: 'Idioma',
    es: 'Español',
    en: 'English',
    sinTraduccion: 'Esta página aún no está en inglés. Te llevamos a la sección.',
  },

  nav: {
    escuela: 'Escuela',
    laboratorio: 'Laboratorio',
    cafe: 'Café',
    cafeSub: 'Perro Bravo',
    nosotros: 'Nosotros',
    contacto: 'Contacto',
    menu: 'Menú',
    whatsapp: 'WhatsApp',
  },

  /** Las 3 puertas (Inicio, menú móvil, banda de Nosotros, 404). */
  puertas: {
    aprender: { titulo: 'Quiero aprender', promesa: 'Fórmate en café con certificación oficial, sin ir a Lima.', corta: 'Cursos con certificación', cta: 'Ver cursos' },
    organizacion: { titulo: 'Soy organización', promesa: 'Catamos tu lote y te decimos qué cambiar en la finca.', corta: 'Catamos tu lote', cta: 'Hablemos de tu lote' },
    cafe: { titulo: 'Quiero café', promesa: 'Cinco ediciones. Un origen: San Martín.', corta: 'Perro Bravo · 5 ediciones', cta: 'Ver ediciones' },
  },

  botones: {
    whatsapp: 'Escríbenos por WhatsApp',
    inscribete: 'Inscríbete',
    inscribeteWhatsapp: 'Inscríbete por WhatsApp',
    verCurso: 'Ver curso',
    verCursos: 'Ver los 10 cursos',
    prefieroFormulario: 'Prefiero un formulario',
    pedirWhatsapp: 'Pedir por WhatsApp',
    pedirEdicion: 'Pedir {edicion} por WhatsApp',
    pedirEdicionCorto: 'Pedir {edicion} · {precio}',
    verFicha: 'Ver ficha completa',
    verEdiciones: 'Ver las 5 ediciones',
    hablemosLote: 'Hablemos de tu lote',
    hablemosLoteUsted: 'Hablemos de su lote',
    dejarDatos: 'Prefiero dejar mis datos',
    consultarServicio: 'Consultar este servicio',
    porFormulario: 'Por formulario',
    enviar: 'Enviar',
    enviarCorreo: 'Enviar un correo',
    abrirMapa: 'Abrir en Google Maps',
    volverInicio: 'Volver al inicio',
    otraDuda: '¿Otra duda? Escríbenos',
    otraDudaUsted: '¿Otra pregunta? Escríbanos',
    /** Etapa 2: oculto en la etapa 1 (decisión de la Puerta 1). */
    agregarCarrito: 'Agregar al carrito',
    avisameVuelva: 'Avísame por WhatsApp cuando vuelva',
  },

  curso: {
    certifica: 'Certifica',
    niveles: 'Niveles',
    duracion: 'Duración',
    modalidad: 'Modalidad',
    modalidades: { presencial: 'Presencial', virtual: 'Virtual', mixto: 'Presencial y virtual' },
    lugar: 'Lugar',
    lugarValor: 'Moyobamba, escuela Café del Huerto',
    precioFechas: 'Precio y fechas',
    consultar: 'Consultar',
    precioFechasConsultar: 'Precio y fechas: consultar',
    cupos: 'Cupos limitados por grupo', // DEMO: datos-demo §6
    requisitos: 'Requisitos',
    queAprendes: 'Qué aprendes',
    paraQuien: 'Para quién es',
    queSigue: 'Qué sigue después',
    comoEs: 'Cómo es el curso',
    certificadores: { SCA: 'SCA', CQI: 'CQI', propio: 'Casharpitas' },
    certificadoresLargo: { SCA: 'Specialty Coffee Association', CQI: 'Coffee Quality Institute', propio: 'Casharpitas' },
    cursosEnRuta: '{n} cursos',
    cursoEnRuta: '1 curso',
    separaCupo: 'Separa tu cupo en {curso}.',
  },

  edicion: {
    variedad: 'Variedad',
    proceso: 'Proceso',
    origen: 'Origen',
    peso: 'Peso',
    notas: 'Notas en taza',
    cuerpo: 'Cuerpo',
    posgusto: 'Posgusto',
    presentaciones: 'Presentaciones',
    molienda: { grano: 'En grano', filtro: 'Molido para filtro', espresso: 'Molido para espresso', prensa: 'Molido para prensa francesa', moka: 'Molido para moka' },
    tueste: 'Tueste',
    tuesteValor: 'Semanal, con la fecha en cada bolsa', // DEMO: datos-demo §2
    envasado: 'Envasado por',
    tostado: 'Café tostado',
    precio: 'Precio',
    agotada: 'Agotada por ahora',
    letraChica: 'En grano o molido a tu método. Envío a todo el Perú en 2 a 5 días hábiles; en Moyobamba, sin costo.', // DEMO: datos-demo §2
    otras: 'Otras ediciones',
    fichaTecnica: 'Ficha técnica',
  },

  servicio: {
    incluye: 'Qué incluye',
    muestra: 'Muestra',
    resultados: 'Resultados',
    precio: 'Precio',
    consultar: 'Consultar',
    publicos: { cooperativa: 'Cooperativas', productor: 'Productores', tostador: 'Tostadores e importadores', cafeteria: 'Cafeterías', institucion: 'Instituciones' },
  },

  contacto: {
    whatsapp: 'WhatsApp',
    correo: 'Correo',
    instagram: 'Instagram',
    direccion: 'Dirección',
    direccionPendiente: '(por confirmar)', // TODO: quitar cuando se confirme ADDRESS
    horario: 'Horario',
    horarioValor: 'Lunes a sábado, 8:00–18:00', // DEMO: datos-demo §6 (ver HOURS en src/config.ts)
    respuesta: 'Te respondemos en el día.', // DEMO: datos-demo §6
    respuestaUsted: 'Le respondemos en el día.', // DEMO: datos-demo §6
  },

  /** Mensajes prellenados de WhatsApp generales. Los de curso, servicio y edición están en cada entrada de src/content/. */
  whatsapp: {
    general: 'Hola, vengo de la web de Casharpitas y quiero información.',
    escuela: 'Hola, vi la web de la escuela. Quiero estudiar café y no sé por qué curso empezar.',
    laboratorio: 'Hola, vi la web del laboratorio. Somos ___ y queremos hablar de nuestro lote.',
    cafe: 'Hola, vi la web de Perro Bravo y quiero pedir café.',
    muestra: 'Hola, vi la web del laboratorio. Les vamos a enviar una muestra de ___ (lote: ___). ¿A qué dirección la mandamos?',
    cafeVerde: 'Hola, vi la web del laboratorio. Somos ___ y queremos saber qué lotes de café verde tienen disponibles.',
    visita: 'Hola, vi la web y queremos agendar una visita al laboratorio y a Casharpitas Farm. Somos ___ personas. Fecha tentativa: ___.',
    nivel: 'nivel: ___',
  },

  form: {
    titulo: '¿En qué te ayudamos?',
    tituloUsted: '¿En qué le ayudamos?',
    tipo: {
      etiqueta: '¿En qué te ayudamos?',
      curso: 'Quiero inscribirme en un curso',
      organizacion: 'Soy organización / quiero hablar de mi lote',
      cafe: 'Quiero comprar café',
      otra: 'Otra consulta',
    },
    nombre: 'Nombre',
    organizacion: 'Organización',
    tipoOrganizacion: {
      etiqueta: 'Tipo de organización',
      cooperativa: 'Cooperativa o asociación',
      productor: 'Productor',
      tostador: 'Tostador o importador',
      cafeteria: 'Cafetería',
      institucion: 'Institución',
      otro: 'Otro',
    },
    servicio: {
      etiqueta: 'Servicio de interés',
      cafeVerde: 'Café verde',
      visita: 'Visita al laboratorio o a la finca',
      otro: 'Otro',
    },
    volumen: 'Volumen aproximado (opcional)',
    volumenAyuda: 'Por ejemplo: 20 quintales, 3 lotes.',
    region: 'Región',
    curso: 'Curso',
    nivel: 'Nivel (si aplica)',
    ediciones: 'Edición o ediciones',
    molienda: 'En grano o molido (¿para qué método?)',
    cantidad: 'Cantidad de bolsas',
    ciudad: 'Ciudad de envío',
    whatsapp: 'WhatsApp',
    correo: 'Correo',
    unoObligatorio: 'Déjanos tu WhatsApp o tu correo (uno de los dos).',
    mensaje: 'Mensaje',
    mensajeAyuda: 'Cuéntanos lo que necesitas.',
    consentimiento: 'Acepto que Casharpitas use estos datos para responderme, según la {politica}.',
    politica: 'política de privacidad',
    opcional: '(opcional)',
    obligatorio: '(obligatorio)',
    enviando: 'Enviando…',
    errores: {
      requerido: 'Este campo es obligatorio.',
      contacto: 'Escribe tu WhatsApp o tu correo para poder responderte.',
      correo: 'Revisa el correo: parece incompleto (ejemplo: nombre@correo.com).',
      telefono: 'Revisa el número: escribe 9 dígitos (ejemplo: 986 429 960).',
      consentimiento: 'Necesitamos tu permiso para responderte.',
      envio: 'No pudimos enviar el formulario. Inténtalo de nuevo o escríbenos por WhatsApp.',
    },
  },

  /** Formulario de Laboratorio (#hablemos), en «usted» (datos-demo §5). Solo las claves que cambian; el resto sale de `form`. */
  formUsted: {
    tipoEtiqueta: '¿En qué le ayudamos?',
    unoObligatorio: 'Déjenos su WhatsApp o su correo (uno de los dos).',
    mensajeAyuda: 'Cuéntenos qué café tiene y qué necesita.',
    consentimiento: 'Acepto que Casharpitas use estos datos para responderme, según la {politica}.',
    errores: {
      contacto: 'Escriba su WhatsApp o su correo para poder responderle.',
      correo: 'Revise el correo: parece incompleto (ejemplo: nombre@correo.com).',
      telefono: 'Revise el número: escriba 9 dígitos (ejemplo: 986 429 960).',
      consentimiento: 'Necesitamos su permiso para responderle.',
      envio: 'No pudimos enviar el formulario. Inténtelo de nuevo o escríbanos por WhatsApp.',
    },
  },

  pie: {
    escuela: 'Escuela',
    cursosSca: 'Cursos SCA',
    qGrader: 'Q Arabica Grader (CQI)',
    cursosAMedida: 'Cursos a medida',
    verTodos: 'Ver todos',
    laboratorio: 'Laboratorio',
    servicios: 'Servicios',
    analisisLote: 'Análisis de lote',
    hablemosLote: 'Hablemos de tu lote',
    cafe: 'Café',
    contacto: 'Contacto',
    casharpitas: 'Casharpitas',
    privacidad: 'Privacidad',
    idioma: 'Idioma',
    derechos: '© {anio} Casharpitas', // TODO: razón social y RUC
    libroReclamaciones: 'Libro de reclamaciones', // TODO: Eduardo confirma (no va en la demo)
  },

  faq: {
    titulo: 'Preguntas frecuentes',
  },
} as const;
