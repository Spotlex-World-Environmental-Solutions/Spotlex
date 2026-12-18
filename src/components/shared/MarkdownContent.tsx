import Link from 'next/link';
import type { ReactNode } from 'react';

function sanitizeHref(rawHref: string): string | null {
  const href = rawHref.trim();
  if (
    href.startsWith('/') ||
    href.startsWith('#') ||
    href.startsWith('https://') ||
    href.startsWith('http://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:')
  ) {
    return href;
  }
  return null;
}

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={idx}>{token.slice(2, -2)}</strong>;
    }

    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const safeHref = sanitizeHref(linkMatch[2]);
      if (safeHref) {
        if (safeHref.startsWith('/')) {
          return (
            <Link key={idx} href={safeHref} className="text-link">
              {linkMatch[1]}
            </Link>
          );
        }
        return (
          <a
            key={idx}
            href={safeHref}
            target={safeHref.startsWith('http') ? '_blank' : undefined}
            rel={safeHref.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="text-link"
          >
            {linkMatch[1]}
          </a>
        );
      }
      return <span key={idx}>{linkMatch[1]}</span>;
    }

    return <span key={idx}>{token}</span>;
  });
}

export function MarkdownContent({ content }: { content: string }) {
  const blocks = content.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);

  return (
    <article className="article-prose">
      {blocks.map((block, index) => {
        if (block.startsWith('### ')) {
          return <h3 key={index}>{renderInline(block.replace(/^###\s+/, ''))}</h3>;
        }
        if (block.startsWith('## ')) {
          return <h2 key={index}>{renderInline(block.replace(/^##\s+/, ''))}</h2>;
        }
        if (block.startsWith('> ')) {
          return (
            <blockquote key={index}>
              {renderInline(block.replace(/^>\s+/gm, ''))}
            </blockquote>
          );
        }

        const lines = block.split('\n').map((l) => l.trim());
        const isOrdered = lines.every((l) => /^\d+\.\s+/.test(l));
        if (isOrdered) {
          return (
            <ol key={index}>
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.replace(/^\d+\.\s+/, ''))}</li>
              ))}
            </ol>
          );
        }

        const isUnordered = lines.every((l) => /^[-*]\s+/.test(l));
        if (isUnordered) {
          return (
            <ul key={index} className="prose-ul">
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.replace(/^[-*]\s+/, ''))}</li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{renderInline(block)}</p>;
      })}
    </article>
  );
}