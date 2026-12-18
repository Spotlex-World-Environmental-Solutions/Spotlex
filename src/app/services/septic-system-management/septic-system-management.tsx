import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';

const SLUG = 'septic-system-management';

export const metadata: Metadata = {
  title: 'Septic Tank Evacuation & Soak-Away Management in Jos',
  description:
    'Fast, sealed vacuum septic tank emptying, soak-away desludging, and grease-trap evacuation across Rayfield, Bukuru, and Jos, Plateau State.',
  keywords: [
    'septic tank evacuation Jos',
    'soak away emptying Plateau State',
    'sewage truck Rayfield Bukuru',
    'grease trap cleaning Jos',
  ],
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    title: 'Hygienic Septic Evacuation & Soak-Away Servicing | Spotlex World',
    description:
      'Sealed vacuum evacuation, manhole sanitization, and approved wastewater disposal across Jos and Plateau State.',
    url: `/services/${SLUG}`,
  },
};

export default function SepticSystemManagementPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return (
    <ServicePageTemplate
      service={service}
      extraSection={
        <div className="info-panel" style={{ marginTop: 0, marginBottom: 28 }}>
          <h3>Warning Signs Requiring Immediate Evacuation</h3>
          <ul className="checklist">
            <li>Slow-draining ground-floor toilets, gurgling pipes, or foul manhole odors</li>
            <li>Standing dampness or lush dark-green grass patches over your soak-away field</li>
            <li>More than 12 months since last commercial, hotel, or hostel desludging cycle</li>
          </ul>
        </div>
      }
    />
  );
}