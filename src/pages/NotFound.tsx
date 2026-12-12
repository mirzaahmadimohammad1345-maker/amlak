import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { buttonClass } from '../lib/ui';

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display-lg mt-4">This page has moved on</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you were looking for is no longer here. Return to the collection or speak with an
        advisor about what you had in mind.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className={buttonClass('primary')}>
          Back to home
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </Link>
        <Link to="/properties" className={buttonClass('outlineDark')}>
          Browse properties
        </Link>
      </div>
    </div>
  );
}
