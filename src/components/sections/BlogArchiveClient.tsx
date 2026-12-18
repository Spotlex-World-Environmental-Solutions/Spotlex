'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { BlogPost } from '@/data/editorial';

export function BlogArchiveClient({ posts }: { posts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const post of posts) {
      map.set(post.category.slug, post.category.name);
    }
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [posts]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return posts;
    return posts.filter((post) => post.category.slug === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <>
      <div className="filter-pill-bar" role="tablist" aria-label="Filter articles by category">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          className={`filter-pill ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          All Insights ({posts.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.slug}
            className={`filter-pill ${selectedCategory === cat.slug ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="posts-grid">
        {filtered.map((post) => (
          <article key={post.slug} className="post-card">
            <div>
              <span className="post-date">
                {post.category.name} &bull;{' '}
                {new Date(post.publishedAt).toLocaleDateString('en-NG', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
            </div>
            <Link href={`/blog/${post.slug}`} className="text-link">
              Read Full Article &rarr;
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}