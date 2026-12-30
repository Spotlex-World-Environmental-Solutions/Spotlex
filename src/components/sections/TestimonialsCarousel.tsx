'use client';

import { useEffect, useRef, useState } from 'react';
import { COMPANY } from '@/data/company';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/shared/Icons';

export function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const update = () =>
      setBounds({
        start: el.scrollLeft <= 4,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
      });

    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  function scrollByCard(direction: -1 | 1) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 360, behavior: 'smooth' });
  }

  return (
    <div>
      <div className="testimonials-controls">
        <button
          type="button"
          className="carousel-btn"
          aria-label="Previous testimonial"
          disabled={bounds.start}
          onClick={() => scrollByCard(-1)}
        >
          <ChevronLeftIcon size={18} />
        </button>
        <button
          type="button"
          className="carousel-btn"
          aria-label="Next testimonial"
          disabled={bounds.end}
          onClick={() => scrollByCard(1)}
        >
          <ChevronRightIcon size={18} />
        </button>
      </div>

      <div
        ref={trackRef}
        className="testimonials-track"
        tabIndex={0}
        aria-label="Verified client testimonials"
      >
        {COMPANY.testimonials.map((item) => (
          <article key={item.author} className="testimonial-card">
            <div>
              <div className="testimonial-top-row">
                <span className="testimonial-sector">{item.sector}</span>
                <span className="testimonial-verified">&#10003; Verified Client</span>
              </div>
              <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
            </div>
            <div>
              <div className="testimonial-author">{item.author}</div>
              <div className="testimonial-role">{item.role}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}