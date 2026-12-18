'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { COMPANY } from '@/data/company';

export default function RouteErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Spotlex route error:', error);
  }, [error]);

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 680 }}>
        <div className="status-card">
          <span className="section-subtitle">Temporary Interruption</span>
          <h1>Something Interrupted Loading This Page</h1>
          <p>
            Please try reloading this view, or contact our Rayfield dispatch desk directly for
            immediate service support.
          </p>
          <div className="hero-cta-group" style={{ justifyContent: 'center' }}>
            <button type="button" className="btn btn-primary" onClick={() => reset()}>
              Try Again
            </button>
            <Link href="/" className="btn btn-outline-green">
              Return Home
            </Link>
            <a href={COMPANY.contact.primaryPhoneHref} className="btn btn-outline-green">
              Call {COMPANY.contact.localPhoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}