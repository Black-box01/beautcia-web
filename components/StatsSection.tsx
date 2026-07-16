"use client";

import { useState, useEffect } from "react";
import { useInView } from "@/lib/hooks/useInView";
import "./StatsSection.css";

const STATS = [
  { value: 3253, suffix: "+", label: "Downloads" },
  { value: 2534, suffix: "+", label: "Active Users" },
  { value: 4.8, suffix: "", label: "App Rating", decimals: 1 },
];

function useCountUp(target: number, duration: number, start: boolean, decimals: number = 0) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Ease out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      
      setCount(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [start, target, duration, decimals]);

  return decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString();
}

function StatItem({ value, suffix, label, decimals, delay, isVisible }: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
  delay: number;
  isVisible: boolean;
}) {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setStarted(true), delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, delay]);

  const displayValue = useCountUp(value, 2000, started, decimals);

  return (
    <div className="stat-item">
      <p className="stat-value">
        {started ? displayValue : "0"}{suffix}
      </p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export function StatsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="stats-section">
      <div ref={ref} className={`stats-container ${isInView ? "visible" : ""}`}>
        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              decimals={stat.decimals}
              delay={i * 150}
              isVisible={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
