import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES } from '@/data/services';
import { resolveMediaSlot } from '@/lib/media';
import { ServiceIcon } from '@/components/shared/Icons';
import { SubpageHero } from '@/components/sections/SubpageHero';

export const metadata: Metadata = {
  title: 'All 9 Environmental & Facility Services in Jos, Nigeria',
  description:
    'Explore Spotlex World’s 9 service lines: commercial cleaning, waste management, fumigation, gardening, septic evacuation, environmental consultancy, training, workspaces, and eco-products.',
  alternates: { canonical: '/services' },
};

export default function ServicesDirectoryPage() {
  const heroServiceImg = resolveMediaSlot('service:cleaning-services');

  return (
    <>
      <SubpageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        eyebrow="9 Integrated Service Lines"
        title="Environmental & Facility Services Built for Compliance"
        description="Comprehensive sanitation, waste compliance, pest control, infrastructure maintenance, training, and workspace solutions across Jos, Plateau State, and Nigeria."
        image={{ src: heroServiceImg.src, alt: heroServiceImg.alt }}
        primaryCta={{ label: 'Get a 24-Hour Quote', href: '/contact#quote' }}
        secondaryCta={{ label: 'View Coverage Areas', href: '/coverage' }}
      />

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {SERVICES.map((service, idx) => (
              <article key={service.slug} className="service-card">
                <div>
                  <div className="service-card-top">
                    <span className="service-icon-chip">
                      <ServiceIcon slug={service.slug} size={20} />
                    </span>
                    <span className="service-index tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="service-tag">{service.tag}</span>
                  <h2>{service.name}</h2>
                  <p>{service.cardDescription}</p>
                </div>
                <div className="service-card-actions">
                  <Link href={`/services/${service.slug}`} className="text-link">
                    View Scope &amp; FAQs &rarr;
                  </Link>
                  <Link href={`/contact?service=${service.slug}#quote`} className="text-link">
                    Get Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}