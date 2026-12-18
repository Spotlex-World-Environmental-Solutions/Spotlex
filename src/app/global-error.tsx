'use client';

export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-NG">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          background: '#f7faf8',
          color: '#111a14',
        }}
      >
        <div
          style={{
            maxWidth: 560,
            background: '#ffffff',
            border: '1px solid #dfe8e2',
            borderRadius: 16,
            padding: 36,
            textAlign: 'center',
          }}
        >
          <h1 style={{ fontSize: 24, marginBottom: 12 }}>Spotlex World Service Recovery</h1>
          <p style={{ fontSize: 15, color: '#526057', marginBottom: 24 }}>
            We encountered an unexpected application error. Click below to reload, or call our
            hotline at +234 803 209 7795.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              background: '#146c3b',
              color: '#ffffff',
              border: 'none',
              borderRadius: 8,
              padding: '12px 22px',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}