"use client";

import { useState, useEffect } from "react";
import { useInView } from "@/lib/hooks/useInView";
import { fetchSiteContentClient, getSettingValue } from "@/lib/cms";
import "./ShowcaseSection.css";

interface ShowcaseImage {
  src: string;
  alt: string;
  label: string;
}

const DEFAULT_IMAGES: ShowcaseImage[] = [
  {
    src: "/beautcia1.jpeg",
    alt: "Beautcia content creator showcasing beauty work",
    label: "Artists",
  },
  {
    src: "https://res.cloudinary.com/dawrwdnvn/image/upload/v1785246629/henna_q6vowg.jpg",
    alt: "Henna artist creating intricate designs",
    label: "Henna Artistry",
  },
  {
    src: "https://res.cloudinary.com/dawrwdnvn/image/upload/v1785246630/massage_ijtgea.jpg",
    alt: "Massage therapist during a session",
    label: "Massage Therapy",
  },
  {
    src: "https://res.cloudinary.com/dawrwdnvn/image/upload/v1785246630/tattoo_s5fnaw.jpg",
    alt: "Tattoo artist at work",
    label: "Tattoo Art",
  },
  {
    src: "https://res.cloudinary.com/dawrwdnvn/image/upload/v1785246631/facial_zelh1w.jpg",
    alt: "Facial treatment in progress",
    label: "Facial Treatment",
  },
  {
    src: "https://res.cloudinary.com/dawrwdnvn/image/upload/v1785246631/waxing_fatm7a.jpg",
    alt: "Waxing session with a beauty professional",
    label: "Waxing",
  },
  {
    src: "https://res.cloudinary.com/dawrwdnvn/image/upload/v1785246631/tinting_dybidh.jpg",
    alt: "Brow and lash tinting service",
    label: "Tinting",
  },
];

const DEFAULTS = {
  title: 'Beauty Professionals Who Trust Beautcia',
  description: 'From content creators to independent artists, see how beauty professionals are growing their business and connecting with clients through Beautcia.',
};

export function ShowcaseSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [header, setHeader] = useState(DEFAULTS);
  const [images, setImages] = useState<ShowcaseImage[]>(DEFAULT_IMAGES);

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      // Showcase header settings
      const title = getSettingValue(content.settings, 'showcase', 'title');
      const description = getSettingValue(content.settings, 'showcase', 'description');
      if (title || description) {
        setHeader({
          title: title || DEFAULTS.title,
          description: description || DEFAULTS.description,
        });
      }
      // Showcase content items
      const items = content.contentItems['showcase'];
      if (items && items.length > 0) {
        const mapped = items
          .filter((i: any) => i.isActive)
          .sort((a: any, b: any) => a.order - b.order)
          .map((item: any) => ({
            src: item.data.imageUrl ?? '',
            alt: item.data.alt ?? '',
            label: item.data.label ?? '',
          }));
        if (mapped.length > 0) setImages(mapped);
      }
    });
  }, []);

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
            {header.title.includes('Trust Beautcia') ? (
              <>{header.title.split(' Trust Beautcia')[0]} <span className="showcase-gradient">Trust Beautcia</span></>
            ) : (
              header.title
            )}
          </h2>
          <p className="showcase-description">
            {header.description}
          </p>
        </div>

        {/* Image Grid */}
        <div className="showcase-grid">
          {images.map((img, i) => (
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
