import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  ChevronRight,
  Heart,
  Mail,
  MapPin,
  Maximize,
  Phone,
  Ruler,
  Trees,
} from 'lucide-react';
import { getPropertyBySlug, type Property } from '../data/properties';
import { agents } from '../data/site';
import {
  formatPrice,
  fullLocation,
  similarProperties,
} from '../lib/properties';
import { useFavorites } from '../lib/favorites';
import { PropertyGallery } from '../components/property/PropertyGallery';
import { PropertyCard } from '../components/property/PropertyCard';
import { InquiryModal, type InquiryMode } from '../components/property/InquiryModal';
import { Reveal } from '../components/ui/Reveal';
import { buttonClass } from '../lib/ui';

export default function PropertyDetail() {
  const { slug = '' } = useParams();
  const property = getPropertyBySlug(slug);

  if (!property) {
    return (
      <div className="container-shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">Not found</p>
        <h1 className="display-lg mt-4">This property is no longer listed</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          The residence you are looking for may have been sold or withdrawn. Browse the current
          collection or speak with an advisor.
        </p>
        <Link to="/properties" className={buttonClass('primary', 'mt-8')}>
          View all properties
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return <PropertyDetailView key={property.id} property={property} />;
}

function PropertyDetailView({ property }: { property: Property }) {
  const [modal, setModal] = useState<InquiryMode | null>(null);
  const { isFavorite, toggle } = useFavorites();
  const saved = isFavorite(property.id);
  const agent = agents.find((item) => item.id === property.agentId) ?? agents[0];
  const similar = similarProperties(property);

  const facts = [
    { icon: BedDouble, label: 'Bedrooms', value: `${property.beds}` },
    { icon: Bath, label: 'Bathrooms', value: `${property.baths}` },
    { icon: Maximize, label: 'Interior', value: `${property.area.toLocaleString('en-US')} sq ft` },
    { icon: Trees, label: 'Lot', value: property.lot > 0 ? `${property.lot} acre` : 'Full floor' },
    { icon: Ruler, label: 'Built', value: `${property.year}` },
  ];

  return (
    <div className="bg-white pb-24 lg:pb-0">
      <div className="container-shell pt-6 md:pt-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.14em] text-muted">
          <Link to="/" className="transition-colors hover:text-navy">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
          <Link to="/properties" className="transition-colors hover:text-navy">
            Properties
          </Link>
          <ChevronRight className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
          <span className="truncate text-navy/70">{property.name}</span>
        </nav>

        <div className="mt-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">{property.type}</p>
            <h1 className="display-lg mt-3 max-w-2xl">{property.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 text-champagne-dark" strokeWidth={1.6} aria-hidden="true" />
              {fullLocation(property)}
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-[0.7rem] uppercase tracking-[0.16em] text-muted">Guide price</p>
            <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-navy md:text-3xl">
              {formatPrice(property.price)}
            </p>
          </div>
        </div>

        <div className="mt-7 md:mt-9">
          <PropertyGallery
            images={property.images}
            name={property.name}
            location={fullLocation(property)}
          />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <dl className="grid grid-cols-2 gap-y-6 border-y border-navy/10 py-7 sm:grid-cols-5">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                    <fact.icon className="h-4 w-4 text-navy/40" strokeWidth={1.5} aria-hidden="true" />
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-navy">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <section aria-labelledby="overview-heading" className="mt-10">
              <h2 id="overview-heading" className="display-md">
                Overview
              </h2>
              <p className="body-copy mt-5 max-w-2xl">{property.summary}</p>
              {property.description.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="body-copy mt-4 max-w-2xl">
                  {paragraph}
                </p>
              ))}
            </section>

            <section aria-labelledby="features-heading" className="mt-12">
              <h2 id="features-heading" className="display-md">
                Key features
              </h2>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-navy/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" strokeWidth={2} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="amenities-heading" className="mt-12">
              <h2 id="amenities-heading" className="display-md">
                Amenities
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="rounded-full border border-navy/10 px-4 py-2 text-xs text-navy/75"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="location-heading" className="mt-12 rounded-xl bg-ivory p-6 md:p-8">
              <h2 id="location-heading" className="display-md">
                The setting
              </h2>
              <p className="body-copy mt-4 max-w-2xl">
                {property.city} offers a rare balance of privacy and access — a short drive to the
                city centre, and a walk to the water, trails or village depending on the address.
                Our advisory team can arrange a private tour of the neighbourhood alongside your
                viewing.
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-navy">
                <MapPin className="h-4 w-4 text-champagne-dark" strokeWidth={1.6} aria-hidden="true" />
                {fullLocation(property)}
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-[100px]">
              <div className="rounded-xl border border-navy/10 bg-white p-6 shadow-[0_24px_60px_-48px_rgba(10,25,47,0.6)]">
                <p className="eyebrow">{property.type}</p>
                <p className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-navy">
                  {formatPrice(property.price)}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {property.beds} beds · {property.baths} baths · {property.area.toLocaleString('en-US')} sq ft
                </p>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => setModal('viewing')}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-navy-800"
                  >
                    <CalendarDays className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    Schedule a Viewing
                  </button>
                  <button
                    type="button"
                    onClick={() => setModal('contact')}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-navy/20 px-5 py-3.5 text-sm font-medium text-navy transition-colors duration-300 hover:border-navy hover:bg-ivory"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    Contact Agent
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(property.id)}
                    aria-pressed={saved}
                    className={`flex w-full items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition-colors duration-300 ${
                      saved
                        ? 'border-champagne bg-champagne/10 text-champagne-dark'
                        : 'border-transparent text-navy/60 hover:text-navy'
                    }`}
                  >
                    <Heart
                      className="h-4 w-4"
                      fill={saved ? 'currentColor' : 'none'}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    {saved ? 'Saved to favorites' : 'Save this property'}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-navy/10 bg-white p-6">
                <div className="flex items-center gap-4">
                  <img
                    src={agent.image}
                    alt={`Portrait of ${agent.name}`}
                    className="h-14 w-14 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-sm font-medium text-navy">{agent.name}</p>
                    <p className="mt-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-champagne-dark">
                      {agent.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">{agent.bio}</p>
                <div className="mt-5 space-y-2.5 border-t border-navy/10 pt-4 text-sm">
                  <a
                    href={`tel:${agent.phone.replace(/[^0-9+]/g, '')}`}
                    className="flex items-center gap-3 text-navy/75 transition-colors duration-300 hover:text-navy"
                  >
                    <Phone className="h-4 w-4 text-champagne-dark" strokeWidth={1.6} aria-hidden="true" />
                    {agent.phone}
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center gap-3 break-all text-navy/75 transition-colors duration-300 hover:text-navy"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-champagne-dark" strokeWidth={1.6} aria-hidden="true" />
                    {agent.email}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <section aria-labelledby="similar-heading" className="mt-20 border-t border-navy/10 pt-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">You may also like</p>
              <h2 id="similar-heading" className="display-md mt-3">
                Similar properties
              </h2>
            </div>
            <Link
              to="/properties"
              className="link-underline hidden text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/70 hover:text-navy sm:inline-flex"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
                <PropertyCard property={item} />
              </Reveal>
            ))}
          </div>
        </section>

        <div className="mt-14">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/60 transition-colors duration-300 hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            Back to the collection
          </Link>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 px-5 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.14em] text-muted">Guide price</p>
            <p className="text-base font-semibold text-navy">{formatPrice(property.price)}</p>
          </div>
          <button
            type="button"
            onClick={() => setModal('viewing')}
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-medium text-white"
          >
            <CalendarDays className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            Schedule Viewing
          </button>
        </div>
      </div>

      <InquiryModal
        open={modal !== null}
        mode={modal ?? 'contact'}
        propertyName={property.name}
        onClose={() => setModal(null)}
      />
    </div>
  );
}
