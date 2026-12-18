import type { Metadata } from 'next';
import { COMPANY } from '@/data/company';
import { resolveMediaSlot } from '@/lib/media';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import {
  AwardIcon,
  HeartHandshakeIcon,
  MegaphoneIcon,
  SparklesIcon,
  UsersIcon,
} from '@/components/shared/Icons';
import { SubpageHero } from '@/components/sections/SubpageHero';
import { TownCrierEmbed } from '@/components/shared/TownCrierEmbed';

export const metadata: Metadata = {
  title: 'Clean Culture Club CSR Programs',
  description:
    'Discover Spotlex World’s five Clean Culture Club initiatives: Conference, Clinic, Campaign, Club, and Contest advancing sanitation across Plateau State.',
  alternates: { canonical: '/clean-culture-club' },
  openGraph: {
    title: 'Clean Culture Club CSR Programs | Spotlex World',
    description:
      'Conference, Clinic, Campaign, Club, and Contest carrying environmental standards into schools and neighborhoods across Plateau State.',
    url: '/clean-culture-club',
  },
};

const CCC_ICONS = [
  SparklesIcon,
  HeartHandshakeIcon,
  MegaphoneIcon,
  UsersIcon,
  AwardIcon,
];

export default function CleanCultureClubPage() {
  const clubMedia = resolveMediaSlot('cleanCultureClub');
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Clean Culture Club', path: '/clean-culture-club' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <SubpageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Clean Culture Club' }]}
        eyebrow="Corporate Social Responsibility"
        title="Clean Culture Club: Five Community Impact Programs"
        description="A share of every commercial contract directly funds community sanitation clinics, school outreach, public advocacy campaigns, and neighborhood cleanups."
        image={{ src: clubMedia.src, alt: clubMedia.alt }}
        primaryCta={{ label: 'Partner on a CSR Drive', href: '/contact#quote' }}
      />

      <section className="section">
        <div className="container">
          <div className="ccc-grid" style={{ marginBottom: 48 }}>
            {COMPANY.cleanCulturePrograms.map((program, idx) => {
              const Icon = CCC_ICONS[idx % CCC_ICONS.length];
              return (
                <article key={program.id} className="ccc-card">
                  <div className="ccc-icon-chip" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h2>{program.title}</h2>
                  <p>{program.summary}</p>
                </article>
              );
            })}
          </div>

          <div className="newsletter-strip-card">
            <div className="newsletter-strip-copy">
              <span className="section-subtitle">Join the Movement</span>
              <h2>Subscribe to Clean Culture Weekly</h2>
              <p>
                Receive invitations to upcoming Clean Culture Clinics, school drives, and annual
                conferences.
              </p>
            </div>
            <div className="town-crier-embed-light">
              <TownCrierEmbed variant="light" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}