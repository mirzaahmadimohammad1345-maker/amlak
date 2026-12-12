import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { TeamSection } from '../components/home/TeamSection';
import { CtaSection } from '../components/home/CtaSection';
import { Reveal } from '../components/ui/Reveal';
import { principles, stats } from '../data/site';
import { buttonClass } from '../lib/ui';

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="درباره ما"
        title="کسب‌وکاری بر پایه معماری و اعتماد"
        description="املاک افق مجموعه‌ای سنجیده از خانه‌ها و سرمایه‌گذاری‌ها را نمایندگی می‌کند. ما تیمی کوچک و باتجربه هستیم — و می‌خواهیم همین‌طور بمانیم."
      />

      <section aria-labelledby="story-heading" className="bg-white py-20 md:py-28">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-xl">
                <img
                  src="/images/about-main.jpg"
                  alt="اقامتگاهی مدرن و دوطبقه با بالکن‌های شیشه‌ای و باغ‌های طراحی‌شده"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -end-4 hidden w-[46%] overflow-hidden rounded-xl border-4 border-white shadow-card sm:block lg:-end-8">
                <img
                  src="/images/interior-living.jpg"
                  alt="فضای نشیمن با کف بلوط و شیشه از کف تا سقف"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <p className="eyebrow">داستان ما</p>
            <h2 id="story-heading" className="display-lg mt-4">
              هجده سال نمایندگی سنجیده
            </h2>
            <p className="body-copy mt-6">
              املاک افق در آستین و با یک باور ساده آغاز شد: خانه‌های شاخص از نظر معماری، شایسته
              نمایندگی‌ای هستند که به همان اندازه طراحی‌شان سنجیده باشد. هجده سال بعد، در تگزاس،
              کالیفرنیا، آریزونا، فلوریدا و نوادا کار می‌کنیم و آن باور تغییر نکرده است.
            </p>
            <p className="body-copy mt-4">
              هر سال شمار محدودی ملک را می‌پذیریم. یعنی هر مشتری مستقیماً با یکی از شرکای مؤسسه کار
              می‌کند، هر بازدید درست آماده می‌شود و هر مذاکره بی‌سروصدا و به نفع شما انجام می‌گیرد.
            </p>
            <Link to="/properties" className={buttonClass('primary', 'mt-8')}>
              کاوش مجموعه
              <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-label="کسب‌وکار در یک نگاه" className="bg-navy py-14 md:py-16">
        <div className="container-shell grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="md:border-s md:border-white/10 md:ps-8 md:first:border-s-0 md:first:ps-0"
            >
              <p className="text-2xl font-semibold text-white md:text-3xl">{stat.value}</p>
              <p className="mt-2 text-[0.78rem] leading-[1.7] text-white/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="values-heading" className="bg-ivory py-20 md:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">اصول ما</p>
            <h2 id="values-heading" className="display-lg mt-4">
              چگونه کار می‌کنیم
            </h2>
            <p className="body-copy mt-6 max-w-sm">
              چهار تعهد شکل‌دهنده هر همکاری است، از نخستین ارزش‌گذاری تا آخرین امضا.
            </p>
          </Reveal>
          <div className="lg:col-span-8">
            {principles.map((principle, index) => (
              <Reveal key={principle.index} delay={index * 70}>
                <div className="flex gap-6 border-t border-navy/10 py-7 last:border-b last:border-navy/10 md:gap-10">
                  <span className="text-[0.75rem] font-semibold text-champagne">
                    {principle.index}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-navy">{principle.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-[1.85] text-muted">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <CtaSection />
    </>
  );
}
