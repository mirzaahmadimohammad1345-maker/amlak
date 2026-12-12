import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { buttonClass } from '../lib/ui';

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">۴۰۴</p>
      <h1 className="display-lg mt-4">این صفحه جای خود را ترک کرده است</h1>
      <p className="mt-4 max-w-md text-sm leading-[1.9] text-muted">
        صفحه‌ای که به دنبالش بودید دیگر اینجا نیست. به مجموعه بازگردید یا درباره آنچه در ذهن دارید با
        یک مشاور گفت‌وگو کنید.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className={buttonClass('primary')}>
          بازگشت به خانه
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </Link>
        <Link to="/properties" className={buttonClass('outlineDark')}>
          مشاهده املاک
        </Link>
      </div>
    </div>
  );
}
