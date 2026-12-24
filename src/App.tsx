import {lazy, Suspense, useEffect, useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {ParallaxHero} from './components/ParallaxHero';
import {AnimatedHighlights} from './components/AnimatedHighlights';
import {BookingSection} from './components/BookingSection';
import {ConceptGallery} from './components/ConceptGallery';
import {ContactSection} from './components/ContactSection';
import {EnsoDraw} from './components/EnsoDraw';
import {ResilientImage} from './components/ResilientImage';
import {TestimonialsCarousel} from './components/TestimonialsCarousel';
import {initAnalytics, trackPageView} from './lib/analytics';
import {
  applyRouteSEO,
  AppRoute,
  normalizeRoute,
  SITE_ORIGIN,
} from './lib/seo';
import {
  AOY_ASSETS,
  BRAND_PRINCIPLES,
  CONCEPT_GALLERY,
  CREDENTIALS,
  HERO_FACTS,
  MASSAGE_CONTENT,
  MASSAGE_FAQS,
  STUDIO_CONTACT,
  TESTIMONIALS,
} from './data/studioData';

const YogaMovementPage = lazy(() =>
  import('./pages/YogaMovementPage').then((m) => ({
    default: m.YogaMovementPage,
  })),
);
const MassagesPage = lazy(() =>
  import('./pages/MassagesPage').then((m) => ({
    default: m.MassagesPage,
  })),
);

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname),
  );
  const [bookingModality, setBookingModality] = useState<'yoga' | 'massagem'>(
    'yoga',
  );

  useEffect(() => {
    initAnalytics();
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentRoute === '/yoga-e-movimento') {
      const title = 'Yoga em Pipa e Online · Animal Flow & Calistenia — AOY';
      applyRouteSEO({
        title,
        description:
          'Aulas de Yoga em Pipa e online (1:1 e em grupo), Animal Flow, Calistenia e Cultura do Movimento. Workshops, formações e futura plataforma gravada.',
        canonicalPath: '/yoga-e-movimento',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Yoga em Pipa e Online — Shoiti (AOY)',
            serviceType: 'Aulas de Yoga online e presencial em Pipa',
            provider: {
              '@type': 'Person',
              name: 'Shoiti',
              alternateName: 'AOY — Art of Yoga',
              url: SITE_ORIGIN,
            },
            areaServed: [
              {'@type': 'Place', name: 'Praia da Pipa, Tibau do Sul — RN'},
              {'@type': 'Country', name: 'Brasil'},
            ],
            description:
              'Prática integrada entre Yoga, Animal Flow, Calistenia e Cultura do Movimento com aulas particulares, em grupo, online, workshops e formações.',
            url: `${SITE_ORIGIN}/yoga-e-movimento`,
          },
        ],
      });
      trackPageView('/yoga-e-movimento', title);
      return;
    }

    if (currentRoute === '/massagens') {
      const title = 'Thai Massagem e Lomi Lomi em Pipa · AOY — Shoiti';
      applyRouteSEO({
        title,
        description:
          'Sessões presenciais de Thai Massagem em Pipa e Lomi Lomi em Pipa (1h20). Conheça cada técnica, opção combinada, FAQ e agende pelo WhatsApp.',
        canonicalPath: '/massagens',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Thai Massagem e Lomi Lomi em Pipa — Shoiti (AOY)',
            serviceType: 'Thai Massagem em Pipa e Lomi Lomi em Pipa',
            provider: {
              '@type': 'Person',
              name: 'Shoiti',
              alternateName: 'AOY — Art of Yoga',
              url: SITE_ORIGIN,
            },
            areaServed: {
              '@type': 'Place',
              name: 'Praia da Pipa, Tibau do Sul — RN',
            },
            description:
              'Sessões presenciais individuais de Thai Massagem, Lomi Lomi ou experiência combinada (1h20) em Praia da Pipa e sob consulta em outras cidades.',
            url: `${SITE_ORIGIN}/massagens`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: MASSAGE_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      });
      trackPageView('/massagens', title);
      return;
    }

    const title = 'AOY · Shoiti — Yoga em Pipa, Online & Massagens';
    applyRouteSEO({
      title,
      description:
        'Aulas de Yoga em Pipa e online (1:1 e em grupo), Animal Flow e sessões presenciais de Thai Massagem e Lomi Lomi em Pipa (RN). Agende pelo WhatsApp.',
      canonicalPath: '/',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Shoiti',
          alternateName: 'AOY — Art of Yoga',
          url: `${SITE_ORIGIN}/`,
          image: `${SITE_ORIGIN}/og-image.jpg`,
          description:
            'Aulas de Yoga em Pipa e online (1:1 e em grupo), workshops, formações e sessões presenciais de Thai Massagem e Lomi Lomi em Pipa (RN).',
          homeLocation: {
            '@type': 'Place',
            name: 'Praia da Pipa, Tibau do Sul — RN, Brasil',
          },
          knowsAbout: [
            'Yoga em Pipa',
            'Aulas de Yoga online',
            'Thai Massagem em Pipa',
            'Lomi Lomi em Pipa',
          ],
          sameAs: [STUDIO_CONTACT.instagramUrl],
        },
      ],
    });
    trackPageView('/', title);
  }, [currentRoute]);

  const navigate = (route: AppRoute, hash?: string) => {
    const targetUrl = hash ? `${route}#${hash}` : route;
    if (
      window.location.pathname !== route ||
      window.location.hash !== (hash ? `#${hash}` : '')
    ) {
      window.history.pushState({}, '', targetUrl);
    }

    setCurrentRoute(route);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({behavior: 'smooth'});
          }
        }, 40);
      });
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const handleSelectModalityAndScroll = (
    modality: 'yoga' | 'massagem',
    targetId = 'agendamento',
  ) => {
    setBookingModality(modality);
    if (currentRoute !== '/') {
      navigate('/', targetId);
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div id="inicio" className="min-h-screen bg-[#EBF0E8] text-[#171A17]">
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigate}
        onBookClick={() => handleSelectModalityAndScroll(bookingModality)}
      />

      {currentRoute === '/yoga-e-movimento' ? (
        <main>
          <Suspense fallback={<div className="min-h-screen bg-[#DDF2F8]" />}>
            <YogaMovementPage
              onNavigate={navigate}
              onBookYoga={() => handleSelectModalityAndScroll('yoga')}
            />
          </Suspense>
        </main>
      ) : currentRoute === '/massagens' ? (
        <main>
          <Suspense fallback={<div className="min-h-screen bg-[#FFF2CC]" />}>
            <MassagesPage
              onNavigate={navigate}
              onBookMassage={() => handleSelectModalityAndScroll('massagem')}
            />
          </Suspense>
        </main>
      ) : (
        <main>
          {/* 1. Conceptual Fullscreen Parallax Hero (/images/hero.webp + Ensō Manual p. 8) */}
          <ParallaxHero
            onYogaClick={() => navigate('/yoga-e-movimento')}
            onMassageClick={() => navigate('/massagens')}
          />

        {/* Objective 6-column verified highlights strip with scroll count-up */}
        <AnimatedHighlights items={HERO_FACTS} />

        {/* 2. Biografia — Fundo em branco e cinza inspirado nas páginas 6 e 7 do Manual */}
        <section
          id="biografia"
          className="relative overflow-hidden py-16 sm:py-24 px-6 bg-[#F4F6F3] border-t border-[#D5DDD0]"
        >
          {/* Texturas sutis em branco e cinza nas extremidades (Manual p. 6 e p. 7) */}
          <img
            src={AOY_ASSETS.pinceladaCarimboSecoPreto}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -top-28 -left-24 w-[780px] sm:w-[1120px] max-w-none rotate-6 opacity-[0.045]"
          />
          <img
            src={AOY_ASSETS.pinceladaRespingoBlocoPreto}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -top-24 -right-28 w-[740px] sm:w-[1040px] max-w-none -rotate-12 opacity-[0.045]"
          />
          <img
            src={AOY_ASSETS.pinceladaMeioArcoClara}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute top-1/4 left-[10%] w-[860px] sm:w-[1180px] max-w-none opacity-65"
          />
          <img
            src={AOY_ASSETS.pinceladaMeioArcoPreto}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -bottom-36 -left-20 w-[920px] sm:w-[1280px] max-w-none opacity-[0.05]"
          />
          <img
            src={AOY_ASSETS.pinceladaArcoAbertoPreto}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -bottom-24 -right-24 w-[840px] sm:w-[1140px] max-w-none -rotate-6 opacity-[0.04]"
          />

          <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[2/3] max-h-[580px] rounded-xl overflow-hidden bg-[#DFE5DC] border border-[#D5DDD0]">
                <ResilientImage
                  src={AOY_ASSETS.bioPortrait}
                  alt="Shoiti sentado em calma diante da geometria em concreto"
                  fallbackTitle="Shoiti · AOY"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#565E55]">
                  Biografia
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-[2.75rem] font-normal leading-[1.12] text-[#171A17] text-balance">
                  Shoiti · Yoga, Movimento e Massagem
                </h2>

                <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#454C44]">
                  <p>
                    Conduzo práticas que integram Yoga, Animal Flow, Calistenia
                    e Cultura do Movimento para desenvolver força, mobilidade,
                    equilíbrio, consciência e liberdade corporal no seu ritmo —
                    em aulas particulares online (1:1), turmas presenciais em
                    grupo, workshops e formações.
                  </p>
                  <p>
                    Tenho como especialidade arm balances e invertidas, guiando
                    quem deseja avançar nessas posturas com técnica e segurança.
                    No presencial, também atuo com massagem integrando Thai
                    Massagem e Lomi Lomi para devolver presença e espaço ao
                    corpo.
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-[#D5DDD0] divide-y divide-[#D5DDD0]">
                {CREDENTIALS.map((cred) => {
                  const isYoga = cred.period.toLowerCase().includes('yoga');
                  const isMassage = cred.period.toLowerCase().includes('massag');
                  const accentClass = isYoga
                    ? 'bg-[#70C3DC]'
                    : isMassage
                      ? 'bg-[#FFBA47]'
                      : null;
                  return (
                    <div
                      key={cred.period}
                      className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                    >
                      <span className="sm:col-span-3 text-xs font-medium text-[#565E55] flex flex-col gap-1.5">
                        <span>{cred.period}</span>
                        {accentClass && (
                          <span
                            aria-hidden="true"
                            className={`block w-6 h-0.5 ${accentClass}`}
                          />
                        )}
                      </span>
                    <div className="sm:col-span-9">
                      {cred.title.split('\n').map((line, lineIdx) => (
                        <p
                          key={line}
                          className={`text-sm font-medium text-[#171A17] ${
                            lineIdx > 0 ? 'mt-1' : ''
                          }`}
                        >
                          {line}
                        </p>
                      ))}
                      {cred.detail && (
                        <p className="mt-1 text-xs leading-relaxed text-[#565E55]">
                          {cred.detail}
                        </p>
                      )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Conceito Ensō & Galeria Visual (Monumental Brand Manual scale) */}
        <section
          id="movimento"
          aria-label="Conceito Ensō e ensaio fotográfico"
          className="relative overflow-hidden py-16 sm:py-24 px-6 bg-[#171A17] text-[#EBF0E8]"
        >
          {/* Texturas escuras tom sobre tom (Manual p. 12) */}
          <img
            src={AOY_ASSETS.pinceladaSecaRetaClara}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute top-0 right-0 w-[680px] sm:w-[960px] max-w-none opacity-[0.06]"
          />
          <img
            src={AOY_ASSETS.pinceladaMeioArcoClara}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -bottom-28 -left-24 w-[820px] sm:w-[1140px] max-w-none opacity-[0.045]"
          />

          <div className="relative z-10 max-w-[1200px] mx-auto space-y-16">
            {/* Monumental Ensō showcase (Manual p. 3) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center">
                  <EnsoDraw
                    src={AOY_ASSETS.ensoVerde}
                    mode="scroll"
                    className="w-full h-full object-contain"
                  />
                  <span className="font-display text-sm tracking-[0.2em] uppercase text-[#A29B37] absolute">
                    Ensō
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A29B37]">
                  Expressão do momento
                </p>
                <h2 className="font-display text-3xl sm:text-[2.75rem] font-normal leading-[1.12] text-[#EBF0E8] text-balance">
                  Quando a mente está livre para deixar os sentidos criarem
                </h2>
                <p className="text-[15px] leading-[1.75] text-[#C8D0C4] max-w-xl">
                  Ensō, o círculo japonês ligado ao Zen Budismo, simboliza a
                  “expressão do momento” — presença pura em movimento.
                </p>
              </div>
            </div>

            {/* 4-column on desktop; 1-per-view horizontal peek slider on mobile */}
            <ConceptGallery items={CONCEPT_GALLERY} />
          </div>
        </section>

        {/* 4. Práticas — Fundo limpo em branco e cinza (Manual p. 6-7) + Onda sutil tom sobre tom */}
        <section
          id="praticas"
          className="relative overflow-hidden py-16 sm:py-24 px-6 bg-[#F4F6F3] border-t border-[#D5DDD0]"
        >
          <img
            src={AOY_ASSETS.pinceladaCarimboSecoPreto}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -top-24 -left-24 w-[780px] sm:w-[1100px] max-w-none rotate-6 opacity-[0.04]"
          />
          <img
            src={AOY_ASSETS.pinceladaRespingoBlocoPreto}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -bottom-24 -right-24 w-[820px] sm:w-[1120px] max-w-none -rotate-6 opacity-[0.04]"
          />

          <div className="relative z-10 max-w-[1200px] mx-auto">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#565E55]">
                Práticas
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-[2.75rem] font-normal leading-[1.12] text-[#171A17] text-balance">
                Aulas de yoga e massagem presencial
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* 01. Yoga & Movimento (Integração de 4 linguagens — Azul Movimento) */}
              <article
                id="pratica-yoga"
                className="lg:col-span-6 bg-[#FFFFFF] border border-[#D5DDD0] border-t-4 border-t-[#70C3DC] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-80 sm:h-[400px] overflow-hidden bg-[#DFE5DC]">
                    <ResilientImage
                      src={AOY_ASSETS.yogaOutdoor}
                      alt="Shoiti em postura de força e presença ao ar livre"
                      fallbackTitle="Yoga & Movimento"
                      className="w-full h-full object-cover object-[50%_70%]"
                    />
                  </div>

                  <div className="p-8">
                    <span className="inline-flex items-center gap-2.5 text-xs font-medium text-[#565E55]">
                      <span aria-hidden="true" className="w-5 h-0.5 bg-[#70C3DC]" />
                      <span>01 · Online 1:1 · Presencial em Grupo · Pipa</span>
                    </span>

                    <h3 className="mt-4 font-display text-3xl font-normal text-[#171A17]">
                      Yoga &amp; Movimento
                    </h3>

                    <p className="mt-4 text-[15px] leading-[1.7] text-[#454C44]">
                      Meu trabalho integra <strong>Yoga</strong>,{' '}
                      <strong>Animal Flow</strong>, <strong>Calistenia</strong>{' '}
                      e <strong>Cultura do Movimento</strong> para desenvolver
                      força, mobilidade, equilíbrio, consciência e liberdade
                      corporal — do iniciante aos arm balances e invertidas.
                    </p>

                    <div className="mt-6 pt-6 border-t border-[#D5DDD0] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                      <div className="space-y-1">
                        <h4 className="font-display text-lg font-medium text-[#171A17]">
                          Yoga
                        </h4>
                        <p className="text-xs leading-[1.6] text-[#454C44]">
                          Respiração, presença e alinhamento funcional
                        </p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display text-lg font-medium text-[#171A17]">
                          Animal Flow
                        </h4>
                        <p className="text-xs leading-[1.6] text-[#454C44]">
                          Fluidez, coordenação e mobilidade no solo
                        </p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display text-lg font-medium text-[#171A17]">
                          Calistenia
                        </h4>
                        <p className="text-xs leading-[1.6] text-[#454C44]">
                          Força progressiva com o peso do corpo
                        </p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display text-lg font-medium text-[#171A17]">
                          Cultura do Movimento
                        </h4>
                        <p className="text-xs leading-[1.6] text-[#454C44]">
                          Repertório, ritmo e autonomia corporal
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 pt-5 border-t border-[#D5DDD0] text-xs font-medium tracking-[0.04em] text-[#171A17]">
                      <span className="uppercase tracking-[0.12em] text-[#565E55] mr-2">
                        Pilares:
                      </span>
                      Força · Mobilidade · Equilíbrio · Consciência · Liberdade
                      corporal
                    </p>
                  </div>
                </div>

                <div className="px-8 pb-8 pt-4 border-t border-[#D5DDD0] flex flex-wrap items-center justify-between gap-4 bg-[#FFFFFF]">
                  <button
                    type="button"
                    onClick={() => handleSelectModalityAndScroll('yoga')}
                    className="text-xs font-medium text-[#454C44] hover:text-[#171A17] underline underline-offset-4 decoration-[#70C3DC] transition-colors py-1"
                  >
                    Agendar aula agora
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/yoga-e-movimento')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#171A17] bg-[#70C3DC] hover:bg-[#5AB2CE] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#70C3DC]"
                  >
                    <span>Explorar Yoga e Movimento</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>

              {/* 02. Massagem (Thai Massagem + Lomi Lomi — Dourado) */}
              <article
                id="pratica-massagens"
                className="lg:col-span-6 bg-[#FFFFFF] border border-[#D5DDD0] border-t-4 border-t-[#FFBA47] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-80 sm:h-[400px] overflow-hidden bg-[#2A1D0B]">
                    <ResilientImage
                      src="/videos/lomi_full_poster_lomi.jpg"
                      alt="Detalhe de toque deslizante em sessão presencial de massagem Lomi Lomi com Shoiti"
                      fallbackTitle="Massagem"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div className="p-8">
                    <span className="inline-flex items-center gap-2.5 text-xs font-medium text-[#565E55]">
                      <span aria-hidden="true" className="w-5 h-0.5 bg-[#FFBA47]" />
                      <span>02 · Atendimento Presencial · {MASSAGE_CONTENT.duration}</span>
                    </span>

                    <h3 className="mt-4 font-display text-3xl font-normal text-[#171A17]">
                      Thai Massagem &amp; Lomi Lomi
                    </h3>

                    <p className="mt-4 text-[15px] leading-[1.7] text-[#454C44]">
                      {MASSAGE_CONTENT.intro}
                    </p>

                    <div className="mt-6 pt-6 border-t border-[#D5DDD0] grid grid-cols-1 md:grid-cols-2 gap-6">
                      {MASSAGE_CONTENT.techniques.map((tech) => (
                        <div key={tech.id} className="space-y-2.5">
                          <h4 className="font-display text-xl font-medium text-[#171A17]">
                            {tech.title}
                          </h4>
                          <p className="text-sm leading-[1.7] text-[#454C44]">
                            {tech.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-8 pb-8 pt-6 border-t border-[#D5DDD0] space-y-5 bg-[#FFFFFF]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs font-medium tracking-wide uppercase text-[#171A17] tabular-nums">
                      {MASSAGE_CONTENT.duration}
                    </span>
                    <p className="text-sm text-[#454C44] sm:text-right max-w-md">
                      {MASSAGE_CONTENT.closing}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-start sm:justify-end gap-4">
                    <button
                      type="button"
                      onClick={() => handleSelectModalityAndScroll('massagem')}
                      className="text-xs font-medium text-[#454C44] hover:text-[#171A17] underline underline-offset-4 decoration-[#FFBA47] transition-colors py-1"
                    >
                      Agendar sessão
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/massagens')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#171A17] bg-[#FFBA47] hover:bg-[#F2AA32] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFBA47]"
                    >
                      <span>Explorar Massagens</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* Clean Typographic Brand Pillars (no miniature icon clutter) */}
            <div className="mt-20 pt-12 border-t border-[#D5DDD0]">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#565E55] mb-8">
                Pilares AOY
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {BRAND_PRINCIPLES.map((item) => {
                  const topBorder =
                    item.index === '02'
                      ? 'border-t-2 border-[#FFBA47]'
                      : item.index === '03'
                        ? 'border-t-2 border-[#70C3DC]'
                        : 'border-t-2 border-[#A29B37]';
                  return (
                    <div key={item.index} className={`pt-6 ${topBorder}`}>
                      <span className="text-xs font-medium text-[#565E55] tabular-nums">
                        {item.index}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-normal text-[#171A17]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.7] text-[#454C44]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Agendamento de Aulas e Sessões */}
        <BookingSection
          selectedModality={bookingModality}
          onModalityChange={setBookingModality}
        />

        {/* 6. Depoimentos — Dark editorial cards with video lightbox */}
        <section
          id="depoimentos"
          className="relative overflow-hidden py-16 sm:py-24 px-6 border-t border-[#2E342E] bg-[#171A17] text-[#EBF0E8]"
        >
          <img
            src={AOY_ASSETS.pinceladaSecaRetaClara}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -top-28 -left-24 w-[820px] sm:w-[1160px] max-w-none rotate-6 opacity-[0.045]"
          />
          <img
            src={AOY_ASSETS.pinceladaMeioArcoClara}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -bottom-24 -right-24 w-[760px] sm:w-[1040px] max-w-none opacity-[0.055]"
          />

          <div className="relative z-10 max-w-[1200px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#A29B37]">
                  Depoimentos
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-[2.75rem] font-normal leading-[1.12] text-[#F1F4EE] text-balance">
                  Experiências reais, transformações reais.
                </h2>
              </div>

              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EBF0E8] hover:text-[#A29B37] hover:underline underline-offset-4 decoration-[#A29B37]/70 whitespace-nowrap self-start sm:self-end transition-colors"
              >
                <span>{STUDIO_CONTACT.instagram}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <TestimonialsCarousel
              items={TESTIMONIALS}
              scope="mixed"
              theme="dark"
            />
          </div>
        </section>

        {/* 7. Contato (Fullscreen Section Background) */}
        <ContactSection />
      </main>
      )}

      {/* Brand Footer */}
      <Footer onNavigate={navigate} />

      {/* Discreet route-aware floating WhatsApp CTA */}
      <FloatingWhatsApp currentRoute={currentRoute} />
    </div>
  );
}
