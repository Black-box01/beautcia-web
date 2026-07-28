"use client";

import { WHY_FEATURES, HOW_IT_WORKS_STEPS } from "@/data";
import { useInView } from "@/lib/hooks/useInView";
import { Search, Calendar, History, ArrowRight } from "lucide-react";
import Image from "next/image";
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
              Booking = Payment. No DMs Required.
            </h2>
            <p className="why-description">
              Get booked even while you&apos;re working or sleeping. Track all your appointments and payment history, and run your business better.
            </p>
          </div>

          {/* How It Works Flow */}
          <div className="why-flow">
            <div className="why-flow-steps">
              {HOW_IT_WORKS_STEPS.map((step, i) => (
                <div key={step.step} className="why-flow-step">
                  <div className="why-flow-step-number">{step.step}</div>
                  <h4 className="why-flow-step-title">{step.title}</h4>
                  <p className="why-flow-step-desc">{step.description}</p>
                  {i < HOW_IT_WORKS_STEPS.length - 1 && (
                    <ArrowRight className="why-flow-arrow" size={20} />
                  )}
                </div>
              ))}
            </div>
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

          {/* Visual showcase */}
          <div className="why-images">
            <div className="why-image-card why-image-card-large">
              <Image
                src="https://res.cloudinary.com/dawrwdnvn/image/upload/v1785246630/shared_mmxzey.jpg"
                alt="Beautcia"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="why-image-img"
              />
              <div className="why-image-overlay">
                <span className="why-image-tag">Services I shared</span>
              </div>
            </div>
            <div className="why-image-card">
              <Image
                src="https://images.unsplash.com/photo-1455849318743-b2233052fcff?auto=format&fit=crop&w=800&q=80"
                alt="Beauty professional using Beautcia"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="why-image-img"
              />
            </div>
            <div className="why-image-card">
              <Image
                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80"
                alt="Stylist connecting with clients"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="why-image-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
