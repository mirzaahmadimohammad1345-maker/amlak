import { useState } from 'react';
import { ArrowLeft, ArrowUpLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../ui/Reveal';
import { toFaDigits } from '../../lib/format';
import { buttonClass } from '../../lib/ui';

const frames = [
  {
    main: '/images/about-main.jpg',
    side: '/images/about-detail.jpg',
    mainAlt: 'اقامتگاهی مدرن و دوطبقه با بالکن‌های شیشه‌ای و باغ‌های طراحی‌شده',
    sideAlt: 'جزئیاتی از اقامتگاه — شیشه، سنگ و گیاه',
  },
  {
    main: '/images/interior-living.jpg',
    side: '/images/gallery-living-1.jpg',
    mainAlt: 'نشیمنی روشن که به تراس باز می‌شود',
    sideAlt: 'جزئیات نشیمن با بلوط گرم و سنگ',
  },
  {
    main: '/images/gallery-living-3.jpg',
    side: '/images/gallery-hall.jpg',
    mainAlt: 'فضای نشیمن باز با شیشه از کف تا سقف در غروب',
    sideAlt: 'سرسرایی مجسمه‌وار با کف سنگی',
  },
];

export function AboutSection() {
  const [frame, setFrame] = useState(0);
  const active = frames[frame];
  const counter = (value: number) => toFaDigits(String(value).padStart(2, '0'));

  return (
    <section aria-labelledby="about-heading" className="bg-white py-20 md:py-28">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">درباره ما</p>
          <h2 id="about-heading" className="display-lg mt-4">
            ما چه کسی هستیم
          </h2>
          <p className="body-copy mt-6 max-w-md">
            در املاک افق، افراد را با خانه‌های استثنایی و سرمایه‌گذاری‌های هوشمند پیوند می‌دهیم.
            صداقت، شفافیت و رضایت مشتری در قلب همه کارهای ماست.
          </p>
          <p className="body-copy mt-4 max-w-md">
            مشاوران ما هم‌زمان با شمار محدودی مشتری کار می‌کنند تا هر جست‌وجو، ارزش‌گذاری و مذاکره
            توجهی را که شایسته آن است دریافت کند.
          </p>
          <Link to="/about" className={buttonClass('primary', 'mt-8')}>
            بیشتر بدانید
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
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
              aria-label="نمایش تصویر بعدی"
              className="group/arrow absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-menu transition-all duration-500 ease-soft hover:scale-105 hover:bg-navy hover:text-white md:h-14 md:w-14"
              style={{ right: 'calc(74% - 0.5rem)' }}
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-500 ease-soft group-hover/arrow:-translate-x-0.5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-[0.75rem] text-muted">
              {counter(frame + 1)} / {counter(frames.length)} — کار استودیو
            </p>
            <Link
              to="/about"
              className="link-underline text-[0.75rem] font-semibold text-navy/70 hover:text-navy"
            >
              رویکرد ما
              <ArrowUpLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
