import {useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import type {TestimonialItem} from '../data/studioData';

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
}

export function TestimonialsCarousel({items}: TestimonialsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [activePage, setActivePage] = useState(0);

  const perView = isDesktop ? 3 : 1;
  const totalPages = Math.max(1, Math.ceil(items.length / perView));

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => {
      setIsDesktop(mq.matches);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({left: 0, behavior: 'auto'});
    setActivePage(0);
  }, [isDesktop]);

  const getStepWidth = (track: HTMLDivElement) => {
    const gap = window.innerWidth >= 1024 ? 32 : 24;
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

  return (
    <div className="mt-12">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Depoimentos de alunos e clientes"
        className="flex gap-6 lg:gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <figure
            key={item.id}
            className="w-full md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4rem)/3)] shrink-0 snap-start p-8 bg-[#FFFFFF] border border-[#D5DDD0] rounded-xl flex flex-col justify-between"
          >
            <div>
              <p className="text-xs text-[#565E55]">{item.modality}</p>
              <blockquote className="mt-5 text-[15px] leading-[1.75] text-[#171A17]">
                “{item.quote}”
              </blockquote>
            </div>

            <figcaption className="mt-8 pt-5 border-t border-[#D5DDD0]">
              <p className="text-sm font-medium text-[#171A17]">{item.name}</p>
              <p className="mt-0.5 text-xs text-[#565E55]">{item.city}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Navigation controls: 3 per view on desktop, 1 per view on mobile */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-label="Páginas de depoimentos">
            {Array.from({length: totalPages}).map((_, index) => {
              const isActive = index === activePage;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToPage(index)}
                  aria-label={`Ir para visualização ${index + 1} de ${totalPages}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="py-3 px-0.5 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A17] rounded-sm"
                >
                  <span
                    className={`block h-1 rounded-full transition-all duration-200 ${
                      isActive ? 'w-8 bg-[#171A17]' : 'w-4 bg-[#171A17]/30 hover:bg-[#171A17]/55'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-[#171A17]/80 tabular-nums">
            0{activePage + 1} / 0{totalPages}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToPage(activePage - 1)}
            disabled={activePage === 0}
            aria-label="Depoimentos anteriores"
            className="w-11 h-11 rounded-md border border-[#D5DDD0] bg-[#FFFFFF] hover:border-[#171A17] text-[#171A17] flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A17]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => goToPage(activePage + 1)}
            disabled={activePage >= totalPages - 1}
            aria-label="Próximos depoimentos"
            className="w-11 h-11 rounded-md border border-[#D5DDD0] bg-[#FFFFFF] hover:border-[#171A17] text-[#171A17] flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A17]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
