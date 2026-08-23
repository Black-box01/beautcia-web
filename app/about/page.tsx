'use client';

import { useState, useEffect } from "react";
import { Navbar, Footer } from "@/components";
import Link from "next/link";
import Image from "next/image";
import { fetchSiteContentClient, getSettingValue } from "@/lib/cms";
import { JsonLd } from "@/lib/seo/JsonLd";
import { organizationSchema, breadcrumbSchema } from "@/lib/seo/schemas";
import "./about.css";

interface AboutImage {
  imageUrl: string;
  alt: string;
}

const DEFAULTS = {
  eyebrow: 'About Beautcia',
  title: 'About Beautcia',
  description: 'Nigeria\'s Booking & Payment App for Beauty Professionals and Wellness Experts',
  intro_paragraph: 'Beautcia is a booking and payment app built for Nigerian beauty and wellness professionals (MUA, tattoo artist, henna artist, barbers, salon owners, nail techs and lash and brow specialists etc) to help them stop losing income to no-shows and WhatsApp chaos, by letting clients book appointments and pay deposits upfront, automatically.',
  story_title: 'Our Story: Why We Built Beautcia',
  story_intro: 'Beautcia didn\'t start as a business plan. It started with a phone.',
  story_paragraph1: 'Lucky\'s younger sibling is a makeup artist, one of thousands of talented beauty professionals across Nigeria running an entire business through WhatsApp. Watching her, he saw the same thing happen over and over: She will have a fully booked Saturday that fell apart because three clients didn\'t show up. Someone promised a deposit they never sent. Hours spent typing the same responses "Good afternoon, please what time are you free?" to five different chats, none of them reliable.',
  story_paragraph2: 'And not just the beauty professionals, he saw the stress of having to find professionals for family members who were visiting from outside the state, and even when they got there the price changed because it was just word of mouth promise and no real structure or evidence to secure the customer\'s deposit.',
  story_paragraph3: 'None of that is a personal failure. It\'s what happens when a market is forced to run a modern service business on a tool that was never built for booking, payments, or scheduling. WhatsApp, Tiktok and Instagram DM are brilliant for conversation. It was never designed to hold a business together.',
  story_paragraph4: 'That gap between the real talent of Nigerian beauty professionals and the informal tools they\'re stuck using is why Beautcia exists.',
  story_highlight: 'We\'re early. We\'re not the biggest platform in this space yet, and we won\'t pretend otherwise. What we are is close to the problem built by people with real relationships inside this industry, not outsiders guessing at what beauty professionals need.',
  who_title: 'Who Beautcia Is For',
  who_description: 'Beautcia serves two groups, beauty and wellness professionals who need reliable booking and payment tools, and their clients who want a simple, trustworthy way to book and pay for appointments.',
  for_pro_title: 'For beauty professionals',
  for_pro_description: 'Whether you\'re a student-preneur doing makeup on the side, a freelance MUA building a name for yourself, or a salon owner managing a full team, Beautcia gives you a booking calendar, deposit collection, and automatic reminders, so your income doesn\'t depend on people keeping their word in a chat thread.',
  for_clients_title: 'For clients',
  for_clients_description: 'Booking a beauty appointment shouldn\'t mean waiting hours for a WhatsApp reply, or wondering if you\'ve actually secured your slot. With Beautcia, you book, you pay your deposit, you get a reminder, Done. No back-and-forth required.',
  different_title: 'What Makes Beautcia Different?',
  different_paragraph1: 'Beautcia is built specifically for the realities of the Nigerian beauty and wellness market, not adapted from a foreign scheduling tool.',
  different_paragraph2: 'Most booking software is built for salons in markets where card payments, fixed addresses, and predictable client behavior are the norm. That\'s not the reality most Nigerian beauty professionals work in. Deposits are cultural, not optional. Trust is earned client by client. And the "system" most professionals currently use, memory, screenshots, and WhatsApp Business is held together by sheer discipline.',
  different_paragraph3: 'We built Beautcia around that reality instead of ignoring it.',
  based_title: 'Where Is Beautcia Based?',
  based_description: 'Beautcia is a Nigerian company, built for the Nigerian beauty and wellness market. We are in Port Harcourt, Rivers State, Nigeria.',
  mission_title: 'Our Mission',
  mission_description: 'To give every Nigerian beauty and wellness professional from the student doing makeup between classes to the salon owner managing a full team the tools to run their business on their own terms, without losing income to unreliable systems.',
  vision_title: 'Our Vision',
  vision_description: 'To become the leading booking and payment platform for beauty and wellness professionals across Africa, empowering them to build sustainable businesses.',
  closing_text: 'Beautcia, built by people who\'ve watched this industry up close, for the professionals who deserve better than a WhatsApp chat as their business system.',
};

