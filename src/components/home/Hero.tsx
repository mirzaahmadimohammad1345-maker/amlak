import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buttonClass } from '../../lib/ui';

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[86svh] items-start overflow-hidden bg-navy-950 pt-[24vh] sm:min-h-[88svh] sm:pt-[22vh]">
      <img
        src="/images/hero.jpg"
        alt="A modern glass-walled villa at blue hour, warm interior lighting reflecting in an infinity pool"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full animate-hero-zoom object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,17,31,0.92)_0%,rgba(7,17,31,0.66)_24%,rgba(7,17,31,0.18)_50%,rgba(7,17,31,0.28)_74%,rgba(7,17,31,0.72)_100%)]"
      />

      <div className="container-shell relative z-10 text-center">
        <h1 className="display-xl mx-auto max-w-[15ch] animate-fade-up text-white text-shadow-hero">
          Discover Exceptional
          <br className="hidden sm:block" /> Homes &amp; Investments
        </h1>
        <p className="mx-auto mt-6 max-w-[32rem] animate-fade-up text-[0.92rem] leading-[1.75] text-white/80 [animation-delay:180ms] sm:text-base">
          Premium properties in prime locations. Find your dream home or the perfect investment
          with confidence.
        </p>
        <div className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-3 [animation-delay:320ms]">
          <Link to="/properties" className={buttonClass('light', 'px-6 py-3')}>
            Browse the collection
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-white/35 px-6 py-3 text-sm font-medium text-white transition-all duration-300 ease-soft hover:border-white hover:bg-white/10"
          >
            Speak with an advisor
          </Link>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[0.55rem] font-medium uppercase tracking-[0.34em] text-white/45">
          Scroll
        </span>
        <span className="h-12 w-px animate-scroll-line bg-champagne/70" />
      </div>
    </section>
  );
}
