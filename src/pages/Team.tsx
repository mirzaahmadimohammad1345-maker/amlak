import { Mail, Phone } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { CtaSection } from '../components/home/CtaSection';
import { Reveal } from '../components/ui/Reveal';
import { agents } from '../data/site';

export default function Team() {
  return (
    <>
      <PageHeader
        eyebrow="The Team"
        title="Senior advisors, one point of contact"
        description="Every client works directly with a principal of the firm. No hand-offs, no junior staff, no call centre."
      />

      <section aria-label="Our team" className="bg-white py-16 md:py-24">
        <div className="container-shell grid gap-12 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
          {agents.map((agent, index) => (
            <Reveal key={agent.id} delay={(index % 2) * 80}>
              <article className="group">
                <div className="overflow-hidden rounded-xl bg-surface">
                  <img
                    src={agent.image}
                    alt={`Portrait of ${agent.name}, ${agent.role}`}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-medium text-navy">{agent.name}</h2>
                    <p className="mt-1 text-[0.68rem] uppercase tracking-[0.16em] text-champagne-dark">
                      {agent.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${agent.email}`}
                      aria-label={`Email ${agent.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/10 text-navy/60 transition-colors duration-300 hover:border-champagne hover:text-champagne-dark"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                    <a
                      href={`tel:${agent.phone.replace(/[^0-9+]/g, '')}`}
                      aria-label={`Call ${agent.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/10 text-navy/60 transition-colors duration-300 hover:border-champagne hover:text-champagne-dark"
                    >
                      <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <p className="body-copy mt-4 max-w-md">{agent.bio}</p>
                <a
                  href={`mailto:${agent.email}`}
                  className="link-underline mt-4 inline-flex text-sm text-navy/70 hover:text-navy"
                >
                  {agent.email}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
