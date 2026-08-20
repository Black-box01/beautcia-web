"use client";

import { useState, useEffect } from "react";
import { FAQS } from "@/data";
import { fetchFAQsClient } from "@/lib/cms";
import type { FAQ } from "@/lib/types";
import { useInView } from "@/lib/hooks/useInView";
import { ChevronDown } from "lucide-react";
import "./FAQSection.css";

export function FAQSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [openId, setOpenId] = useState<string | number | null>(null);
  const [faqs, setFaqs] = useState<FAQ[]>(FAQS);

  useEffect(() => {
    fetchFAQsClient().then((data) => {
      if (data.length > 0) setFaqs(data);
    });
  }, []);

  const toggle = (id: string | number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        {/* Header */}
        <div ref={ref} className={`faq-header ${isInView ? "visible" : ""}`}>
          <div className="faq-eyebrow">
            <div className="faq-eyebrow-line" />
            <span className="faq-eyebrow-text">FAQ</span>
            <div className="faq-eyebrow-line" />
          </div>
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <p className="faq-description">
            Everything you need to know about using Beautcia as a beauty or
            wellness professional.
          </p>
        </div>

        {/* Accordion */}
        <div className={`faq-list ${isInView ? "visible" : ""}`}>
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`faq-item ${isOpen ? "open" : ""}`}
              >
                <button
                  className="faq-question"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <ChevronDown
                    className={`faq-chevron ${isOpen ? "open" : ""}`}
                    size={20}
                  />
                </button>
                <div className={`faq-answer-wrapper ${isOpen ? "open" : ""}`}>
                  <p className="faq-answer">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
