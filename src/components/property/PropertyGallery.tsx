import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { faNumber } from '../../lib/format';

interface PropertyGalleryProps {
  images: string[];
  name: string;
  location: string;
}

export function PropertyGallery({ images, name, location }: PropertyGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isOpen = lightboxIndex !== null;

  const close = useCallback(() => setLightboxIndex(null), []);
  const step = useCallback(
    (direction: number) => {
      setLightboxIndex((current) => {
        if (current === null) return current;
        return (current + direction + images.length) % images.length;
      });
    },
    [images.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') step(1);
      if (event.key === 'ArrowRight') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close, step]);

  const thumbs = images.slice(1, 3);

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          aria-label={`نمایش تصویر ۱ از ${faNumber(images.length)} در تمام صفحه`}
          className="group relative aspect-[16/11] overflow-hidden rounded-xl bg-surface md:col-span-2"
        >
          <img
            src={images[0]}
            alt={`${name}، ${location} — نمای بیرونی`}
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-full bg-navy/55 px-3 py-1.5 text-[0.7rem] font-medium text-white backdrop-blur-sm">
            <Expand className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            {faNumber(images.length)} تصویر
          </span>
        </button>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
          {thumbs.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setLightboxIndex(index + 1)}
              aria-label={`نمایش تصویر ${faNumber(index + 2)} از ${faNumber(images.length)} در تمام صفحه`}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-surface md:aspect-auto md:h-full"
            >
              <img
                src={image}
                alt={`${name} — فضای داخلی ${faNumber(index + 1)}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.05]"
              />
              {index === thumbs.length - 1 && images.length > 3 && (
                <span className="absolute inset-0 flex items-center justify-center bg-navy-950/45 text-sm font-medium text-white transition-colors duration-300 group-hover:bg-navy-950/30">
                  +{faNumber(images.length - 3)} تصویر دیگر
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {isOpen && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-navy-950/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`گالری تصاویر ${name}`}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <p className="text-xs text-white/60">
              {faNumber(lightboxIndex + 1)} / {faNumber(images.length)} — {name}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="بستن گالری"
              autoFocus
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-champagne hover:text-champagne"
            >
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-16">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="تصویر قبلی"
              className="absolute start-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-navy md:start-6"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </button>
            <img
              key={images[lightboxIndex]}
              src={images[lightboxIndex]}
              alt={`${name} — تصویر ${faNumber(lightboxIndex + 1)}`}
              className="max-h-[calc(100svh-10rem)] max-w-full animate-fade-in rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="تصویر بعدی"
              className="absolute end-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-navy md:end-6"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-5 md:justify-center md:px-8">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`نمایش تصویر ${faNumber(index + 1)}`}
                aria-current={index === lightboxIndex}
                className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all duration-300 ${
                  index === lightboxIndex
                    ? 'border-champagne opacity-100'
                    : 'border-transparent opacity-50 hover:opacity-90'
                }`}
              >
                <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
