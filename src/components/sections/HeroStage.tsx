import Image from 'next/image';
import Link from 'next/link';
import { COMPANY } from '@/data/company';
import type { MediaAsset } from '@/lib/media';
import { CollapsibleHeroCard } from '@/components/layout/CollapsibleHeroCard';

interface HeroStageProps {
  heroMedia: MediaAsset;
  backdropMedia: MediaAsset;
}

export function HeroStage({ heroMedia, backdropMedia }: HeroStageProps) {
  const isCutoutMode = heroMedia.exists && heroMedia.isTransparentCapable;

  return (
    <CollapsibleHeroCard backdropSrc={backdropMedia.src} hasFramedPadding={!isCutoutMode}>
      <div className={`hero-grid ${!isCutoutMode ? 'is-framed' : ''}`}>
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
              Get a Free Site Quote
            </Link>
            <Link href="/services" className="btn btn-outline">
              Explore 9 Service Lines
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

        {isCutoutMode ? (
          <div className="hero-cutout-stage">
            <div className="hero-cutout-halo" aria-hidden="true" />
            <Image
              src={heroMedia.src}
              alt={heroMedia.alt}
              width={heroMedia.width}
              height={heroMedia.height}
              priority
              className="hero-cutout-img"
            />
          </div>
        ) : (
          <div className="hero-media-card">
            <div className="hero-media-frame">
              <Image
                src={heroMedia.src}
                alt={heroMedia.alt}
                fill
                priority
                sizes="(max-width: 720px) 100vw, 480px"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        )}
      </div>
    </CollapsibleHeroCard>
  );
}