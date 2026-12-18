'use client';

import { useRef } from 'react';
import { COMPANY } from '@/data/company';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/shared/Icons';

export function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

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
          onClick={() => scrollByCard(-1)}
        >
          <ChevronLeftIcon size={18} />
        </button>
        <button
          type="button"
          className="carousel-btn"
          aria-label="Next testimonial"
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