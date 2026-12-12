import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Property } from '../../data/properties';
import { PropertyCard } from './PropertyCard';
import { Reveal } from '../ui/Reveal';

interface FeaturedCarouselProps {
  items: Property[];
}

const GAP = 20;

/**
 * Edge-to-edge, snap-scrolling carousel with a wider lead card (as in the
 * reference), drag support on desktop, native swipe on touch and keyboard
 * controls.
 *
 * The track is RTL: its scroll origin is the right edge, so `scrollLeft` runs
 * from 0 to -max and the "next" card lives toward more negative values.
 */
export function FeaturedCarousel({ items }: FeaturedCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({ startX: 0, startLeft: 0, moved: false, active: false });
  const [dragging, setDragging] = useState(false);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('[data-card]');
    const step = card ? card.offsetWidth + GAP : Math.round(track.clientWidth * 0.8);
    const max = track.scrollWidth - track.clientWidth;
    const offset = Math.abs(track.scrollLeft);
    const atEnd = offset >= max - 8;
    const atStart = offset <= 8;

    if (direction === 1 && atEnd) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    if (direction === -1 && atStart) {
      track.scrollTo({ left: -max, behavior: 'smooth' });
      return;
    }
    const next = Math.min(max, Math.max(0, offset + direction * step));
    track.scrollTo({ left: -next, behavior: 'smooth' });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      startX: event.clientX,
      startLeft: track.scrollLeft,
      moved: false,
      active: true,
    };
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.active) return;
    const delta = event.clientX - dragState.current.startX;
    if (Math.abs(delta) > 4) dragState.current.moved = true;
    // RTL track: dragging right walks back toward the start edge (scrollLeft → 0).
    track.scrollLeft = dragState.current.startLeft + delta;
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setDragging(false);
  };

  const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (dragState.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      dragState.current.moved = false;
    }
  };

  return (
    <section aria-labelledby="featured-heading" className="bg-white py-20 md:py-28">
      <Reveal className="container-shell text-center">
        <p className="eyebrow">منتخب</p>
        <h2 id="featured-heading" className="display-lg mt-4">
          املاک منتخب
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-[1.9] text-muted">
          گزیده‌ای از مجموعه کنونی ما — خانه‌هایی با طراحی سنجیده در موقعیت‌هایی که بهتر از همه
          می‌شناسیم.
        </p>
      </Reveal>

      <div className="relative mt-12 md:mt-14">
        <div
          ref={trackRef}
          role="region"
          aria-label="کاروسل املاک منتخب"
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={onClickCapture}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault();
              scrollByCard(1);
            }
            if (event.key === 'ArrowRight') {
              event.preventDefault();
              scrollByCard(-1);
            }
          }}
          style={{ scrollSnapType: dragging ? 'none' : 'x mandatory', gap: `${GAP}px` }}
          className={`no-scrollbar flex snap-x snap-mandatory overflow-x-auto pb-2 ps-6 md:ps-10 lg:ps-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] ${
            dragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {items.map((property, index) => (
            <div
              key={property.id}
              data-card
              className={`h-[380px] shrink-0 snap-start sm:h-[420px] lg:h-[470px] ${
                index === 0
                  ? 'w-[82vw] sm:w-[500px] lg:w-[560px]'
                  : 'w-[64vw] sm:w-[260px] lg:w-[300px]'
              }`}
            >
              <PropertyCard
                property={property}
                variant="overlay"
                className="h-full w-full"
                eager={index < 2}
              />
            </div>
          ))}
          <div aria-hidden="true" className="w-6 shrink-0 md:w-10" />
        </div>

        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="املاک قبلی"
          className="absolute start-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-menu transition-all duration-300 ease-soft hover:scale-105 hover:bg-white lg:flex"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="املاک بعدی"
          className="absolute end-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-menu transition-all duration-300 ease-soft hover:scale-105 hover:bg-white lg:flex"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>
      </div>

      <div className="container-shell mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="املاک قبلی"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy transition-colors duration-300 hover:border-champagne hover:text-champagne"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="املاک بعدی"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy transition-colors duration-300 hover:border-champagne hover:text-champagne"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>
        <Link
          to="/properties"
          className="link-underline ms-auto text-[0.78rem] font-semibold text-navy/70 transition-colors duration-300 hover:text-navy"
        >
          مشاهده همه املاک
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
