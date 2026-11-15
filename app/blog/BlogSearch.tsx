"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import "./blog.css";

export function BlogSearch({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");

  const filteredPosts = query.trim()
    ? posts.filter(
        (post) =>
          post.title.toLowerCase().includes(query.toLowerCase()) ||
          post.summary.toLowerCase().includes(query.toLowerCase())
      )
    : posts;

  return (
    <>
      <div className="blog-search-wrapper">
        <div className="blog-search-input-container">
          <svg className="blog-search-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="18" height="18">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="text"
            placeholder="Search articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="blog-search-input"
          />
          {query ? (
            <button onClick={() => setQuery("")} className="blog-search-clear" aria-label="Clear search">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="16" height="16">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          ) : null}
        </div>
        {query ? (
          <p className="blog-search-results-count">
            {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"} found
          </p>
        ) : null}
      </div>

      {filteredPosts.length > 0 ? (
        <div className="blog-page-grid">
          {filteredPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="blog-page-card">
              {post.image ? (
                <div className="blog-page-card-image-wrapper">
                  <Image src={post.image} alt={post.title} className="blog-page-card-image" fill sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
              ) : null}
              <div className="blog-page-card-content">
                {post.date ? <div className="blog-page-card-date">{post.date}</div> : null}
                <h3 className="blog-page-card-title">{post.title}</h3>
                {post.summary ? <p className="blog-page-card-summary">{post.summary}</p> : null}
                <span className="blog-page-card-link">
                  Read More
                  <svg className="blog-page-card-link-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="blog-search-empty">
          <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" width="48" height="48">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <p className="blog-search-empty-title">No articles found</p>
          <p className="blog-search-empty-text">
            {query ? `No articles match "${query}". Try a different search term.` : "No blog posts have been published yet."}
          </p>
        </div>
      )}
    </>
  );
}