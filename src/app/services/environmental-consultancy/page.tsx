import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { ServicePageTemplate } from '@/components/sections/ServicePageTemplate';

const SLUG = 'environmental-consultancy';

export const metadata: Metadata = {
  title: 'Environmental Consultancy & Compliance Audits in Nigeria',
  description:
    'Facility environmental audits, NESREA regulatory alignment, and industrial/healthcare waste SOP design led by Femi Kinrin G.S. (CWMgr, MIEPN).',
  keywords: [
    'environmental consultancy Nigeria',
    'NESREA compliance audit Jos',
    'environmental audit Plateau State',
    'healthcare waste management consultant Nigeria',
  ],
  alternates: { canonical: `/services/${SLUG}` },
  openGraph: {
    title: 'Environmental Audits & Regulatory Consultancy | Spotlex World',
    description:
      'Protect operations against statutory violations with CWMgr & MIEPN regulatory advisory across Nigeria.',
    url: `/services/${SLUG}`,
  },
};

export default function EnvironmentalConsultancyPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();

  return (
    <ServicePageTemplate
      service={service}
      extraSection={
        <div className="info-panel" style={{ marginTop: 0, marginBottom: 28 }}>
          <h3>Advisory Sectors &amp; Statutory Scope</h3>
          <ul className="checklist">
            <li>Food &amp; agro-processing compliance (trusted by Honeyking Foods)</li>
            <li>Chemical &amp; manufacturing waste-impact reduction (trusted by Comart Chemical Industry)</li>
            <li>Hospital, laboratory &amp; healthcare waste segregation SOP development</li>
          </ul>
        </div>
      }
    />
  );
}