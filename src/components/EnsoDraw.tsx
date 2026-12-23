import {useEffect, useRef} from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

/**
 * Builds a clockwise conic-gradient mask starting at the natural brushstroke
 * tail (bottom-left, 235deg) so textured Ensō PNGs paint themselves from 0% to 100%.
 */
export function buildEnsoDrawMask(progress: number): string {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.005) {
    return 'conic-gradient(from 235deg, transparent 0deg, transparent 360deg)';
  }
  if (clamped >= 0.995) {
    return 'conic-gradient(from 235deg, #000 0deg, #000 360deg)';
  }
  // Step to 0.5% increments so micro-oscillations at the spring tail don't trigger redundant repaints
  const stepped = Math.round(clamped * 200) / 200;
  const lead = stepped * 360;
  const feather = Math.min(20, lead * 0.25);
  const solid = Math.max(0, lead - feather);
  return `conic-gradient(from 235deg, #000 0deg, #000 ${solid.toFixed(1)}deg, transparent ${lead.toFixed(1)}deg)`;
}

interface EnsoDrawProps {
  src: string;
  className?: string;
  /** Use 'mount' for above-the-fold hero circles, 'scroll' for below-the-fold sections. */
  mode?: 'mount' | 'scroll';
  delay?: number;
  duration?: number;
  loading?: 'lazy' | 'eager';
}

function EnsoDrawMount({
  src,
  className,
  delay,
  duration,
}: {
  src: string;
  className: string;
  delay: number;
  duration: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const mountProgress = useMotionValue(shouldReduceMotion ? 1 : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      mountProgress.set(1);
      return;
    }
    mountProgress.set(0);
    const controls = animate(mountProgress, 1, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [delay, duration, mountProgress, shouldReduceMotion]);

  const maskImage = useTransform(mountProgress, buildEnsoDrawMask);

  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden="true"
      loading="eager"
      decoding="async"
      style={
        shouldReduceMotion
          ? undefined
          : {
              maskImage,
              WebkitMaskImage: maskImage,
            }
      }
      className={`pointer-events-none select-none transform-gpu will-change-[mask-image] ${className}`}
    />
  );
}

function EnsoDrawScroll({
  src,
  className,
  loading,
}: {
  src: string;
  className: string;
  loading: 'lazy' | 'eager';
}) {
  const ref = useRef<HTMLImageElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start 90%', 'center 42%'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.002,
  });
  const maskImage = useTransform(smoothScroll, buildEnsoDrawMask);

  return (
    <motion.img
      ref={ref}
      src={src}
      alt=""
      aria-hidden="true"
      loading={loading}
      decoding="async"
      style={
        shouldReduceMotion
          ? undefined
          : {
              maskImage,
              WebkitMaskImage: maskImage,
            }
      }
      className={`pointer-events-none select-none transform-gpu will-change-[mask-image] ${className}`}
    />
  );
}

export function EnsoDraw({
  src,
  className = '',
  mode = 'scroll',
  delay = 0.15,
  duration = 1.35,
  loading = 'lazy',
}: EnsoDrawProps) {
  if (mode === 'mount') {
    return (
      <EnsoDrawMount
        src={src}
        className={className}
        delay={delay}
        duration={duration}
      />
    );
  }

  return <EnsoDrawScroll src={src} className={className} loading={loading} />;
}
