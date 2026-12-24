import {useEffect, useRef, useState} from 'react';
import type {RefObject} from 'react';
import {AlertCircle, ArrowUpRight, Check} from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {AOY_ASSETS, buildWhatsAppUrl, STUDIO_CONTACT} from '../data/studioData';
import {trackEvent} from '../lib/analytics';
import {buildEnsoDrawMask} from './EnsoDraw';

function ContactScrollEnso({
  targetRef,
  offset,
}: {
  targetRef: RefObject<HTMLElement | null>;
  offset: ['start 85%', 'end end'] | ['start 92%', 'start 22%'];
}) {
  const shouldReduceMotion = useReducedMotion();
  const {scrollYProgress} = useScroll({
    target: targetRef,
    offset,
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.002,
  });
  const maskImage = useTransform(smooth, buildEnsoDrawMask);

  return (
    <motion.img
      src={AOY_ASSETS.ensoGrafite}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      style={
        shouldReduceMotion
          ? undefined
          : {
              maskImage,
              WebkitMaskImage: maskImage,
            }
      }
      className="pointer-events-none select-none absolute left-[19.17%] top-[15%] w-[51.67%] h-auto object-contain opacity-80 mix-blend-multiply transform-gpu will-change-[mask-image] z-10"
    />
  );
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true,
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastDraft, setLastDraft] = useState('');

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Informe seu nome para envio.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Informe um e-mail válido.');
      return;
    }
    if (trimmedMessage.length < 8) {
      setError('Escreva uma breve mensagem com sua dúvida ou objetivo.');
      return;
    }

    setLastDraft(
      `Olá, Shoiti! Sou ${trimmedName} (${trimmedEmail}).\n${trimmedMessage}`,
    );
    trackEvent('contact_form_submitted');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      ref={sectionRef}
      id="contato"
      className="relative lg:min-h-[96svh] flex flex-col justify-end lg:pt-[28rem] xl:pt-[32rem] pb-10 lg:px-6 border-t border-[#8E872E]/40 bg-[#EBF0E8] text-[#171A17] overflow-hidden"
    >
      {/* Mobile & Tablet Montage (< lg): full-width 3:2 stage so Shoiti and the yellow Ensō never crop horizontally */}
      <div
        ref={mobileStageRef}
        className="lg:hidden relative w-full aspect-[3/2] overflow-hidden pointer-events-none"
      >
        <img
          src={AOY_ASSETS.contactWarriorBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center block z-0"
        />

        {!isDesktop && (
          <ContactScrollEnso
            targetRef={mobileStageRef}
            offset={['start 92%', 'start 22%']}
          />
        )}

        <img
          src={AOY_ASSETS.contactWarriorCutout}
          alt="Shoiti em equilíbrio sobre uma perna diante do lago com o círculo Ensō"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center block z-20"
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-[#EBF0E8] z-20"
        />
      </div>

      {/* Desktop Fullscreen Light Photo Montage (>= lg) */}
      <div className="hidden lg:flex absolute inset-0 justify-center items-center overflow-hidden pointer-events-none">
        <div className="relative min-w-full min-h-full aspect-[3/2] shrink-0">
          {/* Layer 1: Full photograph */}
          <img
            src={AOY_ASSETS.contactWarriorBg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center block z-0"
          />

          {/* Layer 2: Yellow/Orange Ensō circle painted clockwise from 0% to 100% on scroll behind Shoiti */}
          {isDesktop && (
            <ContactScrollEnso
              targetRef={sectionRef}
              offset={['start 85%', 'end end']}
            />
          )}

          {/* Layer 3: Foreground cutout of Shoiti in Warrior III */}
          <img
            src={AOY_ASSETS.contactWarriorCutout}
            alt="Shoiti em equilíbrio sobre uma perna diante do lago com o círculo Ensō"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center block z-20"
          />
        </div>
      </div>

      {/* Desktop airy bottom mist scrim only along the lower edge — montage remains crisp and prominent */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#EBF0E8]/75 pointer-events-none z-20"
      />

      <div className="relative z-30 max-w-[980px] mx-auto w-full px-6 pt-4 lg:px-0 lg:pt-0">
        <div className="bg-[#FFFFFF]/94 lg:bg-[#FFFFFF]/84 lg:backdrop-blur-md border border-[#D5DDD0] rounded-xl p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start text-[#171A17]">
          <div className="lg:col-span-5 lg:pr-8 pb-5 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#D5DDD0]/80 space-y-4">
            <div>
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#565E55]">
                Contato
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-normal leading-[1.12] text-[#171A17] text-balance">
                Fale comigo
              </h2>
            </div>

            <dl className="divide-y divide-[#D5DDD0]/75 border-t border-[#D5DDD0]/75 text-sm">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-[#565E55]">WhatsApp</dt>
                <dd>
                  <a
                    href={STUDIO_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#171A17] hover:underline underline-offset-4 decoration-[#FFBA47] tabular-nums"
                  >
                    <span>{STUDIO_CONTACT.whatsappLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-[#565E55]">Instagram</dt>
                <dd>
                  <a
                    href={STUDIO_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#171A17] hover:underline underline-offset-4 decoration-[#FFBA47]"
                  >
                    <span>{STUDIO_CONTACT.instagram}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </dd>
              </div>
              <div className="pt-2.5 flex items-center justify-between gap-4">
                <dt className="text-[#565E55]">E-mail</dt>
                <dd>
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="font-medium text-[#171A17] hover:text-[#454C44] underline underline-offset-4 decoration-[#D5DDD0]"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="py-3 space-y-3.5">
                <div className="w-9 h-9 rounded-full bg-[#171A17] text-[#FFBA47] flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="font-display text-2xl text-[#171A17]">
                  Mensagem pronta
                </h3>
                <p className="text-sm text-[#454C44] leading-relaxed max-w-md">
                  Para resposta mais rápida, envie sua mensagem diretamente pelo
                  WhatsApp.
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppUrl(lastDraft)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#171A17] bg-[#FFBA47] hover:bg-[#F2AA32] rounded-md transition-colors"
                  >
                    <span>Enviar no WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-xs font-medium text-[#171A17] border border-[#B9C4B3] hover:bg-[#EBF0E8] rounded-md transition-colors"
                  >
                    Nova mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Nome
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nome"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F3]/90 border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      E-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E-mail"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F3]/90 border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escreva sua mensagem..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F3]/90 border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 p-2.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs font-medium"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex justify-end pt-0.5">
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-medium text-[#EBF0E8] bg-[#171A17] hover:bg-[#2B302B] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171A17]"
                  >
                    Enviar
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
