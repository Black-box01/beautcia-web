"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { TESTIMONIALS } from "@/data";
import { fetchTestimonialsClient } from "@/lib/cms";
import type { Testimonial } from "@/lib/types";
import { useInView } from "@/lib/hooks/useInView";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import "./TestimonialsSection.css";

export function TestimonialsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS);

  useEffect(() => {
    fetchTestimonialsClient().then((data) => {
      if (data.length > 0) setTestimonials(data);
    });
  }, []);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  const scrollBy = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector(".testimonial-card")?.clientWidth ?? 360;
    const gap = 24;
    const amount = cardWidth + gap;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  // Auto-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || isPaused) return;

    autoScrollRef.current = setInterval(() => {
      if (!el) return;
      // If near the end, jump back to start seamlessly
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 10) {
        el.scrollTo({ left: 0, behavior: "instant" });
      } else {
        el.scrollBy({ left: 1, behavior: "auto" });
      }
    }, 30);

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };
  }, [isPaused]);

  // Update buttons on scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    updateScrollButtons();
    return () => el.removeEventListener("scroll", updateScrollButtons);
  }, [updateScrollButtons]);

  return (
    <section id="stories" className="testimonials-section">
      <div className="testimonials-container">
        {/* Header */}
        <div ref={ref} className={`testimonials-header ${isInView ? "visible" : ""}`}>
          <div className="testimonials-eyebrow">
            <div className="testimonials-eyebrow-line" />
            <span className="testimonials-eyebrow-text">Success Stories</span>
            <div className="testimonials-eyebrow-line" />
          </div>
          <h2 className="testimonials-title">
            Beautcia Success Stories
          </h2>
          <p className="testimonials-description">
            Beauty professionals and clients share how Beautcia makes their
            lives easier.
          </p>
        </div>

        {/* Carousel */}
        <div
          className={`testimonials-carousel ${isInView ? "visible" : ""}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Arrow */}
          <button
            className={`testimonials-arrow testimonials-arrow-left ${canScrollLeft ? "show" : ""}`}
            onClick={() => scrollBy("left")}
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Scrollable Track */}
          <div className="testimonials-track" ref={scrollRef}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                {/* Stars */}
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <svg
                      key={j}
                      className={`testimonial-star ${j < testimonial.rating ? "filled" : "empty"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="testimonial-rating">
                    {testimonial.rating}/5
                  </span>
                </div>

                {/* Quote */}
                <p className="testimonial-quote">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {testimonial.avatar && (testimonial.avatar.startsWith('http') || testimonial.avatar.startsWith('/')) ? (
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={48}
                        height={48}
                        className="testimonial-avatar-image"
                      />
                    ) : (
                      testimonial.avatar
                    )}
                  </div>
                  <div>
                    <h4 className="testimonial-name">{testimonial.name}</h4>
                    <p className="testimonial-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            className={`testimonials-arrow testimonials-arrow-right ${canScrollRight ? "show" : ""}`}
            onClick={() => scrollBy("right")}
            aria-label="Scroll right"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
