import {ArrowLeft, ArrowRight, MessageCircle, PlaySquare} from 'lucide-react';
import {EnsoDraw} from '../components/EnsoDraw';
import {ResilientImage} from '../components/ResilientImage';
import {TestimonialsCarousel} from '../components/TestimonialsCarousel';
import {
  AOY_ASSETS,
  buildWhatsAppUrl,
  MOVEMENT_DISCIPLINES,
  MOVEMENT_OFFERINGS,
  MOVEMENT_PILLARS,
  RECORDED_PLATFORM_MODULES,
  TESTIMONIALS,
} from '../data/studioData';
import type {AppRoute} from '../lib/seo';

interface YogaMovementPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
  onBookYoga: () => void;
}

const GALLERY_STRIP = [
  {
    src: AOY_ASSETS.yogaHandstandWater,
    alt: 'Shoiti em parada de mãos com abertura das pernas diante da água',
    caption: 'Equilíbrio sobre as mãos',
  },
  {
    src: AOY_ASSETS.yogaRampPistol,
    alt: 'Shoiti em agachamento unilateral demonstrando força e mobilidade',
    caption: 'Força e mobilidade ativa',
  },
  {
    src: AOY_ASSETS.yogaBridgeWater,
    alt: 'Extensão de coluna e abertura corporal à beira da água',
    caption: 'Consciência e amplitude',
  },
  {
    src: AOY_ASSETS.yogaSymmetryFloor,
    alt: 'Movimento simétrico no solo inspirando fluidez e controle',
    caption: 'Transições e ritmo',
  },
];

