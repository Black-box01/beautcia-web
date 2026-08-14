import { Navbar } from "@/components";
import { Footer } from "@/components";
import { BlogSearch } from "./BlogSearch";
import { fetchBlogPosts } from "@/lib/cms";
import { BLOG_POSTS } from "@/data";
import "./blog.css";

export const metadata = {
  title: "Blog - Beautcia",
  description:
    "Beauty business tips, industry insights, and guides for professionals and clients. Stay informed with the latest from Beautcia.",
};

export default async function BlogPage() {
  const posts = await fetchBlogPosts();

  return (
    <>
      <Navbar />
      <main className="blog-page">
        {/* Hero */}
        <div className="blog-page-header">
          <div className="blog-page-eyebrow">
            <div className="blog-page-eyebrow-line" />
            <span className="blog-page-eyebrow-text">Our Blog</span>
            <div className="blog-page-eyebrow-line" />
          </div>
          <h1 className="blog-page-title">
            Beauty Business Tips &amp; Industry Insights
          </h1>
          <p className="blog-page-description">
            Explore articles to help you elevate your beauty game — whether
            you&apos;re a professional or a client.
          </p>
        </div>

        <BlogSearch posts={posts} />
      </main>
      <Footer />
    </>
  );
}
