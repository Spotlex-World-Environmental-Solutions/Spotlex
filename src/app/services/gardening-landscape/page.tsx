import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';

const SLUG = 'gardening-landscaping';

export const metadata: Metadata = {
  title: 'Gardening & Commercial Landscaping Services in Jos',
  description:
    'Grounds upkeep, corporate lawn architecture, ornamental hedge care, and sustainable tree planting across Jos and Plateau State by Spotlex World.',
  keywords: [
    'gardening services Jos',
    'landscaping company Plateau State',
    'corporate lawn maintenance Rayfield Jos',
    'tree planting Jos Nigeria',
  ],
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    title: 'Commercial Landscaping & Grounds Upkeep in Jos | Spotlex World',
    description:
      'Scheduled lawn maintenance, estate greenery, and native tree planting with 100% green-waste clearing.',
    url: `/services/${SLUG}`,
  },
};

export default function GardeningLandscapingPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return (
    <ServicePageTemplate
      service={service}
      extraSection={
        <div className="info-panel" style={{ marginTop: 0, marginBottom: 28 }}>
          <h3>Seasonal Grounds &amp; Greening Impact</h3>
          <ul className="checklist">
            <li>Over 1,023 trees planted across Plateau State communities and partner properties</li>
            <li>Dry-season harmattan mulching and drought-resilient ornamental planting</li>
            <li>Complete green-waste bundling and haulage included after every visit</li>
          </ul>
        </div>
      }
    />
  );
}