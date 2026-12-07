import type { Dict } from '../types';

/**
 * English UI strings (A1, phase 3). Header, footer, buttons, form, accessibility.
 * Page section copy lives in ./bloques.ts.
 * Simulated data: `DEMO:` comment (docs/datos-demo.md). Search with: grep -rn "DEMO" src/i18n
 * Placeholders {likeThis} keep the exact key names expected by templates and fmt().
 */
export const ui: Dict['ui'] = {
  sitio: {
    nombre: 'Casharpitas',
    lema: 'Less talk, more action, more coffee.',
    descripcionCorta: 'Coffee school and lab from San Martín, Peru.',
    perroBravo: 'Perro Bravo',
    perroBravoNota: 'Perro Bravo is Casharpitas’s coffee brand.',
  },

  a11y: {
    saltarAlContenido: 'Skip to content',
    menuPrincipal: 'Main menu',
    abrirMenu: 'Open menu',
    cerrarMenu: 'Close menu',
    migas: 'Breadcrumb',
    pausarCarrusel: 'Pause carousel',
    reanudarCarrusel: 'Resume carousel',
    pausarVideo: 'Pause video',
    reproducirVideo: 'Play video',
    rutasNav: 'Learning paths',
    enEstaPagina: 'On this page',
    campoTrampa: 'Leave this field blank',
    anterior: 'Previous',
    siguiente: 'Next',
    diapositiva: 'Photo {n} of {total}',
    compararCafe: 'Compare green coffee and roasted coffee',
    abreEnNuevaPestana: '(opens in a new tab)',
    abreWhatsapp: '(opens WhatsApp)',
    inicio: 'Casharpitas, go to homepage',
  },

  idioma: {
    etiqueta: 'Language',
    es: 'Español',
    en: 'English',
    sinTraduccion: 'This page is not available in English yet. Taking you to the section.',
  },

  nav: {
    escuela: 'School',
    laboratorio: 'Lab',
    cafe: 'Coffee',
    cafeSub: 'Perro Bravo',
    nosotros: 'About',
    contacto: 'Contact',
    menu: 'Menu',
    whatsapp: 'WhatsApp',
  },

  /** The 3 doors (Home, mobile menu, About CTA band, 404). */
  puertas: {
    aprender: {
      titulo: 'I want to learn',
      promesa: 'Get certified in coffee right in San Martín — no trip to Lima.',
      corta: 'Certified coffee courses',
      cta: 'Explore courses',
    },
    organizacion: {
      titulo: 'I’m an organization',
      promesa: 'We cup your lot and show you what to improve on the farm.',
      corta: 'We cup your lot',
      cta: 'Let’s talk about your lot',
    },
    cafe: {
      titulo: 'I want coffee',
      promesa: 'Five editions. One origin: San Martín.',
      corta: 'Perro Bravo · 5 editions',
      cta: 'Explore editions',
    },
  },

  botones: {
    whatsapp: 'Message us on WhatsApp',
    inscribete: 'Enroll',
    inscribeteWhatsapp: 'Enroll via WhatsApp',
    verCurso: 'View course',
    verCursos: 'See all 10 courses',
    prefieroFormulario: 'Use the contact form instead',
    pedirWhatsapp: 'Order via WhatsApp',
    pedirEdicion: 'Order {edicion} via WhatsApp',
    pedirEdicionCorto: 'Order {edicion} · {precio}',
    verFicha: 'View full details',
    verEdiciones: 'See all 5 editions',
    hablemosLote: 'Let’s talk about your lot',
    hablemosLoteUsted: 'Discuss your lot with us',
    dejarDatos: 'Leave my contact details',
    consultarServicio: 'Inquire about this service',
    porFormulario: 'Use the form',
    enviar: 'Send',
    enviarCorreo: 'Send an email',
    abrirMapa: 'Open in Google Maps',
    volverInicio: 'Back to home',
    otraDuda: 'Another question? Message us',
    otraDudaUsted: 'Have another inquiry? Contact us',
    /** Phase 2: hidden in phase 1 (Gate 1 decision). */
    agregarCarrito: 'Add to cart',
    avisameVuelva: 'Notify me on WhatsApp when it’s back',
  },

  curso: {
    certifica: 'Certified by',
    niveles: 'Levels',
    duracion: 'Duration',
    modalidad: 'Format',
    modalidades: { presencial: 'In person', virtual: 'Online', mixto: 'Hybrid' },
    lugar: 'Location',
    lugarValor: 'Moyobamba, Café del Huerto school',
    precioFechas: 'Price & dates',
    consultar: 'Inquire',
    precioFechasConsultar: 'Price & dates: inquire',
    cupos: 'Limited seats per group', // DEMO: datos-demo §6
    requisitos: 'Prerequisites',
    queAprendes: 'What you’ll learn',
    paraQuien: 'Who it’s for',
    queSigue: 'What to take next',
    comoEs: 'Inside the course',
    certificadores: { SCA: 'SCA', CQI: 'CQI', propio: 'Casharpitas' },
    certificadoresLargo: { SCA: 'Specialty Coffee Association', CQI: 'Coffee Quality Institute', propio: 'Casharpitas' },
    cursosEnRuta: '{n} courses',
    cursoEnRuta: '1 course',
    separaCupo: 'Reserve your spot in {curso}.',
  },

  edicion: {
    variedad: 'Variety',
    proceso: 'Process',
    origen: 'Origin',
    peso: 'Weight',
    notas: 'Tasting notes',
    cuerpo: 'Body',
    posgusto: 'Finish',
    presentaciones: 'Grind options',
    molienda: {
      grano: 'Whole bean',
      filtro: 'Ground for filter',
      espresso: 'Ground for espresso',
      prensa: 'Ground for French press',
      moka: 'Ground for moka pot',
    },
    tueste: 'Roasting',
    tuesteValor: 'Weekly, with roast date on every bag', // DEMO: datos-demo §2
    envasado: 'Packed by',
    tostado: 'Roasted coffee',
    precio: 'Price',
    agotada: 'Currently sold out',
    letraChica: 'Whole bean or ground for your brewer. Nationwide shipping in Peru in 2–5 business days; free delivery in Moyobamba.', // DEMO: datos-demo §2
    otras: 'Other editions',
    fichaTecnica: 'Coffee specs',
  },

  servicio: {
    incluye: 'What’s included',
    muestra: 'Sample',
    resultados: 'Turnaround',
    precio: 'Price',
    consultar: 'Inquire',
    publicos: {
      cooperativa: 'Cooperatives',
      productor: 'Producers',
      tostador: 'Roasters & importers',
      cafeteria: 'Coffee shops',
      institucion: 'Institutions',
    },
  },

  contacto: {
    whatsapp: 'WhatsApp',
    correo: 'Email',
    instagram: 'Instagram',
    direccion: 'Address',
    direccionPendiente: '(to be confirmed)', // TODO: remove once ADDRESS is confirmed
    horario: 'Hours',
    horarioValor: 'Monday to Saturday, 8:00 AM–6:00 PM', // DEMO: datos-demo §6 (see HOURS in src/config.ts)
    respuesta: 'We reply the same day.', // DEMO: datos-demo §6
    respuestaUsted: 'We respond within the same business day.', // DEMO: datos-demo §6
  },

  /** General prefilled WhatsApp messages. Course, service, and edition messages live in src/content/. */
  whatsapp: {
    general: 'Hi, I visited the Casharpitas website and would like more information.',
    escuela: 'Hi, I saw the school page. I want to study coffee and need help choosing where to start.',
    laboratorio: 'Hi, I saw the lab page. We are ___ and would like to discuss our coffee lot.',
    cafe: 'Hi, I saw the Perro Bravo coffee page and would like to place an order.',
    muestra: 'Hi, I saw the lab page. We’re sending a sample of ___ (lot: ___). What address should we ship it to?',
    cafeVerde: 'Hi, I saw the lab page. We are ___ and would like to know which green coffee lots are available.',
    visita: 'Hi, I saw your website and we’d like to schedule a visit to the lab and Casharpitas Farm. Group size: ___. Tentative date: ___.',
    nivel: 'level: ___',
  },

  form: {
    titulo: 'How can we help?',
    tituloUsted: 'How may we assist your organization?',
    tipo: {
      etiqueta: 'What are you reaching out about?',
      curso: 'I want to enroll in a course',
      organizacion: 'I’m an organization / want to discuss a coffee lot',
      cafe: 'I want to order coffee',
      otra: 'Other inquiry',
    },
    nombre: 'Name',
    organizacion: 'Organization',
    tipoOrganizacion: {
      etiqueta: 'Organization type',
      cooperativa: 'Cooperative or association',
      productor: 'Producer',
      tostador: 'Roaster or importer',
      cafeteria: 'Coffee shop',
      institucion: 'Institution',
      otro: 'Other',
    },
    servicio: {
      etiqueta: 'Service of interest',
      cafeVerde: 'Green coffee',
      visita: 'Lab or farm visit',
      otro: 'Other',
    },
    volumen: 'Approximate volume (optional)',
    volumenAyuda: 'For example: 20 quintals, 3 lots.',
    region: 'Region',
    curso: 'Course',
    nivel: 'Level (if applicable)',
    ediciones: 'Edition(s)',
    molienda: 'Whole bean or ground (which brew method?)',
    cantidad: 'Number of bags',
    ciudad: 'Delivery city',
    whatsapp: 'WhatsApp',
    correo: 'Email',
    unoObligatorio: 'Share your WhatsApp number or email (at least one).',
    mensaje: 'Message',
    mensajeAyuda: 'Tell us what you need.',
    consentimiento: 'I agree that Casharpitas may use these details to reply to me, under the {politica}.',
    politica: 'privacy policy',
    opcional: '(optional)',
    obligatorio: '(required)',
    enviando: 'Sending…',
    errores: {
      requerido: 'This field is required.',
      contacto: 'Enter your WhatsApp number or email so we can reply.',
      correo: 'Check your email address: it looks incomplete (e.g., name@email.com).',
      telefono: 'Check the number: enter 9 Peruvian digits (e.g., 986 429 960) or include your country code.',
      consentimiento: 'We need your permission before we can respond.',
      envio: 'We couldn’t send the form. Try again or message us on WhatsApp.',
    },
  },

  /** Lab B2B form (#lets-talk), formal business register (datos-demo §5). Only overrides; rest comes from `form`. */
  formUsted: {
    tipoEtiqueta: 'How may we assist your organization?',
    unoObligatorio: 'Please provide your WhatsApp number or email address (at least one).',
    mensajeAyuda: 'Please tell us about your coffee lot and what support you require.',
    consentimiento: 'I authorize Casharpitas to use this information to respond to my inquiry, in accordance with the {politica}.',
    errores: {
      contacto: 'Please enter a WhatsApp number or email address so we can respond.',
      correo: 'Please verify the email address: it appears incomplete (e.g., name@company.com).',
      telefono: 'Please verify the phone number: enter 9 Peruvian digits (e.g., 986 429 960) or include your country code.',
      consentimiento: 'Please confirm your consent so we may respond to your inquiry.',
      envio: 'The form could not be submitted. Please try again or contact us via WhatsApp.',
    },
  },

  pie: {
    escuela: 'School',
    cursosSca: 'SCA Courses',
    qGrader: 'Q Arabica Grader (CQI)',
    cursosAMedida: 'Custom courses',
    verTodos: 'View all',
    laboratorio: 'Lab',
    servicios: 'Services',
    analisisLote: 'Lot analysis',
    hablemosLote: 'Discuss your lot',
    cafe: 'Coffee',
    contacto: 'Contact',
    casharpitas: 'Casharpitas',
    privacidad: 'Privacy',
    idioma: 'Language',
    derechos: '© {anio} Casharpitas', // TODO: legal entity name and RUC
    libroReclamaciones: 'Complaints book', // TODO: Eduardo to confirm (excluded from demo)
  },

  faq: {
    titulo: 'Frequently asked questions',
  },
};
