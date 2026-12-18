import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';
import { resolveMediaSlot } from '@/lib/media';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { MapPinIcon } from '@/components/shared/Icons';
import { SubpageHero } from '@/components/sections/SubpageHero';

export const metadata: Metadata = {
  title: 'Service Coverage Areas in Jos & Plateau State, Nigeria',
  description:
    'Dispatching from Rayfield, Jos across Bukuru, Jos North, Jos South, Dadin Kowa, Tudun Wada, and industrial zones throughout Plateau State and North-Central Nigeria.',
  alternates: { canonical: '/coverage' },
  openGraph: {
    title: 'Jos & Plateau State Service Coverage Areas | Spotlex World',
    description:
      'Priority same-day dispatch across Rayfield, Bukuru, Jos North, Jos South, and Greater Plateau State.',
    url: '/coverage',
  },
};

const COVERAGE_ZONES = [
  {
    zone: 'Rayfield, Fwavwei & Secretariat Axis',
    cadence: 'Priority Same-Day Dispatch',
    notes:
      'Home base along Dagwom Du Way; estates, diplomatic lodges, corporate offices & training suites.',
  },
  {
    zone: 'Bukuru, Zaramanganda & Industrial Layout',
    cadence: 'Scheduled Commercial & Industrial Routes',
    notes:
      'Food manufacturers, chemical warehouses, agro-processors, septic desludging & compliance audits.',
  },
  {
    zone: 'Jos North, Terminus & University Corridor',
    cadence: 'Daily & Weekly Sanitation Cycles',
    notes:
      'Educational campuses, clinics, retail plazas, pest prevention & institutional cleaning teams.',
  },
  {
    zone: 'Lamingo, Tudun Wada, Dadin Kowa & Greater Plateau',
    cadence: 'Scheduled Contract Deployment',
    notes:
      'Residential compounds, hotels, healthcare clinics, grounds maintenance & tree-planting drives.',
  },
];

export default function CoveragePage() {
  const wasteImg = resolveMediaSlot('service:waste-management');
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Service Coverage', path: '/coverage' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <SubpageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Service Coverage' }]}
        eyebrow="Jos & Plateau State Operations"
        title="Service Coverage Across Plateau State & North-Central Nigeria"
        description={`Coordinated from ${COMPANY.address.formatted}, our uniformed crews operate scheduled sanitation, waste, fumigation, and audit routes across every major zone.`}
        image={{ src: wasteImg.src, alt: wasteImg.alt }}
        primaryCta={{ label: 'Check Route Availability', href: '/contact#quote' }}
      />

      <section className="section">
        <div className="container">
          <div className="services-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            {COVERAGE_ZONES.map((item) => (
              <article key={item.zone} className="service-card">
                <div>
                  <div className="service-card-top">
                    <span className="service-icon-chip">
                      <MapPinIcon size={20} />
                    </span>
                    <span className="service-tag" style={{ marginBottom: 0 }}>
                      {item.cadence}
                    </span>
                  </div>
                  <h2>{item.zone}</h2>
                  <p>{item.notes}</p>
                </div>
                <div className="service-card-actions">
                  <Link href="/contact#quote" className="text-link">
                    Check Route Availability &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="info-panel" style={{ marginTop: 40 }}>
            <h3>Services Deployed Across Every Zone</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="btn btn-outline-green"
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}