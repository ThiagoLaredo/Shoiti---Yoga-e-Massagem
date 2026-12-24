export interface PracticeFormat {
  id: string;
  modality: 'yoga' | 'massagem';
  name: string;
  duration: string;
  formatLabel: string;
  summary: string;
}

export type TestimonialCategory = 'yoga' | 'massagem';
export type TestimonialFormat = 'video' | 'text';

export interface TestimonialItem {
  id: string;
  category: TestimonialCategory;
  format: TestimonialFormat;
  name: string;
  role: string;
  quote: string;
  videoSrc?: string;
  posterSrc?: string;
  durationLabel?: string;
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
  // Ensō — círculos de pincelada (sublogos)
  ensoPreto: '/assets/aistudio/Sublogo_-_Preto_6e8395af.png',
  ensoOffWhite: '/assets/aistudio/Sublogo_-_Off_white_5e05b495.png',
  ensoAmarelo: '/assets/aistudio/Sublogo_-_Amarelo_9aa02d35.png',
  ensoAzul: '/assets/aistudio/Sublogo_-_Azul_668fefc7.png',
  ensoVerde: '/assets/aistudio/Sublogo_-_Verde_ca273142.png',
  ensoGrafite: '/assets/aistudio/Sublogo_-_Grafite_0ba31600.png',

  // Ondas — linhas de fluxo contínuas
  ondasFluxoAzul: '/assets/aistudio/Onda_-_azul__69db7a8c.png',
  ondasFluxoAmarelo: '/assets/aistudio/Onda_-_amarelo__a32957da.png',
  ondasFluxoVerde: '/assets/aistudio/Onda_-_verde_e5f89fea.png',
  ondasFluxoPreto: '/assets/aistudio/Onda_-_preto__e3901933.png',
  ondasFluxoBranco: '/assets/aistudio/Onda_-_branco__76cd8dcf.png',

  // Pinceladas Pretas (texturas orgânicas para fundos claros e destaques)
  pinceladaFaixaDensaPreta: '/assets/aistudio/Textura_1_-_preto_da525943.png',
  pinceladaSecaRetaPreta: '/assets/aistudio/Textura_2_-_preto_89498486.png',
  pinceladaArcoFinoPreto: '/assets/aistudio/Textura_3_-_preto_21737ba3.png',
  pinceladaOndaSPreta: '/assets/aistudio/Textura_4_-_preto_6220d2ce.png',
  pinceladaManchaMontanhaPreta: '/assets/aistudio/Textura_5_-_preto__3305eb75.png',
  pinceladaArcoCrescentePreto: '/assets/aistudio/Textura_6_-_preto__8ff9ada7.png',
  pinceladaMeioArcoPreto: '/assets/aistudio/Textura_7_-_preto__073b7bb4.png',
  pinceladaArcoAbertoPreto: '/assets/aistudio/Textura_8_-_preto__60a5b6f9.png',
  pinceladaRespingoBlocoPreto: '/assets/aistudio/Textura_9_-_preto__3a0117ce.png',
  pinceladaVarreduraHorizontalPreta: '/assets/aistudio/Textura_10_-_preto__132059b8.png',
  pinceladaCarimboSecoPreto: '/assets/aistudio/Textura_11_-_preto_f99b3e52.png',

