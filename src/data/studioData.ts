export interface PracticeFormat {
  id: string;
  modality: 'yoga' | 'massagem';
  name: string;
  duration: string;
  formatLabel: string;
  summary: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  modality: string;
  quote: string;
}

export interface ConceptPhoto {
  id: string;
  src: string;
  alt: string;
  pillar: string;
  caption: string;
}

export const AOY_ASSETS = {
  logoPrincipalPreto: '/assets/aistudio/Logo_principal_-_Preto_81b44eb2.png',
  logoPrincipalBranco: '/assets/aistudio/Logo_principal_-_Branco_3490da74.png',
  logoAbaixoOffWhite: '/assets/aistudio/Logo_AOY_abaixo__-_Off_white_e4118474.png',
  logoLateralPreto: '/assets/aistudio/Logo_AOY_lateral_-_Preto_78a7c264.png',
  logoLateralOffWhite: '/assets/aistudio/Logo_AOY_lateral_-_Off_white_6bd4bb93.png',
  sublogoPreto: '/assets/aistudio/Sublogo_-_Preto_6e8395af.png',
  sublogoOffWhite: '/assets/aistudio/Sublogo_-_Off_white_5e05b495.png',
  sublogoAmarelo: '/assets/aistudio/Sublogo_-_Amarelo_9aa02d35.png',
  sublogoAzul: '/assets/aistudio/Sublogo_-_Azul_668fefc7.png',
  sublogoVerde: '/assets/aistudio/Sublogo_-_Verde_ca273142.png',
  ondaAzul: '/assets/aistudio/Onda_-_azul__69db7a8c.png',
  ondaAmarelo: '/assets/aistudio/Onda_-_amarelo__a32957da.png',
  ondaVerde: '/assets/aistudio/Onda_-_verde_e5f89fea.png',
  ondaPreto: '/assets/aistudio/Onda_-_preto__e3901933.png',
  ondaBranco: '/assets/aistudio/Onda_-_branco__76cd8dcf.png',
  padraoBranco1: '/assets/aistudio/Padr_o_1_-_branco__964f5c27.png',
  padraoBranco3: '/assets/aistudio/Padr_o_3_-_branco_58f31510.png',
  padraoBranco4: '/assets/aistudio/Padr_o_4_-_branco_1eb766ff.png',
  padraoBranco5: '/assets/aistudio/Padr_o_5_-_branco__f9e7b9e8.png',
  padraoBranco7: '/assets/aistudio/Padr_o_7_-_branco__2262a6da.png',
  padraoBranco9: '/assets/aistudio/Padr_o_9_-_branco__71b340e3.png',
  padraoBranco11: '/assets/aistudio/Padr_o_11_-_branco__d66e0022.png',
  texturaPreto1: '/assets/aistudio/Textura_1_-_preto_da525943.png',
  texturaPreto2: '/assets/aistudio/Textura_2_-_preto_89498486.png',
  texturaPreto3: '/assets/aistudio/Textura_3_-_preto_21737ba3.png',
  texturaPreto7: '/assets/aistudio/Textura_7_-_preto__073b7bb4.png',
  texturaPreto8: '/assets/aistudio/Textura_8_-_preto__60a5b6f9.png',
  texturaPreto9: '/assets/aistudio/Textura_9_-_preto__3a0117ce.png',
  texturaPreto11: '/assets/aistudio/Textura_11_-_preto_f99b3e52.png',
  // Curated photography from /public/images/
  heroParallax: '/images/hero.webp',
  heroCutout: '/images/hero-cutout.webp',
  bioPortrait: '/images/210214_DEMAX_0691.webp',
  bioDetail: '/images/210214_DEMAX_0646.webp',
  yogaOutdoor: '/images/IMG_2958.webp',
  yogaMeditation: '/images/IMG_2961.webp',
  yogaHandstandWater: '/images/210214_DEMAX_0449.webp',
  yogaOneArm: '/images/210214_DEMAX_0748.webp',
  yogaSilhouette: '/images/210214_DEMAX_0533.webp',
  yogaStepsBW: '/images/210214_DEMAX_0588.webp',
  yogaOverheadTwist: '/images/210214_DEMAX_0766.webp',
  yogaBridgeWater: '/images/210214_DEMAX_0484.webp',
  yogaSideWater: '/images/210214_DEMAX_0458.webp',
  yogaCloseTouch: '/images/210214_DEMAX_0655.webp',
  yogaRampPistol: '/images/210214_DEMAX_0671.webp',
  yogaGeometricTwist: '/images/210214_DEMAX_0679.webp',
  yogaSymmetryFloor: '/images/210214_DEMAX_0752.webp',
  yogaStairsBW: '/images/IMG_0073.webp',
  contactWarriorBg: '/images/210214_DEMAX_0505.webp',
  contactWarriorCutout: '/images/contact-cutout.webp',
};

