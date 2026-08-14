"use client";

import { useState, useEffect } from "react";
import { FEATURES } from "@/data";
import { fetchSiteContentClient } from "@/lib/cms";
import { useInView } from "@/lib/hooks/useInView";
import Image from "next/image";
import "./FeaturesSection.css";

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  calendar: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="28" height="28">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
    </svg>
  ),
  users: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="28" height="28">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
    </svg>
  ),
  "credit-card": (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="28" height="28">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
    </svg>
  ),
  bell: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="28" height="28">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
    </svg>
  ),
  image: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="28" height="28">
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
  ),
  tag: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="28" height="28">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
    </svg>
  ),
};

export function FeaturesSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [features, setFeatures] = useState<FeatureItem[]>(FEATURES);

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      const items = content.contentItems["features"];
      if (items && items.length > 0) {
        const mapped = items
          .filter((i: any) => i.isActive)
          .sort((a: any, b: any) => a.order - b.order)
          .map((item: any, i: number) => ({
            id: i + 1,
            title: item.data.title ?? "",
            description: item.data.description ?? "",
            icon: item.data.icon ?? "calendar",
          }));
        setFeatures(mapped);
      }
    });
  }, []);

  return (
    <section id="features" className="features-section">
      <div className="features-container">
        {/* Header */}
        <div ref={ref} className={`features-header ${isInView ? "visible" : ""}`}>
          <div className="features-eyebrow">
            <div className="features-eyebrow-line" />
            <span className="features-eyebrow-text">Features</span>
            <div className="features-eyebrow-line" />
          </div>
          <h2 className="features-title">
            Everything You Need in One App
          </h2>
          <p className="features-description">
            Build your reputation with verified client reviews and grow your
            visibility in the beauty community.
          </p>
        </div>

        {/* Feature grid */}
        <div className="features-grid">
          {features.map((feature, i) => (
            <div
              key={feature.id}
              className={`feature-card ${isInView ? "visible" : ""}`}
              style={{ transitionDelay: `${i * 80 + 200}ms` }}
            >
              <div className="feature-card-icon">
                {ICON_MAP[feature.icon]}
              </div>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-description">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Feature visual banner */}
        <div className="features-banner">
          <div className="features-banner-images">
            <div className="features-banner-img">
              <Image
                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80"
                alt="Beauty professional managing bookings"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="features-banner-img-el"
              />
            </div>
            <div className="features-banner-img">
              <Image
                src="/beautcia2.jpeg"
                alt="Beautcia content creator"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="features-banner-img-el"
              />
            </div>
            <div className="features-banner-img">
              <Image
                src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80"
                alt="Salon interior with modern equipment"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="features-banner-img-el"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
