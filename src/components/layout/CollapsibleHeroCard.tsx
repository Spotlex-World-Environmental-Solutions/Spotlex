'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface CollapsibleHeroCardProps {
  backdropSrc: string;
  hasFramedPadding?: boolean;
  children: ReactNode;
}

export function CollapsibleHeroCard({
  backdropSrc,
  hasFramedPadding = true,
  children,
}: CollapsibleHeroCardProps) {
  const trackRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const [heroHidden, setHeroHidden] = useState(false);

  useEffect(() => {
    const trackEl = trackRef.current;
    const pinEl = pinRef.current;
    const cardEl = cardRef.current;
    const innerEl = innerRef.current;
    const capEl = capRef.current;

    if (!trackEl || !pinEl || !cardEl || !innerEl || !capEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let fullHeight = cardEl.offsetHeight;
    let rafId = 0;

    const syncHeights = () => {
      const topBar = document.getElementById('topBar');
      const navCard = document.getElementById('floatingNavCard');

      if (topBar) {
        const tbH = Math.round(topBar.getBoundingClientRect().height);
        document.documentElement.style.setProperty('--topbar-h', `${tbH}px`);
      }
      if (navCard) {
        const navH = Math.round(navCard.getBoundingClientRect().height);
        document.documentElement.style.setProperty('--nav-bar-h', `${navH}px`);
      }

      const nextH = cardEl.offsetHeight;
      if (nextH > 0) {
        fullHeight = nextH;
        trackEl.style.height = `${fullHeight}px`;
        trackEl.classList.add('is-pin-ready');
      }
    };

    const updateScroll = () => {
      rafId = 0;

      const navCard = document.getElementById('floatingNavCard');
      const navBottom = navCard ? navCard.getBoundingClientRect().bottom : 118;
      const trackTop = trackEl.getBoundingClientRect().top;

      const travel = Math.max(0, Math.min(fullHeight, navBottom - trackTop));
      const progress = fullHeight > 0 ? travel / fullHeight : 0;

      // GPU curtain collapse: keeps 20px rounded bottom corners intact as bottom rises into navbar
      cardEl.style.clipPath = `inset(0px 0px ${travel}px 0px round 0px 0px 20px 20px)`;
      capEl.style.transform = `translate3d(0, -${travel}px, 0)`;

      // Fade hero copy smoothly; skip decorative scale/shift parallax only if reduced motion is on
      const contentFade = Math.max(0, 1 - progress * 1.45);
      innerEl.style.opacity = contentFade.toFixed(3);
      innerEl.style.transform = prefersReduced
        ? 'none'
        : `translate3d(0, ${Math.round(-travel * 0.16)}px, 0) scale(${(
            1 -
            progress * 0.025
          ).toFixed(4)})`;

      // Dissolve emerald edge seamlessly right as hero bottom meets navbar squircle
      const shellFade = progress > 0.94 ? Math.max(0, 1 - (progress - 0.94) / 0.06) : 1;
      cardEl.style.opacity = shellFade.toFixed(3);
      cardEl.style.visibility = progress >= 0.996 ? 'hidden' : 'visible';

      setHeroHidden(progress >= 0.7);
    };

    const scheduleFrame = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    syncHeights();
    scheduleFrame();

    const ro =
      typeof ResizeObserver === 'function'
        ? new ResizeObserver(() => {
            syncHeights();
            scheduleFrame();
          })
        : null;

    if (ro) {
      ro.observe(cardEl);
      const navCard = document.getElementById('floatingNavCard');
      const topBar = document.getElementById('topBar');
      if (navCard) ro.observe(navCard);
      if (topBar) ro.observe(topBar);
    }

    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', scheduleFrame, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', scheduleFrame);
      trackEl.style.height = '';
      trackEl.classList.remove('is-pin-ready');
    };
  }, []);

  return (
    <section
      className="hero-collapse-track"
      ref={trackRef}
      id="heroCollapseTrack"
      aria-label="Page Hero"
    >
      <div className="hero-sticky-pin" ref={pinRef}>
        <div
          className="hero-stage-card"
          id="heroStageCard"
          ref={cardRef}
          inert={heroHidden || undefined}
          aria-hidden={heroHidden || undefined}
        >
          <div className="hero-bg-layer" aria-hidden="true">
            <div className="hero-bg-photo">
              <Image
                src={backdropSrc}
                alt=""
                fill
                priority
                sizes="100vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className="hero-bg-grid" />
          </div>

          <div
            ref={innerRef}
            className={`hero-stage-inner ${hasFramedPadding ? 'has-framed-media' : ''}`}
          >
            {children}
          </div>

          <div className="hero-bottom-edge-cap" ref={capRef} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}