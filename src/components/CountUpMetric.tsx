import { useEffect, useRef, useState } from 'react';

interface CountUpMetricProps {
  target: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  affixClassName?: string;
}

const DEFAULT_CLASS =
  'font-mono text-[14px] leading-none text-qc-crimson-light tabular-nums';

export function CountUpMetric({
  target,
  prefix = '',
  suffix = '',
  className = DEFAULT_CLASS,
  affixClassName = '',
}: CountUpMetricProps) {
  const [displayNumber, setDisplayNumber] = useState(target);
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
      setDisplayNumber(target);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || countedRef.current) return;
          countedRef.current = true;
          io.disconnect();

          const duration = 900;
          let start: number | null = null;
          const step = (ts: number) => {
            if (start === null) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayNumber(Math.round(eased * target));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setDisplayNumber(target);
            }
          };
          window.requestAnimationFrame(step);
        });
      },
      { threshold: 0.2 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <span ref={elRef} className={className}>
      {prefix ? <span className={affixClassName}>{prefix}</span> : null}
      <span className="tabular-nums">{displayNumber}</span>
      {suffix ? <span className={affixClassName}>{suffix}</span> : null}
    </span>
  );
}
