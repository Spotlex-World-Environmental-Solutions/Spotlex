import Link from 'next/link';
import { COMPANY } from '@/data/company';
import { SpotlexLogo } from '@/components/shared/SpotlexLogo';
import { TownCrierEmbed } from '@/components/shared/TownCrierEmbed';
import { SocialIcon } from '@/components/shared/Icons';

interface FooterProps {
  logoSrc: string;
}

export function Footer({ logoSrc }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link href="/" className="footer-brand-logo" aria-label="Spotlex World Home">
              <SpotlexLogo logoSrc={logoSrc} height={38} decorative />
            </Link>
            <p>
              {COMPANY.tagline}. Delivering environmental management, sanitation, waste compliance,
              and training solutions for over {COMPANY.yearsActiveLabel} years.
            </p>
            <p>{COMPANY.address.formatted}</p>
            <p style={{ color: '#9fb0a6', fontSize: '12.5px' }}>
              Mon–Fri: 8:00 AM – 5:00 PM &bull; Sat: 8:00 AM – 2:00 PM
            </p>
            <div className="social-links footer-socials" aria-label="Spotlex World social media">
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
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About &amp; Leadership</Link></li>
              <li><Link href="/services">All 9 Service Lines</Link></li>
              <li><Link href="/coverage">Jos &amp; Plateau Coverage</Link></li>
              <li><Link href="/clean-culture-club">Clean Culture Club</Link></li>
              <li><Link href="/blog">Environmental Insights</Link></li>
              <li><Link href="/vacancies">Careers &amp; Vacancies</Link></li>
              <li>
                <a href={COMPANY.subdomains.shopUrl} target="_blank" rel="noopener noreferrer">
                  Products &amp; Training Shop
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact &amp; Portals</h4>
            <p>
              Hotline: <a href={COMPANY.contact.primaryPhoneHref}>{COMPANY.contact.primaryPhoneDisplay}</a>
            </p>
            <p>
              Alt Line: <a href={COMPANY.contact.secondaryPhoneHref}>{COMPANY.contact.secondaryPhoneDisplay}</a>
            </p>
            <p>
              Email: <a href={COMPANY.contact.emailHref}>{COMPANY.contact.email}</a>
            </p>
            <p>
              Alt Email: <a href={COMPANY.contact.secondaryEmailHref}>{COMPANY.contact.secondaryEmail}</a>
            </p>
            <p style={{ marginTop: 12 }}>
              <a
                href={COMPANY.subdomains.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#6ee7b7', fontWeight: 600 }}
              >
                Client Waste Dashboard &rarr;
              </a>
            </p>
          </div>

          <div className="footer-newsletter-box">
            <h4>Clean Culture Weekly</h4>
            <p>Receive Plateau State compliance alerts, sanitation guides, and CSR dispatches.</p>
            <div className="town-crier-embed-dark">
              <TownCrierEmbed variant="dark" />
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {currentYear} {COMPANY.legalName}. All rights reserved.
          </span>
          <span>Jos, Plateau State, Nigeria &bull; CARE Standard Certified Operations</span>
        </div>
      </div>
    </footer>
  );
}