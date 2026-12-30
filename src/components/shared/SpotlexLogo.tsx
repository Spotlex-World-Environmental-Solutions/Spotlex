'use client';

import Image from 'next/image';
import { useState } from 'react';

interface SpotlexLogoProps {
  logoSrc?: string;
  height?: number;
  decorative?: boolean;
}

export function SpotlexLogo({
  logoSrc = '/Spotlex-World-Logo.png',
  height = 44,
  decorative = false,
}: SpotlexLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed && logoSrc) {
    return (
      <Image
        src={logoSrc}
        alt={decorative ? '' : 'Spotlex World Environmental Solutions Logo'}
        width={180}
        height={46}
        className="brand-logo-img"
        style={{ height: `${height}px`, width: 'auto' }}
        priority
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <span
        style={{
          fontFamily: 'var(--font-poppins), sans-serif',
          fontWeight: 700,
          fontSize: 17,
          color: '#0e4d29',
          letterSpacing: '-0.02em',
        }}
      >
        SPOTLEX WORLD
      </span>
    </span>
  );
}