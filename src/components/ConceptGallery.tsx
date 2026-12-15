import {useRef, useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {ResilientImage} from './ResilientImage';
import type {ConceptPhoto} from '../data/studioData';

interface ConceptGalleryProps {
  items: ConceptPhoto[];
}

export function ConceptGallery({items}: ConceptGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const getCardStep = (track: HTMLDivElement) => {
    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return track.clientWidth * 0.78 + 16;
    return firstCard.offsetWidth + 16;
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const step = getCardStep(track);
    if (step <= 0) return;
    const next = Math.min(
      items.length - 1,
      Math.max(0, Math.round(track.scrollLeft / step)),
    );
    setActiveSlide(next);
  };

  const goToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.min(items.length - 1, Math.max(0, index));
    const step = getCardStep(track);
    track.scrollTo({
      left: clamped * step,
      behavior: 'smooth',
    });
    setActiveSlide(clamped);
  };

  return (
    <div>
      {/* Mobile (< md): 1-per-view horizontal snap slider with 2nd card peeking on right; Desktop: 4-col grid */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        role="region"
        aria-label="Galeria Ensō"
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth -mx-6 px-6 scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:scroll-px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:overflow-visible"
      >
        {items.map((photo, index) => (
          <figure
            key={photo.id}
            className="w-[78%] sm:w-[68%] shrink-0 snap-start md:w-auto group space-y-3"
          >
            <div className="aspect-[2/3] rounded-xl overflow-hidden bg-[#222622] border border-[#2E342E]">
              <ResilientImage
                src={photo.src}
                alt={photo.alt}
                fallbackTitle={photo.caption}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="flex items-baseline justify-between gap-2 px-0.5">
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#A29B37]">
                0{index + 1} · {photo.pillar}
              </span>
              <span className="text-xs text-[#C8D0C4]">{photo.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Mobile-only slide indicator and step arrows */}
      <div className="mt-6 flex items-center justify-between md:hidden">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {items.map((photo, index) => {
              const isActive = index === activeSlide;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Ver foto ${index + 1} de ${items.length}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="py-3 px-0.5 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A29B37] rounded-sm"
                >
                  <span
                    className={`block h-1 rounded-full transition-all duration-200 ${
                      isActive ? 'w-7 bg-[#A29B37]' : 'w-3.5 bg-[#EBF0E8]/30'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#C8D0C4] tabular-nums">
            0{activeSlide + 1} / 0{items.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="Foto anterior"
            className="w-11 h-11 rounded-md border border-[#2E342E] bg-[#222622] hover:border-[#A29B37]/60 text-[#EBF0E8] flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A29B37]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => goToSlide(activeSlide + 1)}
            disabled={activeSlide >= items.length - 1}
            aria-label="Próxima foto"
            className="w-11 h-11 rounded-md border border-[#2E342E] bg-[#222622] hover:border-[#A29B37]/60 text-[#EBF0E8] flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A29B37]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
