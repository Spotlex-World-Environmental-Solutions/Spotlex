import { COMPANY, SITE_URL } from '@/data/company';
import { SERVICES } from '@/data/services';
import { getAllBlogPosts } from '@/lib/midas/blog';

export const revalidate = 3600;

export async function GET() {
  const posts = await getAllBlogPosts();

  const sections: string[] = [
    `# ${COMPANY.fullName} — Complete Knowledge Base`,
    `Canonical URL: ${SITE_URL}`,
    `Legal Entity: ${COMPANY.legalName}`,
    `Address: ${COMPANY.address.formatted}`,
    `Coverage Hub: ${SITE_URL}/coverage (Rayfield, Bukuru, Jos North, Jos South, Dadin Kowa, Plateau State)`,
    `Phone: ${COMPANY.contact.primaryPhoneDisplay} / ${COMPANY.contact.secondaryPhoneDisplay}`,
    `Email: ${COMPANY.contact.email}`,
    `Leadership: ${COMPANY.leadership.name} (${COMPANY.leadership.credentials}) — ${COMPANY.leadership.bio}`,
    ``,
    `## Detailed Service Catalog`,
    ...SERVICES.flatMap((s) => [
      `### ${s.name} (${SITE_URL}/services/${s.slug})`,
      s.directAnswer,
      `Deliverables: ${s.deliverables.join('; ')}`,
      ...s.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`),
      ``,
    ]),
    `## Clean Culture Club CSR Pillars`,
    ...COMPANY.cleanCulturePrograms.map((p) => `- **${p.title}**: ${p.summary}`),
    ``,
    `## Recent Environmental Insights`,
    ...posts.map(
      (p) => `- **${p.title}** (${SITE_URL}/blog/${p.slug}): ${p.aeo.directAnswerSummary}`
    ),
  ];

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}