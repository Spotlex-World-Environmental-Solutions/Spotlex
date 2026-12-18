import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COMPANY } from '@/data/company';
import { getServiceBySlug } from '@/data/services';
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';

const SLUG = 'waste-management';

export const metadata: Metadata = {
  title: 'Waste Management & Collection in Jos, Plateau State',
  description:
    'Scheduled commercial, residential estate, and industrial waste collection and compliant disposal in Jos, tracked live inside app.spotlexworld.com.',
  keywords: [
    'waste management Jos',
    'commercial waste evacuation Plateau State',
    'industrial waste disposal Nigeria',
    'waste collection portal Rayfield Jos',
  ],
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    title: 'Licensed Waste Management & Portal Tracking | Spotlex World',
    description:
      'Reliable scheduled collection, industrial haulage, and real-time account management via app.spotlexworld.com.',
    url: `/services/${SLUG}`,
  },
};

export default function WasteManagementPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return (
    <ServicePageTemplate
      service={service}
      extraSection={
        <div className="info-panel" style={{ marginTop: 0, marginBottom: 28 }}>
          <h3>Live Client Waste Portal (app.spotlexworld.com)</h3>
          <ul className="checklist">
            <li>Log in with phone or email to view scheduled collection days and pickup history</li>
            <li>Request rapid off-cycle overflow evacuations from your dashboard</li>
            <li>Access transparent billing statements and corporate compliance records</li>
          </ul>
          <p style={{ marginTop: 12, marginBottom: 0 }}>
            <a
              href={COMPANY.subdomains.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Launch Waste Client Portal &rarr;
            </a>
          </p>
        </div>
      }
    />
  );
}