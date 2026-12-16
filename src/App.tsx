import {useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Navbar} from './components/Navbar';
import {ParallaxHero} from './components/ParallaxHero';
import {BookingSection} from './components/BookingSection';
import {ConceptGallery} from './components/ConceptGallery';
import {ContactSection} from './components/ContactSection';
import {ResilientImage} from './components/ResilientImage';
import {TestimonialsCarousel} from './components/TestimonialsCarousel';
import {
  AOY_ASSETS,
  BRAND_PRINCIPLES,
  CONCEPT_GALLERY,
  CREDENTIALS,
  HERO_FACTS,
  MASSAGE_CONTENT,
  STUDIO_CONTACT,
  TESTIMONIALS,
} from './data/studioData';

export default function App() {
  const [bookingModality, setBookingModality] = useState<'yoga' | 'massagem'>(
    'yoga',
  );

  const handleSelectModalityAndScroll = (modality: 'yoga' | 'massagem') => {
    setBookingModality(modality);
    const el = document.getElementById('agendamento');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div id="inicio" className="min-h-screen bg-[#EBF0E8] text-[#171A17]">
      <Navbar
        onBookClick={() => handleSelectModalityAndScroll(bookingModality)}
      />

      <main>
        {/* 1. Conceptual Fullscreen Parallax Hero (/images/hero.webp + Ensō Manual p. 8) */}
        <ParallaxHero
          onBookClick={() => handleSelectModalityAndScroll('yoga')}
        />

        {/* Objective 4-column fact strip */}
        <section aria-label="Resumo da prática" className="px-6 bg-[#EBF0E8]">
          <div className="max-w-[1200px] mx-auto grid grid-cols-2 lg:grid-cols-4 border-b border-[#D5DDD0] divide-y lg:divide-y-0 lg:divide-x divide-[#D5DDD0]">
            {HERO_FACTS.map((fact) => (
              <div key={fact.value} className="py-6 px-4 sm:px-6 first:pl-0">
                <p className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-[#171A17] tabular-nums">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs text-[#565E55]">{fact.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Biografia — Fundo em branco e cinza inspirado nas páginas 6 e 7 do Manual */}
        <section
          id="biografia"
          className="relative overflow-hidden py-24 px-6 bg-[#F4F6F3] border-t border-[#D5DDD0]"
        >
          {/* Texturas sutis em branco e cinza nas extremidades (Manual p. 6 e p. 7) */}
          <img
            src={AOY_ASSETS.texturaPreto11}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-28 -left-24 w-[780px] sm:w-[1120px] max-w-none rotate-6 opacity-[0.045]"
          />
          <img
            src={AOY_ASSETS.texturaPreto9}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-24 -right-28 w-[740px] sm:w-[1040px] max-w-none -rotate-12 opacity-[0.045]"
          />
          <img
            src={AOY_ASSETS.padraoBranco7}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-1/4 left-[10%] w-[860px] sm:w-[1180px] max-w-none opacity-65"
          />
          <img
            src={AOY_ASSETS.texturaPreto7}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-36 -left-20 w-[920px] sm:w-[1280px] max-w-none opacity-[0.05]"
          />
          <img
            src={AOY_ASSETS.texturaPreto8}
            alt=""
            aria-hidden="true"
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
                  Shoiti · Yoga e Massagem
                </h2>

                <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#454C44]">
                  <p>
                    Conduzo práticas de yoga para desenvolver mobilidade, força,
                    respiração e consciência corporal no seu ritmo — em aulas
                    particulares online (1:1) e em aulas presenciais em grupo.
                  </p>
                  <p>
                    Tenho como especialidade arm balances e invertidas, guiando
                    quem deseja avançar nessas posturas com técnica e segurança.
                    No presencial, também atuo com massagem integrando Thai
                    Massagem e Lomi Lomi para devolver espaço ao corpo.
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-[#D5DDD0] divide-y divide-[#D5DDD0]">
                {CREDENTIALS.map((cred) => (
                  <div
                    key={cred.period}
                    className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                  >
                    <span className="sm:col-span-3 text-xs font-medium text-[#565E55]">
                      {cred.period}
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
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Conceito Ensō & Galeria Visual (Monumental Brand Manual scale) */}
        <section
          id="movimento"
          aria-label="Conceito Ensō e ensaio fotográfico"
          className="relative overflow-hidden py-24 px-6 bg-[#171A17] text-[#EBF0E8]"
        >
          {/* Texturas escuras tom sobre tom (Manual p. 12) */}
          <img
            src={AOY_ASSETS.padraoBranco4}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-0 right-0 w-[680px] sm:w-[960px] max-w-none opacity-[0.06]"
          />
          <img
            src={AOY_ASSETS.padraoBranco7}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-28 -left-24 w-[820px] sm:w-[1140px] max-w-none opacity-[0.045]"
          />

          <div className="relative z-10 max-w-[1200px] mx-auto space-y-16">
            {/* Monumental Ensō showcase (Manual p. 3) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center">
                  <img
                    src={AOY_ASSETS.sublogoVerde}
                    alt="Ensō — símbolo AOY"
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
          className="relative overflow-hidden py-24 px-6 bg-[#F4F6F3] border-t border-[#D5DDD0]"
        >
          <img
            src={AOY_ASSETS.texturaPreto11}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-24 -left-24 w-[780px] sm:w-[1100px] max-w-none rotate-6 opacity-[0.04]"
          />
          <img
            src={AOY_ASSETS.texturaPreto9}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-24 -right-24 w-[820px] sm:w-[1120px] max-w-none -rotate-6 opacity-[0.04]"
          />
          <img
            src={AOY_ASSETS.ondaBranco}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-12 right-0 w-[620px] sm:w-[940px] max-w-none opacity-80"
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
              {/* 01. Aulas de Yoga (Online 1:1 e Presencial em Grupo) */}
              <article className="lg:col-span-5 bg-[#FFFFFF] border border-[#D5DDD0] rounded-xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-80 sm:h-[400px] overflow-hidden bg-[#DFE5DC]">
                    <ResilientImage
                      src={AOY_ASSETS.yogaOutdoor}
                      alt="Shoiti em postura de força e presença ao ar livre"
                      fallbackTitle="Aulas de Yoga"
                      className="w-full h-full object-cover object-[50%_70%]"
                    />
                  </div>

                  <div className="p-8">
                    <span className="text-xs font-medium text-[#565E55]">
                      01 · Online Particular 1:1 · Presencial em Grupo
                    </span>

                    <h3 className="mt-4 font-display text-3xl font-normal text-[#171A17]">
                      Yoga &amp; Movimento
                    </h3>

                    <p className="mt-4 text-[15px] leading-[1.7] text-[#454C44]">
                      Aulas particulares online ao vivo ou turmas presenciais em
                      grupo. Prática completa voltada a mobilidade, força e
                      presença — com especialidade em arm balances e invertidas.
                    </p>

                    <ul className="mt-6 pt-6 border-t border-[#D5DDD0] space-y-2 text-sm text-[#454C44]">
                      <li>· Online particular (1:1) e presencial em grupo</li>
                      <li>· Prática integral adaptada a cada nível</li>
                      <li>· Especialidade técnica em arm balances e invertidas</li>
                    </ul>
                  </div>
                </div>

                <div className="px-8 pb-8 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectModalityAndScroll('yoga')}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#171A17] bg-[#FFBA47] hover:bg-[#F2AA32] rounded-md transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Agendar Aula de Yoga</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>

              {/* 02. Massagem (Thai Massagem + Lomi Lomi — 1 photo, clean interior without graphic or emojis) */}
              <article className="lg:col-span-7 bg-[#FFFFFF] border border-[#D5DDD0] rounded-xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-80 sm:h-[400px] overflow-hidden bg-[#DFE5DC]">
                    <ResilientImage
                      src={AOY_ASSETS.yogaCloseTouch}
                      alt="Detalhe de extensão e presença corporal"
                      fallbackTitle="Massagem"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div className="p-8">
                    <span className="text-xs font-medium text-[#565E55]">
                      02 · Atendimento Presencial · {MASSAGE_CONTENT.duration}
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

                  <div className="flex justify-start sm:justify-end">
                    <button
                      type="button"
                      onClick={() => handleSelectModalityAndScroll('massagem')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#171A17] bg-[#70C3DC] hover:bg-[#5AB2CE] rounded-md transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>Agendar Massagem</span>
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
                {BRAND_PRINCIPLES.map((item) => (
                  <div
                    key={item.index}
                    className="pt-6 border-t border-[#C4CEBE]"
                  >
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
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Agendamento de Aulas e Sessões */}
        <BookingSection
          selectedModality={bookingModality}
          onModalityChange={setBookingModality}
        />

        {/* 6. Depoimentos — Padrão limpo branco e cinza (Manual p. 6-7) */}
        <section
          id="depoimentos"
          className="relative overflow-hidden py-24 px-6 border-t border-[#D5DDD0] bg-[#F4F6F3] text-[#171A17]"
        >
          <img
            src={AOY_ASSETS.texturaPreto11}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-28 -left-24 w-[820px] sm:w-[1160px] max-w-none rotate-6 opacity-[0.04]"
          />
          <img
            src={AOY_ASSETS.texturaPreto7}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-32 -right-20 w-[920px] sm:w-[1280px] max-w-none opacity-[0.045]"
          />
          <img
            src={AOY_ASSETS.padraoBranco7}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-10 -right-24 w-[760px] sm:w-[1040px] max-w-none opacity-60"
          />

          <div className="relative z-10 max-w-[1200px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#565E55]">
                  Depoimentos
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-[2.75rem] font-normal leading-[1.12] text-[#171A17] text-balance">
                  Relatos de quem pratica e recebe
                </h2>
              </div>

              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171A17] hover:underline underline-offset-4 decoration-[#171A17] whitespace-nowrap self-start sm:self-end"
              >
                <span>{STUDIO_CONTACT.instagram}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <TestimonialsCarousel items={TESTIMONIALS} />
          </div>
        </section>

        {/* 7. Contato (Fullscreen Section Background) */}
        <ContactSection />
      </main>

      {/* Brand Footer */}
      <footer className="relative overflow-hidden bg-[#171A17] text-[#EBF0E8] px-6 py-14 border-t border-[#2E342E]">
        <img
          src={AOY_ASSETS.padraoBranco1}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-0 bottom-0 w-[640px] max-w-none opacity-[0.12]"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 text-xs text-[#B5BEB0]">
          <div className="flex items-center gap-5">
            <img
              src={AOY_ASSETS.logoAbaixoOffWhite}
              alt="AOY — Art of Yoga"
              className="h-14 w-auto object-contain shrink-0"
            />
            <div>
              <p className="font-medium text-[#EBF0E8]">
                Shoiti · Yoga e Massagem
              </p>
              <p className="mt-1">
                Yoga Online &amp; Presencial · Thai Massagem &amp; Lomi Lomi
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#biografia" className="hover:text-[#FFBA47] transition-colors">
              Biografia
            </a>
            <a href="#movimento" className="hover:text-[#FFBA47] transition-colors">
              Movimento
            </a>
            <a href="#praticas" className="hover:text-[#FFBA47] transition-colors">
              Práticas
            </a>
            <a href="#agendamento" className="hover:text-[#FFBA47] transition-colors">
              Agendamento
            </a>
            <a href="#contato" className="hover:text-[#FFBA47] transition-colors">
              Contato
            </a>
          </div>

          <p className="tabular-nums">
            © {new Date().getFullYear()} AOY · {STUDIO_CONTACT.instagram}
          </p>
        </div>
      </footer>
    </div>
  );
}
