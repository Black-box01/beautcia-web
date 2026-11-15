import { fetchBlogPostBySlug, fetchBlogPosts } from "@/lib/cms";
import { Navbar, Footer } from "@/components";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/lib/seo/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schemas";
import { BlogBlockRenderer } from "@/components/blog/block-renderer";
import { SocialShare } from "@/components/blog/social-share";
import "../blog.css";

export const revalidate = 60;

function catLabel(c: any) { return c?.name || c?.title || c?.label || c?.slug || (typeof c === 'string' ? c : ''); }
function tagLabel(t: any) { return t?.name || t?.title || t?.label || t?.slug || (typeof t === 'string' ? t : ''); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);
  if (!post) return { title: "Blog Not Found" };

  const seo = (post as any).seoMeta || {};
  const title = seo.metaTitle || `${post.title} - Beautcia Blog`;
  const description = seo.metaDescription || post.summary;
  const image = seo.ogImage || post.image;

  return {
    title,
    description,
    alternates: {
      canonical: seo.canonicalUrl || `/blog/${slug}`,
    },
    openGraph: {
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      type: "article",
      publishedTime: (post as any).publishedAt || post.date,
      authors: [post.author],
      images: image ? [{ url: image, width: 1200, height: 630, alt: post.title }] : [],
    },
    twitter: {
      card: seo.twitterCard || "summary_large_image",
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      images: image ? [image] : [],
    },
    robots: seo.noIndex ? { index: false, follow: !!seo.noFollow } : { index: true, follow: !seo.noFollow },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://beautcia.com").replace(/\/$/, "");
  const shareUrl = `${siteUrl}/blog/${slug}`;
  const seo = (post as any).seoMeta || {};
  const design = (post as any).design || {};
  const categories = ((post as any).categories || []).map(catLabel).filter(Boolean);
  const tags = ((post as any).tags || []).map(tagLabel).filter(Boolean);

  const allPosts = await fetchBlogPosts();
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  const schemaData = [
    articleSchema({
      title: post.title,
      summary: post.summary,
      image: post.image,
      author: post.author,
      date: (post as any).publishedAt || post.date,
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
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12H5m0 0l6.75 6.75M5 12l6.75-6.75" />
          </svg>
          Back to Blog
        </Link>

        <article className="blog-detail-article">
          <div className="blog-detail-meta">
            {post.date ? <span className="blog-detail-date">{post.date}</span> : null}
            {post.author ? <span className="blog-detail-author">By {post.author}</span> : null}
          </div>

          {categories.length > 0 ? (
            <div className="blog-detail-taxonomy" aria-label="Categories">
              {categories.map((c: string, i: number) => (
                <span key={`${c}-${i}`} className="blog-detail-chip blog-detail-chip-category">{c}</span>
              ))}
            </div>
          ) : null}

          <h1 className="blog-detail-title">{post.title}</h1>
          {post.summary ? <p className="blog-detail-summary">{post.summary}</p> : null}

          {post.image ? (
            <div className="blog-detail-image-wrapper">
              <Image
                src={post.image}
                alt={seo.ogTitle || post.title}
                className="blog-detail-image"
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                priority
              />
            </div>
          ) : null}

          {post.blocks && post.blocks.length > 0 ? (
            <BlogBlockRenderer blocks={post.blocks} seoMeta={seo} design={design} />
          ) : post.content && post.content.length > 0 ? (
            <div className="blog-detail-content">
              {post.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          ) : null}

          {tags.length > 0 ? (
            <div className="blog-detail-tags" aria-label="Tags">
              <span className="blog-detail-tags-label">Tags:</span>
              {tags.map((t: string, i: number) => (
                <span key={`${t}-${i}`} className="blog-detail-chip blog-detail-chip-tag">#{t}</span>
              ))}
            </div>
          ) : null}

          <SocialShare title={post.title} url={shareUrl} />
        </article>

        {relatedPosts.length > 0 ? (
          <section className="blog-detail-related">
            <h2 className="blog-detail-related-title">More Articles</h2>
            <div className="blog-detail-related-grid">
              {relatedPosts.map((related) => (
                <Link key={related.id} href={`/blog/${related.slug}`} className="blog-page-card">
                  <div className="blog-page-card-image-wrapper">
                    {related.image ? (
                      <Image
                        src={related.image}
                        alt={related.title}
                        className="blog-page-card-image"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : null}
                  </div>
                  <div className="blog-page-card-content">
                    {related.date ? <div className="blog-page-card-date">{related.date}</div> : null}
                    <h3 className="blog-page-card-title">{related.title}</h3>
                    {related.summary ? <p className="blog-page-card-summary">{related.summary}</p> : null}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
