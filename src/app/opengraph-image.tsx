import { ImageResponse } from 'next/og';
import { COMPANY } from '@/data/company';

export const alt = 'Spotlex World Environmental Solutions — Jos, Plateau State, Nigeria';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0d4625 0%, #146c3b 58%, #1b8147 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 18px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(255, 255, 255, 0.28)',
              color: '#dcf6b2',
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Jos &amp; Plateau State, Nigeria &bull; Est. {COMPANY.foundedYear}
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#a3e635' }}>
            {COMPANY.contact.primaryPhoneDisplay}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            {COMPANY.fullName}
          </div>
          <div style={{ fontSize: 28, color: '#e6f4eb', lineHeight: 1.35, maxWidth: '920px' }}>
            {COMPANY.tagline} — Commercial Cleaning, Waste Compliance, Fumigation, Septic &amp;
            Environmental Audits.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
            borderTop: '1px solid rgba(255, 255, 255, 0.22)',
            paddingTop: '24px',
            fontSize: 22,
            color: '#dcf6b2',
            fontWeight: 600,
          }}
        >
          <span>25+ Years Active</span>
          <span>&bull;</span>
          <span>9 Integrated Service Lines</span>
          <span>&bull;</span>
          <span>7,050+ Services Delivered</span>
        </div>
      </div>
    ),
    { ...size }
  );
}