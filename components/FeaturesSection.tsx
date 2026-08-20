"use client";

import { useState, useEffect } from "react";
import { FEATURES } from "@/data";
import { fetchSiteContentClient, getSettingValue } from "@/lib/cms";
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
  Brush, Paintbrush, SprayCan, History, Tag,
} from "lucide-react";
import Image from "next/image";
import "./FeaturesSection.css";

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface BannerImage {
  imageUrl: string;
  alt: string;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  // Beauty & Personal Care
  scissors: <Scissors size={28} />, sparkles: <Sparkles size={28} />,
  heart: <Heart size={28} />, star: <Star size={28} />,
  crown: <Crown size={28} />, gem: <Gem size={28} />,
  flower: <Flower2 size={28} />, sun: <Sun size={28} />,
  brush: <Brush size={28} />, paintbrush: <Paintbrush size={28} />,
  spray: <SprayCan size={28} />,
  // Booking & Scheduling
  calendar: <Calendar size={28} />, 'calendar-check': <CalendarCheck size={28} />,
  clock: <Clock size={28} />, timer: <Timer size={28} />,
  alarm: <AlarmClock size={28} />, history: <History size={28} />,
  // Payment & Money
  'credit-card': <CreditCard size={28} />, dollar: <DollarSign size={28} />,
  wallet: <Wallet size={28} />, banknote: <Banknote size={28} />,
  'shield-check': <ShieldCheck size={28} />, 'badge-dollar': <BadgeDollarSign size={28} />,
  // Devices & Platform
  smartphone: <Smartphone size={28} />, monitor: <Monitor size={28} />,
  laptop: <Laptop size={28} />, tablet: <Tablet size={28} />,
  // People & Social
  users: <Users size={28} />, 'user-check': <UserCheck size={28} />,
  'user-plus': <UserPlus size={28} />, 'hand-heart': <HandHeart size={28} />,
  message: <MessageCircle size={28} />, 'message-circle': <MessageCircle size={28} />,
  'message-square': <MessageSquare size={28} />,
  // Navigation & Search
  search: <Search size={28} />, map: <MapPin size={28} />, 'map-pin': <MapPin size={28} />,
  compass: <Compass size={28} />, navigation: <Navigation size={28} />,
  globe: <Globe size={28} />,
  // Quality & Trust
  award: <Award size={28} />, trophy: <Trophy size={28} />,
  'thumbs-up': <ThumbsUp size={28} />, 'badge-check': <BadgeCheck size={28} />,
  shield: <Shield size={28} />,
  // Business & Growth
  'trending-up': <TrendingUp size={28} />, 'bar-chart': <BarChart3 size={28} />,
  target: <Target size={28} />, briefcase: <Briefcase size={28} />,
  store: <Store size={28} />, 'line-chart': <LineChart size={28} />,
  // Communication
  phone: <Phone size={28} />, mail: <Mail size={28} />,
  send: <Send size={28} />, bell: <Bell size={28} />,
  'bell-ring': <BellRing size={28} />,
  // Media & Content
  camera: <Camera size={28} />, image: <ImageIcon size={28} />,
  video: <Video size={28} />, palette: <Palette size={28} />,
  // Settings & Features
  settings: <Settings size={28} />, zap: <Zap size={28} />,
  lock: <Lock size={28} />, unlock: <Unlock size={28} />,
  eye: <Eye size={28} />, 'check-circle': <CheckCircle size={28} />,
  // Layout & Design
  layout: <Layout size={28} />, dashboard: <LayoutDashboard size={28} />,
  grid: <Grid3X3 size={28} />, layers: <Layers size={28} />,
  // Misc
  'arrow-right': <ArrowRight size={28} />, check: <Check size={28} />,
  home: <Home size={28} />, bookmark: <Bookmark size={28} />,
  'bookmark-check': <BookmarkCheck size={28} />, menu: <Menu size={28} />,
  tag: <Tag size={28} />,
};

const DEFAULTS = {
  title: 'Everything You Need in One App',
  description: 'Build your reputation with verified client reviews and grow your visibility in the beauty community.',
};

const DEFAULT_BANNER: BannerImage[] = [
  { imageUrl: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80', alt: 'Beauty professional managing bookings' },
  { imageUrl: '/beautcia2.jpeg', alt: 'Beautcia content creator' },
  { imageUrl: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80', alt: 'Salon interior with modern equipment' },
];

export function FeaturesSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [features, setFeatures] = useState<FeatureItem[]>(FEATURES);
  const [header, setHeader] = useState(DEFAULTS);
  const [bannerImages, setBannerImages] = useState<BannerImage[]>(DEFAULT_BANNER);

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      // Features header settings
      const title = getSettingValue(content.settings, 'features', 'title');
      const description = getSettingValue(content.settings, 'features', 'description');
      if (title || description) {
        setHeader({
          title: title || DEFAULTS.title,
          description: description || DEFAULTS.description,
        });
      }
      // Features content items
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
      // Features banner images
      const bannerItems = content.contentItems['features_banner'];
      if (bannerItems && bannerItems.length > 0) {
        const mapped = bannerItems
          .filter((i: any) => i.isActive)
          .sort((a: any, b: any) => a.order - b.order)
          .map((item: any) => ({
            imageUrl: item.data.imageUrl ?? '',
            alt: item.data.alt ?? '',
          }));
        if (mapped.length > 0) setBannerImages(mapped);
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
            {header.title}
          </h2>
          <p className="features-description">
            {header.description}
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
            {bannerImages.map((img, i) => (
              <div key={i} className="features-banner-img">
                <Image
                  src={img.imageUrl}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="features-banner-img-el"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
