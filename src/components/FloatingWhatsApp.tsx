import {MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/studioData';
import {trackEvent} from '../lib/analytics';
import type {AppRoute} from '../lib/seo';

interface FloatingWhatsAppProps {
  currentRoute: AppRoute;
}

export function FloatingWhatsApp({currentRoute}: FloatingWhatsAppProps) {
  const contextMessage =
    currentRoute === '/massagens'
      ? 'Olá, Shoiti! Vi a página de Massagens e gostaria de saber disponibilidade para Thai Massagem ou Lomi Lomi em Pipa.'
      : currentRoute === '/yoga-e-movimento'
        ? 'Olá, Shoiti! Vi a página de Yoga e Movimento e gostaria de saber mais sobre aulas em Pipa ou online.'
        : 'Olá, Shoiti! Vim pelo site AOY e gostaria de tirar uma dúvida sobre aulas de Yoga ou Massagens.';

  const accentBorder =
    currentRoute === '/massagens'
      ? 'border-[#FFBA47]/70 hover:bg-[#FFBA47] hover:text-[#171A17]'
      : currentRoute === '/yoga-e-movimento'
        ? 'border-[#70C3DC]/70 hover:bg-[#70C3DC] hover:text-[#171A17]'
        : 'border-[#EBF0E8]/25 hover:bg-[#2B302B] hover:border-[#EBF0E8]/45';

  return (
    <a
      href={buildWhatsAppUrl(contextMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Shoiti no WhatsApp"
      onClick={() =>
        trackEvent('whatsapp_click', {
          source: 'floating_button',
          route: currentRoute,
        })
      }
      className={`fixed z-30 right-4 sm:right-6 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6 group inline-flex items-center gap-2.5 h-12 px-3.5 sm:px-4 rounded-full bg-[#171A17]/95 text-[#EBF0E8] border shadow-md backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171A17] ${accentBorder}`}
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