export const CONCEPT_GALLERY: ConceptPhoto[] = [
  {
    id: 'enso-01',
    src: AOY_ASSETS.yogaHandstandWater,
    alt: 'Shoiti em parada de mãos com abertura das pernas diante da água',
    pillar: 'Iluminação',
    caption: 'Equilíbrio sobre as mãos',
  },
  {
    id: 'enso-02',
    src: AOY_ASSETS.yogaOneArm,
    alt: 'Shoiti sustentando postura avançada de equilíbrio em um único braço',
    pillar: 'Força',
    caption: 'Centro e sustentação',
  },
  {
    id: 'enso-03',
    src: AOY_ASSETS.yogaSilhouette,
    alt: 'Silhueta em preto e branco de equilíbrio sobre as mãos refletida na água',
    pillar: 'O Universo',
    caption: 'Movimento e reflexo',
  },
  {
    id: 'enso-04',
    src: AOY_ASSETS.bioDetail,
    alt: 'Detalhe de mão em mudra e respiração em extensão invertida',
    pillar: 'O Vazio',
    caption: 'Expressão do momento',
  },
];

export const HERO_FACTS = [
  {value: 'Aulas de Yoga', label: 'Online particular (1:1) e presencial em grupo'},
  {value: '+8 anos', label: 'De prática e ensino de Yoga'},
  {value: '+350', label: 'Alunos e clientes atendidos'},
  {value: 'Massagem', label: 'Thai Massagem & Lomi Lomi presencial'},
];

export const ENSO_PILLARS = [
  'Iluminação',
  'Força',
  'O Universo',
  'O Vazio',
];

export const CREDENTIALS = [
  {
    period: 'Aulas de Yoga',
    title: 'Online particular (1:1) e presencial em grupo',
    detail:
      'Prática integral de movimento e respiração, com especialidade em arm balances e invertidas.',
  },
  {
    period: 'Massagem',
    title: 'Thai Massagem & Lomi Lomi',
    detail: 'Atendimento presencial unindo espaço articular e fluxo em ondas.',
  },
  {
    period: 'Certificações',
    title: 'Yoga: Vinyasa, Oss, Budokon e Yin\nAnimal Flow Level 1',
    detail: '',
  },
];

export const MASSAGE_CONTENT = {
  intro:
    'Trabalho com duas técnicas que se completam de forma absurda. Você pode escolher só uma, claro, mas quando as duas se encontram o corpo entra naquele estado raro em que tudo finalmente desarma.',
  techniques: [
    {
      id: 'thai',
      title: 'Thai Massagem',
      description:
        'Alongamentos passivos, pressões, descompressão articular e mobilizações que devolvem espaço ao corpo. É aquele “yoga para quem só quer deitar e receber”, na prática pura.',
      accentWave: AOY_ASSETS.ondaVerde,
    },
    {
      id: 'lomi',
      title: 'Lomi Lomi',
      description:
        'Técnica havaiana inspirada no movimento das ondas. Um fluxo que derrete tensão e devolve presença. É a massagem mais prazerosa que conheço. Funciona melhor de biquíni, com bastante óleo. Com shorts e top eu adapto, mas parte da essência se perde.',
      accentWave: AOY_ASSETS.ondaAzul,
    },
  ],
  duration: 'Sessão: 1h20',
  closing:
    'Se seu corpo tá pedindo trégua, isso aqui entrega mais paz que muito remédio disfarçado de solução. Quer agendar?',
};

export const BRAND_PRINCIPLES = [
  {
    index: '01',
    title: 'Expressão do Momento',
    description:
      'O Ensō simboliza a mente livre para sentir e criar no instante presente.',
    sublogo: AOY_ASSETS.sublogoAmarelo,
  },
  {
    index: '02',
    title: 'Fluxo em Ondas',
    description:
      'Toque contínuo e descompressão profunda para o corpo finalmente desarmar.',
    sublogo: AOY_ASSETS.sublogoAzul,
  },
  {
    index: '03',
    title: 'Autonomia no Movimento',
    description:
      'Prática de mobilidade, força e presença — com especialidade técnica em arm balances e invertidas.',
    sublogo: AOY_ASSETS.sublogoVerde,
  },
];

