"use client";

import { WHY_FEATURES } from "@/data";
import { useInView } from "@/lib/hooks/useInView";
import { Search, Calendar, History } from "lucide-react";
import "./WhyBeautciaSection.css";

const ICON_MAP: Record<string, React.ReactNode> = {
  search: <Search size={24} />,
  calendar: <Calendar size={24} />,
  history: <History size={24} />,
};

export function WhyBeautciaSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="why" className="why-section">
      <div className="why-container">
        <div ref={ref} className={`why-content ${isInView ? "visible" : ""}`}>
          {/* Header */}
          <div className="why-header">
            <div className="why-eyebrow">
              <div className="why-eyebrow-line" />
              <span className="why-eyebrow-text">Why Beautcia?</span>
              <div className="why-eyebrow-line" />
            </div>
            <h2 className="why-title">
              Your time is precious and your clients are your business
            </h2>
            <p className="why-description">
              Beautcia gives you the tools to deliver a seamless experience
              from booking to payment, so you can focus on what you do best –
              making people look and feel amazing.
            </p>
          </div>

          {/* Feature cards */}
          <div className="why-grid">
            {WHY_FEATURES.map((feature, i) => (
              <div
                key={feature.id}
                className={`why-card ${isInView ? "visible" : ""}`}
                style={{ transitionDelay: `${i * 100 + 200}ms` }}
              >
                <div className="why-card-icon">
                  {ICON_MAP[feature.icon]}
                </div>
                <h3 className="why-card-title">{feature.title}</h3>
                <p className="why-card-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
