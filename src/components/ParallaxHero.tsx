import {useEffect, useRef, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {AOY_ASSETS} from '../data/studioData';

interface ParallaxHeroProps {
  onYogaClick: () => void;
  onMassageClick: () => void;
}

export function ParallaxHero({onYogaClick, onMassageClick}: ParallaxHeroProps) {
  const outerRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [travelRange, setTravelRange] = useState<{start: number; end: number}>({
    start: 0,
    end: 0,
  });

  useEffect(() => {
    const measure = () => {
      const vp = viewportRef.current;
      const img = imgRef.current;
      if (!vp || !img) return;

      const vpH = vp.clientHeight;
      const imgH = img.clientHeight;
      const overflow = Math.max(0, imgH - vpH);

      setTravelRange({
        start: -Math.round(overflow * 0.14),
        end: -Math.round(overflow * 0.86),
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (imgRef.current) ro.observe(imgRef.current);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const {scrollYProgress} = useScroll({
    target: outerRef,
    offset: ['start 64px', 'end end'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    [travelRange.start, travelRange.end],
  );
  // Expressive parallax movement, breath scale, and brush rotation exclusively on the Ensō
  const ensoY = useTransform(scrollYProgress, [0, 1], ['12%', '-22%']);
  const ensoScale = useTransform(scrollYProgress, [0, 1], [0.84, 1.12]);
  const ensoRotate = useTransform(scrollYProgress, [0, 1], [-24, 14]);

  return (
    <section
      ref={outerRef}
      aria-label="Apresentação AOY — Shoiti"
      className="relative bg-[#171A17] text-[#EBF0E8] h-[116svh] sm:h-[130svh] lg:h-[140svh]"
    >
      <div
        ref={viewportRef}
        className="sticky top-16 h-[calc(100svh-4rem)] w-full overflow-hidden flex flex-col justify-end"
      >
        {/* Strict 2:3 Photo Stack: Background (z-0) and Shoiti Cutout (z-20) locked; Ensō (z-10) moves independently */}
        <div className="absolute inset-0 flex justify-center items-start overflow-hidden pointer-events-none">
          <motion.div
            style={shouldReduceMotion ? undefined : {y: bgY}}
            className="relative min-w-full min-h-full aspect-[2/3] shrink-0 will-change-transform"
          >
            {/* Layer 1: Full background photograph */}
            <img
              ref={imgRef}
              src={AOY_ASSETS.heroParallax}
              alt="Shoiti suspenso em lótus sob arquitetura de concreto"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onLoad={() => {
                if (viewportRef.current && imgRef.current) {
                  const overflow = Math.max(
                    0,
                    imgRef.current.clientHeight - viewportRef.current.clientHeight,
                  );
                  setTravelRange({
                    start: -Math.round(overflow * 0.14),
                    end: -Math.round(overflow * 0.86),
                  });
                }
              }}
              className="absolute inset-0 w-full h-full object-cover object-center block z-0"
            />

            {/* Layer 2: Large Ensō circle behind the foreground person & in front of the background */}
            <motion.img
              src={AOY_ASSETS.ensoPreto}
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              style={
                shouldReduceMotion
                  ? undefined
                  : {y: ensoY, scale: ensoScale, rotate: ensoRotate}
              }
              className="pointer-events-none select-none absolute left-[13.75%] top-[18.3%] w-[60%] h-auto object-contain mix-blend-multiply opacity-90 will-change-transform z-10"
            />

            {/* Layer 3: Foreground cutout of Shoiti cleanly occluding the Ensō behind him */}
            <img
              src={AOY_ASSETS.heroCutout}
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center block z-20"
            />
          </motion.div>
        </div>

        {/* Subtle editorial scrim for foreground text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171A17]/90 via-[#171A17]/15 to-[#171A17]/20 pointer-events-none z-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171A17]/70 via-[#171A17]/15 to-transparent pointer-events-none z-20"
        />

        {/* Foreground Content */}
        <div className="relative z-30 w-full px-6 pb-10 sm:pb-14">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#EBF0E8]/90 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>Shoiti</span>
                <span aria-hidden="true" className="text-[#EBF0E8]/40">·</span>
                <span className="text-[#70C3DC]">Yoga e Movimento</span>
                <span aria-hidden="true" className="text-[#EBF0E8]/40">·</span>
                <span className="text-[#FFBA47]">Massagens</span>
              </p>

              <h1 className="font-display text-[clamp(2.5rem,4.7vw,4.15rem)] font-normal leading-[1.04] tracking-tight text-[#EBF0E8] text-balance">
                Liberdade e movimento gera amor
              </h1>

              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#EBF0E8]/90 max-w-xl">
                Práticas que integram Yoga, Animal Flow, Calistenia e Cultura do
                Movimento para desenvolver força, mobilidade, equilíbrio,
                consciência e liberdade corporal — além de sessões presenciais
                de Thai Massagem e Lomi Lomi.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href="/yoga-e-movimento"
                  onClick={(e) => {
                    e.preventDefault();
                    onYogaClick();
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#171A17] bg-[#70C3DC] hover:bg-[#5AB2CE] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#171A17] focus-visible:ring-[#70C3DC]"
                >
                  <span>Yoga e Movimento</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="/massagens"
                  onClick={(e) => {
                    e.preventDefault();
                    onMassageClick();
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#171A17] bg-[#FFBA47] hover:bg-[#F2AA32] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#171A17] focus-visible:ring-[#FFBA47]"
                >
                  <span>Massagens</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="hidden lg:flex lg:col-span-4 flex-col items-end justify-end text-right">
              <span className="text-xs tracking-[0.16em] uppercase text-[#EBF0E8]/80">
                AOY · Art of Yoga
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
