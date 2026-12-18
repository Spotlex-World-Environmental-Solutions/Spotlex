'use client';

import Link from 'next/link';
import Script from 'next/script';
import { MessageSquareIcon } from '@/components/shared/Icons';

export function MidasConcierge() {
  const enabled = process.env.NEXT_PUBLIC_MIDAS_CONCIERGE_ENABLED === 'true';
  const gongKey =
    process.env.NEXT_PUBLIC_TOWN_CRIER_KEY ||
    'midas_pk_1f4f7cd426136665f5c292997fda16c294c247c3';

  if (enabled) {
    return (
      <>
        <div
          suppressHydrationWarning
          data-midas-concierge=""
          data-key={gongKey}
          data-kb-namespace="spotlex-public"
          data-accent="#146c3b"
          data-quote-endpoint="/api/quotes"
        />
        <Script
          src="https://midas.pyrexxai.com/api/public/concierge/widget.js"
          strategy="afterInteractive"
        />
      </>
    );
  }

  return (
    <Link
      href="/contact#quote"
      className="floating-help-pill"
      aria-label="Request quick quote or support"
    >
      <MessageSquareIcon size={17} />
      <span>Quick Quote</span>
    </Link>
  );
}