export function YogaMovementPage({
  onNavigate,
  onBookYoga,
}: YogaMovementPageProps) {
  return (
    <div className="bg-[#DCF0F6] text-[#172B31]">
      {/* 1. Editorial Blue Hero (Inspired by the sky-blue & dry-brush brand art) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#DDF2F8] via-[#C6E9F3] to-[#AEDCEB] text-[#172B31] pt-12 pb-16 sm:py-22 px-6 border-b border-[#A5D3E2]">
        <img
          src={AOY_ASSETS.pinceladaOndaSClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-10 -left-24 w-[560px] sm:w-[780px] max-w-none opacity-45 -rotate-3"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#1D4E5C] hover:text-[#112E37] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar ao início</span>
            </a>

            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1E5868]">
                Yoga em Pipa e Online · Animal Flow · Calistenia
              </p>

              <div className="relative inline-block">
                <h1 className="font-display text-[clamp(2.65rem,6vw,4.85rem)] font-medium leading-[1.02] tracking-tight text-[#184754] text-balance">
                  Yoga e Movimento
                </h1>
                {/* Signature sleek black dry-brush swoosh under headline */}
                <img
                  src={AOY_ASSETS.pinceladaArcoFinoPreto}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none mt-1 w-[210px] sm:w-[300px] h-auto opacity-90"
                />
              </div>

              <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#1E363E] max-w-xl">
                Aulas de Yoga em Pipa (RN) e aulas de Yoga online integrando
                Animal Flow, Calistenia e Cultura do Movimento para desenvolver
                força, mobilidade, equilíbrio, consciência e liberdade corporal
                — com especialidade técnica em arm balances e invertidas.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBookYoga}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#F4FBFD] bg-[#184754] hover:bg-[#11353F] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#C6E9F3] focus-visible:ring-[#184754]"
              >
                <span>Agendar aula</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  'Olá, Shoiti! Gostaria de saber mais sobre as aulas de Yoga e Movimento.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#184754] border border-[#184754]/40 bg-[#F2FAFC]/60 hover:bg-[#F2FAFC] hover:border-[#184754] rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Asymmetric photo with overlapping black Enso brush circle */}
          <div className="lg:col-span-5 relative pt-6 sm:pt-0">
            <EnsoDraw
              src={AOY_ASSETS.ensoPreto}
              mode="mount"
              delay={0.18}
              duration={1.45}
              className="absolute -top-10 -left-8 sm:-top-14 sm:-left-14 w-[210px] sm:w-[270px] z-20 opacity-95"
            />
            <div className="relative z-10 aspect-[4/5] max-h-[540px] w-full overflow-hidden bg-[#B5DCE8] shadow-sm">
              <ResilientImage
                src={AOY_ASSETS.yogaOneArm}
                alt="Shoiti demonstrando força, equilíbrio e controle corporal em postura sobre um braço"
                fallbackTitle="Yoga e Movimento"
                priority
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Highlight Phrase Break (Editorial rhythm inspired by Instagram carousel) */}
      <section className="relative overflow-hidden bg-[#CBEBF4] py-14 sm:py-20 px-6 border-b border-[#AED6E2]">
        <img
          src={AOY_ASSETS.pinceladaOndaSPreta}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -bottom-6 -left-16 w-[360px] sm:w-[540px] opacity-[0.07] -rotate-2"
        />
        <img
          src={AOY_ASSETS.pinceladaArcoCrescenteClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-16 right-8 w-[340px] sm:w-[460px] opacity-35 rotate-6"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-display text-[clamp(2rem,4.4vw,3.35rem)] font-medium leading-[1.08] tracking-tight text-[#184754] text-balance">
              Força, mobilidade e equilíbrio no mesmo movimento.
            </p>
            <div className="w-14 h-0.5 bg-[#184754]" aria-hidden="true" />
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#1E363E] max-w-xl">
              Mais do que repetir posturas prontas, o foco é construir um corpo
              capaz de sustentar, transitar e explorar novas possibilidades com
              consciência e segurança em cada etapa.
            </p>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#B5DCE8]">
              <ResilientImage
                src={AOY_ASSETS.yogaSideWater}
                alt="Shoiti em movimento corporal fluido diante da paisagem natural"
                fallbackTitle="Liberdade de movimento"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. A Integração das Quatro Disciplinas */}
      <section className="relative overflow-hidden py-16 sm:py-22 px-6 bg-[#EFF8FB] border-b border-[#BBDCE6]">
        <img
          src={AOY_ASSETS.pinceladaManchaMontanhaClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -bottom-20 -left-16 w-[320px] sm:w-[420px] max-w-none opacity-40 rotate-12"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1E5868]">
              Metodologia
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.65rem] font-medium leading-[1.1] text-[#184754] text-balance">
              Quatro linguagens em um só trabalho
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#223B43]">
              Em vez de limitar a prática a um único estilo, combino ferramentas
              complementares para construir um corpo forte, móvel e presente —
              do iniciante ao praticante avançado.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOVEMENT_DISCIPLINES.map((disc) => (
              <div
                key={disc.index}
                className="pt-6 border-t-2 border-[#70C3DC] flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#1E5868] tabular-nums">
                    {disc.index}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#184754]">
                    {disc.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#2A6272]">
                    {disc.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-[1.7] text-[#223B43]">
                    {disc.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Os 5 Pilares: Força, Mobilidade, Equilíbrio, Consciência e Liberdade Corporal */}
      <section className="relative overflow-hidden py-18 sm:py-24 px-6 bg-gradient-to-b from-[#D5EEF6] to-[#E6F4F8] border-b border-[#B7D8E2]">
        <EnsoDraw
          src={AOY_ASSETS.ensoAzul}
          mode="scroll"
          className="absolute -bottom-24 -right-24 w-[380px] sm:w-[460px] opacity-[0.2]"
        />
        <img
          src={AOY_ASSETS.pinceladaVarreduraHorizontalPreta}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute top-10 -left-24 w-[320px] sm:w-[440px] opacity-[0.05] -rotate-6"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <EnsoDraw
              src={AOY_ASSETS.ensoPreto}
              mode="scroll"
              className="absolute -bottom-10 -right-8 sm:-bottom-12 sm:-right-10 w-[180px] sm:w-[230px] z-20 opacity-90"
            />
            <div className="relative z-10 aspect-[3/4] max-h-[560px] overflow-hidden bg-[#B5DCE8]">
              <ResilientImage
                src={AOY_ASSETS.yogaGeometricTwist}
                alt="Shoiti em torção e alinhamento corporal diante de linhas arquitetônicas"
                fallbackTitle="Pilares do movimento"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1E5868]">
              O que desenvolvemos
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.65rem] font-medium leading-[1.1] text-[#184754] text-balance">
              Pilares que sustentam cada prática
            </h2>

            <div className="mt-8 divide-y divide-[#9FCAD8] border-t border-b border-[#9FCAD8]">
              {MOVEMENT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="text-xs font-semibold text-[#1E5868] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#184754]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm leading-[1.7] text-[#223B43]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Formatos: Particulares, Grupo, Online, Workshops e Formações */}
      <section
        id="formatos"
        className="relative overflow-hidden py-18 sm:py-24 px-6 bg-[#D6EEF5] border-b border-[#B3D5DF]"
      >
        <img
          src={AOY_ASSETS.pinceladaArcoCrescentePreto}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-10 -right-12 w-[320px] sm:w-[440px] max-w-none opacity-[0.055] rotate-12"
        />
        <img
          src={AOY_ASSETS.pinceladaRespingoBlocoClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -bottom-16 -left-16 w-[380px] sm:w-[480px] max-w-none opacity-40 -rotate-6"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1E5868]">
              Formatos de atuação
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.65rem] font-medium leading-[1.1] text-[#184754] text-balance">
              Escolha como prefere praticar
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#223B43]">
              Aulas particulares, turmas em grupo, encontros online ao vivo,
              workshops temáticos e participação em formações de professores.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOVEMENT_OFFERINGS.map((offering) => (
              <article
                key={offering.id}
                className="bg-[#F6FBFD] border border-[#B7D8E2] border-t-4 border-t-[#184754] rounded-xl p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#255D6D] tabular-nums">
                    <span className="font-semibold">{offering.index}</span>
                    <span>{offering.duration}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-medium text-[#184754]">
                    {offering.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#2A6272]">
                    {offering.mode}
                  </p>

                  <p className="mt-4 text-sm leading-[1.7] text-[#223B43]">
                    {offering.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-[#CBE4EC] space-y-2 text-xs leading-relaxed text-[#223B43]">
                    {offering.highlights.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>

                {offering.action === 'booking' ? (
                  <button
                    type="button"
                    onClick={onBookYoga}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#F4FBFD] bg-[#184754] hover:bg-[#11353F] rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>{offering.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <a
                    href={buildWhatsAppUrl(offering.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#184754] bg-[#FFFFFF] border border-[#184754]/30 hover:border-[#184754] hover:bg-[#E7F5F9] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{offering.ctaLabel}</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Future Recorded Classes & Subscription Platform — Deep Petrol Blue Anchor Band */}
      <section
        id="plataforma"
        className="relative overflow-hidden py-18 sm:py-24 px-6 bg-[#153B46] text-[#ECF7FA]"
      >
        <img
          src={AOY_ASSETS.pinceladaOndaSClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-16 -left-24 w-[620px] max-w-none opacity-[0.06] -rotate-3"
        />
        <img
          src={AOY_ASSETS.ondasFluxoAzul}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -bottom-16 -right-24 w-[760px] max-w-none opacity-[0.1]"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#88D4EA]">
                <PlaySquare className="w-4 h-4" />
                <span>Em preparação · Plataforma de aulas gravadas</span>
              </p>
              <h2 className="font-display text-3xl sm:text-[2.6rem] font-medium leading-[1.12] text-[#F2FAFC] text-balance">
                Mais de 700 horas de conteúdo gravado sendo organizadas em uma
                experiência por assinatura
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#CBE4EC] max-w-2xl">
                Acervo com mais de 600 vídeos e práticas em estruturação por
                trilhas, objetivos e nível — para que você possa praticar no seu
                tempo com acesso contínuo.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={buildWhatsAppUrl(
                  'Olá, Shoiti! Quero ser avisado quando a plataforma de aulas gravadas por assinatura estiver disponível.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#153B46] bg-[#70C3DC] hover:bg-[#8CD2E7] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Avisar no lançamento</span>
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RECORDED_PLATFORM_MODULES.map((mod) => (
              <div
                key={mod.id}
                className="p-6 rounded-xl bg-[#1B4A57] border border-[#2C6170] flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#88D4EA]">
                    {mod.estimatedFocus}
                  </p>
                  <h3 className="mt-2.5 font-display text-xl font-medium text-[#F2FAFC]">
                    {mod.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#CBE4EC]">
                    {mod.description}
                  </p>
                </div>
                <p className="pt-4 border-t border-[#2C6170] text-xs text-[#9CC4D0]">
                  Trilha prevista · Em breve
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Depoimentos exclusivos de Yoga e Movimento */}
      <section
        id="depoimentos"
        className="relative overflow-hidden py-18 sm:py-24 px-6 bg-[#EBF6FA] border-b border-[#B7D8E2]"
      >
        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1E5868]">
              Depoimentos
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.65rem] font-medium leading-[1.1] text-[#184754] text-balance">
              Quem pratica Yoga e Movimento com o Shoiti
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#223B43]">
              Relatos de alunas, alunos e professores que acompanham as aulas
              online e presenciais.
            </p>
          </div>

          <TestimonialsCarousel
            items={TESTIMONIALS}
            scope="yoga"
            theme="blue"
          />
        </div>
      </section>

      {/* 8. Closing Highlight Phrase & Visual Gallery Strip */}
      <section className="relative overflow-hidden py-18 sm:py-22 px-6 bg-gradient-to-b from-[#E5F4F8] to-[#CBEBF4] border-b border-[#A5D3E2]">
        <img
          src={AOY_ASSETS.pinceladaArcoFinoClara}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute top-12 -right-20 w-[620px] max-w-none opacity-45 -rotate-6"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="mb-10 max-w-2xl">
            <p className="font-display text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.08] tracking-tight text-[#184754] text-balance">
              Seu corpo em movimento, no seu próprio ritmo.
            </p>
            <img
              src={AOY_ASSETS.pinceladaVarreduraHorizontalPreta}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none select-none mt-2 w-[190px] sm:w-[250px] opacity-80"
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_STRIP.map((photo) => (
              <figure key={photo.src} className="space-y-2.5">
                <div className="aspect-[2/3] overflow-hidden bg-[#B5DCE8]">
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.caption}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="text-xs font-medium text-[#1E4F5E]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[#9AC7D6] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#184754]">
                Pronto para começar sua prática?
              </h3>
              <p className="mt-1.5 text-sm text-[#1E363E]">
                Conheça também as sessões presenciais de{' '}
                <a
                  href="/massagens"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/massagens');
                  }}
                  className="font-semibold text-[#184754] underline underline-offset-4 decoration-[#FFBA47] hover:opacity-80"
                >
                  Thai Massagem e Lomi Lomi
                </a>
                .
              </p>
            </div>

            <button
              type="button"
              onClick={onBookYoga}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F4FBFD] bg-[#184754] hover:bg-[#11353F] rounded-md transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>Agendar Yoga e Movimento</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
