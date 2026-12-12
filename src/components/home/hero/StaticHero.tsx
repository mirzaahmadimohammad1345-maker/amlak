import { HeroCopy } from './HeroCopy';

/**
 * The original hero, kept for `prefers-reduced-motion` visitors and as the
 * fallback if the hero clip cannot be loaded.
 */
export function StaticHero() {
  return (
    <section className="relative isolate flex min-h-[86svh] items-start overflow-hidden bg-navy-950 pt-[24vh] sm:min-h-[88svh] sm:pt-[22vh]">
      <img
        src="/images/hero.jpg"
        alt="ویلایی مدرن با دیوارهای شیشه‌ای در ساعت آبی، نور گرم داخلی در استخر لبه‌بی‌نهایت"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full animate-hero-zoom object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,17,31,0.92)_0%,rgba(7,17,31,0.66)_24%,rgba(7,17,31,0.18)_50%,rgba(7,17,31,0.28)_74%,rgba(7,17,31,0.72)_100%)]"
      />

      <HeroCopy className="relative z-10" />

      <div
        aria-hidden="true"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[0.62rem] font-medium text-white/55">اسکرول</span>
        <span className="h-12 w-px animate-scroll-line bg-champagne/70" />
      </div>
    </section>
  );
}
