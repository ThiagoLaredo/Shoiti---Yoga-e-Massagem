import {useRef, useState} from 'react';
import {AlertCircle, ArrowUpRight, Check} from 'lucide-react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {AOY_ASSETS, STUDIO_CONTACT} from '../data/studioData';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Yoga Online Particular (1:1)');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Desktop parallax: Ensō glides, scales, and rotates into centered alignment as section settles at bottom
  const {scrollYProgress: desktopProgress} = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const desktopEnsoY = useTransform(desktopProgress, [0, 1], ['16%', '0%']);
  const desktopEnsoScale = useTransform(desktopProgress, [0, 1], [0.84, 1]);
  const desktopEnsoRotate = useTransform(desktopProgress, [0, 1], [-22, 0]);

  // Mobile parallax: settles into exact alignment while the top 3:2 montage is still in view
  const {scrollYProgress: mobileProgress} = useScroll({
    target: mobileStageRef,
    offset: ['start end', 'start 22%'],
  });
  const mobileEnsoY = useTransform(mobileProgress, [0, 1], ['14%', '0%']);
  const mobileEnsoScale = useTransform(mobileProgress, [0, 1], [0.86, 1]);
  const mobileEnsoRotate = useTransform(mobileProgress, [0, 1], [-18, 0]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Informe seu nome para envio.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Informe um e-mail válido.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Escreva uma breve mensagem com sua dúvida ou objetivo.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      ref={sectionRef}
      id="contato"
      className="relative lg:min-h-[96svh] flex flex-col justify-end lg:pt-80 xl:pt-[25rem] pb-14 lg:px-6 border-t border-[#8E872E]/40 bg-[#EBF0E8] text-[#171A17] overflow-hidden"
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
          className="absolute inset-0 w-full h-full object-cover object-center block z-0"
        />

        <motion.img
          src={AOY_ASSETS.sublogoAmarelo}
          alt=""
          aria-hidden="true"
          style={
            shouldReduceMotion
              ? undefined
              : {y: mobileEnsoY, scale: mobileEnsoScale, rotate: mobileEnsoRotate}
          }
          className="pointer-events-none select-none absolute left-[19.17%] top-[15%] w-[51.67%] h-auto object-contain opacity-95 will-change-transform z-10"
        />

        <img
          src={AOY_ASSETS.contactWarriorCutout}
          alt="Shoiti em equilíbrio sobre uma perna diante do lago com o círculo Ensō"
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
            className="absolute inset-0 w-full h-full object-cover object-center block z-0"
          />

          {/* Layer 2: Yellow/Orange Ensō circle with scroll parallax behind Shoiti */}
          <motion.img
            src={AOY_ASSETS.sublogoAmarelo}
            alt=""
            aria-hidden="true"
            style={
              shouldReduceMotion
                ? undefined
                : {y: desktopEnsoY, scale: desktopEnsoScale, rotate: desktopEnsoRotate}
            }
            className="pointer-events-none select-none absolute left-[19.17%] top-[15%] w-[51.67%] h-auto object-contain opacity-95 will-change-transform z-10"
          />

          {/* Layer 3: Foreground cutout of Shoiti in Warrior III */}
          <img
            src={AOY_ASSETS.contactWarriorCutout}
            alt="Shoiti em equilíbrio sobre uma perna diante do lago com o círculo Ensō"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center block z-20"
          />
        </div>
      </div>

      {/* Desktop airy bottom mist scrim behind lower frosted cards */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 bg-gradient-to-b from-transparent via-[#EBF0E8]/15 to-[#EBF0E8]/85 pointer-events-none z-20"
      />

      <div className="relative z-30 max-w-[1200px] mx-auto w-full px-6 pt-5 lg:px-0 lg:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-5 bg-[#FFFFFF]/95 lg:bg-[#FFFFFF]/88 lg:backdrop-blur-md border border-[#D5DDD0] rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#565E55]">
              Contato
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-[2.5rem] font-normal leading-[1.1] text-[#171A17] text-balance">
              Fale com Shoiti
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#454C44]">
              Dúvidas sobre aulas online particulares ou disponibilidade para
              sessões presenciais de Thai Massagem e Lomi Lomi.
            </p>
          </div>

          <dl className="divide-y divide-[#D5DDD0] border-y border-[#D5DDD0] text-sm">
            <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#565E55]">Yoga Particular</dt>
              <dd className="font-medium text-[#171A17] sm:text-right max-w-xs">
                {STUDIO_CONTACT.onlineNote}
              </dd>
            </div>
            <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#565E55]">Massagem</dt>
              <dd className="font-medium text-[#171A17] sm:text-right max-w-xs">
                {STUDIO_CONTACT.massageNote}
              </dd>
            </div>
            <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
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
            <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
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

        <div className="lg:col-span-7 bg-[#FFFFFF]/90 backdrop-blur-md border border-[#D5DDD0] rounded-xl p-6 sm:p-8 text-[#171A17]">
          {submitted ? (
            <div className="py-8 space-y-5">
              <div className="w-10 h-10 rounded-full bg-[#171A17] text-[#FFBA47] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-display text-3xl text-[#171A17]">
                Mensagem enviada
              </h3>
              <p className="text-[15px] text-[#454C44] leading-relaxed max-w-md">
                Obrigado pelo contato. Responderei em breve.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 text-sm font-medium text-[#171A17] border border-[#B9C4B3] hover:bg-[#EBF0E8] rounded-md transition-colors"
              >
                Enviar nova mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h3 className="font-display text-2xl text-[#171A17]">
                Mensagem direta
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#171A17] mb-1.5"
                  >
                    Nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F3] border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#171A17] mb-1.5"
                  >
                    E-mail
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@email.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F3] border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#171A17] mb-1.5"
                >
                  Assunto
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F3] border border-[#C7D0C2] rounded-md text-[#171A17] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                >
                  <option value="Yoga Online Particular (1:1)">
                    Yoga Online Particular (1:1)
                  </option>
                  <option value="Thai + Lomi Lomi (1h20)">
                    Thai Massagem + Lomi Lomi (1h20)
                  </option>
                  <option value="Thai Massagem">Thai Massagem</option>
                  <option value="Lomi Lomi">Lomi Lomi</option>
                  <option value="Outras dúvidas">Outras dúvidas</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#171A17] mb-1.5"
                >
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escreva sua disponibilidade, cidade ou objetivo."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6F3] border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 p-3.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs font-medium"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-medium text-[#EBF0E8] bg-[#171A17] hover:bg-[#2B302B] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171A17]"
                >
                  Enviar mensagem
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
