import Link from 'next/link';
import { COMPANY } from '@/data/company';

export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 680 }}>
        <div className="status-card">
          <span className="section-subtitle">404 &bull; Page Not Found</span>
          <h1>We Could Not Find That Page</h1>
          <p>
            The page you requested may have moved during our site upgrade. Explore our 9
            environmental service lines or request a 24-hour site assessment below.
          </p>
          <div className="hero-cta-group" style={{ justifyContent: 'center' }}>
            <Link href="/" className="btn btn-primary">
              Back to Homepage
            </Link>
            <Link href="/services" className="btn btn-outline-green">
              Browse All 9 Services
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