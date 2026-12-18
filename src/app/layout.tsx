import type { Metadata, Viewport } from 'next';
import { Open_Sans, Poppins } from 'next/font/google';
import Script from 'next/script';
import { COMPANY, SITE_URL } from '@/data/company';
import { resolveMediaSlot } from '@/lib/media';
import { buildOrganizationGraph } from '@/lib/seo/jsonld';
import { TopBar } from '@/components/layout/TopBar';
import { FloatingNavbar } from '@/components/layout/FloatingNavbar';
import { Footer } from '@/components/layout/Footer';
import { MidasConcierge } from '@/components/shared/MidasConcierge';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-open-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0e4d29',
};

const resolvedLogoPath = resolveMediaSlot('logo').src;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [{ url: resolvedLogoPath, type: 'image/png' }],
    shortcut: [resolvedLogoPath],
    apple: [{ url: resolvedLogoPath, type: 'image/png' }],
  },
  title: {
    default: 'Spotlex World – Environmental Solutions, Waste & Cleaning Services in Jos, Nigeria',
    template: '%s | Spotlex World Environmental Solutions',
  },
  description:
    'Trusted for over 25 years across Jos, Plateau State & Nigeria. Commercial cleaning, waste management, fumigation, septic evacuation, environmental consultancy, training, workspaces & eco-products.',
  keywords: [
    'Spotlex World',
    'waste management Jos',
    'cleaning company Plateau State',
    'fumigation and pest control Jos',
    'septic tank evacuation Rayfield Jos',
    'environmental consultancy Nigeria',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: SITE_URL,
    siteName: COMPANY.fullName,
    title: 'Spotlex World – Leading a Clean Culture in Your Interest',
    description:
      '9 integrated environmental & facility solutions across Jos and Plateau State. Over 25 years active since 2001.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spotlex World – Environmental Solutions in Jos, Nigeria',
    description:
      'Inspection-ready cleaning, licensed waste management, fumigation, septic services, and environmental audits.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const logoAsset = resolveMediaSlot('logo');
  const orgJsonLd = buildOrganizationGraph();

  return (
    <html
      lang="en-NG"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${openSans.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        <TopBar />
        <FloatingNavbar logoSrc={logoAsset.src} />

        <main id="main-content">{children}</main>

        <Footer logoSrc={logoAsset.src} />
        <MidasConcierge />

        <Script
          src="https://midas-aem.vercel.app/api/public/town-crier/widget.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}