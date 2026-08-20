"use client";

import { useState, useEffect } from "react";
import { WHY_FEATURES, HOW_IT_WORKS_STEPS } from "@/data";
import { fetchSiteContentClient, getSettingValue } from "@/lib/cms";
import type { SiteContentGrouped } from "@/lib/cms";
import type { Step } from "@/lib/types";
import { useInView } from "@/lib/hooks/useInView";
import {
  Scissors, Sparkles, Heart, Star, Crown, Gem, Flower2, Sun,
  Calendar, CalendarCheck, Clock, Timer, AlarmClock,
  CreditCard, DollarSign, Wallet, Banknote, ShieldCheck, BadgeDollarSign,
  Smartphone, Monitor, Laptop, Tablet,
  Users, UserCheck, UserPlus, HandHeart, MessageCircle, MessageSquare,
  Search, MapPin, Compass, Navigation, Globe,
  Award, Trophy, ThumbsUp, BadgeCheck, Shield,
  TrendingUp, BarChart3, Target, Briefcase, Store, LineChart,
  Phone, Mail, Send, Bell, BellRing,
  Camera, Image as ImageIcon, Video, Palette,
  Settings, Zap, Lock, Unlock, Eye, CheckCircle,
  Layout, LayoutDashboard, Grid3X3, Layers,
  ArrowRight, Check, Menu, Home, Bookmark, BookmarkCheck,
  Brush, Paintbrush, SprayCan, History,
} from "lucide-react";
import Image from "next/image";
import "./WhyBeautciaSection.css";

interface WhyFeature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  // Beauty & Personal Care
  scissors: <Scissors size={24} />, sparkles: <Sparkles size={24} />,
  heart: <Heart size={24} />, star: <Star size={24} />,
  crown: <Crown size={24} />, gem: <Gem size={24} />,
  flower: <Flower2 size={24} />, sun: <Sun size={24} />,
  brush: <Brush size={24} />, paintbrush: <Paintbrush size={24} />,
  spray: <SprayCan size={24} />,
  // Booking & Scheduling
  calendar: <Calendar size={24} />, 'calendar-check': <CalendarCheck size={24} />,
  clock: <Clock size={24} />, timer: <Timer size={24} />,
  alarm: <AlarmClock size={24} />, history: <History size={24} />,
  // Payment & Money
  'credit-card': <CreditCard size={24} />, dollar: <DollarSign size={24} />,
  wallet: <Wallet size={24} />, banknote: <Banknote size={24} />,
  'shield-check': <ShieldCheck size={24} />, 'badge-dollar': <BadgeDollarSign size={24} />,
  // Devices & Platform
  smartphone: <Smartphone size={24} />, monitor: <Monitor size={24} />,
  laptop: <Laptop size={24} />, tablet: <Tablet size={24} />,
  // People & Social
  users: <Users size={24} />, 'user-check': <UserCheck size={24} />,
  'user-plus': <UserPlus size={24} />, 'hand-heart': <HandHeart size={24} />,
  message: <MessageCircle size={24} />, 'message-circle': <MessageCircle size={24} />,
  'message-square': <MessageSquare size={24} />,
  // Navigation & Search
  search: <Search size={24} />, map: <MapPin size={24} />, 'map-pin': <MapPin size={24} />,
  compass: <Compass size={24} />, navigation: <Navigation size={24} />,
  globe: <Globe size={24} />,
  // Quality & Trust
  award: <Award size={24} />, trophy: <Trophy size={24} />,
  'thumbs-up': <ThumbsUp size={24} />, 'badge-check': <BadgeCheck size={24} />,
  shield: <Shield size={24} />,
  // Business & Growth
  'trending-up': <TrendingUp size={24} />, 'bar-chart': <BarChart3 size={24} />,
  target: <Target size={24} />, briefcase: <Briefcase size={24} />,
  store: <Store size={24} />, 'line-chart': <LineChart size={24} />,
  // Communication
  phone: <Phone size={24} />, mail: <Mail size={24} />,
  send: <Send size={24} />, bell: <Bell size={24} />,
  'bell-ring': <BellRing size={24} />,
  // Media & Content
  camera: <Camera size={24} />, image: <ImageIcon size={24} />,
  video: <Video size={24} />, palette: <Palette size={24} />,
  // Settings & Features
  settings: <Settings size={24} />, zap: <Zap size={24} />,
  lock: <Lock size={24} />, unlock: <Unlock size={24} />,
  eye: <Eye size={24} />, 'check-circle': <CheckCircle size={24} />,
  // Layout & Design
  layout: <Layout size={24} />, dashboard: <LayoutDashboard size={24} />,
  grid: <Grid3X3 size={24} />, layers: <Layers size={24} />,
  // Misc
  'arrow-right': <ArrowRight size={24} />, check: <Check size={24} />,
  home: <Home size={24} />, bookmark: <Bookmark size={24} />,
  'bookmark-check': <BookmarkCheck size={24} />, menu: <Menu size={24} />,
};

