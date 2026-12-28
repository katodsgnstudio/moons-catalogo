/* ==========================================================================
   MOON'S — Configuración Modular de Temas y Catálogo de Productos
   Rutas 100% relativas (img/...) compatibles con GitHub Pages.
   ========================================================================== */

// Cambia aquí el número oficial de WhatsApp (código de país + número, sin "+")
const WHATSAPP_NUMBER = '573239251242';
window.WHATSAPP_NUMBER = WHATSAPP_NUMBER;

window.MOONS_THEMES = {
  base: {
    id: 'base',
    topBar: {
      left: 'BARRANQUILLA · CATÁLOGO OFICIAL · CONTRAENTREGA',
      center: 'STREETWEAR EDITORIAL // EST. B/Q',
      right: 'COL · 27'
    },
    headerBadge: 'CATÁLOGO 27',
    navLabels: {
      featured: 'Catálogo',
      oversize: 'Oversize',
      combos: 'Combos Dúo'
    },
    microStrip: {
      left: 'BARRANQUILLA · TELA QUE RESPIRA · DTF LIMPIO',
      badge1: 'B/Q',
      badge2: 'EDICIÓN 27'
    },
    giantTitle: {
      main: 'COLECCIÓN',
      accent: '27'
    },
    heroLeft: {
      badge: 'CATÁLOGO OFICIAL // MOON\'S',
      brandTag: 'KATO.DSGN × MOON\'S',
      headline: 'STREETWEAR LIGERO PARA EL CLIMA DE BARRANQUILLA.',
      body: 'Cuello Redondo $39.900 · 100% Algodón $44.900 · Oversize Pesada $64.900 · Combos Dúo desde $74.900.',
      cta1: 'EXPLORAR CATÁLOGO',
      cta2: 'COMBOS DÚO'
    },
    heroCenter: {
      img: 'img/mns02-cafe.webp',
      alt: 'Keep God First — MOON\'S Streetwear',
      captionLeft: '01 / CURADURÍA B/QUILLA',
      captionRight: 'STREETWEAR'
    },
    heroRight: {
      badge: 'FILOSOFÍA DE PRENDA',
      title: 'CERO PARCHES PESADOS. TELA QUE RESPIRA.',
      img: 'img/mns01-espalda.webp',
      fallbackImg: 'img/mns01-espalda.webp',
      alt: 'Sorry But I Don\'t Care — MOON\'S',
      refLabel: '02 / Destacada',
      priceLabel: '$64.900'
    },
    ticker: [
      'MOON\'S BARRANQUILLA',
      'CUELLO REDONDO $39.900',
      '100% ALGODÓN $44.900',
      'OVERSIZE PESADA $64.900',
      'COMBOS DÚO DESDE $74.900'
    ],
    benefits: [
      {
        tag: '01 / CUELLO REDONDO',
        title: 'FRESCO & LIVIANO',
        desc: 'Algodón Cuello Redondo regular para el clima cálido de Barranquilla; no se encoge ni se arruga.'
      },
      {
        tag: '02 / 100% ALGODÓN',
        title: 'HORMA STREETWEAR',
        desc: 'Suave al tacto, mejor caída y cuello firme que no se deforma.'
      },
      {
        tag: '03 / COMPRA SEGURA',
        title: 'CONTRAENTREGA',
        desc: 'Contraentrega en B/quilla ($5.000) o domicilio GRATIS en Combo Dúo.'
      }
    ],
    featuredSection: {
      eyebrow: 'CATÁLOGO PERMANENTE · EDICIÓN 27',
      title: 'STREETWEAR DE ESTUDIO',
      badge: 'PEDIDO INMEDIATO · B/QUILLA',
      mode: 'featured-product',
      productRef: 'MNS-01'
    },
    grid1: {
      eyebrow: '01 / CURADURÍA PERMANENTE',
      title: 'REFERENCIAS PRINCIPALES',
      refs: ['MNS-11', 'MNS-02', 'MNS-03', 'MNS-04', 'MNS-10', 'MNS-08']
    },
    grid2: {
      eyebrow: '02 / ESENCIALES LIFESTYLE & OVERSIZE',
      title: 'SILUETAS FAVORITAS TODO EL AÑO',
      badge: 'CUELLO REDONDO $39.900 · 100% ALGODÓN $44.900 · OVERSIZE PESADA $64.900',
      refs: ['MNS-05', 'MNS-07', 'MNS-09']
    },
    tarifarioTitle: 'ARMA TU COMBO DÚO · COLECCIÓN 27',
    footer: {
      eyebrow: 'MOON\'S · COLECCIÓN 27 BARRANQUILLA · CATÁLOGO OFICIAL',
      title: '¿LISTO PARA ESTRENAR TU MOON\'S?',
      desc: 'Contraentrega en Barranquilla · Nequi / Bancolombia para envíos nacionales.'
    }
  },

  carnaval: {
    id: 'carnaval',
    topBar: {
      left: 'BARRANQUILLA · DROP 27 · EDICIÓN LIMITADA',
      center: 'CARNAVAL 27 // BARRANQUILLA STREETWEAR',
      right: 'VÍA 40 · 27'
    },
    headerBadge: 'CARNAVAL 27',
    navLabels: {
      featured: 'Drop 27',
      oversize: 'Lifestyle',
      combos: 'Combos Dúo'
    },
    microStrip: {
      left: 'BARRANQUILLA · DROP 27 · EDICIÓN LIMITADA',
      badge1: 'VÍA 40 · 27',
      badge2: 'VERBENA 2027'
    },
    giantTitle: {
      main: 'CARNAVAL',
      accent: '27'
    },
    heroLeft: {
      badge: 'CARTEL DE TEMPORADA',
      brandTag: 'KATO.DSGN × MOON\'S',
      headline: '¡AJÁ, Y QUÉ! ARMA TU PINTA EN CUELLO REDONDO FRESCO Y 100% ALGODÓN.',
      body: 'Referencias oficiales MOON\'S curadas desde Barranquilla. Cuello Redondo $39.900 · 100% Algodón $44.900 · Combos Dúo desde $74.900.',
      cta1: 'EXPLORAR DROP 27',
      cta2: 'COMBOS DÚO →'
    },
    heroCenter: {
      img: 'img/costeno-core-palmeras.webp',
      alt: 'Costeño Core — Drop Carnaval 27 MOON\'S',
      captionLeft: '01 / Costeño Core',
      captionRight: 'CARNAVAL 27'
    },
    heroRight: {
      badge: 'SELLO IMPRESO',
      title: 'QUIEN LO VIVE ES QUIEN LO GOZA',
      img: 'img/costenita-core-sol.webp',
      fallbackImg: 'img/carnaval-costenita.webp',
      alt: 'Costeñita Core — Drop Carnaval 27',
      refLabel: '02 / Costeñita Core',
      priceLabel: 'DESDE $39.900'
    },
    ticker: [
      'CARNAVAL 27',
      'BARRANQUILLA',
      'VÍA 40 · 27',
      'QUIEN LO VIVE ES QUIEN LO GOZA',
      'CUELLO REDONDO $39.900',
      '100% ALGODÓN $44.900',
      'COMBOS DÚO DESDE $74.900'
    ],
    benefits: [
      {
        tag: '01 / CUELLO REDONDO',
        title: 'FRESCO & LIVIANO',
        desc: 'Algodón Cuello Redondo regular para el clima cálido de Barranquilla; no se encoge ni se arruga.'
      },
      {
        tag: '02 / 100% ALGODÓN',
        title: 'HORMA STREETWEAR',
        desc: 'Suave al tacto, mejor caída y cuello firme que no se deforma.'
      },
      {
        tag: '03 / DTF & ENTREGAS',
        title: 'COMPRA SEGURA',
        desc: 'Contraentrega en B/quilla ($5.000) o domicilio GRATIS en Combo Dúo.'
      }
    ],
    featuredSection: {
      eyebrow: 'DROP CARNAVAL 27 · EDICIÓN LIMITADA',
      title: 'COMBO DÚO CARNAVAL',
      badge: 'DOMICILIO GRATIS · B/QUILLA',
      mode: 'carnaval-duo',
      productRef: 'MNS-C01'
    },
    grid1: {
      eyebrow: '01 / PIEZAS DE CARNAVAL & ESTUDIO',
      title: 'STREETWEAR GRÁFICO',
      refs: ['MNS-C01', 'MNS-C02', 'MNS-C03', 'MNS-C04', 'MNS-C05', 'MNS-C06']
    },
    grid2: {
      eyebrow: '02 / ESENCIALES LIFESTYLE & OVERSIZE',
      title: 'SILUETAS FAVORITAS TODO EL AÑO',
      badge: 'CUELLO REDONDO $39.900 · 100% ALGODÓN $44.900 · OVERSIZE PESADA $64.900',
      refs: ['MNS-04', 'MNS-10', 'MNS-05']
    },
    tarifarioTitle: 'ARMA TU COMBO DÚO · CARNAVAL 27',
    footer: {
      eyebrow: 'MOON\'S · CARNAVAL 27 BARRANQUILLA · QUIEN LO VIVE ES QUIEN LO GOZA',
      title: '¿LISTO PARA ARMAR TU PINTA DE CARNAVAL?',
      desc: 'Contraentrega en Barranquilla · Nequi / Bancolombia para envíos nacionales.'
    }
  },

  'amor-amistad': {
    id: 'amor-amistad',
    topBar: {
      left: 'BARRANQUILLA · EDICIÓN DÚO · SEPTIEMBRE 27',
      center: 'AMOR & AMISTAD 27 // FANZINE STREETWEAR',
      right: 'PAREJAS & PARCHES · 27'
    },
    headerBadge: 'AMOR & AMISTAD 27',
    navLabels: {
      featured: 'Combos Dúo',
      oversize: 'Regalos Top',
      combos: 'Tarifario'
    },
    microStrip: {
      left: 'BARRANQUILLA · EDICIÓN DÚO · SEPTIEMBRE 27',
      badge1: 'COMBO DÚO',
      badge2: 'SEPTIEMBRE 27'
    },
    giantTitle: {
      main: 'AMOR &',
      accent: 'AMISTAD'
    },
    heroLeft: {
      badge: 'EDICIÓN DE TEMPORADA',
      brandTag: 'KATO.DSGN × MOON\'S',
      headline: 'ARMA EL COMBO DÚO. PINTAS A JUEGO PARA PAREJA O PARCHE.',
      body: 'Combina cualquier referencia oficial MOON\'S desde $74.900 con empaque listo para regalar y domicilio gratis en Barranquilla.',
      cta1: 'EXPLORAR COMBOS DÚO',
      cta2: 'VER CATÁLOGO'
    },
    heroCenter: {
      img: 'img/mns09-mia-sobria.webp',
      alt: 'Mia Amore Sobria — Matching Fit',
      captionLeft: '01 / MATCHING FIT',
      captionRight: 'PAREJA O PARCHE'
    },
    heroRight: {
      badge: 'SELLO EDITORIAL',
      title: 'EL REGALO QUE SÍ SE PONEN',
      img: 'img/parejas-duo.webp',
      fallbackImg: 'img/mns08-mia-espalda.webp',
      alt: 'Combo Dúo Mia Amore',
      refLabel: '02 / Matching Fit',
      priceLabel: '$39.900'
    },
    ticker: [
      'AMOR & AMISTAD',
      'COMBO DÚO CON DOMICILIO GRATIS EN B/QUILLA',
      'CUELLO REDONDO $39.900 · 100% ALGODÓN $44.900',
      'REGALA STREETWEAR'
    ],
    benefits: [
      {
        tag: '01 / CUELLO REDONDO',
        title: 'FRESCO & LIVIANO',
        desc: 'Algodón Cuello Redondo regular para el clima cálido de Barranquilla; no se encoge ni se arruga.'
      },
      {
        tag: '02 / 100% ALGODÓN',
        title: 'HORMA STREETWEAR',
        desc: 'Suave al tacto, mejor caída y cuello firme que no se deforma.'
      },
      {
        tag: '03 / COMBOS DÚO & ENVÍOS',
        title: 'EMPAQUE DE REGALO',
        desc: 'Contraentrega en B/quilla ($5.000) o domicilio GRATIS en Combo Dúo.'
      }
    ],
    featuredSection: {
      eyebrow: '01 / CÁPSULA PAREJAS & PARCHES',
      title: 'MATCHING FIT · MIA AMORE',
      badge: 'Agregar Combo Dúo Mia Amore ($74.900)',
      mode: 'matching-fit',
      productRef: 'MNS-08'
    },
    grid1: {
      eyebrow: '01 / PAREJAS & ESTUDIO',
      title: 'FAVORITAS PARA REGALAR',
      refs: ['MNS-09', 'MNS-10', 'MNS-01']
    },
    grid2: {
      eyebrow: '02 / SILUETAS PARA REGALAR',
      title: 'REGALOS TOP DE TEMPORADA',
      badge: 'CUELLO REDONDO $39.900 · 100% ALGODÓN $44.900 · OVERSIZE PESADA $64.900',
      refs: ['MNS-02', 'MNS-04', 'MNS-05']
    },
    tarifarioTitle: 'ARMA TU COMBO DÚO · AMOR & AMISTAD 27',
    footer: {
      eyebrow: 'MOON\'S · AMOR & AMISTAD 27 BARRANQUILLA · EDICIÓN DÚO',
      title: '¿LISTO PARA REGALAR MOON\'S?',
      desc: 'Contraentrega en Barranquilla · Nequi / Bancolombia para envíos nacionales.'
    }
  },

  diciembre: {
    id: 'diciembre',
    topBar: {
      left: 'BARRANQUILLA · VELITAS · ESTRENOS 24 & 31',
      center: 'DICIEMBRE 27 // NOCHE DE ESTRENO',
      right: 'CARIBE · 27'
    },
    headerBadge: 'DICIEMBRE 27',
    navLabels: {
      featured: 'Estrenos 24/31',
      oversize: 'Top Regalos',
      combos: 'Combos Dúo'
    },
    microStrip: {
      left: 'BARRANQUILLA · VELITAS · ESTRENOS 24 & 31',
      badge1: 'NOCHE DE VELITAS',
      badge2: 'EDICIÓN DIC'
    },
    giantTitle: {
      main: 'DICIEMBRE',
      accent: '27'
    },
    heroLeft: {
      badge: 'NOCHE DE ESTRENO',
      brandTag: 'KATO.DSGN × MOON\'S',
      headline: 'ASEGURA TU ESTRENO DEL 24 Y 31. PINTAS FRESCAS PARA LA BRISA DE DICIEMBRE.',
      body: 'Algodón Cuello Redondo ligero y 100% Algodón de cuello firme para celebrar en Barranquilla sin pasar calor.',
      cta1: 'VER ESTRENOS',
      cta2: 'COMBOS REGALO'
    },
    heroCenter: {
      img: 'img/mns02-negro.webp',
      alt: 'Keep God First Negro — Estreno Diciembre MOON\'S',
      captionLeft: '01 / ESTRENO 24 & 31',
      captionRight: 'STREETWEAR'
    },
    heroRight: {
      badge: 'COMBO DÚO',
      title: 'REGALA SIN COMPLICARTE · DOMICILIO GRATIS EN COMBO DÚO',
      img: 'img/mns01-espalda.webp',
      fallbackImg: 'img/mns01-espalda.webp',
      alt: 'Sorry But I Don\'t Care — Estreno Diciembre',
      refLabel: '02 / Destacada',
      priceLabel: '$64.900'
    },
    ticker: [
      'DICIEMBRE 27',
      'NOCHE DE VELITAS',
      'ESTRENOS 24 Y 31',
      'CONTRAENTREGA EN B/QUILLA',
      'COMBOS PARA REGALAR'
    ],
    benefits: [
      {
        tag: '01 / CUELLO REDONDO',
        title: 'FRESCO EN BRISA',
        desc: 'Ideal para las noches de velitas, 24 y 31 en Barranquilla; liviano y sin arrugas.'
      },
      {
        tag: '02 / 100% ALGODÓN',
        title: 'HORMA DE ESTRENO',
        desc: 'Caída estructurada, tacto suave y cuello firme que mantiene su forma.'
      },
      {
        tag: '03 / ENTREGAS DICIEMBRE',
        title: 'ENVÍO INMEDIATO',
        desc: 'Contraentrega en B/quilla ($5.000) o domicilio GRATIS en Combo Dúo.'
      }
    ],
    featuredSection: {
      eyebrow: '01 / CURADURÍA DE ESTRENO · EDICIÓN DIC',
      title: 'PINTAS PARA EL 24 Y 31',
      badge: 'DESPACHO INMEDIATO · B/QUILLA',
      mode: 'featured-product',
      productRef: 'MNS-01'
    },
    grid1: {
      eyebrow: '01 / ESTRENOS & ESTUDIO',
      title: 'REFERENCIAS DE ESTRENO',
      refs: ['MNS-11', 'MNS-02', 'MNS-03']
    },
    grid2: {
      eyebrow: '02 / ESENCIALES PARA REGALAR',
      title: 'TOP REGALOS & OVERSIZE',
      badge: 'CUELLO REDONDO $39.900 · 100% ALGODÓN $44.900 · OVERSIZE PESADA $64.900',
      refs: ['MNS-04', 'MNS-10', 'MNS-05']
    },
    tarifarioTitle: 'COMBOS PARA REGALAR · DICIEMBRE 27',
    footer: {
      eyebrow: 'MOON\'S · DICIEMBRE 27 BARRANQUILLA · VELITAS & ESTRENOS 24/31',
      title: '¿LISTO PARA ESTRENAR EN DICIEMBRE?',
      desc: 'Contraentrega en Barranquilla · Nequi / Bancolombia para envíos nacionales.'
    }
  }
};

