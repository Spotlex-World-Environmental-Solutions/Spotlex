import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';

const SLUG = 'workspace-event-rentals';

export const metadata: Metadata = {
  title: 'Co-working Space, Short-Service Offices & Event Halls in Rayfield, Jos',
  description:
    'Spotless co-working desks, short-service private offices, seminar suites, and event space rentals at 1 Dagwom Du Way, Fwavwei, Rayfield, Jos.',
  keywords: [
    'coworking space Rayfield Jos',
    'event space rental Jos Plateau State',
    'short service office Jos',
    'training room rental Rayfield Jos',
  ],
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    title: 'Co-Working, Serviced Offices & Event Spaces in Rayfield, Jos',
    description:
      'Flexible daily, weekly, and monthly offices, co-working desks, and training halls kept spotless by Spotlex.',
    url: `/services/${SLUG}`,
  },
};

export default function WorkspaceEventRentalsPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return (
    <ServicePageTemplate
      service={service}
      extraSection={
        <div className="info-panel" style={{ marginTop: 0, marginBottom: 28 }}>
          <h3>Available Space Configurations</h3>
          <ul className="checklist">
            <li>Flexible single co-working desks for remote professionals and consultants</li>
            <li>Short-service private team offices without multi-year commercial lease lock-in</li>
            <li>Configurable seminar, workshop, and corporate event suites in Rayfield</li>
          </ul>
        </div>
      }
    />
  );
}