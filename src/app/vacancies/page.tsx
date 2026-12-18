import type { Metadata } from 'next';
import { COMPANY } from '@/data/company';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { SubpageHero } from '@/components/sections/SubpageHero';

export const metadata: Metadata = {
  title: 'Careers & Vacancies',
  description:
    'Join Spotlex World Environmental Solutions in Jos, Plateau State across field sanitation, fumigation, and environmental HSE advisory.',
  alternates: { canonical: '/vacancies' },
  openGraph: {
    title: 'Careers & Vacancies | Spotlex World Environmental Solutions',
    description:
      'Build a career with Jos and Plateau State’s leading environmental management provider.',
    url: '/vacancies',
  },
};

export default function VacanciesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Vacancies', path: '/vacancies' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <SubpageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Vacancies' }]}
        eyebrow="Careers at Spotlex World"
        title="Build a Career Leading a Clean Culture"
        description="Join disciplined sanitation, fumigation, and environmental compliance professionals across Plateau State."
      />

      <section className="section">
        <div className="container">
          <div className="services-grid" style={{ marginBottom: 36 }}>
            {COMPANY.vacancies.map((role) => (
              <article key={role.title} className="service-card">
                <div>
                  <span className="service-tag">{role.type}</span>
                  <h2>{role.title}</h2>
                  <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>{role.location}</p>
                  <p>{role.summary}</p>
                </div>
                <a
                  href={`mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                  className="text-link"
                >
                  Apply via Email &rarr;
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}