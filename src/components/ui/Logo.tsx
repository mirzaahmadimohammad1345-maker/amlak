interface LogoProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function Logo({ tone = 'light', className = '' }: LogoProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-navy';
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 44 34"
        aria-hidden="true"
        className="h-8 w-10 shrink-0 text-champagne"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      >
        <path d="M4 31V15.5L11.5 9l7.5 6.5V31" />
        <path d="M19 31V11.5L26.5 5 34 11.5V31" />
        <path d="M38 31h2" />
        <path d="M4 31h2" />
        <path d="M14 31v-6h5v6" strokeWidth="1.1" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[0.95rem] font-semibold uppercase tracking-[0.24em] ${textColor}`}
        >
          Horizon
        </span>
        <span
          className={`mt-1 text-[0.52rem] font-medium uppercase tracking-[0.42em] ${
            tone === 'light' ? 'text-white/60' : 'text-muted'
          }`}
        >
          Properties
        </span>
      </span>
    </span>
  );
}
