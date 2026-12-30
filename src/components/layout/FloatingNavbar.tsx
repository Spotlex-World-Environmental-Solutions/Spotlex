'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { COMPANY } from '@/data/company';
import { CloseIcon, MenuIcon, UserCheckIcon } from '@/components/shared/Icons';
import { SpotlexLogo } from '@/components/shared/SpotlexLogo';

interface FloatingNavbarProps {
  logoSrc: string;
}

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About & History' },
  { href: '/services', label: 'Services' },
  { href: '/clean-culture-club', label: 'Clean Culture Club' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function FloatingNavbar({ logoSrc }: FloatingNavbarProps) {
  const pathname = usePathname();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const [navMode, setNavMode] = useState<'flush' | 'squircle'>('flush');

  const drawerOpen = openAtPath === pathname;

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenAtPath(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  useEffect(() => {
    let rafId = 0;

    const updateNavCornerState = () => {
      rafId = 0;
      const trackEl = document.getElementById('heroCollapseTrack');
      const cardEl = document.getElementById('heroStageCard');
      const navCard = document.getElementById('floatingNavCard');

      if (!trackEl || !cardEl || !navCard) {
        setNavMode('squircle');
        return;
      }

      const fullH = cardEl.offsetHeight;
      const navBottom = navCard.getBoundingClientRect().bottom;
      const trackTop = trackEl.getBoundingClientRect().top;
      const travel = Math.max(0, Math.min(fullH, navBottom - trackTop));
      const progress = fullH > 0 ? travel / fullH : 1;

      // Stay sharp-edged until bottom of hero merges directly into bottom of navbar
      setNavMode(progress >= 0.965 ? 'squircle' : 'flush');
    };

    const onScrollOrResize = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateNavCornerState);
    };

    rafId = window.requestAnimationFrame(updateNavCornerState);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [pathname]);

  return (
    <>
      <div className="floating-nav-wrap">
        <header
          id="floatingNavCard"
          className={`floating-nav-card ${navMode === 'flush' ? 'is-hero-flush' : 'is-squircle'}`}
          aria-label="Primary Header"
        >
          <div className="header-inner">
            <Link href="/" className="brand" aria-label="Spotlex World Home">
              <SpotlexLogo logoSrc={logoSrc} height={42} decorative />
            </Link>

            <nav className="nav-menu" aria-label="Primary Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="header-actions">
              <Link href="/contact#quote" className="btn btn-primary btn-header-cta btn-hide-mobile">
                Request a Quote
              </Link>
              <a
                href={COMPANY.subdomains.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-green btn-header-cta"
              >
                <span>Dashboard</span>
                <UserCheckIcon size={15} />
              </a>
              <button
                type="button"
                className="mobile-toggle"
                aria-expanded={drawerOpen}
                aria-controls="mobileDrawerNav"
                aria-label="Open navigation menu"
                onClick={() => setOpenAtPath(pathname)}
              >
                <MenuIcon size={20} />
              </button>
            </div>
          </div>
        </header>
      </div>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenAtPath(null);
          }}
        >
          <div className="mobile-drawer" id="mobileDrawerNav">
            <div className="mobile-drawer-header">
              <SpotlexLogo logoSrc={logoSrc} height={36} decorative />
              <button
                type="button"
                className="mobile-toggle"
                style={{ display: 'inline-flex' }}
                aria-label="Close navigation menu"
                onClick={() => setOpenAtPath(null)}
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <nav className="mobile-drawer-links" aria-label="Mobile Navigation Links">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`mobile-drawer-link ${isActive ? 'active' : ''}`}
                    onClick={() => setOpenAtPath(null)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/coverage"
                className="mobile-drawer-link"
                onClick={() => setOpenAtPath(null)}
              >
                Plateau Coverage Areas
              </Link>
              <Link
                href="/vacancies"
                className="mobile-drawer-link"
                onClick={() => setOpenAtPath(null)}
              >
                Vacancies
              </Link>
              <a
                href={COMPANY.subdomains.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-drawer-link"
              >
                Shop &amp; Courses
              </a>
            </nav>

            <div className="mobile-drawer-actions">
              <Link
                href="/contact#quote"
                className="btn btn-primary"
                onClick={() => setOpenAtPath(null)}
              >
                Request a Quote
              </Link>
              <a
                href={COMPANY.subdomains.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-green"
              >
                Client Waste Portal
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}