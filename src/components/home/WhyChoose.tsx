import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { principles, stats } from '../../data/site';
import { Reveal } from '../ui/Reveal';
import { buttonClass } from '../../lib/ui';

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="bg-white py-20 md:py-28">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Why Horizon</p>
            <h2 id="why-heading" className="display-lg mt-4">
              Why Choose Horizon
            </h2>
            <p className="body-copy mt-6 max-w-sm">
              A small, senior team representing a limited number of properties each year. We
              believe good representation is quiet, precise and entirely personal.
            </p>
            <Link to="/contact" className={buttonClass('outlineDark', 'mt-8')}>
              Speak with an advisor
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="lg:col-span-7">
            {principles.map((principle, index) => (
              <Reveal key={principle.index} delay={index * 70}>
                <div className="flex gap-6 border-t border-navy/10 py-7 last:border-b last:border-navy/10 md:gap-10">
                  <span className="text-[0.68rem] font-semibold tracking-[0.18em] text-champagne">
                    {principle.index}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-navy">{principle.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-[1.7] text-muted">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-16 grid grid-cols-2 gap-y-10 border-t border-navy/10 pt-10 md:mt-20 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="md:border-l md:border-navy/10 md:pl-8 md:first:border-l-0 md:first:pl-0">
              <p className="text-3xl font-semibold tracking-[-0.03em] text-navy md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
