"use client";

import { useInView } from "@/lib/hooks/useInView";
import "./ShowcaseSection.css";

const SHOWCASE_IMAGES = [
  {
    src: "/beautcia1.jpeg",
    alt: "Beautcia content creator showcasing beauty work",
    label: "Artists",
  },
  {
    src: "/beautcia2.jpeg",
    alt: "Beautcia content creator styling session",
    label: "Styling Session",
  },
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    alt: "Professional makeup artist at work",
    label: "MUA at Work",
  },
  {
    src: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=80",
    alt: "Nail technician perfecting a design",
    label: "Nail Artistry",
  },
  {
    src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
    alt: "Hairstylist working on a client",
    label: "Hair Styling",
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
    alt: "Beauty professional ready for a booking",
    label: "Ready for Booking",
  },
];

export function ShowcaseSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="showcase-section">
      <div ref={ref} className={`showcase-container ${isInView ? "visible" : ""}`}>
        {/* Header */}
        <div className="showcase-header">
          <div className="showcase-eyebrow">
            <div className="showcase-eyebrow-line" />
            <span className="showcase-eyebrow-text">Our Community</span>
            <div className="showcase-eyebrow-line" />
          </div>
          <h2 className="showcase-title">
            Beauty Professionals Who <span className="showcase-gradient">Trust Beautcia</span>
          </h2>
          <p className="showcase-description">
            From content creators to independent artists, see how beauty professionals
            are growing their business and connecting with clients through Beautcia.
          </p>
        </div>

        {/* Image Grid */}
        <div className="showcase-grid">
          {SHOWCASE_IMAGES.map((img, i) => (
            <div
              key={i}
              className={`showcase-card ${i === 0 || i === 3 ? "showcase-card-tall" : ""}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="showcase-card-image"
                loading="lazy"
              />
              <div className="showcase-card-overlay">
                <span className="showcase-card-label">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
