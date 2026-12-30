import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { COMPANY } from '@/data/company';
import { resolveMediaSlot } from '@/lib/media';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { SubpageHero } from '@/components/sections/SubpageHero';

export const metadata: Metadata = {
  title: 'About Spotlex World & Leadership (Est. 2001)',
  description:
    'Learn about Spotlex World Environmental Solutions—over 25 years serving Jos, Plateau State, and Nigeria under Managing Consultant Femi Kinrin G.S. (CWMgr, MIEPN).',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Spotlex World Environmental Solutions (Est. 2001)',
    description:
      'Over 25 years of environmental stewardship led by Femi Kinrin G.S. (CWMgr, MIEPN) in Jos, Plateau State.',
    url: '/about',
  },
};

export default function AboutPage() {
  const historyMedia = resolveMediaSlot('aboutStewardship');
  const authorMedia = resolveMediaSlot('authorFemi');
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About & History', path: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <SubpageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About & History' }]}
        eyebrow={`Established ${COMPANY.foundedYear} • Jos, Plateau State`}
        title="Over 25 Years Leading a Clean Culture in Nigeria"
        description="Delivering regulated environmental management, sanitation, and training backed by Chartered Waste Management leadership and our CARE standard."
        image={{ src: historyMedia.src, alt: historyMedia.alt }}
        primaryCta={{ label: 'Partner With Our Team', href: '/contact#quote' }}
        secondaryCta={{ label: 'Explore 9 Service Lines', href: '/services' }}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 920 }}>
          <span className="section-subtitle">Our Credentials &amp; Leadership</span>
          <h2 style={{ fontSize: 30, marginBottom: 14 }}>
            Accountable Environmental Stewardship Since 2001
          </h2>
          <p style={{ marginBottom: 24 }}>
            We operate across residential estates, commercial complexes, food manufacturing
            facilities, healthcare centers, and institutions—combining field equipment with
            regulatory expertise.
          </p>

          <div className="author-eeat-card" style={{ marginBottom: 28 }}>
            {authorMedia.exists ? (
              <Image
                src={authorMedia.src}
                alt={authorMedia.alt}
                width={72}
                height={72}
                style={{ borderRadius: '999px', objectFit: 'cover', flex: 'none' }}
              />
            ) : (
              <span className="author-avatar-fallback" aria-hidden="true">
                FK
              </span>
            )}
            <div>
              <h3 style={{ fontSize: 17 }}>
                {COMPANY.leadership.name} ({COMPANY.leadership.credentials})
              </h3>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>
                {COMPANY.leadership.role}
              </p>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 4 }}>
                {COMPANY.leadership.bio}
              </p>
            </div>
          </div>

          <div className="mv-grid">
            <div className="info-panel">
              <h3>Our Mission</h3>
              <p style={{ marginBottom: 0 }}>{COMPANY.mission}</p>
            </div>
            <div className="info-panel">
              <h3>Our Vision</h3>
              <p style={{ marginBottom: 0 }}>{COMPANY.vision}</p>
            </div>
          </div>

          <p style={{ marginBottom: 16 }}>
            We are committed to sustainability and environmental responsibility, using recycled or
            upcycled materials wherever possible and continuously reducing our environmental impact.
            As part of our corporate social responsibility, a share of our profits funds five
            community programs under the{' '}
            <Link href="/clean-culture-club" className="text-link">
              Clean Culture Club
            </Link>{' '}
            — Conference, Clinic, Campaign, Club, and Contest.
          </p>

          <div className="hero-cta-group">
            <Link href="/contact#quote" className="btn btn-primary">
              Request Site Assessment
            </Link>
            <Link href="/clean-culture-club" className="btn btn-outline-green">
              Explore Clean Culture Club
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}