const DEFAULT_IMAGES: AboutImage[] = [
  { imageUrl: '/beautcia3.jpeg', alt: 'Beautcia beauty professional at work' },
];

export default function AboutPage() {
  const [content, setContent] = useState(DEFAULTS);
  const [images, setImages] = useState<AboutImage[]>(DEFAULT_IMAGES);

  useEffect(() => {
    fetchSiteContentClient().then((data) => {
      const s = data.settings;
      const g = (key: string) => getSettingValue(s, 'about', key);
      
      const updates: Record<string, string> = {};
      for (const key of Object.keys(DEFAULTS) as (keyof typeof DEFAULTS)[]) {
        const val = g(key);
        if (val) updates[key] = val;
      }
      
      if (Object.keys(updates).length > 0) {
        setContent({ ...DEFAULTS, ...updates });
      }

      // About images
      const imageItems = data.contentItems['about_images'];
      if (imageItems && imageItems.length > 0) {
        const mapped = imageItems
          .filter((i: any) => i.isActive)
          .sort((a: any, b: any) => a.order - b.order)
          .map((item: any) => ({
            imageUrl: item.data.imageUrl ?? '',
            alt: item.data.alt ?? '',
          }));
        if (mapped.length > 0) setImages(mapped);
      }
    });
  }, []);

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "About", url: "/about" },
          ]),
        ]}
      />
      <Navbar />
      <main className="about-page">
        <div className="about-container">
          <Link href="/" className="about-back-link">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="16" height="16">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12H5m0 0l6.75 6.75M5 12l6.75-6.75" />
            </svg>
            Back to Home
          </Link>

          <div className="about-header">
            <div className="about-eyebrow">
              <div className="about-eyebrow-line" />
              <span className="about-eyebrow-text">{content.eyebrow}</span>
              <div className="about-eyebrow-line" />
            </div>
            <h1 className="about-title">{content.title}</h1>
            <p className="about-subtitle">
              {content.description}
            </p>
          </div>

          {images.slice(0, 1).map((img, i) => (
            <div key={i} className="about-image">
              <Image
                src={img.imageUrl}
                alt={img.alt}
                fill
                sizes="(max-width: 800px) 100vw, 800px"
                className="about-image-el"
                priority
              />
            </div>
          ))}

          <div className="about-content">
            <section className="about-section">
              <p className="about-text">
                {content.intro_paragraph}
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">{content.story_title}</h2>
              <p className="about-text">
                {content.story_intro}
              </p>
              <p className="about-text">
                {content.story_paragraph1}
              </p>
              <p className="about-text">
                {content.story_paragraph2}
              </p>
              <p className="about-text">
                {content.story_paragraph3}
              </p>
              <p className="about-text">
                {content.story_paragraph4}
              </p>
              <div className="about-highlight">
                <p className="about-text">
                  {content.story_highlight}
                </p>
              </div>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">{content.who_title}</h2>
              <p className="about-text">
                {content.who_description}
              </p>
              <h3 className="about-subheading">{content.for_pro_title}</h3>
              <p className="about-text">
                {content.for_pro_description}
              </p>
              <h3 className="about-subheading">{content.for_clients_title}</h3>
              <p className="about-text">
                {content.for_clients_description}
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">{content.different_title}</h2>
              <p className="about-text">
                {content.different_paragraph1}
              </p>
              <p className="about-text">
                {content.different_paragraph2}
              </p>
              <p className="about-text">
                {content.different_paragraph3}
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">{content.based_title}</h2>
              <p className="about-text">
                {content.based_description}
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">{content.mission_title}</h2>
              <p className="about-text">
                {content.mission_description}
              </p>
            </section>

            <section className="about-section">
              <h2 className="about-section-title">{content.vision_title}</h2>
              <p className="about-text">
                {content.vision_description}
              </p>
            </section>

            <div className="about-closing">
              <p className="about-closing-text">
                {content.closing_text}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
