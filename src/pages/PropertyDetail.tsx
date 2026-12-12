import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  ChevronLeft,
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
import { faNumber, toFaDigits } from '../lib/format';
import {
  formatArea,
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
        <p className="eyebrow">یافت نشد</p>
        <h1 className="display-lg mt-4">این ملک دیگر در فهرست نیست</h1>
        <p className="mt-4 max-w-md text-sm leading-[1.9] text-muted">
          اقامتگاهی که به دنبال آن هستید ممکن است فروخته یا از فهرست خارج شده باشد. مجموعه کنونی را
          ببینید یا با یک مشاور گفت‌وگو کنید.
        </p>
        <Link to="/properties" className={buttonClass('primary', 'mt-8')}>
          مشاهده همه املاک
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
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
    { icon: BedDouble, label: 'خواب', value: faNumber(property.beds) },
    { icon: Bath, label: 'حمام', value: faNumber(property.baths) },
    { icon: Maximize, label: 'زیربنا', value: formatArea(property.area) },
    {
      icon: Trees,
      label: 'زمین',
      value: property.lot > 0 ? `${faNumber(property.lot, { maximumFractionDigits: 2 })} ایکر` : 'تمام‌طبقه',
    },
    { icon: Ruler, label: 'سال ساخت', value: toFaDigits(property.year) },
  ];

  return (
    <div className="bg-white pb-24 lg:pb-0">
      <div className="container-shell pt-6 md:pt-8">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-2 text-[0.75rem] text-muted">
          <Link to="/" className="transition-colors hover:text-navy">
            خانه
          </Link>
          <ChevronLeft className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
          <Link to="/properties" className="transition-colors hover:text-navy">
            املاک
          </Link>
          <ChevronLeft className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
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
          <div className="md:text-end">
            <p className="text-[0.75rem] text-muted">قیمت راهنما</p>
            <p className="mt-1 text-2xl font-semibold text-navy md:text-3xl">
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
                  <dt className="flex items-center gap-2 text-[0.72rem] text-muted">
                    <fact.icon className="h-4 w-4 text-navy/40" strokeWidth={1.5} aria-hidden="true" />
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-navy">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <section aria-labelledby="overview-heading" className="mt-10">
              <h2 id="overview-heading" className="display-md">
                مرور کلی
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
                ویژگی‌های کلیدی
              </h2>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm leading-[1.7] text-navy/80">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-champagne-dark" strokeWidth={2} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="amenities-heading" className="mt-12">
              <h2 id="amenities-heading" className="display-md">
                امکانات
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
                موقعیت
              </h2>
              <p className="body-copy mt-4 max-w-2xl">
                {property.city} ترکیبی کم‌نظیر از خلوت و دسترسی است — فاصله‌ای کوتاه تا مرکز شهر و
                پیاده‌روی تا آب، مسیرهای طبیعت یا روستا، بسته به نشانی. تیم مشاوره ما می‌تواند همراه
                با بازدید شما، تور خصوصی محله را هم ترتیب دهد.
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
                <p className="mt-3 text-2xl font-semibold text-navy">{formatPrice(property.price)}</p>
                <p className="mt-1 text-xs leading-[1.8] text-muted">
                  {faNumber(property.beds)} خواب · {faNumber(property.baths)} حمام ·{' '}
                  {formatArea(property.area)}
                </p>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => setModal('viewing')}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-navy-800"
                  >
                    <CalendarDays className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    تعیین زمان بازدید
                  </button>
                  <button
                    type="button"
                    onClick={() => setModal('contact')}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-navy/20 px-5 py-3.5 text-sm font-medium text-navy transition-colors duration-300 hover:border-navy hover:bg-ivory"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    تماس با مشاور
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
                    {saved ? 'در علاقه‌مندی‌ها ذخیره شد' : 'ذخیره این ملک'}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-navy/10 bg-white p-6">
                <div className="flex items-center gap-4">
                  <img
                    src={agent.image}
                    alt={`پرتره ${agent.name}`}
                    className="h-14 w-14 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-sm font-medium text-navy">{agent.name}</p>
                    <p className="mt-0.5 text-[0.72rem] text-champagne-dark">{agent.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-[1.9] text-muted">{agent.bio}</p>
                <div className="mt-5 space-y-2.5 border-t border-navy/10 pt-4 text-sm">
                  <a
                    href={agent.phoneHref}
                    className="flex items-center gap-3 text-navy/75 transition-colors duration-300 hover:text-navy"
                  >
                    <Phone className="h-4 w-4 text-champagne-dark" strokeWidth={1.6} aria-hidden="true" />
                    <span dir="ltr">{agent.phone}</span>
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center gap-3 break-all text-navy/75 transition-colors duration-300 hover:text-navy"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-champagne-dark" strokeWidth={1.6} aria-hidden="true" />
                    <span dir="ltr">{agent.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <section aria-labelledby="similar-heading" className="mt-20 border-t border-navy/10 pt-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">شاید این‌ها را هم بپسندید</p>
              <h2 id="similar-heading" className="display-md mt-3">
                املاک مشابه
              </h2>
            </div>
            <Link
              to="/properties"
              className="link-underline hidden text-[0.78rem] font-semibold text-navy/70 hover:text-navy sm:inline-flex"
            >
              مشاهده همه
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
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
            className="inline-flex items-center gap-2 text-[0.78rem] font-semibold text-navy/60 transition-colors duration-300 hover:text-navy"
          >
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            بازگشت به مجموعه
          </Link>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 px-5 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[0.68rem] text-muted">قیمت راهنما</p>
            <p className="text-base font-semibold text-navy">{formatPrice(property.price)}</p>
          </div>
          <button
            type="button"
            onClick={() => setModal('viewing')}
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-medium text-white"
          >
            <CalendarDays className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            تعیین بازدید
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