  // Pinceladas Claras / Off-White (texturas sutis para fundos escuros e sobreposições)
  pinceladaFaixaDensaClara: '/assets/aistudio/Padr_o_1_-_branco__964f5c27.png',
  pinceladaRespingoBlocoClara: '/assets/aistudio/Padr_o_2_-_branco__208610f2.png',
  pinceladaArcoAbertoClara: '/assets/aistudio/Padr_o_3_-_branco_58f31510.png',
  pinceladaSecaRetaClara: '/assets/aistudio/Padr_o_4_-_branco_1eb766ff.png',
  pinceladaCarimboSecoClara: '/assets/aistudio/Padr_o_5_-_branco__f9e7b9e8.png',
  pinceladaMeiaLuaClara: '/assets/aistudio/Padr_o_6_-_branco_79b787a0.png',
  pinceladaMeioArcoClara: '/assets/aistudio/Padr_o_7_-_branco__2262a6da.png',
  pinceladaArcoFinoClara: '/assets/aistudio/Padr_o_8_-_branco__c1b2e1bc.png',
  pinceladaManchaMontanhaClara: '/assets/aistudio/Padr_o_9_-_branco__71b340e3.png',
  pinceladaArcoCrescenteClara: '/assets/aistudio/Padr_o_10_-_branco__57bb5189.png',
  pinceladaOndaSClara: '/assets/aistudio/Padr_o_11_-_branco__d66e0022.png',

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
  {value: '+8 anos', label: 'De experiência (início entre 2017 e 2018)'},
  {value: '+700h', label: 'De conteúdo gravado'},
  {value: '+600', label: 'Vídeos e práticas'},
  {value: '~25', label: 'Workshops ministrados'},
  {value: '+20', label: 'Professores de Yoga com participação na formação'},
  {value: 'Brasil', label: 'Atuação em diferentes cidades'},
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
    'Trabalho com duas práticas que se complementam: Thai Massagem e Lomi Lomi. Você pode escolher apenas uma técnica ou combinar as duas em uma mesma sessão para uma experiência completa de descanso e percepção corporal.',
  techniques: [
    {
      id: 'thai',
      title: 'Thai Massagem',
      description:
        'Alongamentos passivos, pressões rítmicas, descompressão articular e mobilizações guiadas que ampliam o espaço e a leveza do corpo.',
      accentWave: AOY_ASSETS.ondasFluxoVerde,
    },
    {
      id: 'lomi',
      title: 'Lomi Lomi',
      description:
        'Técnica havaiana inspirada no movimento das ondas, com toques contínuos e fluídos com óleo que favorecem o relaxamento profundo e a presença. Realizada preferencialmente de biquíni ou sunga; com shorts e top também é possível adaptar.',
      accentWave: AOY_ASSETS.ondasFluxoAzul,
    },
  ],
  duration: 'Sessão: 1h20',
  closing:
    'Sessões presenciais sob agendamento, conduzidas com escuta, ritmo e respeito ao conforto de cada corpo.',
};

export const BRAND_PRINCIPLES = [
  {
    index: '01',
    title: 'Expressão do Momento',
    description:
      'O Ensō simboliza a mente livre para sentir e criar no instante presente.',
    sublogo: AOY_ASSETS.ensoAmarelo,
  },
  {
    index: '02',
    title: 'Fluxo em Ondas',
    description:
      'Toques contínuos e descompressão articular em sessões pensadas para desacelerar e recuperar presença.',
    sublogo: AOY_ASSETS.ensoAzul,
  },
  {
    index: '03',
    title: 'Autonomia no Movimento',
    description:
      'Prática de mobilidade, força e presença — com especialidade técnica em arm balances e invertidas.',
    sublogo: AOY_ASSETS.ensoVerde,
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
      'Pressões rítmicas, descompressão articular e alongamentos passivos realizados com roupas confortáveis.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'fernanda',
    category: 'yoga',
    format: 'video',
    name: 'Fernanda Presotto',
    role: 'Aluna de Yoga on-line · Praticante há 9 anos',
    quote: 'O Shoiti foi um divisor de águas pra mim.',
    videoSrc: '/depoimentos/Fernanda%20Presotto%202.mp4',
    posterSrc: '/depoimentos/posters/fernanda.jpg',
    durationLabel: '0:32',
  },
  {
    id: 'lucimar',
    category: 'yoga',
    format: 'video',
    name: 'Lucimar',
    role: 'Aluna e professora de Yoga on-line',
    quote: 'Vou voltar agora porque eu evoluí muito.',
    videoSrc: '/depoimentos/Lucimar.mp4',
    posterSrc: '/depoimentos/posters/lucimar.jpg',
    durationLabel: '0:49',
  },
  {
    id: 'daniele',
    category: 'yoga',
    format: 'video',
    name: 'Daniele Sepulveda',
    role: 'Instrutora de Yoga · Aluna on-line',
    quote:
      'Desde que o Shoiti chegou na minha vida, tem mudado muito a minha prática.',
    videoSrc: '/depoimentos/Daniele%20Sepulveda.mp4',
    posterSrc: '/depoimentos/posters/daniele.jpg',
    durationLabel: '0:56',
  },
  {
    id: 'lilian',
    category: 'yoga',
    format: 'video',
    name: 'Lilian',
    role: 'Professora de Yoga · Aluna há 3 anos',
    quote: 'Ele é muito criativo, traz sempre aulas novas, nunca é repetitivo.',
    videoSrc: '/depoimentos/Lili%20Adolescer.mp4',
    posterSrc: '/depoimentos/posters/lili.jpg',
    durationLabel: '0:59',
  },
  {
    id: 'stefanie',
    category: 'yoga',
    format: 'video',
    name: 'Stefanie Ferraz',
    role: 'Professora de Yoga · Aluna on-line',
    quote: 'As aulas são onlines, mas o olhar dele é muito individual.',
    videoSrc: '/depoimentos/Stefanie%20Ferraz.mp4',
    posterSrc: '/depoimentos/posters/stefanie.jpg',
    durationLabel: '0:58',
  },
  {
    id: 'roberta-maria',
    category: 'massagem',
    format: 'text',
    name: 'Roberta Maria',
    role: 'Cliente de Massagem',
    quote:
      'Que experiência surreal! Nunca tinha feito uma massagem que encontrasse e liberasse tantos pontos de dor e que, mesmo sendo no nível hard, me deixasse tão bem, leve e relaxada depois. Meu corpo respondeu super bem, e até o óleo maravilhoso que você usou fez toda a diferença. Saí com uma sensação de bem-estar que vai muito além do físico — parece que você cuidou do corpo, da energia e até da alma! Muito obrigada pelo carinho, pelo cuidado e por essa massagem dos deuses! Você realmente tem mãos abençoadas.',
  },
  {
    id: 'gabriela-viana',
    category: 'massagem',
    format: 'text',
    name: 'Gabriela Viana',
    role: 'Cliente de Massagem',
    quote:
      'A massagem com o Shoiti é sempre uma experiência incrível! Extremamente relaxante e eu acho incrível como sempre une as exatas técnicas que preciso. É um trabalho maravilhoso e muito dedicado, sempre me sinto leve e renovada após as sessões.',
  },
];

