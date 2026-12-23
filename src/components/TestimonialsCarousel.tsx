import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {ChevronLeft, ChevronRight, Play, Quote, X} from 'lucide-react';
import type {TestimonialItem} from '../data/studioData';
import {trackEvent} from '../lib/analytics';

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
}

export function TestimonialsCarousel({items}: TestimonialsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [perView, setPerView] = useState(1);
  const [activePage, setActivePage] = useState(0);
  const [activeVideo, setActiveVideo] = useState<TestimonialItem | null>(null);

  const totalPages = Math.max(1, Math.ceil(items.length / perView));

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
  }, [perView]);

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
    trackEvent('testimonial_video_play', {name: item.name});
    setActiveVideo(item);
  };

  return (
    <div className="mt-10 sm:mt-12">
      {/* Dark editorial quote cards inspired by user reference */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Depoimentos em vídeo de alunas"
        className="flex gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <figure
            key={item.id}
            className="w-[86%] sm:w-[70%] md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)] shrink-0 snap-start p-7 sm:p-8 bg-[#1E211D] border border-[#30362F] hover:border-[#A29B37]/65 rounded-2xl flex flex-col justify-between gap-7 transition-colors duration-200"
          >
            <div className="space-y-5">
              {/* Top row: subtle olive-gold quote mark + real student portrait */}
              <div className="flex items-center justify-between gap-4">
                <Quote
                  className="w-7 h-7 text-[#A29B37] fill-[#A29B37]/25 rotate-180 shrink-0"
                  aria-hidden="true"
                />
                <img
                  src={item.posterSrc}
                  alt={`Foto de ${item.name}`}
                  loading="lazy"
                  decoding="async"
                  className="w-11 h-11 rounded-full object-cover object-top border border-[#3E453D] shrink-0"
                />
              </div>

              <blockquote className="text-[1.2rem] sm:text-[1.35rem] font-semibold leading-[1.35] tracking-tight text-[#F1F4EE]">
                “{item.quote}”
              </blockquote>

              <figcaption className="space-y-1">
                <p className="text-base font-semibold text-[#F1F4EE]">
                  {item.name}
                </p>
                <p className="text-sm text-[#A6B0A3]">{item.role}</p>
              </figcaption>
            </div>

            <button
              type="button"
              onClick={() => openVideo(item)}
              className="group inline-flex items-center gap-2.5 text-sm font-medium text-[#A29B37] hover:text-[#BEB749] transition-colors self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A29B37] rounded-md py-1"
            >
              <span className="w-7 h-7 rounded-full border border-[#A29B37] group-hover:border-[#A29B37] group-hover:bg-[#A29B37] group-hover:text-[#171A17] flex items-center justify-center transition-colors shrink-0">
                <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
              </span>
              <span>Assistir ao depoimento</span>
              <span className="text-xs text-[#8D968A] tabular-nums">
                ({item.durationLabel})
              </span>
            </button>
          </figure>
        ))}
      </div>

      {/* Navigation controls */}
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
                        ? 'w-8 bg-[#A29B37]'
                        : 'w-4 bg-[#EBF0E8]/25 hover:bg-[#EBF0E8]/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-[#C8D0C4] tabular-nums">
            0{activePage + 1} / 0{totalPages}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToPage(activePage - 1)}
            disabled={activePage === 0}
            aria-label="Depoimentos anteriores"
            className="w-11 h-11 rounded-md border border-[#30362F] bg-[#1E211D] hover:border-[#A29B37]/70 text-[#EBF0E8] flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A29B37]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => goToPage(activePage + 1)}
            disabled={activePage >= totalPages - 1}
            aria-label="Próximos depoimentos"
            className="w-11 h-11 rounded-md border border-[#30362F] bg-[#1E211D] hover:border-[#A29B37]/70 text-[#EBF0E8] flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A29B37]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Video Lightbox Modal — portaled to body to escape section z-10 stacking context */}
      {activeVideo &&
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
