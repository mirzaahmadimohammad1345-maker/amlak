import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpLeft, Mail, Menu, Phone, X } from 'lucide-react';
import { navLinks, site } from '../../data/site';
import { Logo } from '../ui/Logo';

export function Header() {
  const { pathname } = useLocation();
  const overHero = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const solid = !overHero || scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-soft ${
          solid
            ? 'border-b border-champagne/25 bg-navy/95 shadow-[0_10px_40px_-30px_rgba(7,17,31,0.9)] backdrop-blur-md'
            : 'border-b border-white/10 bg-transparent'
        }`}
      >
        <div className="container-shell flex h-[68px] items-center justify-between gap-6 md:h-[76px]">
          <Link to="/" aria-label="املاک افق — خانه" className="shrink-0">
            <Logo tone="light" />
          </Link>

          <nav aria-label="منوی اصلی" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `group relative inline-block py-2 text-[0.82rem] font-medium transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-white/75 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {link.label}
                        <span
                          aria-hidden="true"
                          className={`absolute -bottom-0.5 start-0 h-px w-full origin-right bg-champagne transition-transform duration-400 ease-soft ${
                            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-xs font-medium text-white transition-all duration-300 ease-soft hover:border-champagne hover:bg-white/5 md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-champagne" strokeWidth={1.8} aria-hidden="true" />
              <span dir="ltr">{site.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? 'بستن منو' : 'باز کردن منو'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-champagne hover:text-champagne lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-40 flex flex-col overflow-y-auto bg-navy-950 px-6 pb-10 pt-24 transition-all duration-500 ease-soft lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="منوی موبایل" className="flex-1">
          <ul className="space-y-1">
            {navLinks.map((link, index) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-white/10 py-4 text-[1.35rem] font-medium transition-all duration-500 ease-soft ${
                      isActive ? 'text-champagne' : 'text-white/85'
                    } ${open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`
                  }
                  style={{ transitionDelay: `${open ? 80 + index * 45 : 0}ms` }}
                >
                  {link.label}
                  <ArrowUpLeft className="h-4 w-4 opacity-40" strokeWidth={1.5} aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={`mt-8 space-y-3 text-sm text-white/65 transition-all duration-500 ${
            open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
          style={{ transitionDelay: open ? '380ms' : '0ms' }}
        >
          <a href={site.phoneHref} className="flex items-center gap-3 hover:text-white">
            <Phone className="h-4 w-4 text-champagne" strokeWidth={1.6} aria-hidden="true" />
            <span dir="ltr">{site.phone}</span>
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white">
            <Mail className="h-4 w-4 text-champagne" strokeWidth={1.6} aria-hidden="true" />
            {site.email}
          </a>
        </div>
      </div>
    </>
  );
}
