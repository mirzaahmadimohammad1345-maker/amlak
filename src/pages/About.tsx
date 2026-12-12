import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { TeamSection } from '../components/home/TeamSection';
import { CtaSection } from '../components/home/CtaSection';
import { Reveal } from '../components/ui/Reveal';
import { principles, stats } from '../data/site';
import { buttonClass } from '../lib/ui';

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A practice built on architecture and trust"
        description="Horizon Properties represents a considered collection of homes and investments. We are a small, senior team — and we intend to stay that way."
      />

      <section aria-labelledby="story-heading" className="bg-white py-20 md:py-28">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-xl">
                <img
                  src="/images/about-main.jpg"
                  alt="A modern two-storey residence with glass balconies and landscaped gardens"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-4 hidden w-[46%] overflow-hidden rounded-xl border-4 border-white shadow-card sm:block lg:-right-8">
                <img
                  src="/images/interior-living.jpg"
                  alt="Interior living space with oak floors and full-height glazing"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <p className="eyebrow">Our story</p>
            <h2 id="story-heading" className="display-lg mt-4">
              Eighteen years of considered representation
            </h2>
            <p className="body-copy mt-6">
              Horizon Properties began in Austin with a simple conviction: that architecturally
              significant homes deserve representation as thoughtful as their design. Eighteen years
              later we work across Texas, California, Arizona, Florida and Nevada, and that
              conviction has not changed.
            </p>
            <p className="body-copy mt-4">
              We take on a limited number of properties each year. It means every client works
              directly with a principal of the firm, every viewing is prepared properly, and every
              negotiation is handled quietly and in your interest.
            </p>
            <Link to="/properties" className={buttonClass('primary', 'mt-8')}>
              Explore the collection
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-label="Practice in numbers" className="bg-navy py-14 md:py-16">
        <div className="container-shell grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="md:border-l md:border-white/10 md:pl-8 md:first:border-l-0 md:first:pl-0">
              <p className="text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[0.68rem] uppercase tracking-[0.16em] text-white/50">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="values-heading" className="bg-ivory py-20 md:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Our principles</p>
            <h2 id="values-heading" className="display-lg mt-4">
              How we work
            </h2>
            <p className="body-copy mt-6 max-w-sm">
              Four commitments shape every engagement, from a first valuation to the final
              signature.
            </p>
          </Reveal>
          <div className="lg:col-span-8">
            {principles.map((principle, index) => (
              <Reveal key={principle.index} delay={index * 70}>
                <div className="flex gap-6 border-t border-navy/10 py-7 last:border-b last:border-navy/10 md:gap-10">
                  <span className="text-[0.68rem] font-semibold tracking-[0.18em] text-champagne">
                    {principle.index}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-navy">{principle.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-[1.7] text-muted">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <CtaSection />
    </>
  );
}
