import { BedDouble, Bath, MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Property } from '../../data/properties';
import { formatArea, formatPrice, fullLocation } from '../../lib/properties';
import { FavoriteButton } from '../ui/FavoriteButton';

interface PropertyCardProps {
  property: Property;
  variant?: 'overlay' | 'panel';
  className?: string;
  eager?: boolean;
}

/**
 * One reusable card for every property surface: the homepage carousel uses the
 * overlay treatment, listing grids use the panel treatment.
 */
export function PropertyCard({ property, variant = 'panel', className = '', eager = false }: PropertyCardProps) {
  const href = `/properties/${property.slug}`;

  if (variant === 'overlay') {
    return (
      <article
        className={`group relative overflow-hidden rounded-xl bg-navy-800 shadow-card ${className}`}
      >
        <Link to={href} className="block h-full w-full" aria-label={`View ${property.name}`}>
          <img
            src={property.images[0]}
            alt={`${property.name} — ${fullLocation(property)}`}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.045]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-navy-950/5"
          />
          <div className="relative flex h-full flex-col justify-end p-5 md:p-6">
            <span className="eyebrow mb-3 text-champagne-light">{property.type}</span>
            <h3 className="text-lg font-medium leading-snug text-white md:text-xl">
              {property.name}
            </h3>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-white/75">
              <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              {fullLocation(property)}
            </p>
            <div className="mt-5 flex items-end justify-between gap-3 border-t border-white/15 pt-4">
              <span className="text-[0.7rem] uppercase tracking-[0.16em] text-white/55">
                {property.beds} bd · {property.baths} ba · {formatArea(property.area)}
              </span>
              <span className="whitespace-nowrap text-sm font-semibold text-champagne-light">
                {formatPrice(property.price)}
              </span>
            </div>
          </div>
        </Link>
        <FavoriteButton
          propertyId={property.id}
          propertyName={property.name}
          className="absolute right-4 top-4 z-10"
        />
      </article>
    );
  }

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-navy/10 bg-white shadow-[0_1px_0_rgba(10,25,47,0.04)] transition-all duration-500 ease-soft hover:-translate-y-1 hover:shadow-lift ${className}`}
    >
      <Link to={href} className="block focus-visible:outline-none" aria-label={`View ${property.name}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-surface">
          <img
            src={property.images[0]}
            alt={`${property.name} — ${fullLocation(property)}`}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1100ms] ease-soft group-hover:scale-[1.05]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-navy backdrop-blur-sm">
            {property.type}
          </span>
        </div>
      </Link>
      <FavoriteButton
        propertyId={property.id}
        propertyName={property.name}
        className="absolute right-4 top-4 z-10"
      />
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg font-medium leading-snug text-navy">
          <Link to={href} className="transition-colors duration-300 hover:text-champagne-dark">
            {property.name}
          </Link>
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          {fullLocation(property)}
        </p>
        <div className="mt-5 flex items-center gap-4 border-t border-navy/10 pt-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-navy/45" strokeWidth={1.5} aria-hidden="true" />
            {property.beds} beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-navy/45" strokeWidth={1.5} aria-hidden="true" />
            {property.baths} baths
          </span>
          <span className="ml-auto text-[0.7rem] uppercase tracking-[0.12em] text-navy/50">
            {property.area.toLocaleString('en-US')} sq ft
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-[0.95rem] font-semibold text-champagne-dark">
            {formatPrice(property.price)}
          </span>
          <Link
            to={href}
            className="inline-flex items-center gap-1 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors duration-300 hover:text-navy"
          >
            View
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
