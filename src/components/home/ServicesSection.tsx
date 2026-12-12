import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../data/site';
import { Reveal } from '../ui/Reveal';

export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="bg-ivory py-20 md:py-28">
      <div className="container-shell">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Services</p>
            <h2 id="services-heading" className="display-lg mt-4 max-w-lg">
              A practice built around the property
            </h2>
          </div>
          <Link
            to="/services"
            className="link-underline text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/70 hover:text-navy"
          >
            All services
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-x-14 md:mt-14 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 60}>
              <Link
                to={`/services#${service.id}`}
                className="group flex items-start gap-5 border-t border-navy/10 py-7 transition-colors duration-300 hover:border-champagne/60"
              >
                <span className="mt-1 text-[0.68rem] font-semibold tracking-[0.18em] text-champagne">
                  {service.index}
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-lg font-medium text-navy transition-colors duration-300 group-hover:text-champagne-dark">
                      {service.title}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 -translate-x-1 text-navy/30 opacity-0 transition-all duration-400 ease-soft group-hover:translate-x-0 group-hover:text-navy group-hover:opacity-100"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-2 block max-w-md text-sm leading-[1.7] text-muted">
                    {service.description}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
