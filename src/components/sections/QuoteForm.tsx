'use client';

import { useMemo, useState } from 'react';
import { COMPANY } from '@/data/company';
import { SERVICES } from '@/data/services';

interface QuoteFormProps {
  initialServiceSlug?: string;
  sourcePage?: string;
}

export function QuoteForm({ initialServiceSlug, sourcePage = '/' }: QuoteFormProps) {
  const defaultSlug = useMemo(() => {
    if (initialServiceSlug && SERVICES.some((s) => s.slug === initialServiceSlug)) {
      return initialServiceSlug;
    }
    return SERVICES[0].slug;
  }, [initialServiceSlug]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceSlug, setServiceSlug] = useState(defaultSlug);
  const [propertyType, setPropertyType] = useState('commercial');
  const [locationAddress, setLocationAddress] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [subscribeOptIn, setSubscribeOptIn] = useState(false);
  const [websiteHp, setWebsiteHp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
    whatsappHref?: string;
  } | null>(null);

  const [idempotencyKey, setIdempotencyKey] = useState(() =>
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback(null);

    if (!email.trim() && !phone.trim()) {
      setFeedback({
        type: 'error',
        message: 'Please provide either an email address or a phone/WhatsApp number.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email: email.trim() || undefined,
          phone: phone.trim() || undefined,
          serviceSlug,
          propertyType,
          locationAddress,
          projectDetails,
          subscribeOptIn,
          sourcePage,
          idempotencyKey,
          website: websiteHp,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        referenceCode?: string;
        deliveredToMidas?: boolean;
      };

      if (!res.ok) {
        setFeedback({
          type: 'error',
          message:
            data.message ||
            `Could not submit right now. Please call ${COMPANY.contact.localPhoneDisplay}.`,
          whatsappHref: COMPANY.contact.whatsappHref,
        });
        return;
      }

      setFeedback({
        type: 'success',
        message: data.message || 'Quote request received.',
        whatsappHref: !data.deliveredToMidas ? COMPANY.contact.whatsappHref : undefined,
      });

      setFullName('');
      setEmail('');
      setPhone('');
      setLocationAddress('');
      setProjectDetails('');
      setSubscribeOptIn(false);
      setIdempotencyKey(
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`
      );
    } catch {
      setFeedback({
        type: 'error',
        message: `Network issue detected. Call ${COMPANY.contact.localPhoneDisplay} or send directly via WhatsApp.`,
        whatsappHref: COMPANY.contact.whatsappHref,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="quote-box" id="quote">
      <h3>Request Your Tailored Site Quote</h3>
      <p>Zero obligation. Receive scoping details and pricing within 24 hours.</p>

      <form onSubmit={handleSubmit}>
        {/* Honeypot anti-spam field */}
        <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
          <label htmlFor="websiteHp">Website</label>
          <input
            id="websiteHp"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={websiteHp}
            onChange={(e) => setWebsiteHp(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="fullName">Full Name or Organization *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            className="form-control"
            placeholder="e.g. Chidi Okafor / Honeyking Foods"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="quotePhone">Phone / WhatsApp</label>
            <input
              id="quotePhone"
              name="phone"
              type="tel"
              className="form-control"
              placeholder="e.g. 0803 209 7795"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="quoteEmail">Email Address</label>
            <input
              id="quoteEmail"
              name="email"
              type="email"
              className="form-control"
              placeholder="name@company.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Always 2-column side-by-side on mobile and desktop */}
        <div className="form-row-selects">
          <div className="form-group">
            <label htmlFor="serviceSlug">Service Needed *</label>
            <select
              id="serviceSlug"
              name="serviceSlug"
              className="form-control"
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
            >
              {SERVICES.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="propertyType">Property Type</label>
            <select
              id="propertyType"
              name="propertyType"
              className="form-control"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option value="commercial">Commercial / Office</option>
              <option value="residential">Residential / Estate</option>
              <option value="industrial">Industrial / Factory</option>
              <option value="institutional">School / Hospital / NGO</option>
              <option value="event">Event / Short-Term</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="locationAddress">Location / Area (e.g. Rayfield, Bukuru, Jos)</label>
          <input
            id="locationAddress"
            name="locationAddress"
            type="text"
            className="form-control"
            placeholder="Street or neighborhood in Jos / Plateau State"
            value={locationAddress}
            onChange={(e) => setLocationAddress(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="projectDetails">Scope &amp; Preferred Timing</label>
          <textarea
            id="projectDetails"
            name="projectDetails"
            rows={3}
            className="form-control"
            placeholder="Briefly describe facility size, frequency, or urgent deadlines..."
            value={projectDetails}
            onChange={(e) => setProjectDetails(e.target.value)}
          />
        </div>

        <label className="form-checkbox-row">
          <input
            type="checkbox"
            checked={subscribeOptIn}
            onChange={(e) => setSubscribeOptIn(e.target.checked)}
          />
          <span>Also subscribe me to Clean Culture Weekly compliance tips &amp; updates.</span>
        </label>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%' }}
          disabled={submitting}
        >
          {submitting ? 'Submitting Quote Request...' : 'Request 24-Hour Quote'}
        </button>

        {feedback && (
          <div className={`form-status ${feedback.type}`} role="status" aria-live="polite">
            <p>{feedback.message}</p>
            {feedback.whatsappHref && (
              <p style={{ marginTop: 8 }}>
                <a
                  href={feedback.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline' }}
                >
                  Open Instant WhatsApp Dispatch &rarr;
                </a>
              </p>
            )}
          </div>
        )}
      </form>
    </div>
  );
}