export const PRACTICE_FORMATS: PracticeFormat[] = [
  {
    id: 'yoga-avulsa',
    modality: 'yoga',
    name: 'Yoga Online Particular — Avulsa',
    duration: '60 min',
    formatLabel: 'Online ao vivo · 1:1',
    summary:
      'Aula individual adaptada ao seu momento, unindo mobilidade, força e presença — com opção de foco em arm balances e invertidas.',
  },
  {
    id: 'yoga-ciclo',
    modality: 'yoga',
    name: 'Yoga Online Particular — Acompanhamento',
    duration: '60 min / semana',
    formatLabel: 'Online ao vivo · Contínuo',
    summary:
      'Progressão semanal personalizada para evoluir na prática com consistência, técnica e segurança.',
  },
  {
    id: 'yoga-presencial-grupo',
    modality: 'yoga',
    name: 'Yoga Presencial em Grupo',
    duration: '60 min',
    formatLabel: 'Presencial · Turma em grupo',
    summary:
      'Prática coletiva presencial com fluxo de movimento, respiração e fortalecimento para diferentes níveis.',
  },
  {
    id: 'massagem-thai-lomi',
    modality: 'massagem',
    name: 'Thai Massagem + Lomi Lomi',
    duration: '1h20',
    formatLabel: 'Presencial · As duas técnicas integradas',
    summary:
      'O encontro do alongamento passivo e descompressão Thai com o fluxo contínuo das ondas do Lomi Lomi.',
  },
  {
    id: 'massagem-lomi',
    modality: 'massagem',
    name: 'Lomi Lomi',
    duration: '1h20',
    formatLabel: 'Presencial · Massagem havaiana',
    summary:
      'Fluxo contínuo com bastante óleo que derrete tensão e devolve presença.',
  },
  {
    id: 'massagem-thai',
    modality: 'massagem',
    name: 'Thai Massagem',
    duration: '1h20',
    formatLabel: 'Presencial · Alongamento e mobilização',
    summary:
      'Pressões, descompressão articular e alongamentos passivos — yoga para quem só quer deitar e receber.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Camila Ferreira',
    city: 'São Paulo',
    modality: 'Yoga Online Particular',
    quote:
      'Nas aulas online particulares, o Shoiti destrinchou cada encaixe de ombro e punho com muita calma. Hoje sustento posturas sobre os braços com segurança.',
  },
  {
    id: 'dep-2',
    name: 'Lucas Montenegro',
    city: 'Natal',
    modality: 'Thai + Lomi Lomi',
    quote:
      'Quando as duas técnicas se encontram, o corpo inteiro solta. A sensação de espaço nas articulações junto com o fluxo do óleo é incomparável.',
  },
  {
    id: 'dep-3',
    name: 'Fernanda Lins',
    city: 'Recife',
    modality: 'Yoga Presencial em Grupo',
    quote:
      'A energia da aula presencial em grupo é incrível. O Shoiti conduz o fluxo com clareza para todos os níveis e traz variações seguras quando queremos explorar invertidas.',
  },
  {
    id: 'dep-4',
    name: 'Rafael Azevedo',
    city: 'Rio de Janeiro',
    modality: 'Yoga Online Particular',
    quote:
      'Sempre achei parada de mãos distante da minha realidade. Com a progressão particular e ajustes ao vivo, ganhei força real e constância na prática em casa.',
  },
  {
    id: 'dep-5',
    name: 'Mariana Costa',
    city: 'Florianópolis',
    modality: 'Lomi Lomi',
    quote:
      'O ritmo contínuo das ondas na Lomi Lomi foi desarmando tensões que eu carregava há meses nos ombros e nas costas. Saí com o corpo leve e presente.',
  },
  {
    id: 'dep-6',
    name: 'Beatriz Nogueira',
    city: 'Belo Horizonte',
    modality: 'Thai Massagem',
    quote:
      'Os alongamentos passivos e a descompressão na Thai Massagem devolveram amplitude ao meu quadril sem esforço nenhum. É realmente um descanso profundo em movimento.',
  },
];

export const TIME_SLOTS = ['07:30', '09:30', '11:30', '15:00', '17:30'];

export const STUDIO_CONTACT = {
  brand: 'AOY — Art of Yoga',
  practitioner: 'Shoiti',
  email: 'contato@aoy.art.br',
  whatsappLabel: '+55 14 98130-0156',
  whatsappUrl: 'https://wa.me/5514981300156',
  instagram: '@shoiti.artofyoga',
  instagramUrl: 'https://instagram.com/shoiti.artofyoga',
  hours: 'Segunda a Sábado · Sob agendamento',
};