function mapContentItemsToFeatures(items: { data: Record<string, any>; isActive: boolean; order: number }[]): WhyFeature[] {
  return items
    .filter((i) => i.isActive)
    .sort((a, b) => a.order - b.order)
    .map((item, i) => ({
      id: i + 1,
      title: item.data.title ?? "",
      description: item.data.description ?? "",
      icon: item.data.icon ?? "search",
    }));
}

function mapContentItemsToSteps(items: { data: Record<string, any>; isActive: boolean; order: number }[]): Step[] {
  return items
    .filter((i) => i.isActive)
    .sort((a, b) => a.order - b.order)
    .map((item) => ({
      step: item.data.stepNumber ?? item.data.step ?? 1,
      title: item.data.title ?? "",
      description: item.data.description ?? "",
    }));
}

const WHY_DEFAULTS = {
  title: 'Booking = Payment. No DMs Required.',
  description: 'Get booked even while you\'re working or sleeping. Track all your appointments and payment history, and run your business better.',
};

const DEFAULT_IMAGES = [
  { imageUrl: 'https://res.cloudinary.com/dawrwdnvn/image/upload/v1785246630/shared_mmxzey.jpg', alt: 'Beautcia', tag: 'Services I shared' },
  { imageUrl: 'https://images.unsplash.com/photo-1455849318743-b2233052fcff?auto=format&fit=crop&w=800&q=80', alt: 'Beauty professional using Beautcia', tag: '' },
  { imageUrl: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80', alt: 'Stylist connecting with clients', tag: '' },
];

interface WhyImage {
  imageUrl: string;
  alt: string;
  tag: string;
}

export function WhyBeautciaSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [whyFeatures, setWhyFeatures] = useState<WhyFeature[]>(WHY_FEATURES);
  const [howItWorks, setHowItWorks] = useState<Step[]>(HOW_IT_WORKS_STEPS);
  const [header, setHeader] = useState(WHY_DEFAULTS);
  const [images, setImages] = useState<WhyImage[]>(DEFAULT_IMAGES);

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      // Why Beautcia header settings
      const title = getSettingValue(content.settings, 'why_beautcia', 'title');
      const description = getSettingValue(content.settings, 'why_beautcia', 'description');
      if (title || description) {
        setHeader({
          title: title || WHY_DEFAULTS.title,
          description: description || WHY_DEFAULTS.description,
        });
      }
      // Why images
      const whyImgItems = content.contentItems['why_images'];
      if (whyImgItems && whyImgItems.length > 0) {
        const mapped = whyImgItems
          .filter((i: any) => i.isActive)
          .sort((a: any, b: any) => a.order - b.order)
          .map((item: any) => ({
            imageUrl: item.data.imageUrl ?? '',
            alt: item.data.alt ?? '',
            tag: item.data.tag ?? '',
          }));
        if (mapped.length > 0) setImages(mapped);
      }
      // Features content items
      const whyItems = content.contentItems['features'];
      if (whyItems && whyItems.length > 0) {
        setWhyFeatures(mapContentItemsToFeatures(whyItems));
      }
      const stepsItems = content.contentItems["how_it_works"];
      if (stepsItems && stepsItems.length > 0) {
        setHowItWorks(mapContentItemsToSteps(stepsItems));
      }
    });
  }, []);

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
              {header.title}
            </h2>
            <p className="why-description">
              {header.description}
            </p>
          </div>

          {/* How It Works Flow */}
          <div className="why-flow">
            <div className="why-flow-steps">
              {howItWorks.map((step, i) => (
                <div key={`step-${i}`} className="why-flow-step">
                  <div className="why-flow-step-number">{step.step}</div>
                  <h4 className="why-flow-step-title">{step.title}</h4>
                  <p className="why-flow-step-desc">{step.description}</p>
                  {i < howItWorks.length - 1 && (
                    <ArrowRight className="why-flow-arrow" size={20} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Feature cards */}
          {/* <div className="why-grid">
            {whyFeatures.map((feature, i) => (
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
          </div> */}

          {/* Visual showcase */}
          <div className="why-images">
            {images.map((img, i) => (
              <div key={i} className={`why-image-card${i === 0 ? ' why-image-card-large' : ''}`}>
                <Image
                  src={img.imageUrl}
                  alt={img.alt}
                  fill
                  sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"}
                  className="why-image-img"
                />
                {img.tag && (
                  <div className="why-image-overlay">
                    <span className="why-image-tag">{img.tag}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
