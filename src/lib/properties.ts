import { properties, type Property, type PropertyType } from '../data/properties';
import { faNumber } from './format';

export const formatPrice = (value: number): string => {
  if (value >= 1_000_000) {
    return `${faNumber(value / 1_000_000, { maximumFractionDigits: 2 })} میلیون دلار`;
  }
  return `${faNumber(value)} دلار`;
};

export const formatPriceShort = (value: number): string => {
  if (value >= 1_000_000) {
    return `${faNumber(value / 1_000_000, { maximumFractionDigits: 2 })} میلیون`;
  }
  return `${faNumber(Math.round(value / 1000))} هزار`;
};

export const formatArea = (value: number): string => `${faNumber(value)} فوت مربع`;

export const fullLocation = (property: Property): string =>
  `${property.city}، ${property.region}، ${property.country}`;

export const locations = Array.from(
  new Set(properties.map((p) => `${p.city}، ${p.region}`)),
).sort((a, b) => a.localeCompare(b, 'fa'));

export const propertyTypes: PropertyType[] = [
  'ویلا',
  'عمارت',
  'مسکونی',
  'پنتهاوس',
  'اقامتگاه',
  'خانه',
];

export const priceBands = [
  { value: 'any', label: 'هر قیمتی', min: 0, max: Infinity },
  { value: 'under-2', label: 'کمتر از ۲ میلیون', min: 0, max: 2_000_000 },
  { value: '2-4', label: '۲ تا ۴ میلیون', min: 2_000_000, max: 4_000_000 },
  { value: '4-6', label: '۴ تا ۶ میلیون', min: 4_000_000, max: 6_000_000 },
  { value: '6-plus', label: 'بیش از ۶ میلیون', min: 6_000_000, max: Infinity },
];

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'area-desc' | 'newest';

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'منتخب‌ها ابتدا' },
  { value: 'price-asc', label: 'قیمت: کم به زیاد' },
  { value: 'price-desc', label: 'قیمت: زیاد به کم' },
  { value: 'area-desc', label: 'بزرگ‌ترین ابتدا' },
  { value: 'newest', label: 'جدیدترین ساخت' },
];

export interface PropertyFilters {
  query: string;
  location: string;
  type: string;
  price: string;
  beds: string;
  baths: string;
  featuredOnly: boolean;
  sort: SortKey;
}

export const defaultFilters: PropertyFilters = {
  query: '',
  location: 'all',
  type: 'all',
  price: 'any',
  beds: 'any',
  baths: 'any',
  featuredOnly: false,
  sort: 'featured',
};

export const hasActiveFilters = (filters: PropertyFilters): boolean =>
  filters.query.trim() !== '' ||
  filters.location !== 'all' ||
  filters.type !== 'all' ||
  filters.price !== 'any' ||
  filters.beds !== 'any' ||
  filters.baths !== 'any' ||
  filters.featuredOnly;

export function filterProperties(filters: PropertyFilters): Property[] {
  const query = filters.query.trim().toLowerCase();
  const band = priceBands.find((b) => b.value === filters.price) ?? priceBands[0];
  const minBeds = filters.beds === 'any' ? 0 : Number(filters.beds);
  const minBaths = filters.baths === 'any' ? 0 : Number(filters.baths);

  const result = properties.filter((property) => {
    if (filters.featuredOnly && !property.featured) return false;
    if (filters.location !== 'all' && `${property.city}، ${property.region}` !== filters.location) {
      return false;
    }
    if (filters.type !== 'all' && property.type !== filters.type) return false;
    if (property.price < band.min || property.price >= band.max) return false;
    if (property.beds < minBeds) return false;
    if (property.baths < minBaths) return false;
    if (query) {
      const haystack = [
        property.name,
        property.city,
        property.region,
        property.country,
        property.type,
        property.summary,
        ...property.features,
        ...property.amenities,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const sorted = [...result];
  switch (filters.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'area-desc':
      sorted.sort((a, b) => b.area - a.area);
      break;
    case 'newest':
      sorted.sort((a, b) => b.year - a.year);
      break;
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
  return sorted;
}

export const similarProperties = (property: Property, limit = 3): Property[] =>
  properties
    .filter((p) => p.id !== property.id)
    .sort((a, b) => {
      const score = (candidate: Property) =>
        (candidate.city === property.city ? 2 : 0) +
        (candidate.type === property.type ? 1 : 0) +
        (Math.abs(candidate.price - property.price) < 1_500_000 ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, limit);
