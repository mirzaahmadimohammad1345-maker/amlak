import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { ContactForm } from '../components/forms/ContactForm';
import { Reveal } from '../components/ui/Reveal';
import { site } from '../data/site';

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s talk about your next move"
        description="Whether you are searching privately, considering a sale or evaluating an investment, a short conversation is the best place to start."
      />

      <section aria-label="Contact details and form" className="bg-white py-16 md:py-24">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="display-md">Send us a message</h2>
            <p className="body-copy mt-3 max-w-lg">
              Tell us a little about what you are looking for. An advisor will reply within one
              business day.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="rounded-xl bg-ivory p-6 md:p-8">
              <h2 className="text-lg font-medium text-navy">The studio</h2>
              <ul className="mt-6 space-y-6 text-sm">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Office</p>
                    <p className="mt-1 whitespace-pre-line leading-relaxed text-muted">{site.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Telephone</p>
                    <a href={site.phoneHref} className="mt-1 block text-muted transition-colors hover:text-navy">
                      {site.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-1 block break-all text-muted transition-colors hover:text-navy"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Hours</p>
                    <p className="mt-1 text-muted">{site.hours}</p>
                    <p className="mt-1 text-muted">Private viewings by appointment, seven days.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-navy/10 p-6 md:p-8">
              <h2 className="text-lg font-medium text-navy">Private consultation</h2>
              <p className="body-copy mt-3">
                Prefer to speak with a principal directly? Call the studio and ask for Daniel Morgan
                or Olivia Carter — we will arrange a time that suits you.
              </p>
              <a
                href={site.phoneHref}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-navy/20 px-5 py-3 text-sm font-medium text-navy transition-colors duration-300 hover:border-navy hover:bg-ivory"
              >
                <Phone className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
