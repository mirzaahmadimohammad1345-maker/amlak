import { useState } from 'react';
import { Check } from 'lucide-react';

const interests = ['خرید خانه', 'فروش ملک', 'مشاوره سرمایه‌گذاری', 'ارزش‌گذاری', 'جابه‌جایی'];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const key = 'horizon:inquiries';
      const existing = JSON.parse(window.localStorage.getItem(key) ?? '[]');
      const list = Array.isArray(existing) ? existing : [];
      window.localStorage.setItem(
        key,
        JSON.stringify([
          ...list,
          {
            mode: 'contact-page',
            name: form.get('name'),
            email: form.get('email'),
            phone: form.get('phone'),
            interest: form.get('interest'),
            message: form.get('message'),
            createdAt: new Date().toISOString(),
          },
        ]),
      );
    } catch {
      /* storage unavailable */
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-navy/10 bg-ivory p-8 text-center md:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy">
          <Check className="h-6 w-6 text-champagne" strokeWidth={2} aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-xl font-medium text-navy">
          سپاسگزاریم{name ? `، ${name.trim().split(' ')[0]}` : ''}
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-[1.9] text-muted">
          پیام شما به تیم مشاوره رسید. به هر درخواست ظرف یک روز کاری پاسخ می‌دهیم — معمولاً بسیار
          زودتر.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 inline-flex items-center justify-center rounded-lg border border-navy/20 px-6 py-3 text-sm font-medium text-navy transition-colors duration-300 hover:border-navy"
        >
          ارسال پیام دیگر
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            نام و نام خانوادگی
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="field"
            placeholder="نام شما"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="field-label">
            تلفن
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            className="field text-left placeholder:text-left"
            placeholder="555 000 0000"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="field-label">
          ایمیل
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          dir="ltr"
          autoComplete="email"
          className="field text-left placeholder:text-left"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="contact-interest" className="field-label">
          به چه چیزی علاقه‌مندم
        </label>
        <select id="contact-interest" name="interest" className="field appearance-none pe-9" defaultValue={interests[0]}>
          {interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="field-label">
          چگونه می‌توانیم کمک کنیم؟
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          className="field resize-none"
          placeholder="از خانه یا سرمایه‌گذاری‌ای که در ذهن دارید بگویید."
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-navy px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-navy-800"
      >
        ارسال پیام
      </button>
      <p className="text-[0.72rem] leading-[1.9] text-muted">
        با ارسال این پیام، با تماس درباره درخواست‌تان موافقت می‌کنید. اطلاعات شما را هرگز با
        اشخاص ثالث در میان نمی‌گذاریم.
      </p>
    </form>
  );
}
