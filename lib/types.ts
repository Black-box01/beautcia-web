export interface Testimonial {
  id: string | number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
  size?: "small" | "large";
}

export interface FAQ {
  id: string | number;
  question: string;
  answer: string;
}

export interface Step {
  step: number;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface StoreButton {
  store: "apple" | "google";
  href: string;
}

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
}

export interface BlogPost {
  id: string | number;
  siteId?: string;
  slug: string;
  image: string;
  date: string;
  title: string;
  summary: string;
  author: string;
  status?: string;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  content: string[];
  blocks?: any[];
  seoMeta?: any;
  design?: any;
  categories?: any[];
  tags?: any[];
}
