'use client';

import { useEffect } from "react";
import { trackMeta } from "@/lib/tracking";

interface BlogPostClientProps {
  post: any;
  slug: string;
}

export function BlogPostClient({ post, slug }: BlogPostClientProps) {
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

  return null;
}
