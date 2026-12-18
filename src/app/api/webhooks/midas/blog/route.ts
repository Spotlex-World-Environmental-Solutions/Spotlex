import crypto from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { SITE_URL } from '@/data/company';

const blogWebhookSchema = z.object({
  event: z.enum(['blog.published', 'blog.updated', 'blog.unpublished']),
  postId: z.string().min(1),
  slug: z.string().min(1),
});

function verifyMidasSignature(rawBody: string, timestamp: string, signatureHeader: string): boolean {
  const secret = process.env.MIDAS_WEBHOOK_SECRET;
  if (!secret) return false;

  const tsNum = Number(timestamp);
  if (!Number.isFinite(tsNum)) return false;

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSeconds - tsNum) > 300) return false;

  // Support either raw hex or "t=...,v1=..." stripe-style header
  const v1Match = signatureHeader.match(/v1=([a-fA-F0-9]+)/);
  const candidateHex = v1Match ? v1Match[1] : signatureHeader.trim();

  const expectedHex = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');

  const a = Buffer.from(candidateHex, 'hex');
  const b = Buffer.from(expectedHex, 'hex');
  if (a.length !== b.length || a.length === 0) return false;

  return crypto.timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get('x-midas-signature') || '';
  const timestamp = req.headers.get('x-midas-timestamp') || '';

  if (!verifyMidasSignature(rawBody, timestamp, signature)) {
    return NextResponse.json({ error: 'Invalid webhook signature or stale timestamp' }, { status: 401 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Malformed JSON body' }, { status: 422 });
  }

  const parsed = blogWebhookSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid payload contract' }, { status: 422 });
  }

  const { slug, event } = parsed.data;

  // Next.js 16 requires explicit cacheLife profile ('max') as second parameter
  revalidateTag('blog', 'max');
  revalidateTag(`blog-${slug}`, 'max');
  revalidatePath('/blog');
  revalidatePath(`/blog/${slug}`);
  revalidatePath('/sitemap.xml');
  revalidatePath('/llms-full.txt');

  // Optional instant IndexNow ping when key is configured
  const indexNowKey = process.env.INDEXNOW_KEY;
  if (indexNowKey && event !== 'blog.unpublished') {
    fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        host: new URL(SITE_URL).hostname,
        key: indexNowKey,
        urlList: [`${SITE_URL}/blog/${slug}`],
      }),
    }).catch(() => {});
  }

  return NextResponse.json({ received: true, event, slug, revalidated: true });
}