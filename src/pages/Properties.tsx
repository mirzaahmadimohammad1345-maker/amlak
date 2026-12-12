import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { PropertyCard } from '../components/property/PropertyCard';
import { Reveal } from '../components/ui/Reveal';
import {
  filterProperties,
  hasActiveFilters,
  locations,
  priceBands,
  propertyTypes,
  sortOptions,
  type PropertyFilters,
  type SortKey,
} from '../lib/properties';

const sortValues = sortOptions.map((option) => option.value);

function readFilters(params: URLSearchParams): PropertyFilters {
  const sort = params.get('sort');
  return {
    query: params.get('q') ?? '',
    location: params.get('location') ?? 'all',
    type: params.get('type') ?? 'all',
    price: params.get('price') ?? 'any',
    beds: params.get('beds') ?? 'any',
    baths: params.get('baths') ?? 'any',
    featuredOnly: params.get('featured') === '1',
    sort: (sort && sortValues.includes(sort as SortKey) ? sort : 'featured') as SortKey,
  };
}

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = readFilters(searchParams);
  const [panelOpen, setPanelOpen] = useState(false);

  const results = useMemo(() => filterProperties(filters), [filters]);
  const active = hasActiveFilters(filters);

  const update = (patch: Partial<PropertyFilters>) => {
    const next = { ...filters, ...patch };
    const params = new URLSearchParams();
    if (next.query) params.set('q', next.query);
    if (next.location !== 'all') params.set('location', next.location);
    if (next.type !== 'all') params.set('type', next.type);
    if (next.price !== 'any') params.set('price', next.price);
    if (next.beds !== 'any') params.set('beds', next.beds);
    if (next.baths !== 'any') params.set('baths', next.baths);
    if (next.featuredOnly) params.set('featured', '1');
    if (next.sort !== 'featured') params.set('sort', next.sort);
    setSearchParams(params, { replace: true });
  };

  const clearAll = () => setSearchParams(new URLSearchParams(), { replace: true });

  return (
    <>
      <PageHeader
        eyebrow="The Collection"
        title="Properties"
        description="Architectural homes and considered investments across Texas, California, Arizona, Florida and Nevada. Filter the collection, or ask an advisor to search privately on your behalf."
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-3 text-[0.7rem] uppercase tracking-[0.16em] text-white/50">
          <span>{results.length} residences</span>
          <span className="h-3 w-px bg-white/20" aria-hidden="true" />
          <span>Private previews available</span>
          <span className="h-3 w-px bg-white/20" aria-hidden="true" />
          <span>Advisory by appointment</span>
        </div>
      </PageHeader>

      <div className="sticky top-[68px] z-30 border-b border-navy/10 bg-white/95 backdrop-blur-sm md:top-[76px]">
        <div className="container-shell py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <label htmlFor="property-search" className="sr-only">
                Search properties
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <input
                id="property-search"
                type="search"
                value={filters.query}
                onChange={(event) => update({ query: event.target.value })}
                placeholder="Search by name, city or feature"
                className="field pl-11"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <label htmlFor="property-sort" className="sr-only">
                  Sort properties
                </label>
                <select
                  id="property-sort"
                  value={filters.sort}
                  onChange={(event) => update({ sort: event.target.value as SortKey })}
                  className="field min-w-[11rem] appearance-none pr-9"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.6rem] text-muted"
                >
                  ▾
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPanelOpen((value) => !value)}
                aria-expanded={panelOpen}
                aria-controls="property-filters"
                className="inline-flex items-center gap-2 rounded-lg border border-navy/15 px-4 py-3 text-sm font-medium text-navy transition-colors duration-300 hover:border-navy/40 lg:hidden"
              >
                {panelOpen ? (
                  <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                ) : (
                  <SlidersHorizontal className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                )}
                Filters
              </button>
            </div>
          </div>

          <div id="property-filters" className={panelOpen ? 'block' : 'hidden lg:block'}>
            <div className="mt-4 grid gap-3 border-t border-navy/10 pt-4 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label htmlFor="filter-location" className="field-label">
                  Location
                </label>
                <select
                  id="filter-location"
                  value={filters.location}
                  onChange={(event) => update({ location: event.target.value })}
                  className="field appearance-none pr-8"
                >
                  <option value="all">All locations</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="filter-type" className="field-label">
                  Property type
                </label>
                <select
                  id="filter-type"
                  value={filters.type}
                  onChange={(event) => update({ type: event.target.value })}
                  className="field appearance-none pr-8"
                >
                  <option value="all">All types</option>
                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="filter-price" className="field-label">
                  Price range
                </label>
                <select
                  id="filter-price"
                  value={filters.price}
                  onChange={(event) => update({ price: event.target.value })}
                  className="field appearance-none pr-8"
                >
                  {priceBands.map((band) => (
                    <option key={band.value} value={band.value}>
                      {band.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="filter-beds" className="field-label">
                  Bedrooms
                </label>
                <select
                  id="filter-beds"
                  value={filters.beds}
                  onChange={(event) => update({ beds: event.target.value })}
                  className="field appearance-none pr-8"
                >
                  <option value="any">Any</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                  <option value="6">6+</option>
                </select>
              </div>
              <div>
                <label htmlFor="filter-baths" className="field-label">
                  Bathrooms
                </label>
                <select
                  id="filter-baths"
                  value={filters.baths}
                  onChange={(event) => update({ baths: event.target.value })}
                  className="field appearance-none pr-8"
                >
                  <option value="any">Any</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-navy">
                <input
                  type="checkbox"
                  checked={filters.featuredOnly}
                  onChange={(event) => update({ featuredOnly: event.target.checked })}
                  className="h-4 w-4 rounded border-navy/25 text-navy accent-navy"
                />
                Featured properties only
              </label>
              {active && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/60 underline decoration-navy/20 underline-offset-4 transition-colors duration-300 hover:text-navy"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <section aria-label="Property results" className="bg-white py-10 md:py-14">
        <div className="container-shell">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <p className="text-sm text-muted" aria-live="polite">
              <span className="font-semibold text-navy">{results.length}</span>{' '}
              {results.length === 1 ? 'property' : 'properties'} available
            </p>
            {active && (
              <p className="text-[0.7rem] uppercase tracking-[0.14em] text-champagne-dark">
                Filtered selection
              </p>
            )}
          </div>

          {results.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {results.map((property, index) => (
                <Reveal key={property.id} delay={Math.min(index, 5) * 60}>
                  <PropertyCard property={property} eager={index < 3} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-xl border border-navy/10 bg-ivory px-6 py-14 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy/50">
                <Search className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-medium text-navy">No properties match that search</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Try widening the price range or removing a filter. Our advisors can also search
                privately for you.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-navy-800"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
