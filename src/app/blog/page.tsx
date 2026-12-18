import type { Metadata } from 'next';
import { getAllBlogPosts } from '@/lib/midas/blog';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { SubpageHero } from '@/components/sections/SubpageHero';
import { BlogArchiveClient } from '@/components/sections/BlogArchiveClient';

export const metadata: Metadata = {
  title: 'Environmental Insights & Compliance Guides (Blog)',
  description:
    'Actionable guides on waste management, eco-conscious living, pest prevention, and environmental regulatory compliance across Jos and Nigeria.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Environmental Insights & Compliance Guides | Spotlex World',
    description:
      'Practical environmental sanitation, compliance, and sustainability articles from Spotlex World.',
    url: '/blog',
  },
};

export default async function BlogIndexPage() {
  const posts = await getAllBlogPosts();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <SubpageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
        eyebrow="Knowledge & Compliance Hub"
        title="Environmental Insights & Compliance Dispatches"
        description="Practical guides written for homeowners, facility managers, factories, and institutions across Plateau State and Nigeria."
      />

      <section className="section">
        <div className="container">
          <BlogArchiveClient posts={posts} />
        </div>
      </section>
    </>
  );
}