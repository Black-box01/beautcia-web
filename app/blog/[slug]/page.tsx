import { fetchBlogPostBySlug, fetchBlogPosts } from "@/lib/cms";
import { BLOG_POSTS } from "@/data";
import { Navbar, Footer } from "@/components";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/lib/seo/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schemas";
import "../blog.css";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);
  if (!post) return { title: "Blog Not Found" };
  return {
    title: `${post.title} - Beautcia Blog`,
    description: post.summary,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} - Beautcia Blog`,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} - Beautcia Blog`,
      description: post.summary,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Get all posts for related posts section
  const allPosts = await fetchBlogPosts();
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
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
        ]}
      />
      <Navbar />
      <main className="blog-detail-page">
        {/* Back link */}
        <Link href="/blog" className="blog-detail-back">
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="18" height="18">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12H5m0 0l6.75 6.75M5 12l6.75-6.75" />
          </svg>
          Back to Blog
        </Link>

        {/* Article Header */}
        <article className="blog-detail-article">
          <div className="blog-detail-meta">
            <span className="blog-detail-date">{post.date}</span>
            <span className="blog-detail-author">By {post.author}</span>
          </div>

          <h1 className="blog-detail-title">{post.title}</h1>
          <p className="blog-detail-summary">{post.summary}</p>

          {/* Hero Image - only for first 5 posts */}
          {allPosts.findIndex((p) => p.slug === slug) < 5 && allPosts.findIndex((p) => p.slug === slug) >= 0 && (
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

          {/* Content */}
          <div className="blog-detail-content">
            {post.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>

        {/* Related Posts */}
        <section className="blog-detail-related">
          <h2 className="blog-detail-related-title">More Articles</h2>
          <div className="blog-detail-related-grid">
            {relatedPosts.map((related) => {
              const relatedIndex = allPosts.findIndex((p) => p.slug === related.slug);
              return (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="blog-page-card"
                >
                  {relatedIndex < 5 ? (
                    <div className="blog-page-card-image-wrapper">
                      <Image
                        src={related.image}
                        alt={related.title}
                        className="blog-page-card-image"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  ) : (
                    <div className="blog-page-card-placeholder">
                      <span className="blog-page-card-placeholder-number">
                        {String(relatedIndex + 1).padStart(2, "0")}
                      </span>
                      <h3 className="blog-page-card-placeholder-title">{related.title}</h3>
                    </div>
                  )}
                  <div className="blog-page-card-content">
                    <div className="blog-page-card-date">{related.date}</div>
                    <h3 className="blog-page-card-title">{related.title}</h3>
                    <p className="blog-page-card-summary">{related.summary}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
