import Image from 'next/image';
import Link from 'next/link';
import { resolveMediaSlot } from '@/lib/media';
import { CollapsibleHeroCard } from '@/components/layout/CollapsibleHeroCard';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SubpageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description: string;
  image?: {
    src: string;
    alt: string;
  };
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export function SubpageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  image,
  primaryCta,
  secondaryCta,
}: SubpageHeroProps) {
  const backdropMedia = resolveMediaSlot('heroBackdrop');

  return (
    <CollapsibleHeroCard backdropSrc={backdropMedia.src} hasFramedPadding>
      <div className={image ? 'subpage-hero-grid' : 'subpage-hero-single'}>
        <div>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {idx > 0 && <span aria-hidden="true">/</span>}
                {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </span>
            ))}
          </nav>

          {eyebrow && <span className="hero-eyebrow">{eyebrow}</span>}

          <h1>{title}</h1>
          <p className="hero-subtext" style={{ marginBottom: primaryCta || secondaryCta ? 24 : 0 }}>
            {description}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="hero-cta-group">
              {primaryCta && (
                <Link href={primaryCta.href} className="btn btn-accent">
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta &&
                (secondaryCta.external ? (
                  <a
                    href={secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    {secondaryCta.label}
                  </a>
                ) : (
                  <Link href={secondaryCta.href} className="btn btn-outline">
                    {secondaryCta.label}
                  </Link>
                ))}
            </div>
          )}
        </div>

        {image && (
          <div className="hero-media-card">
            <div className="hero-media-frame">
              <Image
                src={image.src}
                alt={image.alt}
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