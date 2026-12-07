import type { Dict } from '../types';

/**
 * Page section copy in natural English (A1, phase 3).
 * Structure mirrors ../es/bloques.ts (strictly checked against Dict).
 * SEO metadata (title, description) lives in src/content/paginas/en/.
 *
 * Rules:
 * - Exact figures only, no "+": strictly from the client brand PDF.
 * - Simulated data flagged with `DEMO:` (docs/datos-demo.md). Search: grep -rn "DEMO" src/i18n
 * - Missing items flagged with `TODO:` in comments; never rendered on screen.
 * - Proper names preserved: Casharpitas, Perro Bravo, Moyobamba, San Martín, SCA, CQI, Café del Huerto,
 *   Old Times, Floral, Funky, Mieles Negras, Robusta.
 */
export const bloques: Dict['bloques'] = {
  inicio: {
    hero: {
      h1: 'San Martín coffee, from farm to cup.',
      bajada: 'Children of coffee farmers, trained to international standards to transform coffee growing in our region.',
      fotosAlt: [
        'Group of young coffee professionals beside drying beds with the mountains of San Martín behind them', // TODO: update if A5 crops IMG 17 to drying beds and mountains (sistema.md §7)
        'Brick-walled cupping room with the team evaluating coffee along a long cupping table',
        'Hands holding ripe, freshly harvested coffee cherries',
      ],
    },
    presentacion: {
      titulo: 'Coffee school and lab in Moyobamba.',
      texto: 'Casharpitas is your partner in quality, training, and specialty coffee processing—whether you are a producer, cooperative, roaster, or eager to learn.',
      lema: 'Less talk, more action, more coffee.',
      hechos: [
        { cifra: '150', texto: 'CAPISAM producers supported with pro bono technical advisory' },
        { cifra: '8', texto: 'young people trained in cupping and barista skills who now work in the coffee sector' },
        { cifra: 'First', texto: 'Cup of Excellence qualification from our area' },
      ],
      cta: 'Read our story',
    },
    manifiesto: {
      frases: [
        'We grew up hearing, “If you don’t study, you’ll end up farming coffee.”',
        'We studied coffee—and came back to the farm.',
        'Coffee was never the problem. The way we looked at it was.',
      ],
      firma: 'Casharpitas, Moyobamba',
      enlace: 'Why we’re called Casharpitas',
    },
    escuela: {
      sobretitulo: 'Café del Huerto School',
      titulo: 'Get certified in coffee right in San Martín.',
      prueba: 'We hosted the first official SCA certifications in Moyobamba.',
      rutasTitulo: 'Five paths, ten courses',
    },
    laboratorio: {
      sobretitulo: 'Lab',
      titulo: 'From lot to cup, and back to the farm.',
      bajada: 'We cup your coffee, pinpoint what’s holding it back, and work with you in the field to fix it.',
      resultado: 'Fewer losses. Better judgment. More value.',
      verServicios: 'Explore services',
      fotoAlt: 'Family of San Martín coffee producers holding green coffee samples', // IMG 09
    },
    cafe: {
      sobretitulo: 'Perro Bravo · Casharpitas’s coffee',
      titulo: 'Five editions. One origin: San Martín.',
      escenaTitulo: 'From cherry to bag',
      escenaCapas: ['The label', 'Roasted bean', 'Green bean', 'The cherry'],
      escenaAlt: 'A Perro Bravo coffee bag opens into layers: label, roasted bean, green bean, and coffee cherry',
    },
    nosotros: {
      titulo: 'We’re children of coffee farmers.',
      texto: 'We were born among coffee fields, studied coffee professionally, and came back to the farm to elevate and carry on our family legacy.',
      nombre: 'In our region, “casharpitas” means discard coffee. We chose the name on purpose: no coffee deserves to be called bad.',
      cta: 'Meet the team',
      fotoAlt: 'Students in aprons alongside the Casharpitas team after a cupping session', // IMG 05; TODO: update if A5 picks another group photo
    },
    bandaCta: {
      titulo: 'Have a coffee lot?',
      texto: 'We cup your coffee and tell you what to adjust on the farm.',
      secundario: 'Leave my details',
    },
  },

  /** The 5 learning paths approved at Gate 1. Keys match each course's `route`. */
  rutas: {
    'empieza-aqui': {
      nombre: 'Start here',
      linea: 'For anyone new to studying coffee.',
      fotoAlt: 'Introductory coffee classroom session with a projector at Café del Huerto school', // TODO: update if A5 picks final photo
    },
    barra: {
      nombre: 'Coffee bar',
      linea: 'For anyone who wants to work behind the bar.',
      fotoAlt: 'Hands-on barista and brewing practice behind the bar during a course', // CURSOS/IMG 12–15
    },
    cata: {
      nombre: 'Cupping & sensory',
      linea: 'For anyone who wants to evaluate coffee like a pro.',
      fotoAlt: 'Young students in aprons cupping coffee around a table at Café del Huerto school', // ESCUELA/IMG 13
    },
    'tueste-y-cafe-verde': {
      nombre: 'Roasting & green coffee',
      linea: 'For anyone who buys, sources, or roasts coffee.',
      fotoAlt: 'Physical grading of green coffee beans on the lab table', // ESCUELA/IMG 06
    },
    'a-tu-medida': {
      nombre: 'Custom training',
      linea: 'For teams, cooperatives, and institutions.',
      fotoAlt: 'Participants gathered at the close of a coffee workshop in Moyobamba', // TODO: update if A5 picks final photo
    },
  },

  escuela: {
    hero: {
      sobretitulo: 'Café del Huerto School · Moyobamba',
      h1: 'Get certified in coffee right in San Martín.',
      bajada: 'In-person SCA and CQI certified courses in Moyobamba, Peru. Price & dates: inquire.',
      pruebas: [
        'Authorized SCA instructors',
        'First official SCA certifications in Moyobamba',
        '8 trained young professionals now working in the coffee sector',
      ],
      fotoAlt: 'Coffee bar and classroom with a mural where students practice at Café del Huerto school', // IMG 06
    },
    rutas: {
      titulo: 'Choose your path',
      bajada: 'Start with what you want to do. Each path leads directly to its courses.',
    },
    porDonde: {
      titulo: 'Where do I start?',
      casos: [
        {
          caso: 'I’ve never studied coffee',
          respuesta: 'Start with Introduction to Coffee or the Foundation level of any SCA course.',
          cursos: ['introduction-to-coffee'],
        },
        {
          caso: 'I work behind the bar',
          respuesta: 'Take Barista Skills for espresso and milk, and Brewing for filter coffee.',
          cursos: ['barista-skills', 'brewing'],
        },
        {
          caso: 'I want to cup professionally',
          respuesta: 'Start with Coffee Cupping, continue with CVA for Cuppers or Sensory Professional, then move to Q Arabica Grader.',
          cursos: ['coffee-cupping', 'cva-for-cuppers', 'q-arabica-grader'],
        },
      ],
      cta: 'Ask us on WhatsApp',
    },
    comoEs: {
      titulo: 'How you’ll learn with us',
      puntos: [
        {
          titulo: 'At the bar',
          texto: 'You brew, troubleshoot, and pull again—right at the espresso machine, not from slides.',
          fotoAlt: 'Student preparing coffee behind the bar during a practical class', // TODO: update once A5 picks final photo
        },
        {
          titulo: 'At the cupping table',
          texto: 'You cup San Martín coffees by protocol, cup after cup.',
          fotoAlt: 'Cups lined up on the cupping table during a protocol evaluation', // TODO: update once A5 picks final photo
        },
        {
          titulo: 'On the farm',
          texto: 'Right beside the fermentation tank, the drying module, and the sorting table.',
          fotoAlt: 'Field session at a San Martín coffee farm next to raised drying beds', // TODO: update once A5 picks final photo
        },
        {
          titulo: 'With experienced trainers',
          texto: 'Authorized SCA instructors. Jens is a CQI-authorized Post-Harvest Processing instructor.',
          fotoAlt: 'Casharpitas instructor leading a cupping session with students', // TODO: update once A5 picks final photo
        },
      ],
      cupos: 'Limited seats per group.', // DEMO: datos-demo §6
      cta: 'Meet the team',
      videoAlt: 'Coffee cupping: spoons tasting bowls across a cupping table',
    },
    tabla: {
      titulo: 'All courses',
      columnas: {
        curso: 'Course',
        ruta: 'Path',
        entidad: 'Certifier',
        niveles: 'Levels',
        duracion: 'Duration',
        modalidad: 'Format',
      },
    },
    faq: [
      {
        p: 'Is the certificate official?',
        r: 'Yes. We are authorized SCA instructors and hosted the first official SCA certifications in Moyobamba. SCA courses are certified by the Specialty Coffee Association; Q Arabica Grader is certified by the Coffee Quality Institute (CQI).',
      },
      {
        p: 'Do I need prior experience?',
        r: 'No. Start with Introduction to Coffee or the Foundation level of any SCA course. Only Q Arabica Grader requires prior cupping experience.',
        demo: true,
      }, // DEMO: Q Arabica Grader prerequisite (datos-demo §1)
      {
        p: 'How much does it cost and when does it start?',
        r: 'Price and dates are by inquiry. Message us on WhatsApp and we’ll share the next upcoming cohort. We reply the same day.',
        demo: true,
      }, // DEMO: same-day reply (datos-demo §6)
      {
        p: 'How do I reserve my spot?',
        r: 'Seats are limited per group. Message us on WhatsApp and secure your seat with a deposit.',
        demo: true,
      }, // DEMO: datos-demo §6
      {
        p: 'Where are classes held?',
        r: 'In Moyobamba, at our Café del Huerto school. Some hands-on sessions take place on the farm.',
      }, // TODO: exact address to confirm
      {
        p: 'Do you offer courses for companies or cooperatives?',
        r: 'Yes. We build custom courses for coffee shops, cooperatives, and institutions—at our school or on-site with your team.',
      },
      {
        p: 'Does it help me find work?',
        r: 'Eight young people we trained in cupping and barista skills are now working at companies across the coffee industry.',
      },
    ],
    bandaCta: {
      titulo: 'Save your seat in the next cohort.',
    },
  },

  laboratorio: {
    hero: {
      sobretitulo: 'Coffee Lab · Moyobamba',
      h1: 'From lot to cup, and back to the farm.',
      bajada: 'We cup your coffee, identify what is limiting its quality, and work with your team in the field to resolve it.',
      pruebas: [
        '150 CAPISAM producers supported with pro bono technical advisory',
        'First Cup of Excellence qualification from our area',
        'Q Processing Professional certification (CQI)',
      ],
      antes: 'Green coffee',
      despues: 'Roasted coffee',
    },
    queHacemos: {
      titulo: 'What we do',
      bajada: 'This is not desk consulting: it is practical know-how that stays on your farm.',
      servicios: [
        { titulo: 'Cupping & profiling', texto: 'We cup every lot to turn sensory findings into clear improvement decisions.' },
        { titulo: 'Lot quality assessment', texto: 'We evaluate each lot and its commercial potential using industry quality standards.' },
        { titulo: 'Post-harvest improvement', texto: 'Controlled fermentation, technical drying, and reduced losses.' },
        { titulo: 'Producer accompaniment', texto: 'On-farm guidance and technical follow-up, harvest after harvest.' },
        { titulo: 'Hands-on field training', texto: 'Practical workshops where teams learn by doing, tools in hand.' },
        { titulo: 'Youth training', texto: 'Technical and commercial education for the next generation in coffee.' },
      ],
      cta: 'See what you can request today',
    },
    metodo: {
      titulo: 'How we work',
      pasos: [
        { titulo: 'Observe in the field', texto: 'We start where quality begins: in the coffee plot and the wet mill.' },
        { titulo: 'Measure in the cup', texto: 'We cup and measure the coffee’s true sensory potential.' },
        { titulo: 'Adjust processes', texto: 'We refine fermentation, drying, and lot handling based on real data.' },
        { titulo: 'Transfer knowledge', texto: 'Your team keeps the skills to run the process independently.' },
      ],
      cierre: 'Fewer losses. Better judgment. More value.',
    },
    fichas: {
      titulo: 'What you can request today',
      comun: 'No minimum volume for lot analysis; advisory programs are arranged per harvest season. We work across Peru with advance coordination.', // DEMO: datos-demo §3
    },
    muestras: {
      titulo: 'Send your sample',
      pasos: [
        'Prepare 1 kg of parchment coffee or 350 g of green coffee.',
        'Label the bag with your name, lot ID, variety, and process.',
        'Ship it to our Moyobamba address and notify us on WhatsApp.',
      ], // DEMO: datos-demo §3 (and TODO: address to confirm)
      resultado: 'Receive your PDF report within 5 business days.', // DEMO: datos-demo §3
      cta: 'Let us know you’re sending a sample',
    },
    cafeVerde: {
      titulo: 'Green coffee by inquiry',
      texto: 'Green coffee lots from the producers we work alongside, available by inquiry. Contact us to see what is currently available.', // DEMO: datos-demo §3 (no volumes or scores promised)
      cta: 'Inquire about available lots',
    },
    visitas: {
      titulo: 'Visit us',
      texto: 'Tour our laboratory and Casharpitas Farm, our demonstration plot. By appointment.', // DEMO: visits by appointment (datos-demo §3)
      cta: 'Schedule a visit',
      fotoAlt: 'Group of producers and coffee technicians at a farm in San Martín',
    },
    resultados: {
      titulo: 'What we’ve already done',
      hechos: [
        'Improved quality and productivity for 150 CAPISAM producers through pro bono technical advisory.',
        'Achieved the first Cup of Excellence qualification from our area.',
        'Organized San Martín’s first cuppers competition.',
        'Supported producers in processing coffee for export.',
        'Validated field practices at our own demonstration plot, Casharpitas Farm.',
      ],
      cta: 'Meet the team',
      fotoAlt: 'Women coffee producers and technicians evaluating coffee samples in the field in San Martín', // ASISTENCIA/IMG 18 or IMG 03/20; TODO: adjust to final photo
    },
    faq: [
      {
        p: 'How much does it cost?',
        r: 'Pricing depends on the service and volume—contact us on WhatsApp for a quote. There is no minimum volume for lot analysis; advisory work is structured per harvest season.',
        demo: true,
      }, // DEMO: datos-demo §3
      {
        p: 'Do you work outside San Martín?',
        r: 'Yes. We deliver advisory services and team training nationwide in Peru with advance coordination. Samples can be shipped to us from anywhere in the country.',
        demo: true,
      }, // DEMO: datos-demo §3
      {
        p: 'How do I send a sample?',
        r: 'Send 1 kg of parchment or 350 g of green coffee to our address in Moyobamba, labeled with your name, lot, variety, and process. You receive the PDF report within 5 business days.',
        demo: true,
      }, // DEMO: datos-demo §3. TODO: confirm address
      {
        p: 'Can we visit before working together?',
        r: 'Yes. Visits to our lab and Casharpitas Farm are welcome by appointment via WhatsApp.',
        demo: true,
      }, // DEMO: datos-demo §3
      {
        p: 'Do you sell green coffee?',
        r: 'Yes—lots from the producers we accompany, available by inquiry. Reach out and we will share what is currently available.',
        demo: true,
      }, // DEMO: datos-demo §3
      {
        p: 'Do you have proven field results?',
        r: 'We advised 150 CAPISAM producers, achieved the first Cup of Excellence qualification from our area, and organized the first cuppers competition in San Martín.',
      },
    ],
    hablemos: {
      titulo: 'Let’s discuss your lot',
      bajada: 'Tell us about your coffee and what your organization needs. We respond within the same business day.', // DEMO: same-day reply (datos-demo §6)
    },
  },

  cafe: {
    hero: {
      sobretitulo: 'Perro Bravo · Casharpitas’s coffee',
      h1: 'Five editions. One origin: San Martín.',
      selector: 'Pick your edition',
      logoAlt: 'Perro Bravo',
    },
    cualElijo: {
      titulo: 'Which one should I pick?',
      opciones: [
        { gusto: 'Sweet & chocolatey', edicion: 'old-times' },
        { gusto: 'Floral & delicate', edicion: 'floral' },
        { gusto: 'Fruity & vibrant', edicion: 'funky' },
        { gusto: 'Deep & syrupy sweet', edicion: 'mieles-negras' },
        { gusto: 'Bold & intense', edicion: 'robusta' },
      ],
    },
    envios: {
      titulo: 'Shipping & payment',
      bloques: [
        { titulo: 'Nationwide shipping in Peru', texto: 'Delivered via courier in 2–5 business days. Shipping cost depends on your city and is confirmed on WhatsApp. Free local delivery in Moyobamba.' },
        { titulo: 'Whole bean or ground', texto: 'Ground to order for filter, espresso, French press, or moka pot—your choice.' },
        { titulo: 'Freshly roasted', texto: 'We roast weekly. Every bag carries its roast date.' },
        { titulo: 'Payment', texto: 'Bank transfer or digital wallet, coordinated directly on WhatsApp.' },
      ], // DEMO: entire section (datos-demo §2)
    },
    quienLoHace: {
      titulo: 'Who makes it',
      texto: 'Perro Bravo is Casharpitas’s coffee brand, backed by a team certified in cupping and roasting: Q Grader, Roasting Professional, and Brewing Intermediate.',
      tueste: 'We roast it weekly in our Moyobamba lab, and it is packed by Línea Verde Remasa S.A.C.', // DEMO: who roasts (datos-demo §4)
      remate: 'No coffee deserves to be called bad. Taste it yourself.',
      ctaNosotros: 'Meet Casharpitas',
      ctaEscuela: 'Want to learn how to cup?',
      fotoAlt: 'Coffee branches loaded with ripe red cherries on a farm in San Martín',
    },
    faq: [
      {
        p: 'Do you ship to my city?',
        r: 'Yes, we ship nationwide across Peru via courier in 2–5 business days. Shipping cost depends on destination and is confirmed on WhatsApp. In Moyobamba, delivery is free.',
        demo: true,
      }, // DEMO: datos-demo §2
      {
        p: 'Whole bean or ground?',
        r: 'Your choice: whole bean, or ground for filter, espresso, French press, or moka pot.',
        demo: true,
      }, // DEMO: datos-demo §2
      {
        p: 'How fresh is the coffee?',
        r: 'We roast every week and print the roast date on each bag.',
        demo: true,
      }, // DEMO: datos-demo §2
      {
        p: 'How do I pay?',
        r: 'By bank transfer or digital wallet, arranged directly on WhatsApp.',
        demo: true,
      }, // DEMO: datos-demo §2
      {
        p: 'How are Perro Bravo and Casharpitas connected?',
        r: 'Perro Bravo is Casharpitas’s own roasted coffee brand.',
      },
      {
        p: 'Doesn’t “Casharpitas” mean low-grade coffee?',
        r: 'That’s what people in our region call discard beans—and we chose it deliberately. No coffee deserves to be called bad. Try a cup and tell us what you think.',
      },
    ],
    bandaCta: {
      titulo: 'Five editions. One origin. Order yours.',
    },
  },

  cafeEdicion: {
    preparar: { titulo: 'How to brew it', cta: 'Learn to brew it at our school' },
    bandaCta: { titulo: 'Order {edicion} today.' },
    logoAlt: 'Perro Bravo',
    bolsaAlt: 'Perro Bravo {edicion} coffee bag, 250 g', // AI mockup or catalog bag (approved for demo)
  },

  cursoFicha: {
    bandaCta: { titulo: 'Reserve your spot in {curso}.' },
    donde: 'Moyobamba, Café del Huerto school', // TODO: exact address to confirm
    galeriaAlt: [
      'Hands-on espresso extraction and bar workflow during a course',
      'Students cupping coffee by protocol at the Café del Huerto cupping table',
      'Physical inspection of green coffee samples in class',
      'Practical field session on a coffee farm in San Martín',
    ], // TODO: adjust to the 3–4 final photos chosen by A5 per path or course
  },

  nosotros: {
    hero: {
      h1: 'We’re children of coffee farmers.',
      bajada: 'We studied coffee—and came back to the farm.',
      fotoAlt: 'The Casharpitas team and young coffee growers on a farm in San Martín',
    },
    nombre: {
      titulo: 'Why “Casharpitas”',
      cta: 'Taste our coffee',
      fotoAlt: 'Hands holding ripe coffee cherries',
    },
    logros: {
      titulo: 'What we’ve achieved',
      mapaAlt: 'Simplified map of San Martín with Moyobamba marked',
      hitos: [
        'Hosted the first official SCA certifications in Moyobamba.',
        'Organized San Martín’s first cuppers competition.',
        'Achieved the first Cup of Excellence qualification from our area.',
        'Improved quality and productivity for 150 CAPISAM producers through pro bono technical advisory.',
        'Trained 8 young people in cupping and barista skills who now work in coffee companies.',
        'One of our students placed 3rd in a regional cuppers competition.',
        'Leslie Guerra, our CEO, won a macro-regional filter brewing tournament in Cajamarca.',
        'Guided producers through processing coffee for export.',
        'Participated in international coffee trade fairs and trained in Colombia.',
        'Built our own demonstration plot, Casharpitas Farm, to validate field practices.',
      ], // TODO: years for each milestone (not simulated)
    },
    equipo: {
      titulo: 'The team',
      bajada: 'We are five people working across quality, training, processing, and management. Raised in coffee, trained in coffee, working for coffee.',
      certificacionesTitulo: 'Our certifications',
      certificaciones: [
        'Q Grader License',
        'Sensory Professional (SCA)',
        'Q Processing Professional (CQI)',
        'Roasting Professional (SCA)',
        'Brewing Intermediate (SCA)',
        'Barista Intermediate (SCA)',
      ],
      carruselAlt: [
        'The Casharpitas team leading a cupping table at Café del Huerto school',
        'Technical assistance session with producers examining green coffee samples',
        'The Casharpitas team at their booth during a regional coffee fair',
        'Awards ceremony at a regional coffee event with the Casharpitas team',
        'Team field walk alongside coffee growers on a farm in San Martín',
        'Students and instructors in aprons at the close of a course in Moyobamba',
      ], // TODO: adjust if A5 changes carousel photo selection (no minors in foreground)
    },
    pilares: {
      titulo: 'What drives us',
      items: [
        { titulo: 'Cup quality', texto: 'We cup every lot to turn the cup into concrete farm improvements.' },
        { titulo: 'Grounded training', texto: 'What’s taught in the classroom is put to work on the farm.' },
        { titulo: 'Precise processing', texto: 'Fermentation and drying guided by control, not guesswork.' },
        { titulo: 'Useful traceability', texto: 'Lot-by-lot records so what works can be repeated.' },
        { titulo: 'Pride in the next generation', texto: 'Young people choosing to stay in coffee.' },
        { titulo: 'More value at market', texto: 'Better-paid coffee for the people who grow it.' },
      ],
    },
    vision: {
      titulo: 'Where we’re headed',
      items: [
        'A permanent cupping and barista school for producers, youth, and coffee enthusiasts.',
        'A free-to-use lab for evaluating coffee and making decisions from the cup.',
        'Local and national competitions that build pride in San Martín coffee.',
        'A larger processing center with standardized protocols.',
        'Stronger opportunities for our members through cooperative work.',
      ], // Vision from client PDF: always framed as future goals, never current services
    },
    bandaCta: { titulo: 'What brings you here?' },
  },

  contacto: {
    hero: {
      h1: 'Let’s talk coffee.',
      bajada: 'Reach out whichever way works best for you. We reply the same day.', // DEMO: same-day reply (datos-demo §6)
    },
    formulario: { titulo: 'Or send us a message' },
    donde: {
      titulo: 'Where we are',
      texto: 'In Moyobamba, San Martín, Peru.',
      mapaAlt: 'Map of Moyobamba, San Martín, Peru',
      muestrasTitulo: 'Sending samples',
      muestrasTexto: 'Ship your samples to this address, labeled with your name, lot, variety, and process.', // DEMO: datos-demo §3. TODO: confirm address
      muestrasCta: 'How to send a sample',
    },
    atajos: {
      titulo: 'Quick paths',
      items: [
        { texto: 'Want to study?', destino: 'School' },
        { texto: 'Have a coffee lot?', destino: 'Lab' },
        { texto: 'Want roasted coffee?', destino: 'Coffee' },
      ],
    },
  },

  gracias: {
    h1: 'We got your message!',
    texto: 'We reply the same day.', // DEMO: datos-demo §6
    urgente: 'Need a faster answer? Message us on WhatsApp.',
    volver: 'Back to {pagina}',
  },

  noEncontrada: {
    h1: 'This page doesn’t exist.',
    texto: 'Or maybe it went out to dry in the sun. Pick your door:',
    en: 'Esta página no existe. Elige tu puerta:',
  },
};
