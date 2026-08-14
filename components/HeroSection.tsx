"use client";

import { useState, useEffect } from "react";
import { HERO_FEATURES } from "@/data";
import { fetchSiteContentClient, getHeroFeatures } from "@/lib/cms";
import type { HeroFeature } from "@/lib/cms";
import { StoreButtons } from "@/components/ui";
import {
  Sparkles,
  Smartphone,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";
import "./HeroSection.css";

const ICON_MAP: Record<string, React.ReactNode> = {
  easy: <Sparkles size={20} />,
  platform: <Smartphone size={20} />,
  secure: <ShieldCheck size={20} />,
  responsive: <LayoutDashboard size={20} />,
};

export function HeroSection() {
  const [features, setFeatures] = useState<HeroFeature[]>(HERO_FEATURES);

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      const mapped = getHeroFeatures(content.contentItems);
      if (mapped.length > 0) setFeatures(mapped);
    });
  }, []);
  return (
    <section className="hero-section">
      {/* Video Background */}
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
      >
        <source src="/beautcia.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-container">
        {/* Centered Content */}
        <div className="hero-content">
          {/* Eyebrow */}
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">
              Your Beauty Business, Simplified
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-title">
            Get Paid Before the Customer <span className="text-gradient">Even Sits in Your Chair</span>
          </h1>

          {/* Lead */}
          <p className="hero-lead">
            Your clients aren't booking because they can still cancel without
            consequence. Let's make sure every appointment is secure. Bookings
            are only confirmed after payment — no DMs required.
          </p>

          {/* Subtitle */}
          <p className="hero-subtitle">
            For MUAs, Nail Techs, Hairstylists, Barbers, Tattoo Artists, Henna Artists, Estheticians, Aestheticians &amp; Wellness Professionals
          </p>

          {/* Store Buttons */}
          <StoreButtons size="lg" variant="dark" />
        </div>

        {/* Feature strip */}
        <div className="hero-features">
          {features.map((feature) => (
            <div key={feature.id} className="hero-feature">
              <div className="hero-feature-icon">
                {ICON_MAP[feature.icon]}
              </div>
              <div>
                <h3 className="hero-feature-title">{feature.title}</h3>
                <p className="hero-feature-desc">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
