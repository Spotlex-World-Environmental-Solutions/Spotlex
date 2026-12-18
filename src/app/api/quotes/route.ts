import { NextResponse } from 'next/server';
import { z } from 'zod';
import { COMPANY } from '@/data/company';
import { getServiceBySlug } from '@/data/services';
import { forwardQuoteToMidas } from '@/lib/midas/client';

const quoteSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Please provide your name or organization.').max(140),
    email: z.string().trim().email('Please provide a valid email address.').optional(),
    phone: z.string().trim().min(7, 'Please enter a valid phone number.').max(30).optional(),
    serviceSlug: z.string().trim().min(2),
    propertyType: z.string().trim().max(40).optional(),
    locationAddress: z.string().trim().max(240).optional(),
    projectDetails: z.string().trim().max(2000).optional(),
    subscribeOptIn: z.boolean().optional(),
    sourcePage: z.string().trim().max(200).optional(),
    idempotencyKey: z.string().trim().min(6).max(128),
    website: z.string().optional(),
  })
  .refine((data) => Boolean(data.email || data.phone), {
    message: 'Provide at least an email address or a phone number.',
    path: ['phone'],
  });

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || entry.resetAt < now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX) return false;
  entry.count += 1;
  return true;
}

export async function POST(req: Request) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, message: `Too many requests. Please call ${COMPANY.contact.localPhoneDisplay}.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid JSON request.' }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message || 'Invalid form fields.' },
      { status: 400 }
    );
  }

  const { website, ...quotePayload } = parsed.data;
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: 'Quote request received.' });
  }

  const service = getServiceBySlug(quotePayload.serviceSlug);
  const serviceName = service ? service.name : quotePayload.serviceSlug;

  const midasResult = await forwardQuoteToMidas({
    ...quotePayload,
    serviceName,
  });

  if (midasResult.delivered) {
    return NextResponse.json({
      ok: true,
      deliveredToMidas: true,
      referenceCode: midasResult.referenceCode,
      message: midasResult.referenceCode
        ? `Quote request ${midasResult.referenceCode} logged for ${quotePayload.fullName} (${serviceName}). Expect follow-up within 24 hours.`
        : `Thank you, ${quotePayload.fullName}. Your ${serviceName} quote request has been queued via MIDAS. Need urgent dispatch? Call ${COMPANY.contact.localPhoneDisplay}.`,
    });
  }

  return NextResponse.json({
    ok: true,
    deliveredToMidas: false,
    message: `Request noted for ${quotePayload.fullName} (${serviceName}). For immediate confirmation, please tap WhatsApp below or call ${COMPANY.contact.localPhoneDisplay}.`,
  });
}