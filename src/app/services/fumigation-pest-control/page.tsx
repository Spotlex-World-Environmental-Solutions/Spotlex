import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';

const SLUG = 'fumigation-pest-control';

export const metadata: Metadata = {
  title: 'Fumigation and Pest Control in Jos & Plateau State',
  description:
    'Licensed residential, warehouse, and food-grade commercial fumigation in Jos. Safe, low-odor termite, rodent, and insect control with quarterly protection.',
  keywords: [
    'fumigation services in Jos',
    'pest control company Rayfield Jos',
    'termite treatment Plateau State',
    'warehouse fumigation Nigeria',
  ],
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    title: 'Licensed Fumigation & Pest Control in Jos | Spotlex World',
    description:
      'Protect homes, food warehouses, and offices with targeted, low-odor pest control and preventive barrier plans.',
    url: `/services/${SLUG}`,
  },
};

export default function FumigationPestControlPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return (
    <ServicePageTemplate
      service={service}
      extraSection={
        <div className="info-panel" style={{ marginTop: 0, marginBottom: 28 }}>
          <h3>Recommended Treatment Cadence by Facility</h3>
          <ul className="checklist">
            <li><strong>Food Plants, Kitchens &amp; Hotels:</strong> Quarterly food-safe monitoring &amp; barrier treatments</li>
            <li><strong>Warehouses &amp; Grain Stores:</strong> Scheduled rodent baiting and enclosed fumigation</li>
            <li><strong>Homes &amp; Estates:</strong> 4-to-6 month vector control + foundation anti-termite protection</li>
          </ul>
        </div>
      }
    />
  );
}