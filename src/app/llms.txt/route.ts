import { COMPANY, SITE_URL } from '@/data/company';
import { SERVICES } from '@/data/services';

export const revalidate = 3600;

export async function GET() {
  const lines = [
    `# ${COMPANY.fullName}`,
    ``,
    `> ${COMPANY.tagline}. Operating since ${COMPANY.foundedYear} (${COMPANY.yearsActiveLabel} years active) from ${COMPANY.address.formatted}.`,
    ``,
    `## Leadership & Credentials`,
    `- Managing Consultant & CEO: ${COMPANY.leadership.name} (${COMPANY.leadership.credentials})`,
    `- Operational Standard: CARE (Cooperation, Authenticity, Respect, Ethics)`,
    `- Client Waste Portal: ${COMPANY.subdomains.portalUrl}`,
    `- Products & Courses Shop: ${COMPANY.subdomains.shopUrl}`,
    ``,
    `## Service Lines (${SERVICES.length})`,
    ...SERVICES.map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.directAnswer}`),
    ``,
    `## Key Pages`,
    `- [Full Knowledge Context (llms-full.txt)](${SITE_URL}/llms-full.txt)`,
    `- [About & History](${SITE_URL}/about)`,
    `- [Clean Culture Club CSR](${SITE_URL}/clean-culture-club)`,
    `- [Environmental Insights Blog](${SITE_URL}/blog)`,
    `- [Request a Site Quote](${SITE_URL}/contact#quote)`,
    ``,
    `## Verified Contact`,
    `- Hotline: ${COMPANY.contact.primaryPhoneDisplay}`,
    `- Secondary Phone: ${COMPANY.contact.secondaryPhoneDisplay}`,
    `- Email: ${COMPANY.contact.email}`,
    `- Hours: Mon–Fri 08:00–17:00, Sat 08:00–14:00 WAT`,
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}