export const TIME_SLOTS = ['07:30', '09:30', '11:30', '15:00', '17:30'];

export const STUDIO_CONTACT = {
  brand: 'AOY — Art of Yoga',
  practitioner: 'Shoiti',
  email: 'contato@aoy.art.br',
  location: 'Praia da Pipa, Tibau do Sul — RN',
  whatsappLabel: '+55 14 98130-0156',
  whatsappUrl: 'https://wa.me/5514981300156',
  instagram: '@shoiti.artofyoga',
  instagramUrl: 'https://instagram.com/shoiti.artofyoga',
  hours: 'Segunda a Sábado · Sob agendamento',
};

export function buildWhatsAppUrl(message: string): string {
  return `${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

// ─── Dedicated Page Data: /yoga-e-movimento ───────────────────────────

export interface MovementDiscipline {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const MOVEMENT_DISCIPLINES: MovementDiscipline[] = [
  {
    index: '01',
    title: 'Yoga',
    subtitle: 'Vinyasa · Oss · Budokon · Yin',
    description:
      'Base de respiração, presença e alinhamento funcional que conecta movimento dinâmico e permanência consciente.',
  },
  {
    index: '02',
    title: 'Animal Flow',
    subtitle: 'Certificação Level 1',
    description:
      'Transições fluidas em quatro apoios que desenvolvem coordenação, mobilidade articular e força integrada no solo.',
  },
  {
    index: '03',
    title: 'Calistenia',
    subtitle: 'Força com peso do corpo',
    description:
      'Construção progressiva de força, estabilidade escapular e controle corporal para evoluir com segurança.',
  },
  {
    index: '04',
    title: 'Cultura do Movimento',
    subtitle: 'Repertório e autonomia',
    description:
      'Exploração livre de padrões naturais, ritmo e criatividade corporal além das fronteiras de um único método.',
  },
];

export interface MovementPillar {
  title: string;
  description: string;
}

export const MOVEMENT_PILLARS: MovementPillar[] = [
  {
    title: 'Força',
    description: 'Sustentação funcional com o peso do corpo, respeitando alavancas e progressões reais.',
  },
  {
    title: 'Mobilidade',
    description: 'Amplitude ativa e controle nas articulações para se mover com menos rigidez no dia a dia.',
  },
  {
    title: 'Equilíbrio',
    description: 'Estabilidade dinâmica e foco mental — incluindo base técnica para arm balances e invertidas.',
  },
  {
    title: 'Consciência',
    description: 'Escuta atenta da respiração e do corpo para treinar com intenção e clareza em cada prática.',
  },
  {
    title: 'Liberdade corporal',
    description: 'Capacidade de transitar por diferentes planos e estilos com autonomia e naturalidade.',
  },
];

export interface MovementOffering {
  id: string;
  index: string;
  title: string;
  mode: string;
  duration: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  action: 'booking' | 'whatsapp';
  whatsappMessage: string;
}

export const MOVEMENT_OFFERINGS: MovementOffering[] = [
  {
    id: 'particular',
    index: '01',
    title: 'Aulas Particulares (1:1)',
    mode: 'Individual · Presencial ou Online',
    duration: '60 min',
    description:
      'Planejamento individual ajustado ao seu momento, rotina e objetivos — da construção de base à evolução técnica em arm balances e invertidas.',
    highlights: [
      'Acompanhamento individualizado com feedback em tempo real',
      'Progressões claras para mobilidade, força ou invertidas',
      'Opção avulsa ou acompanhamento semanal contínuo',
    ],
    ctaLabel: 'Agendar aula particular',
    action: 'booking',
    whatsappMessage: 'Olá, Shoiti! Tenho interesse em aulas particulares (1:1) de Yoga e Movimento.',
  },
  {
    id: 'grupo',
    index: '02',
    title: 'Aulas em Grupo',
    mode: 'Presencial · Turmas',
    duration: '60 min',
    description:
      'Prática coletiva presencial integrando fluxo, respiração, força e mobilidade, com adaptações para diferentes níveis de experiência.',
    highlights: [
      'Ambiente acolhedor e ritmo acessível a todos os níveis',
      'Variações técnicas oferecidas durante a prática',
      'Energia coletiva voltada à consistência',
    ],
    ctaLabel: 'Consultar turmas',
    action: 'whatsapp',
    whatsappMessage: 'Olá, Shoiti! Gostaria de saber horários e locais das aulas presenciais em grupo.',
  },
  {
    id: 'online',
    index: '03',
    title: 'Aulas Online',
    mode: 'Ao vivo · De onde você estiver',
    duration: '60 min',
    description:
      'Práticas conduzidas ao vivo pela internet com orientação próxima, ajustes verbais claros e continuidade mesmo na rotina corrida.',
    highlights: [
      'Pratique em casa sem perder acompanhamento técnico',
      'Horários flexíveis sob agendamento',
      'Ideal para manter constância em qualquer cidade',
    ],
    ctaLabel: 'Agendar aula online',
    action: 'booking',
    whatsappMessage: 'Olá, Shoiti! Gostaria de agendar uma aula online de Yoga e Movimento.',
  },
  {
    id: 'workshops',
    index: '04',
    title: 'Workshops',
    mode: 'Imersões temáticas · Presencial ou Online',
    duration: '2h a 4h',
    description:
      'Encontros aprofundados sobre temas específicos — mobilidade articular, transições fluidas, força no peso do corpo, arm balances e invertidas.',
    highlights: [
      'Mais de 25 workshops já ministrados em diferentes cidades',
      'Estrutura prática com tempo para estudo e experimentação',
      'Aberto a convites de estúdios, eventos e grupos',
    ],
    ctaLabel: 'Levar um workshop',
    action: 'whatsapp',
    whatsappMessage: 'Olá, Shoiti! Gostaria de informações sobre workshops de Yoga e Movimento.',
  },
  {
    id: 'formacoes',
    index: '05',
    title: 'Formações',
    mode: 'Módulos & Mentoria para professores',
    duration: 'Sob consulta',
    description:
      'Participação na formação de mais de 20 professores de Yoga, compartilhando metodologia prática, leitura corporal e condução segura.',
    highlights: [
      'Vivência prática em didática e adaptações de postura',
      'Estudo integrado de Yoga, força e movimento',
      'Parcerias para cursos e módulos especializados',
    ],
    ctaLabel: 'Conversar sobre formações',
    action: 'whatsapp',
    whatsappMessage: 'Olá, Shoiti! Quero saber mais sobre sua atuação em formações de professores de Yoga.',
  },
];

export interface RecordedPlatformModule {
  id: string;
  slug: string;
  title: string;
  status: 'em-breve';
  description: string;
  estimatedFocus: string;
}

export const RECORDED_PLATFORM_MODULES: RecordedPlatformModule[] = [
  {
    id: 'mod-fluxos',
    slug: 'fluxos-diarios',
    title: 'Fluxos & Mobilidade',
    status: 'em-breve',
    description: 'Sequências organizadas por tempo e intensidade para criar constância na rotina.',
    estimatedFocus: 'Yoga · Animal Flow · Respiração',
  },
  {
    id: 'mod-forca',
    slug: 'forca-e-base',
    title: 'Força & Controle Corporal',
    status: 'em-breve',
    description: 'Trilhas progressivas com foco em peso corporal, estabilidade e mobilidade ativa.',
    estimatedFocus: 'Calistenia · Cultura do Movimento',
  },
  {
    id: 'mod-invertidas',
    slug: 'arm-balances-invertidas',
    title: 'Arm Balances & Invertidas',
    status: 'em-breve',
    description: 'Aulas técnicas de base, preparação de punhos e ombros, entradas e variações seguras.',
    estimatedFocus: 'Especialidade técnica',
  },
  {
    id: 'mod-restauracao',
    slug: 'presenca-e-pausa',
    title: 'Presença & Desaceleração',
    status: 'em-breve',
    description: 'Práticas mais calmas de Yin, respiração guiada e consciência corporal para fim de dia.',
    estimatedFocus: 'Yin Yoga · Respiração',
  },
];

// ─── Dedicated Page Data: /massagens ──────────────────────────────────

export interface MassageExperience {
  id: string;
  index: string;
  title: string;
  duration: string;
  clothing: string;
  summary: string;
  details: string[];
  idealFor: string;
  whatsappMessage: string;
}

export const MASSAGE_EXPERIENCES: MassageExperience[] = [
  {
    id: 'thai',
    index: '01',
    title: 'Thai Massagem',
    duration: '1h20',
    clothing: 'Roupas leves e confortáveis (sem óleo)',
    summary:
      'Técnica tradicional realizada no colchonete (futon) que une alongamentos passivos guiados, pressões rítmicas e mobilizações articulares.',
    details: [
      'Realizada sobre tatame ou futon, com roupas que permitem liberdade de movimento',
      'Trabalha cadeias musculares, mobilidade e sensação de espaço nas articulações',
      'Ritmo pausado, coordenado com a respiração e ajustado ao seu nível de conforto',
    ],
    idealFor: 'Ideal para quem prefere uma sessão sem óleo, com sensação de alongamento e soltura corporal.',
    whatsappMessage: 'Olá, Shoiti! Gostaria de agendar uma sessão de Thai Massagem (1h20).',
  },
  {
    id: 'lomi',
    index: '02',
    title: 'Lomi Lomi',
    duration: '1h20',
    clothing: 'Preferencialmente biquíni ou sunga (adaptável com shorts e top)',
    summary:
      'Massagem havaiana inspirada no movimento das ondas do mar, caracterizada por toques longos, contínuos e fluídos com uso generoso de óleo.',
    details: [
      'Realizada com óleo e movimentos envolventes de antebraços e mãos',
      'Busca desacelerar o ritmo interno e convidar o corpo a um descanso profundo',
      'Funciona melhor com biquíni ou sunga; é possível adaptar com shorts e top',
    ],
    idealFor: 'Ideal para quem deseja desacelerar com uma experiência sensorial fluida e contínua.',
    whatsappMessage: 'Olá, Shoiti! Gostaria de agendar uma sessão de Lomi Lomi (1h20).',
  },
  {
    id: 'combinada',
    index: '03',
    title: 'Experiência Combinada (Thai + Lomi Lomi)',
    duration: '1h20',
    clothing: 'Roupas confortáveis no início + biquíni/sunga ou shorts e top',
    summary:
      'A integração das duas abordagens em um único encontro: iniciamos com a soltura e mobilização da Thai Massagem e seguimos para a fluidez contínua da Lomi Lomi.',
    details: [
      'Primeira parte com pressões, alongamentos passivos e descompressão articular',
      'Segunda parte com óleo e toques longos em ondas, aprofundando o descanso',
      'Ritmo conduzido em diálogo constante para respeitar a preferência de pressão',
    ],
    idealFor: 'Recomendada para quem quer viver o contraste complementar entre movimento passivo e fluxo contínuo.',
    whatsappMessage: 'Olá, Shoiti! Gostaria de agendar a sessão combinada Thai Massagem + Lomi Lomi (1h20).',
  },
];

export interface MassageVideoSlot {
  id: string;
  title: string;
  subtitle: string;
  poster: string;
  posterAlt: string;
  /** Optional direct .mp4 URL or YouTube/Vimeo embed URL when ready */
  videoUrl?: string;
}

export const MASSAGE_VIDEOS: MassageVideoSlot[] = [
  {
    id: 'video-thai',
    title: 'Thai Massagem na prática',
    subtitle: 'Ritmo, alongamentos passivos e mobilização articular',
    poster: '/videos/lomi_full_poster_thai.jpg',
    posterAlt: 'Shoiti conduzindo manobra de Thai Massagem nos pés em ambiente acolhedor',
    videoUrl: '/videos/LOMI_LOMI_full.mp4',
  },
  {
    id: 'video-lomi',
    title: 'Lomi Lomi na prática',
    subtitle: 'Fluxo contínuo inspirado no movimento das ondas',
    poster: '/videos/lomi_full_poster_lomi.jpg',
    posterAlt: 'Detalhe de toque deslizante em sessão de massagem Lomi Lomi com Shoiti',
    videoUrl: '/videos/LOMI_LOMI_full.mp4',
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const MASSAGE_FAQS: FAQItem[] = [
  {
    id: 'duracao',
    question: 'Qual é a duração das sessões?',
    answer:
      'As sessões têm duração média de 1h20, seja na Thai Massagem, na Lomi Lomi ou na experiência combinada. Recomendo reservar cerca de 1h40 na agenda para chegar com calma, conversar brevemente antes de começar e retornar no seu tempo ao final.',
  },
  {
    id: 'vestimenta',
    question: 'Qual roupa devo usar?',
    answer:
      'Na Thai Massagem, venha com roupas leves e flexíveis (como legging, calça solta ou shorts e camiseta confortável), pois não utilizamos óleo. Na Lomi Lomi, a experiência flui melhor de biquíni ou sunga, permitindo deslizamento contínuo dos movimentos; se preferir, adaptamos com shorts e top. Para a sessão combinada, basta trazer as duas opções.',
  },
  {
    id: 'localizacao',
    question: 'Onde acontecem os atendimentos presenciais?',
    answer:
      'Os atendimentos presenciais de Thai Massagem e Lomi Lomi acontecem principalmente em Praia da Pipa (Tibau do Sul — RN) e também sob agendamento em outras cidades ao longo da minha agenda. O endereço exato é confirmado diretamente pelo WhatsApp na reserva.',
  },
  {
    id: 'funcionamento',
    question: 'Como funciona a sessão do início ao fim?',
    answer:
      'Começamos com uma conversa breve para alinhar o que você busca naquele dia, áreas de maior conforto ou sensibilidade e intensidade de toque preferida. Durante todo o atendimento, o ritmo e a pressão são ajustados de forma atenta para que a experiência seja segura e acolhedora.',
  },
  {
    id: 'agendamento',
    question: 'Como faço para agendar ou remarcar?',
    answer:
      'O agendamento pode ser feito diretamente pelo WhatsApp (+55 14 98130-0156) ou pela área de agendamento na página inicial. Caso precise alterar o horário, basta avisar com antecedência para verificarmos uma nova data disponível.',
  },
  {
    id: 'limites',
    question: 'As massagens substituem tratamento médico ou fisioterapia?',
    answer:
      'Não. Thai Massagem e Lomi Lomi são práticas voltadas ao descanso, relaxamento e percepção corporal. Elas não substituem diagnóstico, tratamento médico, acompanhamento psicológico ou fisioterapia. Em caso de lesão recente, cirurgia, gestação ou condição de saúde específica, informe antes de agendar e consulte seu profissional de saúde.',
  },
];
