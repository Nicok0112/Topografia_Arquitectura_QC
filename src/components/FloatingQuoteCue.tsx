import { Link } from 'react-router-dom';
import { ROUTES } from '../data/navigation';

interface FloatingQuoteCueProps {
  visible: boolean;
}

export function FloatingQuoteCue({ visible }: FloatingQuoteCueProps) {
  return (
    <Link
      id="floating-quote-cue"
      to={ROUTES.quote}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-gutter-md left-gutter-md z-40 glass-light rounded-full px-gutter-md py-gutter-xs border border-light-secondary/40 shadow-lg inline-flex items-center gap-gutter-sm text-light-primary hover:border-light-secondary transition-[opacity,transform,border-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <span className="w-2 h-2 rounded-full bg-light-secondary animate-pulse" aria-hidden="true" />
      <span className="font-label text-[13px] whitespace-nowrap">Cotiza tu proyecto en 48 h</span>
      <span
        className="material-symbols-outlined text-title-md text-light-secondary arrow-shift"
        aria-hidden="true"
      >
        arrow_forward
      </span>
    </Link>
  );
}
