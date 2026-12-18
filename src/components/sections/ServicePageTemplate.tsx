import Link from 'next/link';
import type { ReactNode } from 'react';
import { COMPANY } from '@/data/company';
import type { ServiceItem } from '@/data/services';
import { resolveMediaSlot } from '@/lib/media';
import { buildServiceJsonLd } from '@/lib/seo/jsonld';
import { SubpageHero } from '@/components/sections/SubpageHero';
import { QuoteForm } from '@/components/sections/QuoteForm';

interface ServicePageTemplateProps {
  service: ServiceItem;
  extraSection?: ReactNode;
}

export function ServicePageTemplate({ service, extraSection }: ServicePageTemplateProps) {
  const media = resolveMediaSlot(service.mediaSlot);
  const serviceJsonLd = buildServiceJsonLd(service);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <SubpageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.shortTitle },
        ]}
        eyebrow={service.tag}
        title={service.heroHeadline}
        description={service.heroSubheadline}
        image={{ src: media.src, alt: media.alt }}
        primaryCta={{ label: `Request ${service.shortTitle} Quote`, href: '#quote' }}
        secondaryCta={
          service.externalAction
            ? { label: service.externalAction.label, href: service.externalAction.href, external: true }
            : { label: `Call ${COMPANY.contact.localPhoneDisplay}`, href: COMPANY.contact.primaryPhoneHref }
        }
      />

      {/* 4-Column Service Spec Strip */}
      <section className="spec-strip-wrap" aria-label="Service operational specifications">
        <div className="container">
          <div className="spec-strip">
            {service.specs.map((spec) => (
              <div key={spec.label} className="spec-item">
                <span className="spec-label">{spec.label}</span>
                <span className="spec-value">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <div className="aeo-answer-box">
              <span className="aeo-answer-label">Quick Answer &bull; Overview</span>
              <p>{service.directAnswer}</p>
            </div>

            <div className="info-panel" style={{ marginTop: 0 }}>
              <h3>The Spotlex Outcome Guarantee</h3>
              <ul className="checklist">
                <li><strong>Outcome:</strong> {service.hormoziOutcome}</li>
                <li><strong>Turnaround:</strong> {service.hormoziSpeedGuarantee}</li>
                <li><strong>Zero Effort:</strong> {service.hormoziZeroFriction}</li>
              </ul>
            </div>

            <h2 style={{ fontSize: 22, marginBottom: 14 }}>What Is Included</h2>
            <ul className="checklist" style={{ marginBottom: 28 }}>
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {extraSection}

            <h2 style={{ fontSize: 20, marginBottom: 12 }}>Ideal Environments</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
              {service.idealFor.map((tag) => (
                <span key={tag} className="service-tag" style={{ marginBottom: 0 }}>
                  {tag}
                </span>
              ))}
            </div>

            <h2 style={{ fontSize: 22, marginBottom: 14 }}>Frequently Asked Questions</h2>
            <div className="faq-list" style={{ marginBottom: 24 }}>
              {service.faqs.map((faq) => (
                <article key={faq.question} className="faq-item">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>

            <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
              Dispatched across Rayfield, Bukuru, Jos North, Jos South, and Plateau State.{' '}
              <Link href="/coverage" className="text-link">
                View all coverage zones &rarr;
              </Link>
            </p>
          </div>

          <div>
            <QuoteForm
              initialServiceSlug={service.slug}
              sourcePage={`/services/${service.slug}`}
            />

            <div className="info-panel" style={{ marginTop: 20, marginBottom: 0 }}>
              <h3>Need Immediate Dispatch?</h3>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 14 }}>
                Speak directly with our Rayfield coordination desk or message us on WhatsApp.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a href={COMPANY.contact.primaryPhoneHref} className="btn btn-primary">
                  Call {COMPANY.contact.localPhoneDisplay}
                </a>
                <a
                  href={COMPANY.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-green"
                >
                  WhatsApp Desk &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}