import { apiGet, apiGetClient, SITE_ID } from "./api";
import { TESTIMONIALS, FAQS, HERO_FEATURES } from "@/data";
import type { Testimonial, FAQ, BlogPost } from "./types";

// ---------------------------------------------------------------------------
// Blog Posts
// ---------------------------------------------------------------------------
export interface ApiBlogPost {
  id: string;
  siteId?: string;
  slug: string;
  title: string;
  summary: string;
  content: string | null;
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
  updatedAt?: string;
}

function mapBlogPost(post: ApiBlogPost): BlogPost {
  const dateSource = post.publishedAt || post.createdAt;
  const date = dateSource
    ? new Date(dateSource).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const rawBlocks = Array.isArray(post.blocks) ? post.blocks : [];
  const normalizedBlocks = rawBlocks
    .slice()
    .sort((a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0))
    .map((b: any, i: number) => ({
      id: b?.id || `block-${i}`,
      type: b?.type,
      order: b?.order ?? i,
      content: b?.content && typeof b.content === "object" ? b.content : {},
      meta: b?.meta && typeof b.meta === "object" ? b.meta : {},
    }));

  let paragraphs: string[] = [];
  if (normalizedBlocks.length > 0) {
    paragraphs = normalizedBlocks
      .filter((b: any) => b.type === "heading" || b.type === "paragraph")
      .map((b: any) => b.content?.text || "")
      .filter(Boolean);
  } else if (post.content) {
    try {
      const parsed = JSON.parse(post.content);
      if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === "object" && parsed[0].type) {
        paragraphs = parsed
          .filter((b: any) => b.type === "heading" || b.type === "paragraph")
          .map((b: any) => b.content?.text || "")
          .filter(Boolean);
      } else if (Array.isArray(parsed)) {
        paragraphs = parsed.map(String).filter(Boolean);
      } else {
        paragraphs = [String(parsed)];
      }
    } catch {
      paragraphs = String(post.content).split("\n\n").filter(Boolean);
    }
  }

  return {
    id: post.id,
    siteId: post.siteId,
    slug: post.slug,
    image: post.image || "",
    date,
    title: post.title,
    summary: post.summary || "",
    author: post.author || "Beautcia",
    status: post.status,
    publishedAt: post.publishedAt,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    content: paragraphs,
    blocks: normalizedBlocks.length > 0 ? normalizedBlocks : undefined,
    seoMeta: post.seoMeta || undefined,
    design: post.design || undefined,
    categories: Array.isArray(post.categories) ? post.categories : [],
    tags: Array.isArray(post.tags) ? post.tags : [],
  } as BlogPost;
}

/** Fetch blog posts for the current site (server component, ISR cache). */
export async function fetchBlogPosts(limit?: number): Promise<BlogPost[]> {
  const posts = await apiGet<ApiBlogPost[]>("/blog", {
    siteId: SITE_ID,
  });

  if (!posts) return [];

  const mapped = posts.map(mapBlogPost);
  return limit ? mapped.slice(0, limit) : mapped;
}

/** Fetch a single blog post by slug (server component). */
export async function fetchBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const post = await apiGet<ApiBlogPost>(`/blog/by-slug/${slug}`);
  if (!post) return null;
  return mapBlogPost(post);
}

/** Client-side fetch for blog posts (uses browser fetch, no static fallback). */
export async function fetchBlogPostsClient(limit?: number): Promise<BlogPost[]> {
  const posts = await apiGetClient<ApiBlogPost[]>("/blog", {
    siteId: SITE_ID,
  });
  if (!posts) return [];
  const mapped = posts.map(mapBlogPost);
  return limit ? mapped.slice(0, limit) : mapped;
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

/** Fetch active testimonials (client component - CMS first, static fallback on failure). */
export async function fetchTestimonialsClient(): Promise<Testimonial[]> {
  const data = await apiGetClient<ApiTestimonial[]>("/testimonials", {
    siteId: SITE_ID,
    active: "true",
  });
  if (!data) return TESTIMONIALS;
  return data.map(mapTestimonial);
}

/** Fetch active testimonials (server component - CMS first, static fallback on failure). */
export async function fetchTestimonials(): Promise<Testimonial[]> {
  const data = await apiGet<ApiTestimonial[]>("/testimonials", {
    siteId: SITE_ID,
    active: "true",
  });
  if (!data) return TESTIMONIALS;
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

/** Fetch FAQs (client component - CMS first, static fallback on failure). */
export async function fetchFAQsClient(): Promise<FAQ[]> {
  const data = await apiGetClient<ApiFAQ[]>("/faqs", { siteId: SITE_ID });
  if (!data) return FAQS;
  return data.map(mapFAQ);
}

/** Fetch FAQs (server component - CMS first, static fallback on failure). */
export async function fetchFAQs(): Promise<FAQ[]> {
  const data = await apiGet<ApiFAQ[]>("/faqs", { siteId: SITE_ID });
  if (!data) return FAQS;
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

/** Fetch all site content grouped (server component - uses ISR cache). */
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