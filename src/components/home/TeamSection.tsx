import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { agents } from '../../data/site';
import { Reveal } from '../ui/Reveal';

export function TeamSection() {
  return (
    <section aria-labelledby="team-heading" className="bg-ivory py-20 md:py-28">
      <div className="container-shell">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">The Team</p>
            <h2 id="team-heading" className="display-lg mt-4">
              People who know the market
            </h2>
          </div>
          <Link
            to="/team"
            className="link-underline text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/70 hover:text-navy"
          >
            Meet the team
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {agents.map((agent, index) => (
            <Reveal key={agent.id} delay={index * 80}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface">
                  <img
                    src={agent.image}
                    alt={`Portrait of ${agent.name}, ${agent.role}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-all duration-[1200ms] ease-soft group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center gap-2 bg-gradient-to-t from-navy-950/85 to-transparent p-4 opacity-0 transition-all duration-500 ease-soft group-hover:translate-y-0 group-hover:opacity-100">
                    <a
                      href={`mailto:${agent.email}`}
                      aria-label={`Email ${agent.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-navy"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                    <a
                      href={`tel:${agent.phone.replace(/[^0-9+]/g, '')}`}
                      aria-label={`Call ${agent.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-navy"
                    >
                      <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <h3 className="mt-5 text-base font-medium text-navy">{agent.name}</h3>
                <p className="mt-1 text-[0.7rem] uppercase tracking-[0.16em] text-champagne-dark">
                  {agent.role}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
