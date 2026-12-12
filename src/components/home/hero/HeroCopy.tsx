import { forwardRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buttonClass } from '../../../lib/ui';

type HeroCopyProps = {
  /** Entrance animation for the very first paint. */
  animated?: boolean;
  className?: string;
};

/** The hero's headline, supporting copy and calls to action. */
export const HeroCopy = forwardRef<HTMLDivElement, HeroCopyProps>(function HeroCopy(
  { animated = true, className = '' },
  ref,
) {
  const enter = animated ? 'animate-fade-up' : '';

  return (
    <div ref={ref} className={`container-shell text-center ${className}`}>
      <h1 className={`display-xl mx-auto max-w-[18ch] text-white text-shadow-hero ${enter}`}>
        خانه‌ای استثنایی
        <br className="hidden sm:block" /> برای زندگی و سرمایه‌گذاری
      </h1>
      <p
        className={`mx-auto mt-6 max-w-[34rem] text-[0.95rem] leading-[1.9] text-white/85 [animation-delay:180ms] sm:text-base ${enter}`}
      >
        املاک منتخب در بهترین موقعیت‌ها. خانه رؤیایی‌تان یا سرمایه‌گذاری مطمئن را با اطمینان پیدا
        کنید.
      </p>
      <div
        className={`mt-9 flex flex-wrap items-center justify-center gap-3 [animation-delay:320ms] ${enter}`}
      >
        <Link to="/properties" className={buttonClass('light', 'px-6 py-3')}>
          مشاهده مجموعه
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-lg border border-white/35 px-6 py-3 text-sm font-medium text-white transition-all duration-300 ease-soft hover:border-white hover:bg-white/10"
        >
          گفت‌وگو با مشاور
        </Link>
      </div>
    </div>
  );
});
