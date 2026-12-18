import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';

const SLUG = 'cleaning-services';

export const metadata: Metadata = {
  title: 'Cleaning Services in Jos & Plateau State (Commercial, Estate & Deep Clean)',
  description:
    'Supervised commercial janitorial, office, estate, hospital, and post-construction cleaning in Jos, Plateau State. Equipment and eco-safe chemicals provided.',
  keywords: [
    'cleaning services in Jos',
    'commercial janitorial Plateau State',
    'post construction cleaning Rayfield Jos',
    'office cleaning company Nigeria',
  ],
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    title: 'Spotless Commercial & Residential Cleaning in Jos | Spotlex World',
    description:
      'Supervised sanitation teams, commercial-grade machines, and scheduled hygiene contracts across Jos and Plateau State.',
    url: `/services/${SLUG}`,
  },
};

export default function CleaningServicesPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return (
    <ServicePageTemplate
      service={service}
      extraSection={
        <div className="info-panel" style={{ marginTop: 0, marginBottom: 28 }}>
          <h3>Facility Cleaning Protocols</h3>
          <ul className="checklist">
            <li>Color-coded microfiber segregation preventing restroom-to-desk cross-contamination</li>
            <li>Dedicated supervisor inspections and instant technician backup coverage</li>
            <li>Off-hours and weekend deep-cleaning windows available for banks and offices</li>
          </ul>
        </div>
      }
    />
  );
}