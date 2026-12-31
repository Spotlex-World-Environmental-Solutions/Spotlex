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
          Clean, compliant, pest-free facilities across Jos and Plateau State—scoped in 24 hours and
          tracked in your client portal.
        </p>

        <div className="hero-cta-group">
          <Link href="/contact#quote" className="btn btn-accent">
            Request a Quote
          </Link>
          <Link href="/services" className="btn btn-outline">
            Explore Services
          </Link>
        </div>
      </div>
    </CollapsibleHeroCard>
  );
}
