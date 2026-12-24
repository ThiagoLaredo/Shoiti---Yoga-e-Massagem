import {useEffect, useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Play,
  Quote,
  X,
} from 'lucide-react';
import type {
  TestimonialCategory,
  TestimonialFormat,
  TestimonialItem,
} from '../data/studioData';
import {trackEvent} from '../lib/analytics';

export type TestimonialsScope = 'mixed' | TestimonialCategory;
export type TestimonialsTheme = 'dark' | 'blue' | 'amber';

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
  /** 'mixed' (Home) combines Yoga e Movimento and Massagens; 'yoga' or 'massagem' isolates a single practice. */
  scope?: TestimonialsScope;
  /** Visual palette aligned with the host page. */
  theme?: TestimonialsTheme;
}

type FormatFilter = 'all' | TestimonialFormat;

/**
 * Interleaves video and written testimonials (video, text, video, text...)
 * so visitors experience a balanced rhythm when both formats exist.
 */
function interleaveByFormat(list: TestimonialItem[]): TestimonialItem[] {
  const videos = list.filter((item) => item.format === 'video');
  const texts = list.filter((item) => item.format === 'text');
  if (videos.length === 0 || texts.length === 0) {
    return list;
  }
  const merged: TestimonialItem[] = [];
  const maxLen = Math.max(videos.length, texts.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (videos[i]) merged.push(videos[i]);
    if (texts[i]) merged.push(texts[i]);
  }
  return merged;
}

const THEME_STYLES: Record<
  TestimonialsTheme,
  {
    card: string;
    quoteIcon: string;
    quoteText: string;
    author: string;
    role: string;
    categoryLabel: string;
    avatarBorder: string;
    writtenMeta: string;
    playText: string;
    playCircle: string;
    durationText: string;
    filterShell: string;
    filterActive: string;
    filterIdle: string;
    dotActive: string;
    dotIdle: string;
    pageCount: string;
    navBtn: string;
    divider: string;
    emptyTitle: string;
    emptyBody: string;
  }
