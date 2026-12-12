import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';

export type InquiryMode = 'viewing' | 'contact';

interface InquiryModalProps {
  open: boolean;
  mode: InquiryMode;
  propertyName?: string;
  onClose: () => void;
}

const modeCopy: Record<InquiryMode, { title: string; intro: string; submit: string }> = {
  viewing: {
    title: 'Schedule a Viewing',
    intro: 'Private viewings are arranged within 24 hours, seven days a week.',
    submit: 'Request Viewing',
  },
  contact: {
    title: 'Contact an Advisor',
    intro: 'Tell us what you are looking for and an advisor will respond the same day.',
    submit: 'Send Enquiry',
  },
};

export function InquiryModal({ open, mode, propertyName, onClose }: InquiryModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);
  const copy = modeCopy[mode];

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  if (!open) return null;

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
            mode,
            property: propertyName ?? null,
            name: form.get('name'),
            email: form.get('email'),
            phone: form.get('phone'),
            date: form.get('date'),
            message: form.get('message'),
            createdAt: new Date().toISOString(),
          },
        ]),
      );
    } catch {
      /* storage unavailable — the confirmation still stands */
    }
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-navy-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="animate-fade-up max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 shadow-lift sm:rounded-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{propertyName ? 'Horizon Properties' : 'Enquiry'}</p>
            <h2 id="inquiry-title" className="display-md mt-3">
              {copy.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-navy/10 text-navy/60 transition-colors duration-300 hover:border-navy/30 hover:text-navy"
          >
            <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        {propertyName && (
          <p className="mt-4 border-l-2 border-champagne pl-3 text-sm font-medium text-navy">
            {propertyName}
          </p>
        )}

        {submitted ? (
          <div className="mt-8 rounded-xl bg-ivory p-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy">
              <Check className="h-5 w-5 text-champagne" strokeWidth={2} aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-medium text-navy">Thank you</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Your request has been received. An advisor will contact you shortly to confirm the
              details.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-navy px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-navy-800"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <p className="text-sm leading-relaxed text-muted">{copy.intro}</p>
            <div>
              <label htmlFor="inquiry-name" className="field-label">
                Full name
              </label>
              <input
                ref={firstFieldRef}
                id="inquiry-name"
                name="name"
                required
                autoComplete="name"
                className="field"
                placeholder="Your name"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inquiry-email" className="field-label">
                  Email
                </label>
                <input
                  id="inquiry-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="field"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="inquiry-phone" className="field-label">
                  Phone
                </label>
                <input
                  id="inquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="field"
                  placeholder="(555) 000-0000"
                />
              </div>
            </div>
            {mode === 'viewing' && (
              <div>
                <label htmlFor="inquiry-date" className="field-label">
                  Preferred date
                </label>
                <input id="inquiry-date" name="date" type="date" className="field" />
              </div>
            )}
            <div>
              <label htmlFor="inquiry-message" className="field-label">
                Message
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={3}
                className="field resize-none"
                placeholder="Anything we should know?"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-navy px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-navy-800"
            >
              {copy.submit}
            </button>
            <p className="text-center text-[0.7rem] leading-relaxed text-muted">
              By submitting you agree to be contacted about this enquiry. We never share your
              details.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
