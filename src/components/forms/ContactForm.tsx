import { useState } from 'react';
import { Check } from 'lucide-react';

const interests = ['Buying a home', 'Selling a property', 'Investment advisory', 'Valuation', 'Relocation'];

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
        <h2 className="mt-5 text-xl font-medium text-navy">Thank you{name ? `, ${name.split(' ')[0]}` : ''}</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Your message has reached our advisory team. We reply to every enquiry within one business
          day — usually much sooner.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 inline-flex items-center justify-center rounded-lg border border-navy/20 px-6 py-3 text-sm font-medium text-navy transition-colors duration-300 hover:border-navy"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="field"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="field-label">
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="field"
            placeholder="(555) 000-0000"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="field-label">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="contact-interest" className="field-label">
          I am interested in
        </label>
        <select id="contact-interest" name="interest" className="field appearance-none pr-9" defaultValue={interests[0]}>
          {interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="field-label">
          How can we help?
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          className="field resize-none"
          placeholder="Tell us about the home or investment you have in mind."
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-navy px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-navy-800"
      >
        Send Message
      </button>
      <p className="text-[0.7rem] leading-relaxed text-muted">
        By sending this message you agree to be contacted about your enquiry. We never share your
        details with third parties.
      </p>
    </form>
  );
}
