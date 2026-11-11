import { fetchBlogPostBySlug, fetchBlogPosts } from "@/lib/cms";
import { Navbar, Footer } from "@/components";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/lib/seo/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schemas";
import { BlogBlockRenderer } from "@/components/blog/block-renderer";
import { SocialShare } from "@/components/blog/social-share";
import { trackMeta } from "@/lib/tracking";
import { useEffect } from "react";
import "../blog.css";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);
  if (!post) return { title: "Blog Not Found" };

  const metaTitle = post.seoMeta?.metaTitle || `${post.title} - Beautcia Blog`;
  const metaDesc = post.seoMeta?.metaDescription || post.summary;

  return {
    title: metaTitle,
    description: metaDesc,
    alternates: {
      canonical: post.seoMeta?.canonicalUrl || `/blog/${slug}`,
    },
    openGraph: {
      title: post.seoMeta?.ogTitle || `${post.title} - Beautcia Blog`,
      description: post.seoMeta?.ogDescription || post.summary,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [
        {
          url: post.seoMeta?.ogImage || post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: post.seoMeta?.twitterCard || "summary_large_image",
      title: post.seoMeta?.ogTitle || `${post.title} - Beautcia Blog`,
      description: post.seoMeta?.ogDescription || post.summary,
      images: [post.seoMeta?.ogImage || post.image],
    },
    robots: post.seoMeta?.noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  useEffect(() => {
    // Meta Pixel: ViewContent event for blog post
    trackMeta('ViewContent', {
      content_name: post.title,
      content_category: 'blog',
      content_type: 'article',
      content_ids: [post.id],
    });

    // Microsoft Clarity: custom blog event
    if (typeof window !== 'undefined' && (window as any).clarity) {
      (window as any).clarity('set', 'blog_post_id', post.id);
      (window as any).clarity('set', 'blog_post_slug', slug);
    }
  }, [slug, post]);

  const allPosts = await fetchBlogPosts();
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  const schemaData = [
    articleSchema({
      title: post.title,
      summary: post.summary,
      image: post.image,
      author: post.author,
      date: post.date,
      slug,
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Blog", url: "/blog" },
      { name: post.title, url: `/blog/${slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemaData} />
      <Navbar />
      <main className="blog-detail-page">
        <Link href="/blog" className="blog-detail-back">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="18" height="18">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12H5m0 0l6.75 6.75M5 12l6.75-6.75" />
          </svg>
          Back to Blog
        </Link>

        <article className="blog-detail-article">
          <div className="blog-detail-meta">
            <span className="blog-detail-date">{post.date}</span>
            <span className="blog-detail-author">By {post.author}</span>
          </div>

          <h1 className="blog-detail-title">{post.title}</h1>
          <p className="blog-detail-summary">{post.summary}</p>

          {post.image && (
            <div className="blog-detail-image-wrapper">
              <Image
                src={post.image}
                alt={post.title}
                className="blog-detail-image"
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                priority
              />
            </div>
          )}

          {post.blocks && post.blocks.length > 0 ? (
            <BlogBlockRenderer blocks={post.blocks} seoMeta={post.seoMeta} design={post.design} />
          ) : (
            <div className="blog-detail-content">
              {post.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          )}

          <SocialShare title={post.title} url={`${typeof window !== 'undefined' ? window.location.origin : ''}/blog/${slug}`} />
        </article>

        <section className="blog-detail-related">
          <h2 className="blog-detail-related-title">More Articles</h2>
          <div className="blog-detail-related-grid">
            {relatedPosts.map((related) => (
              <Link key={related.id} href={`/blog/${related.slug}`} className="blog-page-card">
                <div className="blog-page-card-image-wrapper">
                  <Image
                    src={related.image}
                    alt={related.title}
                    className="blog-page-card-image"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="blog-page-card-content">
                  <div className="blog-page-card-date">{related.date}</div>
                  <h3 className="blog-page-card-title">{related.title}</h3>
                  <p className="blog-page-card-summary">{related.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
