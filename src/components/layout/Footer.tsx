import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { navLinks, services, site } from '../../data/site';
import { Logo } from '../ui/Logo';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    try {
      const key = 'horizon:newsletter';
      const existing = JSON.parse(window.localStorage.getItem(key) ?? '[]');
      const list = Array.isArray(existing) ? existing : [];
      window.localStorage.setItem(key, JSON.stringify([...list, email.trim()]));
    } catch {
      /* ignore storage failures */
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-navy-950 text-white/65">
      <div className="container-shell">
        <div className="flex flex-col gap-8 border-b border-white/10 py-12 md:flex-row md:items-center md:justify-between md:py-14">
          <div className="max-w-md">
            <h2 className="text-xl font-medium text-white md:text-2xl">The Horizon Letter</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/55">
              New listings, market notes and private previews — sent occasionally, never often.
            </p>
          </div>
          <div className="w-full max-w-md">
            {subscribed ? (
              <p className="rounded-lg border border-champagne/40 bg-white/5 px-5 py-4 text-sm text-champagne-light">
                You’re on the list. We’ll be in touch with the next edition.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-champagne focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-navy transition-colors duration-300 hover:bg-champagne-light"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Horizon Properties — home">
              <Logo tone="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-[1.75] text-white/55">{site.description}</p>
            <div className="mt-6 flex items-center gap-5">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-white/50 transition-colors duration-300 hover:text-champagne"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-label text-champagne">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-label text-champagne">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-label text-champagne">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-start gap-3 text-white/60 transition-colors duration-300 hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne/80" strokeWidth={1.5} aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-3 text-white/60 transition-colors duration-300 hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne/80" strokeWidth={1.5} aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne/80" strokeWidth={1.5} aria-hidden="true" />
                <span className="whitespace-pre-line">{site.address}</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors duration-300 hover:text-champagne"
            >
              Arrange a consultation
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[0.72rem] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Horizon Properties. All rights reserved.</p>
          <p className="tracking-[0.08em]">Equal Housing Opportunity · Licensed Texas Real Estate Brokerage</p>
        </div>
      </div>
    </footer>
  );
}
