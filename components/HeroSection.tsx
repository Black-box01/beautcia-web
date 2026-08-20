"use client";

import { useState, useEffect } from "react";
import { HERO_FEATURES } from "@/data";
import { fetchSiteContentClient, getHeroFeatures, getSettingValue } from "@/lib/cms";
import type { HeroFeature } from "@/lib/cms";
import { StoreButtons } from "@/components/ui";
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
import "./HeroSection.css";

const ICON_MAP: Record<string, React.ReactNode> = {
  // Beauty & Personal Care
  scissors: <Scissors size={20} />, sparkles: <Sparkles size={20} />,
  heart: <Heart size={20} />, star: <Star size={20} />,
  crown: <Crown size={20} />, gem: <Gem size={20} />,
  flower: <Flower2 size={20} />, sun: <Sun size={20} />,
  brush: <Brush size={20} />, paintbrush: <Paintbrush size={20} />,
  spray: <SprayCan size={20} />,
  // Booking & Scheduling
  calendar: <Calendar size={20} />, 'calendar-check': <CalendarCheck size={20} />,
  clock: <Clock size={20} />, timer: <Timer size={20} />,
  alarm: <AlarmClock size={20} />, history: <History size={20} />,
  // Payment & Money
  'credit-card': <CreditCard size={20} />, dollar: <DollarSign size={20} />,
  wallet: <Wallet size={20} />, banknote: <Banknote size={20} />,
  'shield-check': <ShieldCheck size={20} />, 'badge-dollar': <BadgeDollarSign size={20} />,
  // Devices & Platform
  smartphone: <Smartphone size={20} />, monitor: <Monitor size={20} />,
  laptop: <Laptop size={20} />, tablet: <Tablet size={20} />,
  // People & Social
  users: <Users size={20} />, 'user-check': <UserCheck size={20} />,
  'user-plus': <UserPlus size={20} />, 'hand-heart': <HandHeart size={20} />,
  'message-circle': <MessageCircle size={20} />, 'message-square': <MessageSquare size={20} />,
  // Navigation & Search
  search: <Search size={20} />, 'map-pin': <MapPin size={20} />,
  compass: <Compass size={20} />, navigation: <Navigation size={20} />,
  globe: <Globe size={20} />,
  // Quality & Trust
  award: <Award size={20} />, trophy: <Trophy size={20} />,
  'thumbs-up': <ThumbsUp size={20} />, 'badge-check': <BadgeCheck size={20} />,
  shield: <Shield size={20} />,
  // Business & Growth
  'trending-up': <TrendingUp size={20} />, 'bar-chart': <BarChart3 size={20} />,
  target: <Target size={20} />, briefcase: <Briefcase size={20} />,
  store: <Store size={20} />, 'line-chart': <LineChart size={20} />,
  // Communication
  phone: <Phone size={20} />, mail: <Mail size={20} />,
  send: <Send size={20} />, bell: <Bell size={20} />,
  'bell-ring': <BellRing size={20} />,
  // Media & Content
  camera: <Camera size={20} />, image: <ImageIcon size={20} />,
  video: <Video size={20} />, palette: <Palette size={20} />,
  // Settings & Features
  settings: <Settings size={20} />, zap: <Zap size={20} />,
  lock: <Lock size={20} />, unlock: <Unlock size={20} />,
  eye: <Eye size={20} />, 'check-circle': <CheckCircle size={20} />,
  // Layout & Design
  layout: <Layout size={20} />, dashboard: <LayoutDashboard size={20} />,
  grid: <Grid3X3 size={20} />, layers: <Layers size={20} />,
  // Misc
  'arrow-right': <ArrowRight size={20} />, check: <Check size={20} />,
  home: <Home size={20} />, bookmark: <Bookmark size={20} />,
  'bookmark-check': <BookmarkCheck size={20} />, menu: <Menu size={20} />,
  // Legacy aliases (old defaults)
  easy: <Sparkles size={20} />, platform: <Smartphone size={20} />,
  secure: <ShieldCheck size={20} />, responsive: <LayoutDashboard size={20} />,
};

// Default values matching actual website content
const DEFAULTS = {
  eyebrow: "Your Beauty Business, Simplified",
  headline: "Get Paid Before the Customer Even Sits in Your Chair",
  lead: "Your clients aren't booking because they can still cancel without consequence. Let's make sure every appointment is secure. Bookings are only confirmed after payment — no DMs required.",
  subtitle: "For MUAs, Nail Techs, Hairstylists, Barbers, Tattoo Artists, Henna Artists, Estheticians, Aestheticians & Wellness Professionals",
};

export function HeroSection() {
  const [features, setFeatures] = useState<HeroFeature[]>(HERO_FEATURES);
  const [content, setContent] = useState(DEFAULTS);

  useEffect(() => {
    fetchSiteContentClient().then((c) => {
      // Hero settings
      const eyebrow = getSettingValue(c.settings, 'hero', 'eyebrow');
      const headline = getSettingValue(c.settings, 'hero', 'headline');
      const lead = getSettingValue(c.settings, 'hero', 'lead');
      const subtitle = getSettingValue(c.settings, 'hero', 'subtitle');
      if (eyebrow || headline || lead || subtitle) {
        setContent({
          eyebrow: eyebrow || DEFAULTS.eyebrow,
          headline: headline || DEFAULTS.headline,
          lead: lead || DEFAULTS.lead,
          subtitle: subtitle || DEFAULTS.subtitle,
        });
      }
      // Hero features from hero_features section
      const heroFeatItems = c.contentItems["hero_features"];
      if (heroFeatItems && heroFeatItems.length > 0) {
        const mapped = heroFeatItems
          .filter((item) => item.isActive)
          .sort((a, b) => a.order - b.order)
          .map((item, i) => ({
            id: i + 1,
            title: item.data.title ?? "",
            description: item.data.description ?? "",
            icon: item.data.icon ?? "easy",
          }));
        if (mapped.length > 0) setFeatures(mapped);
      }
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
              {content.eyebrow}
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-title">
            {content.headline}
          </h1>

          {/* Lead */}
          <p className="hero-lead">
            {content.lead}
          </p>

          {/* Subtitle */}
          <p className="hero-subtitle">
            {content.subtitle}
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
