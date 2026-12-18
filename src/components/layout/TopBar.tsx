import { COMPANY } from '@/data/company';

export function TopBar() {
  return (
    <div className="top-bar" id="topBar">
      <div className="container top-bar-inner">
        <div className="top-bar-group">
          <div className="top-bar-item">
            <strong>Hotline:</strong>
            <a href={COMPANY.contact.primaryPhoneHref}>{COMPANY.contact.primaryPhoneDisplay}</a>
          </div>
          <div className="top-bar-item">
            <strong>Location:</strong>
            <span>{COMPANY.address.formatted}</span>
          </div>
        </div>
        <div className="top-bar-item top-bar-hide-sm">
          <span>{COMPANY.tagline}</span>
        </div>
      </div>
    </div>
  );
}