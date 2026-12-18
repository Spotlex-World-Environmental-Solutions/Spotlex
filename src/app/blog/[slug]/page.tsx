import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COMPANY } from '@/data/company';
import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/midas/blog';
import { buildBlogPostJsonLd } from '@/lib/seo/jsonld';
import { getServiceBySlug } from '@/data/services';
import { resolveMediaSlot } from '@/lib/media';
import { SubpageHero } from '@/components/sections/SubpageHero';
import { MarkdownContent } from '@/components/shared/MarkdownContent';
import { TownCrierEmbed } from '@/components/shared/TownCrierEmbed';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.seo.metaTitle,
    description: post.seo.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.seo.metaTitle,
      description: post.seo.metaDescription,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: post.coverImage ? [{ url: post.coverImage.url, alt: post.coverImage.alt }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = buildBlogPostJsonLd(post);
  const authorMedia = resolveMediaSlot('authorFemi');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SubpageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: post.category.name },
        ]}
        eyebrow={`${post.category.name} • ${post.seo.readingTimeMinutes} min read`}
        title={post.title}
        description={`By ${post.author.name} (${post.author.credentials}) • Published ${new Date(
          post.publishedAt
        ).toLocaleDateString('en-NG', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}`}
        image={post.coverImage ? { src: post.coverImage.url, alt: post.coverImage.alt } : undefined}
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 840 }}>
          <div className="aeo-answer-box">
            <span className="aeo-answer-label">Key Takeaway &bull; Answer Summary</span>
            <p>{post.aeo.directAnswerSummary}</p>
          </div>

          <MarkdownContent content={post.content} />

          <div className="author-eeat-card" style={{ marginTop: 36 }}>
            {authorMedia.exists ? (
              <Image
                src={authorMedia.src}
                alt={authorMedia.alt}
                width={66}
                height={66}
                style={{ borderRadius: '999px', objectFit: 'cover', flex: 'none' }}
              />
            ) : (
              <span className="author-avatar-fallback" aria-hidden="true">
                FK
              </span>
            )}
            <div>
              <h2 style={{ fontSize: 16 }}>
                {post.author.name} ({post.author.credentials})
              </h2>
              <p style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--primary)' }}>
                {post.author.role}
              </p>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 4 }}>
                {COMPANY.leadership.bio}
              </p>
            </div>
          </div>

          {post.aeo.faqs.length > 0 && (
            <div style={{ marginTop: 36 }}>
              <h2 style={{ fontSize: 22, marginBottom: 14 }}>Frequently Asked Questions</h2>
              <div className="faq-list">
                {post.aeo.faqs.map((faq) => (
                  <div key={faq.question} className="faq-item">
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {post.relatedServiceSlugs.length > 0 && (
            <div className="info-panel" style={{ marginTop: 36 }}>
              <h3>Related Spotlex Services</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {post.relatedServiceSlugs.map((serviceSlug) => {
                  const service = getServiceBySlug(serviceSlug);
                  if (!service) return null;
                  return (
                    <Link
                      key={serviceSlug}
                      href={`/services/${serviceSlug}`}
                      className="btn btn-outline-green"
                    >
                      {service.shortTitle} &rarr;
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div className="newsletter-strip-card" style={{ marginTop: 40 }}>
            <div className="newsletter-strip-copy">
              <span className="section-subtitle">Clean Culture Weekly</span>
              <h3>Stay Ahead of Environmental Best Practices</h3>
              <p>Get new guides and compliance updates from Spotlex World.</p>
            </div>
            <div className="town-crier-embed-light">
              <TownCrierEmbed variant="light" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}