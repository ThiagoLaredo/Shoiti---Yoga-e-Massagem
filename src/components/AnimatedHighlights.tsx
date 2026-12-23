import {useEffect, useMemo, useRef, useState} from 'react';
import {animate, motion, useInView, useReducedMotion} from 'motion/react';

export interface HighlightItem {
  value: string;
  label: string;
}

interface AnimatedHighlightsProps {
  items: HighlightItem[];
}

interface ParsedMetric {
  isNumeric: boolean;
  prefix: string;
  target: number;
  suffix: string;
}

function parseMetricValue(value: string): ParsedMetric {
  const match = value.match(/^([+~]?)(\d+)(.*)$/);
  if (!match) {
    return {isNumeric: false, prefix: '', target: 0, suffix: ''};
  }
  return {
    isNumeric: true,
    prefix: match[1] ?? '',
    target: Number(match[2]),
    suffix: match[3] ?? '',
  };
}

function AnimatedMetricValue({
  value,
  inView,
  delay,
}: {
  value: string;
  inView: boolean;
  delay: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const parsed = useMemo(() => parseMetricValue(value), [value]);
  const [displayNumber, setDisplayNumber] = useState(
    shouldReduceMotion ? parsed.target : 0,
  );

  useEffect(() => {
    if (!parsed.isNumeric) return;
    if (shouldReduceMotion) {
      setDisplayNumber(parsed.target);
      return;
    }
    if (!inView) return;

    const controls = animate(0, parsed.target, {
      duration: 1.35,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayNumber(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [inView, delay, parsed.isNumeric, parsed.target, shouldReduceMotion]);

  if (!parsed.isNumeric) {
    return <span>{value}</span>;
  }

  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {parsed.prefix}
        {displayNumber}
        {parsed.suffix}
      </span>
    </>
  );
}

export function AnimatedHighlights({items}: AnimatedHighlightsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, {once: true, amount: 0.25});
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-label="Resumo da trajetória" className="px-6 bg-[#EBF0E8]">
      <div
        ref={containerRef}
        className="max-w-[1200px] mx-auto py-9 sm:py-10 border-b border-[#D5DDD0] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-7"
      >
        {items.map((fact, index) => (
          <motion.div
            key={fact.value}
            initial={shouldReduceMotion ? false : {opacity: 0, y: 12}}
            animate={
              shouldReduceMotion || isInView
                ? {opacity: 1, y: 0}
                : {opacity: 0, y: 12}
            }
            transition={{
              duration: 0.55,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:border-l lg:first:border-l-0 lg:border-[#D5DDD0] lg:pl-5 lg:first:pl-0"
          >
            <p className="font-sans text-2xl sm:text-[1.75rem] font-normal tracking-tight text-[#171A17] tabular-nums leading-tight">
              <AnimatedMetricValue
                value={fact.value}
                inView={isInView}
                delay={index * 0.06}
              />
            </p>
            <p className="mt-1.5 text-xs leading-snug text-[#565E55]">
              {fact.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
