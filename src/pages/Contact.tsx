import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { ContactForm } from '../components/forms/ContactForm';
import { Reveal } from '../components/ui/Reveal';
import { site } from '../data/site';

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="تماس"
        title="درباره قدم بعدی شما صحبت کنیم"
        description="چه به‌صورت خصوصی در حال جست‌وجو باشید، چه به فروش فکر کنید یا یک سرمایه‌گذاری را بسنجید، یک گفت‌وگوی کوتاه بهترین نقطه شروع است."
      />

      <section aria-label="اطلاعات تماس و فرم" className="bg-white py-16 md:py-24">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="display-md">برای ما پیام بفرستید</h2>
            <p className="body-copy mt-3 max-w-lg">
              کمی از آنچه به دنبالش هستید بگویید. مشاور ظرف یک روز کاری پاسخ می‌دهد.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="rounded-xl bg-ivory p-6 md:p-8">
              <h2 className="text-lg font-medium text-navy">استودیو</h2>
              <ul className="mt-6 space-y-6 text-sm">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">دفتر</p>
                    <p className="mt-1 whitespace-pre-line leading-[1.9] text-muted">{site.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">تلفن</p>
                    <a href={site.phoneHref} className="mt-1 block text-muted transition-colors hover:text-navy">
                      <span dir="ltr">{site.phone}</span>
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">ایمیل</p>
                    <a
                      href={`mailto:${site.email}`}
                      dir="ltr"
                      className="mt-1 block break-all text-muted transition-colors hover:text-navy"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">ساعات کاری</p>
                    <p className="mt-1 text-muted">{site.hours}</p>
                    <p className="mt-1 text-muted">بازدیدهای خصوصی با وقت قبلی، هفت روز هفته.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-navy/10 p-6 md:p-8">
              <h2 className="text-lg font-medium text-navy">مشاوره خصوصی</h2>
              <p className="body-copy mt-3">
                ترجیح می‌دهید مستقیم با یکی از شرکای مؤسسه صحبت کنید؟ با استودیو تماس بگیرید و
                دانیل مورگان یا اولیویا کارتر را بخواهید — زمانی را که مناسب شماست هماهنگ می‌کنیم.
              </p>
              <a
                href={site.phoneHref}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-navy/20 px-5 py-3 text-sm font-medium text-navy transition-colors duration-300 hover:border-navy hover:bg-ivory"
              >
                <Phone className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                <span dir="ltr">{site.phone}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
