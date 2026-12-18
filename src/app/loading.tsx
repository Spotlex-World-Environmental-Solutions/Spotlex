export default function LoadingPage() {
  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 64 }} aria-busy="true">
      <div className="skeleton-block" style={{ height: 280, borderRadius: 20, marginBottom: 28 }} />
      <div className="services-grid">
        <div className="skeleton-block" style={{ height: 190, borderRadius: 12 }} />
        <div className="skeleton-block" style={{ height: 190, borderRadius: 12 }} />
        <div className="skeleton-block" style={{ height: 190, borderRadius: 12 }} />
      </div>
    </div>
  );
}