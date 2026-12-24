import {useEffect, useState} from 'react';
import {createPortal} from 'react-dom';
import {useReducedMotion} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import {EnsoDraw} from '../components/EnsoDraw';
import {ResilientImage} from '../components/ResilientImage';
import {TestimonialsCarousel} from '../components/TestimonialsCarousel';
import {
  AOY_ASSETS,
  buildWhatsAppUrl,
  MASSAGE_EXPERIENCES,
  MASSAGE_FAQS,
  MASSAGE_VIDEOS,
  MassageVideoSlot,
  STUDIO_CONTACT,
  TESTIMONIALS,
} from '../data/studioData';
import type {AppRoute} from '../lib/seo';

interface MassagesPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
  onBookMassage: () => void;
}

function isEmbedUrl(url: string): boolean {
  return /youtube\.com|youtu\.be|vimeo\.com/i.test(url);
}

function VideoCard({
  slot,
  onOpen,
}: {
  slot: MassageVideoSlot;
  onOpen: (slot: MassageVideoSlot) => void;
}) {
  const hasVideo = Boolean(slot.videoUrl && slot.videoUrl.trim().length > 0);

  return (
    <figure className="bg-[#FFFDF8] border border-[#EED394] border-t-4 border-t-[#FFBA47] rounded-xl overflow-hidden flex flex-col">
      {hasVideo ? (
        <button
          type="button"
          onClick={() => onOpen(slot)}
          aria-label={`Assistir vídeo com som: ${slot.title}`}
          className="group relative aspect-[16/9] w-full bg-[#2A1D0B] overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFBA47]"
        >
          <ResilientImage
            src={slot.poster}
            alt={slot.posterAlt}
            fallbackTitle={slot.title}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#2A1D0B]/70 via-[#2A1D0B]/20 to-transparent group-hover:via-[#2A1D0B]/30 transition-colors"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#FFF6E5]">
            <div className="w-15 h-15 rounded-full bg-[#FFBA47] text-[#171A17] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-105">
              <Play className="w-6 h-6 ml-0.5 fill-current" />
            </div>
            <p className="mt-3 text-xs font-medium tracking-[0.14em] uppercase text-[#FFF6E5]">
              Assistir com som
            </p>
          </div>
        </button>
      ) : (
        <div className="relative aspect-[16/9] w-full bg-[#2A1D0B] overflow-hidden">
          <ResilientImage
            src={slot.poster}
            alt={slot.posterAlt}
            fallbackTitle={slot.title}
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#2A1D0B]/85 via-[#2A1D0B]/30 to-[#2A1D0B]/15"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#FFF6E5]">
            <div className="w-14 h-14 rounded-full bg-[#FFBA47] text-[#2A1D0B] flex items-center justify-center shadow-sm">
              <Play className="w-6 h-6 ml-0.5" />
            </div>
            <p className="mt-3 text-xs font-medium tracking-[0.14em] uppercase text-[#FFF6E5]">
              Vídeo em produção
            </p>
          </div>
        </div>
      )}

      <figcaption className="p-6">
        <h3 className="font-display text-xl font-medium text-[#4A3210]">
          {slot.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#4F3B20]">{slot.subtitle}</p>
      </figcaption>
    </figure>
  );
}

export function MassagesPage({onNavigate, onBookMassage}: MassagesPageProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(MASSAGE_FAQS[0].id);
  const [activeVideo, setActiveVideo] = useState<MassageVideoSlot | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeVideo) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveVideo(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeVideo]);

  return (
    <div className="bg-[#FDF3DF] text-[#332514]">
      {/* 1. Editorial Warm Gold Hero (Paired with the sky-blue Yoga page art direction) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF2CC] via-[#FFE49E] to-[#FFD268] text-[#2F210D] pt-12 pb-16 sm:py-22 px-6 border-b border-[#EBBF5A]">
        <img
          src={AOY_ASSETS.pinceladaArcoAbertoClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-12 -left-20 w-[560px] sm:w-[760px] max-w-none opacity-40 rotate-6"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#6A4A1B] hover:text-[#3A270C] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar ao início</span>
            </a>

            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A5A08]">
                Praia da Pipa (RN) · Atendimento Presencial · 1h20
              </p>

              <div className="relative inline-block">
                <h1 className="font-display text-[clamp(2.55rem,5.6vw,4.6rem)] font-medium leading-[1.03] tracking-tight text-[#3B2608] text-balance">
                  Thai Massagem &amp; Lomi Lomi
                </h1>
                {/* Signature sleek black dry-brush swoosh under headline */}
                <img
                  src={AOY_ASSETS.pinceladaArcoFinoPreto}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none mt-1 w-[210px] sm:w-[300px] h-auto opacity-85"
                />
              </div>

              <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#3A2910] max-w-xl">
                Sessões presenciais de Thai Massagem em Pipa e Lomi Lomi em Pipa
                (e sob consulta em outras cidades), voltadas ao descanso,
                soltura corporal e presença. Você pode escolher cada técnica
                separadamente ou combinar as duas.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  'Olá, Shoiti! Gostaria de agendar uma sessão de massagem (Thai Massagem ou Lomi Lomi).',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#171A17] bg-[#FFBA47] hover:bg-[#F5AA2A] border border-[#DF991F]/60 rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFE49E] focus-visible:ring-[#3B2608]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Agendar pelo WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onBookMassage}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#3B2608] border border-[#3B2608]/45 bg-[#FFF9EB]/80 hover:bg-[#FFF9EB] hover:border-[#3B2608] rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Ver horários</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Clean 12.9s text-free crossfaded video (4:5 web-optimized) with overlapping black Enso brush circle */}
          <div className="lg:col-span-5 pt-6 sm:pt-0">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] mx-auto lg:ml-auto lg:mr-0">
              <EnsoDraw
                src={AOY_ASSETS.ensoPreto}
                mode="mount"
                delay={0.18}
                duration={1.45}
                className="absolute -top-10 -left-8 sm:-top-14 sm:-left-14 w-[190px] sm:w-[240px] z-20 opacity-90"
              />
              <div className="relative z-10 aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#2A1D0B] shadow-md">
                {shouldReduceMotion ? (
                  <img
                    src="/videos/lomi_reel27_clean_poster.jpg"
                    alt="Shoiti conduzindo sessão de massagem Lomi Lomi em ambiente acolhedor"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <video
                    src="/videos/lomi_reel27_clean.mp4"
                    poster="/videos/lomi_reel27_clean_poster.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label="Vídeo contemplativo sem textos mostrando uma sessão de massagem Lomi Lomi conduzida por Shoiti"
                    className="w-full h-full object-cover object-center"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Highlight Phrase Break (Editorial rhythm paired with Yoga page) */}
      <section className="relative overflow-hidden bg-[#FFEAAC] py-14 sm:py-20 px-6 border-b border-[#EAC76B]">
        <img
          src={AOY_ASSETS.pinceladaManchaMontanhaClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-14 right-6 w-[300px] sm:w-[380px] opacity-35 -rotate-12"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="font-display text-[clamp(2rem,4.4vw,3.3rem)] font-medium leading-[1.08] tracking-tight text-[#3B2608] text-balance">
              Presença, ritmo e espaço para desacelerar.
            </p>
            <div className="w-16 h-1 bg-[#D68F12]" aria-hidden="true" />
          </div>

          <p className="text-[15px] sm:text-base leading-[1.7] text-[#3A2910] max-w-md">
            Cada encontro é conduzido sem pressa, com diálogo sobre intensidade
            e foco nas sensações reais do corpo — para sair mais leve e
            presente.
          </p>
        </div>
      </section>

      {/* 3. As Técnicas (Individual + Combinada) */}
      <section className="relative overflow-hidden py-16 sm:py-22 px-6 bg-[#FFF9ED] border-b border-[#EED79B]">
        <img
          src={AOY_ASSETS.ondasFluxoAmarelo}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-20 -right-24 w-[620px] max-w-none opacity-[0.22]"
        />
        <img
          src={AOY_ASSETS.pinceladaArcoCrescentePreto}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -bottom-16 -left-16 w-[320px] sm:w-[420px] max-w-none opacity-[0.045] rotate-6"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9A650A]">
              Experiências
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.65rem] font-medium leading-[1.1] text-[#3B2608] text-balance">
              Cada técnica e a opção de combiná-las
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#3A2910]">
              Atendimentos conduzidos com escuta, ritmo respeitoso e diálogo
              sobre a pressão desejada — voltados ao relaxamento e à percepção
              do próprio corpo.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {MASSAGE_EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="bg-[#FFFFFF] border border-[#EED394] border-t-4 border-t-[#FFBA47] rounded-xl p-8 flex flex-col justify-between gap-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#9A650A] tabular-nums">
                    <span className="font-semibold">{exp.index}</span>
                    <span>Duração: {exp.duration}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl sm:text-[1.75rem] font-medium text-[#3B2608] leading-snug">
                    {exp.title}
                  </h3>

                  <p className="mt-4 text-sm leading-[1.7] text-[#3A2910]">
                    {exp.summary}
                  </p>

                  <ul className="mt-6 pt-6 border-t border-[#F2E0B6] space-y-2.5 text-sm leading-relaxed text-[#3A2910]">
                    {exp.details.map((detail) => (
                      <li key={detail}>· {detail}</li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-[#F2E0B6] space-y-2 text-xs text-[#6A4A1B]">
                    <p>
                      <span className="font-semibold text-[#3B2608]">
                        Vestimenta:{' '}
                      </span>
                      {exp.clothing}
                    </p>
                    <p>{exp.idealFor}</p>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(exp.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#171A17] bg-[#FFBA47] hover:bg-[#F5AA2A] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Agendar no WhatsApp</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Vídeos das Experiências */}
      <section
        id="videos"
        className="relative overflow-hidden py-18 sm:py-24 px-6 bg-[#FFEEC0] border-b border-[#EBC668]"
      >
        <EnsoDraw
          src={AOY_ASSETS.ensoAmarelo}
          mode="scroll"
          className="absolute -top-24 -left-24 w-[360px] opacity-[0.35]"
        />
        <img
          src={AOY_ASSETS.pinceladaRespingoBlocoClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute top-10 right-6 w-[320px] sm:w-[420px] max-w-none opacity-35 rotate-12"
        />
        <img
          src={AOY_ASSETS.pinceladaVarreduraHorizontalPreta}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -bottom-10 -right-14 w-[320px] sm:w-[460px] max-w-none opacity-[0.055] -rotate-3"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9A650A]">
              Demonstração
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.65rem] font-medium leading-[1.1] text-[#3B2608] text-balance">
              Vídeos das experiências
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#3A2910]">
              Assista ao vídeo completo com som para sentir o ritmo, o ambiente
              e o cuidado presentes nas sessões de Thai Massagem e Lomi Lomi.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {MASSAGE_VIDEOS.map((slot) => (
              <VideoCard
                key={slot.id}
                slot={slot}
                onOpen={setActiveVideo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Depoimentos exclusivos de Massagens */}
      <section
        id="depoimentos"
        className="relative overflow-hidden py-18 sm:py-24 px-6 bg-[#FFFDF7] border-b border-[#EED79B]"
      >
        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9A650A]">
              Depoimentos
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.65rem] font-medium leading-[1.1] text-[#3B2608] text-balance">
              O que diz quem já viveu a experiência
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#3A2910]">
              Relatos reais de quem recebeu as sessões presenciais de Thai
              Massagem e Lomi Lomi.
            </p>
          </div>

          <TestimonialsCarousel
            items={TESTIMONIALS}
            scope="massagem"
            theme="amber"
          />
        </div>
      </section>

      {/* 6. Perguntas Frequentes (FAQ) */}
      <section
        id="faq"
        className="relative overflow-hidden py-18 sm:py-24 px-6 bg-[#FFF9ED] border-b border-[#EED394]"
      >
        <img
          src={AOY_ASSETS.pinceladaArcoAbertoPreto}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute bottom-6 -left-20 w-[340px] sm:w-[460px] max-w-none opacity-[0.05] rotate-6"
        />
        <img
          src={AOY_ASSETS.pinceladaSecaRetaClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-10 -right-24 w-[520px] sm:w-[680px] max-w-none opacity-45 -rotate-3"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9A650A]">
              Perguntas frequentes
            </p>
            <h2 className="font-display text-3xl sm:text-[2.5rem] font-medium leading-[1.1] text-[#3B2608] text-balance">
              Como funcionam as sessões
            </h2>
            <p className="text-sm leading-[1.7] text-[#3A2910]">
              Duração, vestimenta, localização e orientações gerais para você
              chegar tranquilo ao seu atendimento.
            </p>
          </div>

          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#EED394] border-t-4 border-t-[#FFBA47] rounded-xl divide-y divide-[#F2E0B6] overflow-hidden">
            {MASSAGE_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={isOpen ? 'border-l-4 border-l-[#FFBA47]' : ''}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FFF0C8]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFBA47]"
                  >
                    <span className="font-display text-lg sm:text-xl font-medium text-[#3B2608]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#9A650A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C9820B]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm leading-[1.75] text-[#3A2910]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Direct WhatsApp Booking Band — Deep Warm Espresso Anchor */}
      <section className="relative overflow-hidden py-18 sm:py-20 px-6 bg-[#2A1D0B] text-[#FFF6E5]">
        <img
          src={AOY_ASSETS.pinceladaArcoCrescenteClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-16 -left-20 w-[480px] max-w-none opacity-[0.05] rotate-12"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#FFBA47]">
              Agendamento direto
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.15] text-[#FFF6E5] text-balance">
              Fale direto no WhatsApp para consultar datas e local
            </h2>
            <p className="text-sm leading-[1.7] text-[#E6D6BC]">
              Atendimento pessoal em{' '}
              <span className="text-[#FFF6E5] tabular-nums">
                {STUDIO_CONTACT.whatsappLabel}
              </span>
              . Se preferir, conheça também as aulas de{' '}
              <a
                href="/yoga-e-movimento"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/yoga-e-movimento');
                }}
                className="font-medium text-[#FFF6E5] underline underline-offset-4 decoration-[#70C3DC] hover:text-[#70C3DC]"
              >
                Yoga e Movimento
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href={buildWhatsAppUrl(
                'Olá, Shoiti! Quero consultar datas e horários disponíveis para massagem.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#2A1D0B] bg-[#FFBA47] hover:bg-[#F5AA2E] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chamar no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onBookMassage}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#FFF6E5] border border-[#FFF6E5]/30 hover:border-[#FFBA47] hover:text-[#FFBA47] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Agenda online</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Video Lightbox Modal with Sound — portaled to body to stay above sticky header */}
      {activeVideo &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="fixed inset-0 z-[70] bg-[#140E05]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative w-full max-w-[420px] bg-[#211708] border border-[#4D3716] rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92svh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 border-b border-[#3D2B11] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#FFF6E5] truncate">
                    {activeVideo.title}
                  </p>
                  <p className="text-xs text-[#DFCBA7] truncate">
                    {activeVideo.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Fechar vídeo"
                  className="w-9 h-9 rounded-full bg-[#36260F] hover:bg-[#4A3516] text-[#FFF6E5] flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBA47]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-black flex-1 flex items-center justify-center overflow-hidden">
                {activeVideo.videoUrl && isEmbedUrl(activeVideo.videoUrl) ? (
                  <iframe
                    src={activeVideo.videoUrl}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full aspect-[16/9] border-0"
                  />
                ) : (
                  <video
                    key={activeVideo.videoUrl}
                    src={activeVideo.videoUrl}
                    poster={activeVideo.poster}
                    controls
                    autoPlay
                    playsInline
                    className="w-full max-h-[calc(92svh-4.5rem)] object-contain"
                  >
                    Seu navegador não suporta reprodução de vídeo.
                  </video>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
