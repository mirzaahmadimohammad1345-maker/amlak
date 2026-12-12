import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { principles, stats } from '../../data/site';
import { Reveal } from '../ui/Reveal';
import { buttonClass } from '../../lib/ui';

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="bg-white py-20 md:py-28">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">چرا افق</p>
            <h2 id="why-heading" className="display-lg mt-4">
              چرا افق را انتخاب کنید
            </h2>
            <p className="body-copy mt-6 max-w-sm">
              تیمی کوچک و باتجربه که هر سال شمار محدودی ملک را نمایندگی می‌کند. باور داریم نمایندگی
              خوب، آرام، دقیق و کاملاً شخصی است.
            </p>
            <Link to="/contact" className={buttonClass('outlineDark', 'mt-8')}>
              گفت‌وگو با مشاور
              <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="lg:col-span-7">
            {principles.map((principle, index) => (
              <Reveal key={principle.index} delay={index * 70}>
                <div className="flex gap-6 border-t border-navy/10 py-7 last:border-b last:border-navy/10 md:gap-10">
                  <span className="text-[0.75rem] font-semibold text-champagne">
                    {principle.index}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-navy">{principle.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-[1.85] text-muted">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-16 grid grid-cols-2 gap-y-10 border-t border-navy/10 pt-10 md:mt-20 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="md:border-s md:border-navy/10 md:ps-8 md:first:border-s-0 md:first:ps-0">
              <p className="text-2xl font-semibold text-navy md:text-3xl">{stat.value}</p>
              <p className="mt-2 text-[0.78rem] leading-[1.7] text-muted">{stat.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
