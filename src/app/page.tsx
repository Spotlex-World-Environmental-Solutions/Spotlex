import Image from 'next/image';
import Link from 'next/link';
import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';
import { getAllBlogPosts } from '@/lib/midas/blog';
import { resolveMediaSlot } from '@/lib/media';
import {
  AwardIcon,
  HeartHandshakeIcon,
  MegaphoneIcon,
  ServiceIcon,
  SparklesIcon,
  UsersIcon,
} from '@/components/shared/Icons';
import { HeroStage } from '@/components/sections/HeroStage';
import { TownCrierModalTrigger } from '@/components/shared/TownCrierEmbed';
import { TestimonialsCarousel } from '@/components/sections/TestimonialsCarousel';
import { QuoteForm } from '@/components/sections/QuoteForm';

const CCC_ICONS = [
  SparklesIcon,
  HeartHandshakeIcon,
  MegaphoneIcon,
  UsersIcon,
  AwardIcon,
];

export default async function HomePage() {
  const heroMedia = resolveMediaSlot('heroCutout');
  const historyMedia = resolveMediaSlot('aboutStewardship');
  const authorMedia = resolveMediaSlot('authorFemi');
  const posts = (await getAllBlogPosts()).slice(0, 4);

  return (
    <>
      <HeroStage heroMedia={heroMedia} />

      {/* Trust proof ribbon directly below hero */}
      <section className="trust-ribbon-section" aria-label="Verified operational highlights">
        <div className="container">
          <div className="trust-ribbon">
            {COMPANY.metrics.heroTrust.map((item) => (
              <div key={item.label} className="trust-ribbon-item">
                <span className="trust-ribbon-check" aria-hidden="true">
                  &#10003;
                </span>
                <div>
                  <strong className="trust-ribbon-value tabular-nums">{item.value}</strong>
                  <span className="trust-ribbon-label">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Streamlined Dark Operational CTA Break */}
      <section className="cta-card-section" aria-label="Call to action">
        <div className="container">
          <div className="dark-cta">
            <div>
              <h2>Compliance-ready sanitation, handled before it becomes a problem.</h2>
              <p>
                Book a 24-hour site assessment or speak directly with our Rayfield dispatch desk.
              </p>
            </div>
            <div className="dark-cta-actions">
              <div className="dark-cta-btn-row">
                <Link className="btn btn-accent" href="/contact#quote">
                  Request a Site Assessment
                </Link>
                <a className="btn btn-ghost-dark" href={COMPANY.contact.primaryPhoneHref}>
                  Call {COMPANY.contact.localPhoneDisplay}
                </a>
              </div>
              <TownCrierModalTrigger
                label="Or subscribe to Clean Culture Weekly →"
                className="dark-cta-subtrigger"
              />
            </div>
          </div>
        </div>
      </section>

      {/* All 9 Consolidated Services — Hairline 3x3 Bento + 3-Step Execution Strip */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">What We Do &bull; 9 Dedicated Service Lines</span>
            <h2>Environmental &amp; Facility Services Built for Compliance</h2>
            <p>
              Every service line includes dedicated scoping, clear compliance deliverables, and
              24-hour estimation across{' '}
              <Link href="/coverage" className="text-link">
                Jos &amp; Plateau State
              </Link>
              .
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service, idx) => (
              <article key={service.slug} className="service-card">
                <div>
                  <div className="service-card-top">
                    <span className="service-icon-chip">
                      <ServiceIcon slug={service.slug} size={20} />
                    </span>
                    <span className="service-index tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="service-tag">{service.tag}</span>
                  <h3>{service.name}</h3>
                  <p>{service.cardDescription}</p>
                </div>
                <div className="service-card-actions">
                  <Link href={`/services/${service.slug}`} className="text-link">
                    Explore Service &rarr;
                  </Link>
                  <Link href={`/contact?service=${service.slug}#quote`} className="text-link">
                    Get Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* 3-Step Execution Clarity Bar */}
          <div className="process-strip" aria-label="How Spotlex executes">
            <div className="process-step">
              <span className="process-step-num tabular-nums">STEP 01</span>
              <h3>24-Hour Site Assessment</h3>
              <p>Submit scope online or call {COMPANY.contact.localPhoneDisplay} for rapid inspection.</p>
            </div>
            <div className="process-step">
              <span className="process-step-num tabular-nums">STEP 02</span>
              <h3>Fixed Compliance Proposal</h3>
              <p>Clear schedule, deliverables, and transparent pricing with zero hidden charges.</p>
            </div>
            <div className="process-step">
              <span className="process-step-num tabular-nums">STEP 03</span>
              <h3>Portal-Tracked Delivery</h3>
              <p>Supervised execution and live pickup/billing history in app.spotlexworld.com.</p>
            </div>
          </div>
        </div>
      </section>

      {/* History & Leadership E-E-A-T Split */}
      <section className="section section-alt" id="history">
        <div className="container">
          <div className="history-layout">
            <div className="history-visual-box">
              <Image
                src={historyMedia.src}
                alt={historyMedia.alt}
                fill
                sizes="(max-width: 960px) 100vw, 560px"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <div className="history-content-box">
              <span className="section-subtitle">Our History &bull; Est. {COMPANY.foundedYear}</span>
              <h2>Over 25 Years of Passion for a Cleaner Environment</h2>
              <p>
                Led by {COMPANY.leadership.name} ({COMPANY.leadership.credentials}), our experienced
                teams combine deep Nigerian regulatory knowledge with reliable on-ground sanitation
                execution.
              </p>

              <div className="author-eeat-card" style={{ marginBottom: 20 }}>
                {authorMedia.exists ? (
                  <Image
                    src={authorMedia.src}
                    alt={authorMedia.alt}
                    width={60}
                    height={60}
                    style={{ borderRadius: '999px', objectFit: 'cover', flex: 'none' }}
                  />
                ) : (
                  <span className="author-avatar-fallback" aria-hidden="true">
                    FK
                  </span>
                )}
                <div>
                  <h3 style={{ fontSize: 15.5, marginBottom: 2 }}>
                    {COMPANY.leadership.name} ({COMPANY.leadership.credentials})
                  </h3>
                  <p style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--primary)', marginBottom: 0 }}>
                    {COMPANY.leadership.role} &bull; {COMPANY.yearsActiveLabel} Years Sector Leadership
                  </p>
                </div>
              </div>

              <div className="info-panel" style={{ marginTop: 0 }}>
                <h3>Why Institutions &amp; Estates Partner With Spotlex World</h3>
                <ul className="checklist">
                  <li>Over 25 years of hands-on environmental and facility management since 2001</li>
                  <li>Chartered Waste Manager (CWMgr) &amp; MIEPN regulatory oversight</li>
                  <li>Live waste pickup &amp; billing tracking via app.spotlexworld.com</li>
                  <li>Tailored residential, commercial, industrial &amp; NGO service agreements</li>
                </ul>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link href="/contact#quote" className="btn btn-primary">
                  Request Site Assessment
                </Link>
                <Link href="/about" className="btn btn-outline-green">
                  Read Our Full Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Field Track Record & Reconciled Hairline KPI Bar */}
      <section className="section" id="projects">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Field Execution &amp; Impact</span>
            <h2>Proven Compliance Across Industries &amp; Estates</h2>
            <p>
              Trusted by manufacturers, food processors, estates, and institutions across Jos and
              Plateau State.
            </p>
          </div>

          <div className="compliance-grid">
            {COMPANY.complianceCases.map((item) => (
              <article key={item.title} className="compliance-card">
                <span className="service-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p style={{ marginBottom: 14 }}>{item.summary}</p>
                <Link href={item.href} className="text-link">
                  View Service Scope &rarr;
                </Link>
              </article>
            ))}
          </div>

          <div className="stats-grid">
            {COMPANY.metrics.impactBoard.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-number tabular-nums">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Operate — Single Unified CARE Card With Separators */}
      <section className="section section-alt" id="values" aria-label="How we operate">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">How We Operate</span>
            <h2>CARE Is the Standard Every Crew Is Held To</h2>
          </div>

          <div className="care-unified-card">
            {COMPANY.careValues.map((item) => (
              <div key={item.letter} className="care-item">
                <div className="care-item-header">
                  <span className="care-letter-badge">{item.letter}</span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Culture Club CSR */}
      <section className="section" id="clean-culture" aria-label="Clean Culture Club programs">
        <div className="container">
          <div className="section-header align-left">
            <span className="section-subtitle">Corporate Social Responsibility</span>
            <h2>The Five Clean Culture Club Programs</h2>
            <p className="ccc-lead">
              A share of every contract funds these five programs, carrying Spotlex sanitation
              standards beyond paying clients into Plateau State schools and communities.
            </p>
          </div>

          <div className="ccc-grid">
            {COMPANY.cleanCulturePrograms.map((program, idx) => {
              const Icon = CCC_ICONS[idx % CCC_ICONS.length];
              return (
                <article key={program.id} className="ccc-card">
                  <div className="ccc-icon-chip" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3>{program.title}</h3>
                  <p>{program.summary}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt" id="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Client Testimonials</span>
            <h2>Trusted by Businesses &amp; Institutions</h2>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* Latest Environmental Insights */}
      <section className="section" id="news">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Environmental Insights</span>
            <h2>Recent Articles &amp; Awareness</h2>
          </div>

          <div className="posts-grid">
            {posts.map((post) => (
              <article key={post.slug} className="post-card">
                <div>
                  <div className="post-meta-row">
                    <span className="post-date" style={{ marginBottom: 0 }}>
                      {post.category.name}
                    </span>
                    <span className="post-read-time tabular-nums">
                      {post.seo.readingTimeMinutes} min read
                    </span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <Link href={`/blog/${post.slug}`} className="text-link">
                  Read Full Guide &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Quote Request */}
      <section className="section section-alt" id="contact">
        <div className="container two-col">
          <div>
            <span className="section-subtitle">Get in Touch With Us</span>
            <h2>Contact Spotlex World</h2>
            <p style={{ marginBottom: 24 }}>
              Reach out for environmental audits, commercial waste contracts, fumigation, septic
              evacuation, training, or Rayfield workspace visits.
            </p>

            <ul className="contact-list">
              <li>
                <strong>Office Address</strong>
                <span>{COMPANY.address.formatted}</span>
              </li>
              <li>
                <strong>Hotline &amp; Dispatch</strong>
                <span>
                  <a href={COMPANY.contact.primaryPhoneHref}>
                    {COMPANY.contact.primaryPhoneDisplay}
                  </a>{' '}
                  / <a href={COMPANY.contact.secondaryPhoneHref}>{COMPANY.contact.secondaryPhoneDisplay}</a>
                </span>
              </li>
              <li>
                <strong>Official Email</strong>
                <span>
                  <a href={COMPANY.contact.emailHref}>{COMPANY.contact.email}</a>
                </span>
              </li>
              <li>
                <strong>Operating Hours</strong>
                <span>Mon–Fri: 8:00 AM – 5:00 PM &bull; Sat: 8:00 AM – 2:00 PM</span>
              </li>
            </ul>
          </div>

          <QuoteForm sourcePage="/" />
        </div>
      </section>

      {/* Office Map */}
      <section className="section" id="map" aria-label="Spotlex World office map">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Find Us in Rayfield, Jos</span>
            <h2>Visit Our Operational Base</h2>
            <p>
              Located along Dagwom Du Way in Fwavwei, Rayfield for site consultations, training
              workshops, and co-working visits.
            </p>
          </div>

          <div className="map-card">
            <div className="map-card-header">
              <div>
                <h3>{COMPANY.fullName}</h3>
                <p>{COMPANY.address.formatted}</p>
              </div>
              <a
                href={COMPANY.contact.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-green"
              >
                Open in Google Maps &rarr;
              </a>
            </div>

            <div className="map-frame-wrap">
              <iframe
                loading="lazy"
                title="Map of Spotlex World at 1 Dagwom Du Way, Fwavwei, Rayfield, Jos"
                src={COMPANY.contact.mapsEmbedUrl}
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="map-card-footer">
              <span>
                Hotline:{' '}
                <a
                  href={COMPANY.contact.primaryPhoneHref}
                  style={{ color: 'var(--primary-dark)', fontWeight: 600 }}
                >
                  {COMPANY.contact.primaryPhoneDisplay}
                </a>
              </span>
              <Link href="/contact#quote" className="text-link">
                Schedule a Site Assessment &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}