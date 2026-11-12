import { apiGet, apiGetClient, SITE_ID } from "./api";
import { TESTIMONIALS, FAQS, BLOG_POSTS, HERO_FEATURES } from "@/data";
import type { Testimonial, FAQ, BlogPost } from "./types";

// ---------------------------------------------------------------------------
// Blog Posts
// ---------------------------------------------------------------------------
export interface ApiBlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  blocks?: any[];
  seoMeta?: any;
  design?: any;
  categories?: any[];
  tags?: any[];
  image: string | null;
  author: string;
  status: string;
  publishedAt: string | null;
  createdAt: string;
}

function mapBlogPost(post: ApiBlogPost): BlogPost {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : new Date(post.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  // Content may be stored as blocks (JSON array) or plain text/JSON-stringified array
  let paragraphs: string[];
  let blocks: any[] = [];
  try {
    const parsed = JSON.parse(post.content);
    if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'object' && parsed[0].type) {
      blocks = parsed;
      paragraphs = parsed
        .filter((b: any) => b.type === 'heading' || b.type === 'paragraph')
        .map((b: any) => b.content?.text || '')
        .filter(Boolean);
    } else {
      paragraphs = Array.isArray(parsed) ? parsed : [post.content];
    }
  } catch {
    paragraphs = post.content.split("\n\n").filter(Boolean);
  }

    return {
      id: post.id,
      slug: post.slug,
      image: post.image || "/carousel/1.png",
      date,
      title: post.title,
      summary: post.summary,
      author: post.author || "Beautcia",
      content: paragraphs,
      blocks: blocks.length > 0 ? blocks : undefined,
      seoMeta: post.seoMeta || undefined,
      design: post.design || undefined,
      categories: post.categories || undefined,
      tags: post.tags || undefined,
    };
}

/** Fetch published blog posts (server component – uses ISR cache). */
export async function fetchBlogPosts(limit?: number): Promise<BlogPost[]> {
  const posts = await apiGet<ApiBlogPost[]>("/blog", {
    siteId: SITE_ID,
  });

  if (!posts || posts.length === 0) return BLOG_POSTS;

  const mapped = posts.map(mapBlogPost);
  return limit ? mapped.slice(0, limit) : mapped;
}

/** Fetch a single blog post by slug (server component). */
export async function fetchBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const post = await apiGet<ApiBlogPost>(`/blog/by-slug/${slug}`);
  if (!post) {
    // Fallback: look in hardcoded data
    return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
  }
  return mapBlogPost(post);
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------
export interface ApiTestimonial {
  id: string;
  name: string;
  role: string;
  avatar: string | null;
  rating: number;
  quote: string;
}

function mapTestimonial(t: ApiTestimonial): Testimonial {
  return {
    id: t.id,
    name: t.name,
    role: t.role,
    avatar: t.avatar || t.name.charAt(0),
    rating: t.rating,
    quote: t.quote,
  };
}

/** Fetch active testimonials (client component – no cache). */
export async function fetchTestimonialsClient(): Promise<Testimonial[]> {
  const data = await apiGetClient<ApiTestimonial[]>("/testimonials", {
    siteId: SITE_ID,
    active: "true",
  });
  if (!data || data.length === 0) return TESTIMONIALS;
  return data.map(mapTestimonial);
}

/** Fetch active testimonials (server component – uses ISR cache). */
export async function fetchTestimonials(): Promise<Testimonial[]> {
  const data = await apiGet<ApiTestimonial[]>("/testimonials", {
    siteId: SITE_ID,
    active: "true",
  });
  if (!data || data.length === 0) return TESTIMONIALS;
  return data.map(mapTestimonial);
}

// ---------------------------------------------------------------------------
// FAQs
// ---------------------------------------------------------------------------
export interface ApiFAQ {
  id: string;
  question: string;
  answer: string;
  order: number;
}

function mapFAQ(f: ApiFAQ): FAQ {
  return {
    id: f.id,
    question: f.question,
    answer: f.answer,
  };
}

/** Fetch FAQs (client component – no cache). */
export async function fetchFAQsClient(): Promise<FAQ[]> {
  const data = await apiGetClient<ApiFAQ[]>("/faqs", { siteId: SITE_ID });
  if (!data || data.length === 0) return FAQS;
  return data.map(mapFAQ);
}

/** Fetch FAQs (server component – uses ISR cache). */
export async function fetchFAQs(): Promise<FAQ[]> {
  const data = await apiGet<ApiFAQ[]>("/faqs", { siteId: SITE_ID });
  if (!data || data.length === 0) return FAQS;
  return data.map(mapFAQ);
}

// ---------------------------------------------------------------------------
// Site Content (settings + content items)
// ---------------------------------------------------------------------------
export interface SiteSetting {
  id: string;
  group: string;
  key: string;
  value: string | null;
  label: string | null;
  type: string;
  order: number;
}

export interface ContentItem {
  id: string;
  section: string;
  order: number;
  data: Record<string, any>;
  isActive: boolean;
}

export interface SiteContentGrouped {
  settings: Record<string, SiteSetting[]>;
  contentItems: Record<string, ContentItem[]>;
}

/** Fetch all site content grouped (server component – uses ISR cache). */
export async function fetchSiteContent(): Promise<SiteContentGrouped> {
  const data = await apiGet<SiteContentGrouped>("/site-content", {
    siteId: SITE_ID,
  });
  return (
    data ?? {
      settings: {},
      contentItems: {},
    }
  );
}

/** Fetch site content for client components. */
export async function fetchSiteContentClient(): Promise<SiteContentGrouped> {
  const data = await apiGetClient<SiteContentGrouped>("/site-content", {
    siteId: SITE_ID,
  });
  return (
    data ?? {
      settings: {},
      contentItems: {},
    }
  );
}

// ---------------------------------------------------------------------------
// Helper: get a single setting value
// ---------------------------------------------------------------------------
export function getSettingValue(
  settings: Record<string, SiteSetting[]>,
  group: string,
  key: string,
  fallback = ""
): string {
  const groupSettings = settings[group];
  if (!groupSettings) return fallback;
  const setting = groupSettings.find((s) => s.key === key);
  return setting?.value ?? fallback;
}

// ---------------------------------------------------------------------------
// Hero features from ContentItem (with fallback to hardcoded)
// ---------------------------------------------------------------------------
export interface HeroFeature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export function getHeroFeatures(
  contentItems: Record<string, ContentItem[]>
): HeroFeature[] {
  const items = contentItems["features"];
  if (!items || items.length === 0) return HERO_FEATURES;
  return items
    .filter((item) => item.isActive)
    .sort((a, b) => a.order - b.order)
    .map((item, i) => ({
      id: i + 1,
      title: item.data.title ?? "",
      description: item.data.description ?? "",
      icon: item.data.icon ?? "easy",
    }));
}
