import type { Metadata } from 'next';
import { COMPANY } from '@/data/company';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { SubpageHero } from '@/components/sections/SubpageHero';
import { QuoteForm } from '@/components/sections/QuoteForm';
import { SocialIcon } from '@/components/shared/Icons';

export const metadata: Metadata = {
  title: 'Contact & Request a Quote | Rayfield, Jos',
  description:
    'Request a 24-hour site quote or visit Spotlex World at 1 Dagwom Du Way, Fwavwei, Rayfield, Jos, Plateau State. Call +234 803 209 7795.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Spotlex World & Request a 24-Hour Quote | Jos',
    description:
      'Fast dispatch and transparent site scoping across Jos, Rayfield, Bukuru, and Plateau State.',
    url: '/contact',
  },
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact & Quote', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <SubpageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact & Quote' }]}
        eyebrow="24-Hour Scoping & Dispatch"
        title="Contact Spotlex World & Request a Site Quote"
        description="Fast dispatch and transparent site scoping across Jos, Rayfield, Bukuru, and Plateau State."
      />

      <section className="section">
        <div className="container two-col">
          <div>
            <h2 style={{ fontSize: 28, marginBottom: 18 }}>Office &amp; Direct Dispatch</h2>
            <ul className="contact-list" style={{ marginBottom: 28 }}>
              <li>
                <strong>Office Address</strong>
                <span>{COMPANY.address.formatted}</span>
              </li>
              <li>
                <strong>Primary Hotline</strong>
                <span>
                  <a href={COMPANY.contact.primaryPhoneHref}>
                    {COMPANY.contact.primaryPhoneDisplay}
                  </a>
                </span>
              </li>
              <li>
                <strong>Secondary Line</strong>
                <span>
                  <a href={COMPANY.contact.secondaryPhoneHref}>
                    {COMPANY.contact.secondaryPhoneDisplay}
                  </a>
                </span>
              </li>
              <li>
                <strong>Email</strong>
                <span>
                  <a href={COMPANY.contact.emailHref}>{COMPANY.contact.email}</a> /{' '}
                  <a href={COMPANY.contact.secondaryEmailHref}>{COMPANY.contact.secondaryEmail}</a>
                </span>
              </li>
              <li>
                <strong>Operating Hours</strong>
                <span>Mon–Fri: 8:00 AM – 5:00 PM &bull; Sat: 8:00 AM – 2:00 PM</span>
              </li>
            </ul>

            <div className="social-links contact-socials" aria-label="Spotlex World social media">
              {COMPANY.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.label}
                >
                  <SocialIcon label={social.label} size={16} />
                </a>
              ))}
            </div>

            <div className="map-card">
              <div className="map-frame-wrap" style={{ height: 280 }}>
                <iframe
                  loading="lazy"
                  title="Spotlex World Rayfield Jos Office Map"
                  src={COMPANY.contact.mapsEmbedUrl}
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          <QuoteForm initialServiceSlug={service} sourcePage="/contact" />
        </div>
      </section>
    </>
  );
}