import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpLeft } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { CtaSection } from '../components/home/CtaSection';
import { Reveal } from '../components/ui/Reveal';
import { services } from '../data/site';
import { buttonClass } from '../lib/ui';

const steps = [
  {
    index: '۰۱',
    title: 'گفت‌وگو',
    text: 'با یک گفت‌وگوی خصوصی آغاز می‌کنیم؛ درباره آنچه به دنبالش هستید — یا آنچه آماده واگذاری‌اش هستید.',
  },
  {
    index: '۰۲',
    title: 'جست‌وجو یا استراتژی',
    text: 'فهرستی منتخب، یا استراتژی جایگاه‌یابی و قیمت‌گذاری بر پایه املاک مشابه تأییدشده.',
  },
  {
    index: '۰۳',
    title: 'بازدیدهای خصوصی',
    text: 'بازدیدها بر اساس برنامه شما ترتیب داده می‌شود، با ملکی آماده و جزئیاتی که از پیش در دسترس است.',
  },
  {
    index: '۰۴',
    title: 'مذاکره و امضا',
    text: 'مذاکره‌ای آرام و باتجربه، از بازرسی و تأمین مالی تا امضای قرارداد.',
  },
];

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="خدمات"
        title="مشاوره در تمام طول عمر یک ملک"
        description="فروش، سرمایه‌گذاری، بازاریابی و ارزش‌گذاری — از سوی یک تیم باتجربه، از نخستین گفت‌وگو تا آخرین امضا."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className={buttonClass('light', 'px-5 py-3')}>
            ترتیب مشاوره
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 rounded-lg border border-white/35 px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:border-white hover:bg-white/10"
          >
            مشاهده املاک
          </Link>
        </div>
      </PageHeader>

      <section aria-label="خدمات ما" className="bg-white py-16 md:py-20">
        <div className="container-shell">
          {services.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <Reveal key={service.id}>
                <article
                  id={service.id}
                  className="grid scroll-mt-32 items-center gap-8 border-t border-navy/10 py-12 md:grid-cols-12 md:gap-12 md:py-14"
                >
                  <div
                    className={`overflow-hidden rounded-xl md:col-span-5 ${
                      reversed ? 'md:order-2' : ''
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={`${service.title} — عکاسی معماری`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-soft hover:scale-[1.03]"
                    />
                  </div>
                  <div className={`md:col-span-6 ${reversed ? 'md:order-1' : 'md:col-start-7'}`}>
                    <p className="eyebrow">خدمت {service.index}</p>
                    <h2 className="display-md mt-3">{service.title}</h2>
                    <p className="mt-3 text-sm font-medium leading-[1.8] text-navy/70">
                      {service.description}
                    </p>
                    <p className="body-copy mt-4">{service.detail}</p>
                    <Link
                      to="/contact"
                      className="link-underline mt-6 inline-flex text-[0.78rem] font-semibold text-navy/70 hover:text-navy"
                    >
                      درباره این خدمت پرس‌وجو کنید
                      <ArrowUpLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="process-heading" className="bg-ivory py-20 md:py-24">
        <div className="container-shell">
          <Reveal className="max-w-xl">
            <p className="eyebrow">فرایند</p>
            <h2 id="process-heading" className="display-lg mt-4">
              یک همکاری چگونه پیش می‌رود
            </h2>
            <p className="body-copy mt-5">
              چهار مرحله، یک نقطه تماس. همیشه می‌دانید پرونده شما دست چه کسی است و قدم بعدی چیست.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => (
              <Reveal key={step.index} delay={index * 70}>
                <div className="h-full border-t border-navy/15 pt-6">
                  <span className="text-[0.75rem] font-semibold text-champagne">{step.index}</span>
                  <h3 className="mt-3 text-lg font-medium text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-[1.85] text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
