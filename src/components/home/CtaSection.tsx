import { Link } from 'react-router-dom';
import { ArrowRight, KeyRound } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { buttonClass } from '../../lib/ui';

export function CtaSection() {
  return (
    <section aria-labelledby="cta-heading" className="bg-white pb-20 md:pb-28">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-7 rounded-2xl bg-mist px-6 py-9 sm:px-10 md:flex-row md:items-center md:gap-10 md:py-10">
            <span
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-navy md:h-[4.5rem] md:w-[4.5rem]"
            >
              <KeyRound className="h-6 w-6 text-champagne" strokeWidth={1.4} />
            </span>
            <div className="flex-1">
              <h2 id="cta-heading" className="display-md text-navy">
                Ready to Find Your Perfect Property?
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                Let our experts guide you to the right home or investment.
              </p>
            </div>
            <Link to="/contact" className={buttonClass('primary', 'shrink-0')}>
              Get in Touch
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