/* ==========================================================================
   Catálogo modular de productos MOON'S
   Para añadir nuevas piezas de Carnaval o Fotos_Base_Limpias, agrega un objeto.
   ========================================================================== */
window.MOONS_PRODUCTS = [
  {
    ref: 'MNS-01',
    name: 'Sorry But I Don\'t Care',
    tag: 'BEST SELLER',
    tag2: 'NUEVO',
    description: 'Verde bosque con dados 3D al pecho izquierdo y frase editorial en espalda. Base Beige o Blanca.',
    img: 'img/mns01-espalda.webp',
    altImg: 'img/mns01-pecho.webp',
    viewLabels: ['VISTA ESPALDA', 'VISTA PECHO · DADOS 3D'],
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 },
      { label: 'OVERSIZE PESADA', name: 'Oversize Tela Pesada 100% Algodón', tier: 'oversize', price: 64900 }
    ],
    defaultFabricIdx: 2,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-C01',
    name: 'Costeñita Core',
    tag: 'Carnaval 27',
    tag2: 'Frontal',
    description: 'Planchada frontal nítida en DTF respirable. Fresca para verbena y calle.',
    img: 'img/costenita-core-sol.webp',
    altImg: 'img/carnaval-costenita.webp',
    fallbackImg: 'img/carnaval-costenita.webp',
    viewLabels: ['Sol', 'Calle'],
    fabrics: [
      { label: 'Cuello Redondo', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% Algodón', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-C02',
    name: 'Costeño Core',
    tag: 'Carnaval 27',
    tag2: 'Frontal',
    description: 'Estampado frontal de alto contraste. Curaduría Carnaval 27 para clima cálido.',
    img: 'img/costeno-core-palmeras.webp',
    altImg: 'img/carnaval-costeno.webp',
    fallbackImg: 'img/carnaval-costeno.webp',
    viewLabels: ['Palmeras', 'Calle'],
    fabrics: [
      { label: 'Cuello Redondo', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% Algodón', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-02',
    name: 'Keep God First',
    tag: 'BEST SELLER',
    description: 'Lettering orgánico en crema dorado sobre espalda amplia + detalle sutil al pecho.',
    img: 'img/mns02-cafe.webp',
    altImg: 'img/mns02-negro.webp',
    viewLabels: ['CAFÉ', 'NEGRO'],
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 },
      { label: 'OVERSIZE PESADA', name: 'Oversize Tela Pesada 100% Algodón', tier: 'oversize', price: 64900 }
    ],
    defaultFabricIdx: 2,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-03',
    name: 'Summer Vacation Mood',
    tag: 'BEST SELLER',
    description: 'Ilustración de trazo abierto en azul cobalto sobre blanco o beige, pensada para clima cálido.',
    img: 'img/mns03-summer.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-04',
    name: 'Salt Water Soul',
    tag: 'NUEVO',
    description: 'Tipografía serif en azul marino y acento carmesí al frente en DTF nítido.',
    img: 'img/mns04-modelo.webp',
    altImg: 'img/mns04-rubia.webp',
    viewLabels: ['BLANCO', 'CREMA'],
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-05',
    name: 'Love Oversize Negro',
    tag: 'OVERSIZE',
    darkCard: true,
    description: 'Silueta oversize en tela pesada 100% algodón negro azabache de cuello firme con tipografía condensada en espalda.',
    img: 'img/mns05-love.webp',
    fabrics: [
      { label: 'OVERSIZE PESADA', name: 'Oversize Tela Pesada 100% Algodón', tier: 'oversize', price: 64900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-06',
    name: 'Slow Mornings · No Rush',
    tag: 'BEST SELLER',
    description: 'Ilustración fina azul y carmesí en espalda + mini taza al pecho.',
    img: 'img/mns06-slow-mornings.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-07',
    name: 'La Vie Est Belle',
    tag: 'NUEVO',
    description: 'Arte bicolor en trazo continuo sobre blanco hueso, ideal para regalo.',
    img: 'img/mns07-la-vie.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-08',
    name: 'Mia Amore',
    tag: 'Combo Dúo',
    tag2: 'Matching Fit',
    description: 'Espalda serif carmesí + detalle al pecho. Pensada para combinar en pareja o con tu parche sin caer en clichés.',
    img: 'img/mns08-mia-espalda.webp',
    altImg: 'img/parejas-duo.webp',
    viewLabels: ['Blanco', 'Pareja'],
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-09',
    name: 'Mia Amore Sobria',
    tag: 'MATCHING FIT',
    description: 'Pecho izquierdo minimalista en beige cálido para combinar en pareja o con tu mejor amigo/a.',
    img: 'img/mns09-mia-sobria.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-10',
    name: 'Triki Match',
    tag: 'MATCHING FIT',
    description: 'Triki editorial en espalda sobre blanco limpio. Ideal para pareja, parche o regalo sin clichés.',
    img: 'img/TRIKI.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-11',
    name: 'Junior 1924',
    tag: 'Nuevo',
    description: 'Orgullo Rojiblanco 1924. Ilustración arquitectónica en espalda carmesí sobre crudo + escudo Junior al pecho.',
    img: 'img/mns11-barranquilla.webp',
    altImg: 'img/mns11-junior-pecho.webp',
    viewLabels: ['Espalda', 'Pecho'],
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 },
      { label: 'OVERSIZE PESADA', name: 'Oversize Tela Pesada 100% Algodón', tier: 'oversize', price: 64900 }
    ],
    defaultFabricIdx: 2,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-V01',
    name: 'Vice Nights · Chrome Mirror',
    tag: 'Cápsula Vice',
    description: 'Retrovisor cromado con atardecer Vice, palmeras y dados en llamas. Estampado de espalda en DTF nítido.',
    img: 'img/vice-mirror-hombre.webp',
    altImg: 'img/vice-mirror-mujer.webp',
    viewLabels: ['Hombre', 'Mujer'],
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 },
      { label: 'OVERSIZE PESADA', name: 'Oversize Tela Pesada 100% Algodón', tier: 'oversize', price: 64900 }
    ],
    defaultFabricIdx: 2,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-V02',
    name: 'Welcome to Vice Nights',
    tag: 'Cápsula Vice',
    description: 'Tipografía 3D retro con escena de playa y helicóptero en tonos sunset. Ideal para clima cálido.',
    img: 'img/vice-nights-3d-playa.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-V03',
    name: 'Mission Passed',
    tag: 'Cápsula Vice',
    description: 'Emblema circular sunset con silueta urbana y palmeras sobre camiseta oversize negra pesada.',
    img: 'img/vice-mission-passed.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 },
      { label: 'OVERSIZE PESADA', name: 'Oversize Tela Pesada 100% Algodón', tier: 'oversize', price: 64900 }
    ],
    defaultFabricIdx: 2,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-C03',
    name: 'Cacique Core',
    tag: 'Carnaval 27',
    description: 'Gráfica de espalda y detalle al pecho con identidad Caribe sobre crema cálido en DTF respirable.',
    img: 'img/carnaval-cacique-espalda-crema.webp',
    altImg: 'img/carnaval-cacique-pecho-crema.webp',
    viewLabels: ['Espalda', 'Pecho'],
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-C04',
    name: 'Estampilla Puerta de Oro',
    tag: 'Carnaval 27',
    description: 'Estampilla postal vintage de Barranquilla, Puerta de Oro de Colombia. Trazo limpio de alto contraste.',
    img: 'img/carnaval-estampilla-puerta-oro.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-C05',
    name: 'Así Suena Barranquilla',
    tag: 'Carnaval 27',
    description: 'Estampado de espalda en DTF nítido celebrando la música y la calle de la Arenosa.',
    img: 'img/carnaval-asi-suena-espalda.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    ref: 'MNS-C06',
    name: 'Cayenas de Barranquilla',
    tag: 'Carnaval 27',
    description: 'Detalle de pecho floral inspirado en la cayena barranquillera. Ligera y fresca para el sol.',
    img: 'img/carnaval-cayenas-pecho.webp',
    fabrics: [
      { label: 'CUELLO REDONDO', name: 'Algodón Cuello Redondo', tier: 'regular', price: 39900 },
      { label: '100% ALGODÓN', name: '100% Algodón', tier: 'regular', price: 44900 }
    ],
    defaultFabricIdx: 0,
    sizes: ['S', 'M', 'L', 'XL']
  }
];
