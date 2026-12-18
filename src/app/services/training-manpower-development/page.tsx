import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COMPANY } from '@/data/company';
import { getServiceBySlug } from '@/data/services';
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';

const SLUG = 'training-manpower-development';

export const metadata: Metadata = {
  title: 'Environmental Training & Pest Control Courses in Jos, Nigeria',
  description:
    'Practical workforce certification in cleaning standards, waste safety, and pest control skills in Rayfield, Jos and online via office.spotlexworld.com.',
  keywords: [
    'pest control training Nigeria',
    'environmental safety training Jos',
    'housekeeping staff training Plateau State',
    'Spotlex training courses',
  ],
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    title: 'Environmental Workforce Training & Certification | Spotlex World',
    description:
      'Hands-on corporate bootcamps, HSE sanitation modules, and digital courses at our Rayfield base and online.',
    url: `/services/${SLUG}`,
  },
};

export default function TrainingManpowerPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return (
    <ServicePageTemplate
      service={service}
      extraSection={
        <div className="info-panel" style={{ marginTop: 0, marginBottom: 28 }}>
          <h3>Training Formats &amp; Registration</h3>
          <ul className="checklist">
            <li>Corporate on-site staff bootcamps tailored to hotels, hospitals, and schools</li>
            <li>In-person practical cohorts at 1 Dagwom Du Way, Rayfield, Jos</li>
            <li>Self-paced online certifications (including Mastering Pest Control Skills)</li>
          </ul>
          <p style={{ marginTop: 12, marginBottom: 0 }}>
            <a
              href={COMPANY.subdomains.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Browse Courses on office.spotlexworld.com &rarr;
            </a>
          </p>
        </div>
      }
    />
  );
}