export interface QuoteSubmissionPayload {
  fullName: string;
  email?: string;
  phone?: string;
  serviceSlug: string;
  serviceName: string;
  propertyType?: string;
  locationAddress?: string;
  projectDetails?: string;
  subscribeOptIn?: boolean;
  sourcePage?: string;
  idempotencyKey: string;
}

export interface MidasForwardResult {
  delivered: boolean;
  channel: 'midas-quotes-api' | 'midas-events-track' | 'fallback-hotline';
  referenceCode?: string;
}

const MIDAS_BASE_URL =
  process.env.MIDAS_API_BASE_URL?.replace(/\/$/, '') || 'https://midas.pyrexxai.com';
const MIDAS_API_KEY = process.env.MIDAS_API_KEY;

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function forwardQuoteToMidas(
  payload: QuoteSubmissionPayload
): Promise<MidasForwardResult> {
  if (!MIDAS_API_KEY || MIDAS_API_KEY.includes('replace_with')) {
    return { delivered: false, channel: 'fallback-hotline' };
  }

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${MIDAS_API_KEY}`,
    'Idempotency-Key': payload.idempotencyKey,
  };

  // 1. Primary path: Manuscript 1 Structured Quote Intake API (when live on MIDAS)
  try {
    const res = await fetchWithTimeout(`${MIDAS_BASE_URL}/api/v1/quotes`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        fullName: payload.fullName,
        email: payload.email || undefined,
        phone: payload.phone || undefined,
        serviceSlug: payload.serviceSlug,
        propertyType: payload.propertyType || 'commercial',
        location: {
          address: payload.locationAddress || 'Jos / Plateau State',
          city: 'Jos',
          state: 'Plateau',
        },
        projectDetails: payload.projectDetails || '',
        gongSlug: process.env.NEXT_PUBLIC_TOWN_CRIER_GONG || 'clean-culture',
        subscribeOptIn: Boolean(payload.subscribeOptIn),
        attribution: { sourcePage: payload.sourcePage || '/' },
      }),
    });

    if (res.ok) {
      const json = (await res.json().catch(() => ({}))) as { referenceCode?: string };
      return {
        delivered: true,
        channel: 'midas-quotes-api',
        referenceCode: json.referenceCode,
      };
    }

    if (res.status !== 404 && res.status !== 405) {
      return { delivered: false, channel: 'fallback-hotline' };
    }
  } catch {
    // Fall through cleanly on timeout / network issue
  }

  // 2. Live MIDAS v3.4 Bridge: POST /api/events/track (requires email)
  if (payload.email) {
    try {
      const eventRes = await fetchWithTimeout(`${MIDAS_BASE_URL}/api/events/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${MIDAS_API_KEY}`,
        },
        body: JSON.stringify({
          email: payload.email,
          eventName: 'spotlex.quote_requested',
          idempotencyKey: payload.idempotencyKey,
          properties: {
            fullName: payload.fullName,
            phone: payload.phone || null,
            serviceSlug: payload.serviceSlug,
            serviceName: payload.serviceName,
            propertyType: payload.propertyType || 'unspecified',
            locationAddress: payload.locationAddress || 'Jos / Plateau State',
            projectDetails: payload.projectDetails || '',
            subscribeOptIn: Boolean(payload.subscribeOptIn),
            sourcePage: payload.sourcePage || '/',
          },
        }),
      });

      if (eventRes.ok) {
        return { delivered: true, channel: 'midas-events-track' };
      }
    } catch {
      return { delivered: false, channel: 'fallback-hotline' };
    }
  }

  return { delivered: false, channel: 'fallback-hotline' };
}