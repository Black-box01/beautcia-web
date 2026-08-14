"use client";

import { useState, useEffect } from "react";
import { BLOG_POSTS } from "@/data";
import { fetchBlogPosts } from "@/lib/cms";
import type { BlogPost } from "@/lib/types";
import { useInView } from "@/lib/hooks/useInView";
import Image from "next/image";
import Link from "next/link";
import "./BlogSection.css";

export function BlogSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);

  useEffect(() => {
    fetchBlogPosts(3).then((data) => {
      if (data.length > 0) setPosts(data);
    });
  }, []);

  // Show only first 3 posts on homepage
  const displayPosts = posts.slice(0, 3);

  return (
    <section id="blog" className="blog-section">
      <div className="blog-container">
        {/* Header */}
        <div ref={ref} className={`blog-header ${isInView ? "visible" : ""}`}>
          <div className="blog-eyebrow">
            <div className="blog-eyebrow-line" />
            <span className="blog-eyebrow-text">Blog</span>
            <div className="blog-eyebrow-line" />
          </div>
          <h2 className="blog-title">
            Beauty Business Tips &amp; Industry Insights
          </h2>
          <p className="blog-description">
            Explore articles to help you elevate your beauty game — whether
            you&apos;re a pro or a client.
          </p>
        </div>

        {/* Blog grid */}
        <div className={`blog-grid ${isInView ? "visible" : ""}`}>
          {displayPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="blog-card"
            >
              {/* Image */}
              <div className="blog-card-image-wrapper">
                <Image
                  src={post.image}
                  alt={post.title}
                  className="blog-card-image"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="blog-card-content">
                <div className="blog-card-date">{post.date}</div>
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-summary">{post.summary}</p>
                <span className="blog-card-link">
                  Read More
                  <svg
                    className="blog-card-link-icon"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Blogs Button */}
        <div className="blog-view-all">
          <Link href="/blog" className="blog-view-all-btn">
            View All Blogs
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="18"
              height="18"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