> = {
  dark: {
    card: 'bg-[#1E211D] border border-[#30362F] hover:border-[#A29B37]/65',
    quoteIcon: 'text-[#A29B37] fill-[#A29B37]/25',
    quoteText: 'text-[#F1F4EE]',
    author: 'text-[#F1F4EE]',
    role: 'text-[#A6B0A3]',
    categoryLabel: 'text-[#B8C2B4]',
    avatarBorder: 'border-[#3E453D]',
    writtenMeta: 'text-[#9BA598]',
    playText:
      'text-[#A29B37] hover:text-[#BEB749] focus-visible:ring-[#A29B37]',
    playCircle:
      'border-[#A29B37] group-hover:bg-[#A29B37] group-hover:text-[#171A17]',
    durationText: 'text-[#8D968A]',
    filterShell: 'bg-[#1E211D] border border-[#2E342E]',
    filterActive: 'bg-[#2B302A] text-[#F1F4EE]',
    filterIdle: 'text-[#9BA598] hover:text-[#EBF0E8]',
    dotActive: 'bg-[#A29B37]',
    dotIdle: 'bg-[#EBF0E8]/25 hover:bg-[#EBF0E8]/50',
    pageCount: 'text-[#C8D0C4]',
    navBtn:
      'border-[#30362F] bg-[#1E211D] hover:border-[#A29B37]/70 text-[#EBF0E8] focus-visible:ring-[#A29B37]',
    divider: 'border-[#2E342E]',
    emptyTitle: 'text-[#F1F4EE]',
    emptyBody: 'text-[#A6B0A3]',
  },
  blue: {
    card: 'bg-[#FFFFFF] border border-[#B7D8E2] border-t-4 border-t-[#70C3DC] hover:border-[#184754]/55 shadow-[0_1px_2px_rgba(24,71,84,0.04)]',
    quoteIcon: 'text-[#184754] fill-[#70C3DC]/35',
    quoteText: 'text-[#184754]',
    author: 'text-[#184754]',
    role: 'text-[#2A6272]',
    categoryLabel: 'text-[#1E5868]',
    avatarBorder: 'border-[#B7D8E2]',
    writtenMeta: 'text-[#2A6272]',
    playText:
      'text-[#184754] hover:text-[#0F313B] focus-visible:ring-[#184754]',
    playCircle:
      'border-[#184754] group-hover:bg-[#184754] group-hover:text-[#F4FBFD]',
    durationText: 'text-[#3E7484]',
    filterShell: 'bg-[#DCEFF5] border border-[#B3D5DF]',
    filterActive: 'bg-[#184754] text-[#F4FBFD]',
    filterIdle: 'text-[#1E4F5E] hover:text-[#112E37]',
    dotActive: 'bg-[#184754]',
    dotIdle: 'bg-[#184754]/20 hover:bg-[#184754]/45',
    pageCount: 'text-[#1E4F5E]',
    navBtn:
      'border-[#A7CEDB] bg-[#FFFFFF] hover:border-[#184754] text-[#184754] focus-visible:ring-[#184754]',
    divider: 'border-[#B7D8E2]',
    emptyTitle: 'text-[#184754]',
    emptyBody: 'text-[#223B43]',
  },
  amber: {
    card: 'bg-[#FFFFFF] border border-[#EED394] border-t-4 border-t-[#FFBA47] hover:border-[#D68F12]/70 shadow-[0_1px_2px_rgba(59,38,8,0.04)]',
    quoteIcon: 'text-[#D68F12] fill-[#FFBA47]/30',
    quoteText: 'text-[#3B2608]',
    author: 'text-[#3B2608]',
    role: 'text-[#6A4A1B]',
    categoryLabel: 'text-[#8A5A08]',
    avatarBorder: 'border-[#EED394]',
    writtenMeta: 'text-[#6A4A1B]',
    playText:
      'text-[#8A5A08] hover:text-[#3B2608] focus-visible:ring-[#FFBA47]',
    playCircle:
      'border-[#D68F12] group-hover:bg-[#FFBA47] group-hover:border-[#FFBA47] group-hover:text-[#171A17]',
    durationText: 'text-[#7C5A25]',
    filterShell: 'bg-[#F8E7BD] border border-[#EBC668]',
    filterActive: 'bg-[#3B2608] text-[#FFF6E5]',
    filterIdle: 'text-[#5C3D12] hover:text-[#3B2608]',
    dotActive: 'bg-[#D68F12]',
    dotIdle: 'bg-[#3B2608]/20 hover:bg-[#3B2608]/45',
    pageCount: 'text-[#5C3D12]',
    navBtn:
      'border-[#E6C578] bg-[#FFFFFF] hover:border-[#D68F12] text-[#3B2608] focus-visible:ring-[#FFBA47]',
    divider: 'border-[#EED394]',
    emptyTitle: 'text-[#3B2608]',
    emptyBody: 'text-[#4F3B20]',
  },
};

