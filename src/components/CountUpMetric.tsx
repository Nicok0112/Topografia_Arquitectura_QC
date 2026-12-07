import { useEffect, useRef, useState } from 'react';

interface CountUpMetricProps {
  target: number;
  prefix?: string;
  suffix?: string;
  fallbackText: string;
}

export function CountUpMetric({
  target,
  prefix = '',
  suffix = '',
  fallbackText,
}: CountUpMetricProps) {
  const [displayValue, setDisplayValue] = useState(fallbackText);
  const elRef = useRef<HTMLSpanElement>(null);
  const countedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el || countedRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      setDisplayValue(fallbackText);
      return;
    }

    const animate = () => {
      if (countedRef.current) return;
      countedRef.current = true;
      const duration = 700;
      let start: number | null = null;

      const step = (ts: number) => {
        if (start === null) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        setDisplayValue(`${prefix}${current}${suffix}`);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setDisplayValue(`${prefix}${target}${suffix}`);
        }
      };
      window.requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
            io.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target, prefix, suffix, fallbackText]);

  return (
    <span
      ref={elRef}
      className="font-mono text-mono-sm text-light-secondary-container tabular-nums"
    >
      {displayValue}
    </span>
  );
}
