import { FALLBACK_EDITORIAL_POSTS, type BlogPost } from '@/data/editorial';

const MIDAS_BASE_URL =
  process.env.MIDAS_API_BASE_URL?.replace(/\/$/, '') || 'https://midas.pyrexxai.com';
const MIDAS_API_KEY = process.env.MIDAS_API_KEY;

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (!MIDAS_API_KEY || MIDAS_API_KEY.includes('replace_with')) {
    return FALLBACK_EDITORIAL_POSTS;
  }

  try {
    const res = await fetch(`${MIDAS_BASE_URL}/api/v1/public/blog/posts`, {
      headers: { Authorization: `Bearer ${MIDAS_API_KEY}` },
      next: { tags: ['blog'], revalidate: 3600 },
    });

    if (!res.ok) {
      return FALLBACK_EDITORIAL_POSTS;
    }

    const data = (await res.json()) as { posts?: BlogPost[] };
    if (Array.isArray(data.posts) && data.posts.length > 0) {
      return data.posts;
    }
  } catch {
    // Graceful fallback keeps blog online during MIDAS Stage 2 rollout
  }

  return FALLBACK_EDITORIAL_POSTS;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  if (MIDAS_API_KEY && !MIDAS_API_KEY.includes('replace_with')) {
    try {
      const res = await fetch(
        `${MIDAS_BASE_URL}/api/v1/public/blog/posts/${encodeURIComponent(slug)}`,
        {
          headers: { Authorization: `Bearer ${MIDAS_API_KEY}` },
          next: { tags: ['blog', `blog-${slug}`], revalidate: 3600 },
        }
      );

      if (res.ok) {
        const data = (await res.json()) as { post?: BlogPost };
        if (data.post) return data.post;
      }
    } catch {
      // Fallback below
    }
  }

  return FALLBACK_EDITORIAL_POSTS.find((post) => post.slug === slug);
}