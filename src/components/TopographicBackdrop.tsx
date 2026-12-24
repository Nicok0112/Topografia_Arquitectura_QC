interface TopographicBackdropProps {
  tone?: 'light' | 'dark';
}

export function TopographicBackdrop({ tone = 'light' }: TopographicBackdropProps) {
  const strokeColor = tone === 'dark' ? 'text-light-surface' : 'text-light-primary';

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${strokeColor} opacity-[0.06]`}
      viewBox="0 0 1200 620"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M-40 180C210 90 390 260 630 155C850 60 1020 190 1240 105"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M-40 320C230 225 410 390 670 290C880 200 1050 325 1240 245"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M-40 460C250 360 430 520 700 425C910 335 1080 465 1240 385"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M-40 590C280 490 465 650 735 555C940 470 1100 590 1240 520"
        stroke="currentColor"
        strokeWidth="0.7"
      />
    </svg>
  );
}
