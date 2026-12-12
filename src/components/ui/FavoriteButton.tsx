import { Heart } from 'lucide-react';
import { useFavorites } from '../../lib/favorites';

interface FavoriteButtonProps {
  propertyId: string;
  propertyName: string;
  variant?: 'overlay' | 'plain';
  className?: string;
}

export function FavoriteButton({
  propertyId,
  propertyName,
  variant = 'overlay',
  className = '',
}: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(propertyId);

  const styles =
    variant === 'overlay'
      ? 'h-10 w-10 rounded-full bg-navy/35 text-white backdrop-blur-sm hover:bg-navy/55'
      : 'h-11 w-11 rounded-full border border-navy/15 bg-white text-navy hover:border-champagne hover:text-champagne';

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `حذف ${propertyName} از علاقه‌مندی‌ها` : `افزودن ${propertyName} به علاقه‌مندی‌ها`}
      title={active ? 'ذخیره شد' : 'ذخیره ملک'}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(propertyId);
      }}
      className={`inline-flex items-center justify-center transition-all duration-300 ease-soft ${styles} ${className}`}
    >
      <Heart
        className={`h-4 w-4 transition-transform duration-300 ${active ? 'scale-110' : ''}`}
        fill={active ? 'currentColor' : 'none'}
        strokeWidth={1.7}
        aria-hidden="true"
      />
    </button>
  );
}
