import {AOY_ASSETS, STUDIO_CONTACT} from '../data/studioData';
import type {AppRoute} from '../lib/seo';

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string,
  ) => {
    event.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="relative overflow-hidden bg-[#171A17] text-[#EBF0E8] px-6 py-14 border-t border-[#2E342E]">
      <img
        src={AOY_ASSETS.pinceladaFaixaDensaClara}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none select-none absolute right-0 bottom-0 w-[640px] max-w-none opacity-[0.12]"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 text-xs text-[#B5BEB0]">
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="flex items-center gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBF0E8] rounded-sm"
        >
          <img
            src={AOY_ASSETS.logoAbaixoOffWhite}
            alt="AOY — Art of Yoga"
            loading="lazy"
            decoding="async"
            className="h-14 w-auto object-contain shrink-0"
          />
          <div>
            <p className="font-medium text-[#EBF0E8]">
              Shoiti · Yoga e Massagens
            </p>
            <p className="mt-1">
              {STUDIO_CONTACT.location} · Online &amp; Presencial
            </p>
          </div>
        </a>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="/yoga-e-movimento"
            onClick={(e) => handleLink(e, '/yoga-e-movimento')}
            className="hover:text-[#70C3DC] transition-colors"
          >
            Yoga e Movimento
          </a>
          <a
            href="/massagens"
            onClick={(e) => handleLink(e, '/massagens')}
            className="hover:text-[#FFBA47] transition-colors"
          >
            Massagens
          </a>
          <a
            href="/#biografia"
            onClick={(e) => handleLink(e, '/', 'biografia')}
            className="hover:text-[#EBF0E8] transition-colors"
          >
            Biografia
          </a>
          <a
            href="/#agendamento"
            onClick={(e) => handleLink(e, '/', 'agendamento')}
            className="hover:text-[#EBF0E8] transition-colors"
          >
            Agendamento
          </a>
          <a
            href="/#contato"
            onClick={(e) => handleLink(e, '/', 'contato')}
            className="hover:text-[#EBF0E8] transition-colors"
          >
            Contato
          </a>
        </div>

        <p className="tabular-nums">
          © {new Date().getFullYear()} AOY · {STUDIO_CONTACT.instagram}
        </p>
      </div>
    </footer>
  );
}
