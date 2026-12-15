import {useState} from 'react';
import {AlertCircle, ArrowUpRight, Check} from 'lucide-react';
import {AOY_ASSETS, STUDIO_CONTACT} from '../data/studioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Yoga Online Particular (1:1)');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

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
      id="contato"
      className="relative min-h-[90svh] flex items-center py-24 px-6 border-t border-[#2E342E] bg-[#171A17] text-[#EBF0E8] overflow-hidden"
    >
      {/* Fullscreen Background Image */}
      <img
        src={AOY_ASSETS.yogaBridgeWater}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Atmospheric Dark Scrim for Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171A17]/92 via-[#171A17]/72 to-[#171A17]/78"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#171A17]/85 via-transparent to-[#171A17]/55"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#FFBA47]">
              Contato
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-[3rem] font-normal leading-[1.1] text-[#EBF0E8] text-balance">
              Fale com Shoiti
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#D2DAD0] max-w-sm">
              Dúvidas sobre aulas online particulares ou disponibilidade para
              sessões presenciais de Thai Massagem e Lomi Lomi.
            </p>
          </div>

          <dl className="divide-y divide-[#EBF0E8]/18 border-y border-[#EBF0E8]/18 text-sm">
            <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#B8C2B5]">Yoga Particular</dt>
              <dd className="font-medium text-[#EBF0E8] sm:text-right max-w-xs">
                {STUDIO_CONTACT.onlineNote}
              </dd>
            </div>
            <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#B8C2B5]">Massagem</dt>
              <dd className="font-medium text-[#EBF0E8] sm:text-right max-w-xs">
                {STUDIO_CONTACT.massageNote}
              </dd>
            </div>
            <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#B8C2B5]">Instagram</dt>
              <dd>
                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#FFBA47] hover:underline underline-offset-4"
                >
                  <span>{STUDIO_CONTACT.instagram}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </dd>
            </div>
            <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#B8C2B5]">E-mail</dt>
              <dd>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="font-medium text-[#EBF0E8] hover:text-[#70C3DC] underline underline-offset-4 decoration-[#EBF0E8]/35"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 bg-[#FFFFFF]/95 backdrop-blur-md border border-[#EBF0E8]/25 rounded-xl p-6 sm:p-10 text-[#171A17]">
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
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#EBF0E8]/60 border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#EBF0E8]/60 border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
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
                  className="w-full px-3.5 py-2.5 text-sm bg-[#EBF0E8]/60 border border-[#C7D0C2] rounded-md text-[#171A17] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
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
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escreva sua disponibilidade, cidade ou objetivo."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#EBF0E8]/60 border border-[#C7D0C2] rounded-md text-[#171A17] placeholder:text-[#7F887D] focus:outline-none focus:bg-white focus:border-[#171A17] focus:ring-1 focus:ring-[#171A17]"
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
