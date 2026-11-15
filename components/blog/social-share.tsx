'use client';

import { useState } from 'react';

interface SocialShareProps {
  title: string;
  url: string;
}

const iconClass = 'h-5 w-5';

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.265h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
    <path d="M18.244 2H21.5l-7.116 8.133L22.75 22h-6.554l-5.133-6.71L5.188 22H1.93l7.612-8.7L1.25 2h6.72l4.64 6.134L18.244 2Zm-1.141 17.968h1.804L6.99 3.925H5.054l12.049 16.043Z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
    <path d="M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.345V9h3.414v1.561h.046c.476-.9 1.637-1.85 3.37-1.85 3.602 0 4.268 2.37 4.268 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
    <path d="M20.52 3.48A11.815 11.815 0 0 0 12.044 0C5.463 0 .11 5.353.108 11.936a11.88 11.88 0 0 0 1.588 5.946L0 24l6.305-1.654a11.923 11.923 0 0 0 5.683 1.447h.005c6.58 0 11.934-5.353 11.936-11.936a11.86 11.86 0 0 0-3.409-8.377ZM12 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26C2.118 6.441 6.553 2.006 12.005 2.006c2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.002 5.45-4.437 9.887-9.886 9.887Zm5.422-7.403c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.875 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
  </svg>
);

const LinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 1 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 1 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export function SocialShare({ title, url }: SocialShareProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const links = [
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, icon: <FacebookIcon /> },
    { name: 'X', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodedUrl}`, icon: <XIcon /> },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, icon: <LinkedInIcon /> },
    { name: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, icon: <WhatsAppIcon /> },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const iconBtn =
    'group inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#B28B53]/25 bg-white text-[#7a623b] shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B28B53] hover:bg-[#B28B53] hover:text-white hover:shadow-[0_8px_20px_rgba(178,139,83,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B28B53]/50 focus-visible:ring-offset-2';

  return (
    <section
      className="mt-12 rounded-3xl border border-[#B28B53]/20 bg-[linear-gradient(135deg,#fffdfa_0%,#f8f1e7_100%)] p-6 sm:p-8"
      aria-label="Share this article"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#B28B53]/25 bg-white/70 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B28B53]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a6b3f]">Share</span>
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-[#1f2937] sm:text-[1.35rem]">Share this article</h3>
          <p className="mt-1.5 text-sm leading-6 text-[#6b7280]">Send it to someone who would enjoy reading this.</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Share on ${link.name}`}
                title={`Share on ${link.name}`}
                className={iconBtn}
              >
                {link.icon}
              </a>
            ))}
          </div>

          <div className="hidden h-10 w-px bg-[#B28B53]/20 sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={copyLink}
            aria-label={copied ? 'Link copied' : 'Copy link'}
            title={copied ? 'Link copied' : 'Copy link'}
            className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-xl px-5 text-sm font-semibold shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:min-w-[148px] ${
              copied
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:shadow-[0_8px_20px_rgba(16,185,129,0.18)] focus-visible:ring-emerald-500/40'
                : 'border border-[#B28B53] bg-[#B28B53] text-white hover:border-[#9A7540] hover:bg-[#9A7540] hover:shadow-[0_10px_24px_rgba(178,139,83,0.32)] focus-visible:ring-[#B28B53]/50'
            }`}
          >
            {copied ? <CheckIcon /> : <LinkIcon />}
            <span>{copied ? 'Link copied' : 'Copy link'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
