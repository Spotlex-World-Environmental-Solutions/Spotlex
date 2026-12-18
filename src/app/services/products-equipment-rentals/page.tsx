import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COMPANY } from '@/data/company';
import { getServiceBySlug } from '@/data/services';
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';

const SLUG = 'products-equipment-rentals';

export const metadata: Metadata = {
  title: 'Environmental Products, Cleaning Supplies & Equipment Rentals in Jos',
  description:
    'Wholesale commercial cleaning chemicals, eco-safe pest inputs, PPE kits, and heavy-duty environmental equipment rentals in Jos, Plateau State.',
  keywords: [
    'cleaning equipment rental Jos',
    'environmental management products Nigeria',
    'commercial cleaning supplies Plateau State',
    'buy fumigation chemicals Jos',
  ],
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    title: 'Eco-Safe Cleaning Supplies & Equipment Rentals | Spotlex World',
    description:
      'Bulk sanitation supplies, tested equipment rentals, and online retail via office.spotlexworld.com/shop.',
    url: `/services/${SLUG}`,
  },
};

export default function ProductsEquipmentRentalsPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return (
    <ServicePageTemplate
      service={service}
      extraSection={
        <div className="info-panel" style={{ marginTop: 0, marginBottom: 28 }}>
          <h3>Wholesale Quotes vs. Online Retail</h3>
          <ul className="checklist">
            <li>Submit the quote form on this page for institutional bulk orders and machine rentals</li>
            <li>Every equipment rental undergoes pre-handover testing with operator briefing</li>
            <li>Individual products and supplies available directly at office.spotlexworld.com/shop</li>
          </ul>
          <p style={{ marginTop: 12, marginBottom: 0 }}>
            <a
              href={COMPANY.subdomains.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Visit Spotlex Shop &rarr;
            </a>
          </p>
        </div>
      }
    />
  );
}