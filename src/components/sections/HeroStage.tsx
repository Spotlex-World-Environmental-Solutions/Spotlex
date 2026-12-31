import Link from 'next/link';
import { COMPANY } from '@/data/company';
import type { MediaAsset } from '@/lib/media';
import { CollapsibleHeroCard } from '@/components/layout/CollapsibleHeroCard';

interface HeroStageProps {
  heroMedia: MediaAsset;
}

export function HeroStage({ heroMedia }: HeroStageProps) {
  return (
    <CollapsibleHeroCard backgroundImage={{ src: heroMedia.src }}>
      <div className="hero-copy">
        <span className="hero-eyebrow">
          Jos &amp; Plateau State &bull; Over 25 Years Active Since 2001
        </span>
        <h1>{COMPANY.tagline}</h1>
        <p className="hero-subtext">
          Inspection-ready, pest-free, and environmentally compliant spaces—delivered with 24-hour
          site scoping and transparent portal tracking.
        </p>

        <div className="hero-cta-group">
          <Link href="/contact#quote" className="btn btn-accent">
            Request a Quote
          </Link>
          <Link href="/services" className="btn btn-outline">
            Explore Services
          </Link>
        </div>

        <div className="hero-trust-list" aria-label="Verified operational highlights">
          {COMPANY.metrics.heroTrust.map((item) => (
            <span key={item.label} className="hero-trust-item tabular-nums">
              <span className="hero-trust-check" aria-hidden="true">
                &#10003;
              </span>
              {item.value} {item.label}
            </span>
          ))}
        </div>
      </div>
    </CollapsibleHeroCard>
  );
}