export function TestimonialsCarousel({
  items,
  scope = 'mixed',
  theme = 'dark',
}: TestimonialsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [perView, setPerView] = useState(1);
  const [activePage, setActivePage] = useState(0);
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [activeVideo, setActiveVideo] = useState<TestimonialItem | null>(null);

  const styles = THEME_STYLES[theme];

  const scopedItems = useMemo(() => {
    if (scope === 'mixed') return items;
    return items.filter((item) => item.category === scope);
  }, [items, scope]);

  const hasVideo = scopedItems.some((item) => item.format === 'video');
  const hasText = scopedItems.some((item) => item.format === 'text');
  const showFormatFilter = hasVideo && hasText;

  const visibleItems = useMemo(() => {
    if (!showFormatFilter || formatFilter === 'all') {
      return interleaveByFormat(scopedItems);
    }
    return scopedItems.filter((item) => item.format === formatFilter);
  }, [scopedItems, showFormatFilter, formatFilter]);

  // Use a balanced static 2-column grid when there are only 1–2 items (e.g., Massagens page)
  const useStaticGrid = visibleItems.length > 0 && visibleItems.length <= 2;
  const totalPages = Math.max(1, Math.ceil(visibleItems.length / perView));

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqTablet = window.matchMedia('(min-width: 768px)');
    const sync = () => {
      if (mqDesktop.matches) {
        setPerView(3);
      } else if (mqTablet.matches) {
        setPerView(2);
      } else {
        setPerView(1);
      }
    };
    sync();
    mqDesktop.addEventListener('change', sync);
    mqTablet.addEventListener('change', sync);
    return () => {
      mqDesktop.removeEventListener('change', sync);
      mqTablet.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({left: 0, behavior: 'auto'});
    setActivePage(0);
  }, [perView, scope, formatFilter]);

  // Close video modal with Escape & lock body scroll while open
  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  const getStepWidth = (track: HTMLDivElement) => {
    const gap = window.innerWidth >= 1024 ? 24 : 20;
    return track.clientWidth + gap;
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStepWidth(track);
    if (step <= 0) return;
    const next = Math.min(
      totalPages - 1,
      Math.max(0, Math.round(track.scrollLeft / step)),
    );
    setActivePage(next);
  };

  const goToPage = (pageIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.min(totalPages - 1, Math.max(0, pageIndex));
    const step = getStepWidth(track);
    track.scrollTo({
      left: clamped * step,
      behavior: 'smooth',
    });
    setActivePage(clamped);
  };

  const openVideo = (item: TestimonialItem) => {
    if (!item.videoSrc) return;
    trackEvent('testimonial_video_play', {name: item.name});
    setActiveVideo(item);
  };

  const renderCard = (item: TestimonialItem, isGrid: boolean) => {
    const isVideo = item.format === 'video' && Boolean(item.videoSrc);
    const isMassage = item.category === 'massagem';
    const isLongQuote = !isVideo && item.quote.length > 220;
    const categoryBar = isMassage ? 'bg-[#FFBA47]' : 'bg-[#70C3DC]';
    const categoryText = isMassage ? 'Massagem' : 'Yoga e Movimento';

    const widthClass = isGrid
      ? 'w-full'
      : 'w-[86%] sm:w-[70%] md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)] shrink-0 snap-start';

    return (
      <figure
        key={item.id}
        className={`${widthClass} p-7 sm:p-8 rounded-2xl flex flex-col justify-between gap-7 transition-colors duration-200 ${styles.card}`}
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <Quote
              className={`w-7 h-7 rotate-180 shrink-0 ${styles.quoteIcon}`}
              aria-hidden="true"
            />
            {item.posterSrc ? (
              <img
                src={item.posterSrc}
                alt={`Foto de ${item.name}`}
                loading="lazy"
                decoding="async"
                className={`w-11 h-11 rounded-full object-cover object-top border shrink-0 ${styles.avatarBorder}`}
              />
            ) : (
              <span
                aria-hidden="true"
                className={`w-7 h-0.5 shrink-0 ${categoryBar}`}
              />
            )}
          </div>

          {scope === 'mixed' && (
            <div className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`w-4 h-0.5 ${categoryBar}`}
              />
              <span
                className={`text-[11px] font-medium tracking-[0.12em] uppercase ${styles.categoryLabel}`}
              >
                {categoryText}
              </span>
            </div>
          )}

          <blockquote
            className={`${
              isVideo
                ? 'text-[1.2rem] sm:text-[1.35rem] font-semibold leading-[1.4] tracking-tight'
                : isLongQuote
                  ? 'text-[0.95rem] sm:text-[1rem] font-normal leading-[1.68]'
                  : 'text-[1.08rem] sm:text-[1.18rem] font-normal leading-[1.52]'
            } ${styles.quoteText}`}
          >
            “{item.quote}”
          </blockquote>

          <figcaption className="space-y-1">
            <p className={`text-base font-semibold ${styles.author}`}>
              {item.name}
            </p>
            <p className={`text-sm ${styles.role}`}>{item.role}</p>
          </figcaption>
        </div>

        {isVideo ? (
          <button
            type="button"
            onClick={() => openVideo(item)}
            className={`group inline-flex items-center gap-2.5 text-sm font-medium transition-colors self-start focus-visible:outline-none focus-visible:ring-2 rounded-md py-1 ${styles.playText}`}
          >
            <span
              className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors shrink-0 ${styles.playCircle}`}
            >
              <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
            </span>
            <span>Assistir ao depoimento</span>
            {item.durationLabel && (
              <span
                className={`text-xs tabular-nums ${styles.durationText}`}
              >
                ({item.durationLabel})
              </span>
            )}
          </button>
        ) : (
          <div
            className={`inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] uppercase ${styles.writtenMeta}`}
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Depoimento escrito</span>
          </div>
        )}
      </figure>
    );
  };

  return (
    <div className="mt-10 sm:mt-12">
      {/* Format switch shown when both video and written testimonials exist in this view */}
      {showFormatFilter && (
        <div
          className={`pb-6 mb-8 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${styles.divider}`}
        >
          <p className={`text-xs ${styles.role}`}>
            {scope === 'mixed'
              ? 'Depoimentos de Yoga, Movimento e Massagens alternados em vídeo e texto.'
              : 'Alterne entre depoimentos em vídeo e relatos escritos.'}
          </p>

          <div
            role="group"
            aria-label="Alternar formato dos depoimentos"
            className={`inline-flex items-center gap-1 p-1 rounded-lg self-start sm:self-auto ${styles.filterShell}`}
          >
            {(
              [
                {id: 'all', label: 'Todos'},
                {id: 'video', label: 'Em vídeo'},
                {id: 'text', label: 'Escritos'},
              ] as const
            ).map((option) => {
              const isSelected = formatFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFormatFilter(option.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A29B37] ${
                    isSelected ? styles.filterActive : styles.filterIdle
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {visibleItems.length === 0 ? (
        <div
          className={`p-8 sm:p-10 rounded-2xl max-w-xl space-y-2.5 ${styles.card}`}
        >
          <p className={`font-display text-2xl font-normal ${styles.emptyTitle}`}>
            Novos depoimentos em breve
          </p>
          <p className={`text-sm leading-relaxed ${styles.emptyBody}`}>
            Relatos reais das sessões serão publicados aqui em breve.
          </p>
        </div>
      ) : useStaticGrid ? (
        <div
          className={`grid grid-cols-1 ${
            visibleItems.length === 2 ? 'md:grid-cols-2' : 'max-w-2xl'
          } gap-6 lg:gap-8 items-stretch`}
        >
          {visibleItems.map((item) => renderCard(item, true))}
        </div>
      ) : (
        <>
          <div
            ref={trackRef}
            onScroll={handleScroll}
            role="region"
            aria-roledescription="carrossel"
            aria-label={
              scope === 'massagem'
                ? 'Depoimentos de Massagens'
                : scope === 'yoga'
                  ? 'Depoimentos de Yoga e Movimento'
                  : 'Depoimentos de Yoga, Movimento e Massagens'
            }
            className="flex gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden items-stretch"
          >
            {visibleItems.map((item) => renderCard(item, false))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center gap-1.5"
                  aria-label="Páginas de depoimentos"
                >
                  {Array.from({length: totalPages}).map((_, index) => {
                    const isActive = index === activePage;
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => goToPage(index)}
                        aria-label={`Ir para visualização ${index + 1} de ${totalPages}`}
                        aria-current={isActive ? 'true' : undefined}
                        className="py-3 px-0.5 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A29B37] rounded-sm"
                      >
                        <span
                          className={`block h-1 rounded-full transition-all duration-200 ${
                            isActive
                              ? `w-8 ${styles.dotActive}`
                              : `w-4 ${styles.dotIdle}`
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <span
                  className={`text-xs font-medium tabular-nums ${styles.pageCount}`}
                >
                  0{activePage + 1} / 0{totalPages}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goToPage(activePage - 1)}
                  disabled={activePage === 0}
                  aria-label="Depoimentos anteriores"
                  className={`w-11 h-11 rounded-md border flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 ${styles.navBtn}`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToPage(activePage + 1)}
                  disabled={activePage >= totalPages - 1}
                  aria-label="Próximos depoimentos"
                  className={`w-11 h-11 rounded-md border flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 ${styles.navBtn}`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Video Lightbox Modal — portaled to body to escape section z-10 stacking context */}
      {activeVideo &&
        activeVideo.videoSrc &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Depoimento em vídeo de ${activeVideo.name}`}
            className="fixed inset-0 z-[70] bg-[#0D0F0D]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative w-full max-w-[400px] bg-[#171A17] border border-[#30362F] rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92svh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 border-b border-[#2A2F29] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#F1F4EE] truncate">
                    {activeVideo.name}
                  </p>
                  <p className="text-xs text-[#A6B0A3] truncate">
                    {activeVideo.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Fechar vídeo"
                  className="w-9 h-9 rounded-full bg-[#242823] hover:bg-[#333932] text-[#EBF0E8] flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A29B37]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-black flex-1 flex items-center justify-center overflow-hidden">
                <video
                  key={activeVideo.videoSrc}
                  src={activeVideo.videoSrc}
                  poster={activeVideo.posterSrc}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[calc(92svh-4.5rem)] object-contain"
                >
                  Seu navegador não suporta reprodução de vídeo.
                </video>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
