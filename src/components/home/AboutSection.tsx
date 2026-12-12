import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../ui/Reveal';
import { buttonClass } from '../../lib/ui';

const frames = [
  {
    main: '/images/about-main.jpg',
    side: '/images/about-detail.jpg',
    mainAlt: 'A modern two-storey residence with glass balconies and landscaped gardens',
    sideAlt: 'Detail of the residence — glazing, stone and planting',
  },
  {
    main: '/images/interior-living.jpg',
    side: '/images/gallery-living-1.jpg',
    mainAlt: 'A bright living room opening onto a terrace',
    sideAlt: 'Living room detail with warm oak and stone',
  },
  {
    main: '/images/gallery-living-3.jpg',
    side: '/images/gallery-hall.jpg',
    mainAlt: 'An open living space with full-height glazing at dusk',
    sideAlt: 'A sculptural hall with stone floors',
  },
];

export function AboutSection() {
  const [frame, setFrame] = useState(0);
  const active = frames[frame];

  return (
    <section aria-labelledby="about-heading" className="bg-white py-20 md:py-28">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">About Us</p>
          <h2 id="about-heading" className="display-lg mt-4">
            Who We Are
          </h2>
          <p className="body-copy mt-6 max-w-md">
            At Horizon Properties, we connect people with extraordinary homes and smart
            investments. Integrity, transparency, and client satisfaction are at the heart of
            everything we do.
          </p>
          <p className="body-copy mt-4 max-w-md">
            Our advisors work with a small number of clients at a time, so every search, valuation
            and negotiation receives the attention it deserves.
          </p>
          <Link to="/about" className={buttonClass('primary', 'mt-8')}>
            Learn More
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="relative flex items-stretch gap-3 sm:gap-4">
            <div className="group relative aspect-[4/3] flex-1 overflow-hidden rounded-xl bg-surface">
              <img
                key={active.main}
                src={active.main}
                alt={active.mainAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full animate-fade-in object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.04]"
              />
            </div>

            <div className="group relative w-[26%] min-w-[86px] overflow-hidden rounded-xl bg-surface">
              <img
                key={active.side}
                src={active.side}
                alt={active.sideAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-105 animate-fade-in object-cover blur-[1.5px] transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.08]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-navy/20" />
            </div>

            <button
              type="button"
              onClick={() => setFrame((value) => (value + 1) % frames.length)}
              aria-label="Show the next image"
              className="group/arrow absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-menu transition-all duration-500 ease-soft hover:scale-105 hover:bg-navy hover:text-white md:h-14 md:w-14"
              style={{ left: 'calc(74% - 0.5rem)' }}
            >
              <ArrowRight
                className="h-4 w-4 transition-transform duration-500 ease-soft group-hover/arrow:translate-x-0.5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted">
              {String(frame + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')} — Studio
              work
            </p>
            <Link
              to="/about"
              className="link-underline text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy/70 hover:text-navy"
            >
              Our approach
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
