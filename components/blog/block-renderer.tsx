'use client';

import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/lib/seo/JsonLd';
import { faqPageSchema, howToSchema } from '@/lib/seo/schemas';

interface BlockRendererProps {
  blocks: any[];
  seoMeta?: any;
  design?: any;
}

const TEMPLATE_CLASSES: Record<string, string> = {
  'single-column': 'max-w-3xl mx-auto',
  'two-column': 'max-w-7xl mx-auto grid grid-cols-2 gap-12',
  grid: 'max-w-7xl mx-auto grid grid-cols-3 gap-8',
  magazine: 'max-w-7xl mx-auto',
  'full-width': 'max-w-none w-full',
};

const COLOR_SCHEME_CLASSES: Record<string, string> = {
  default: 'text-gray-800',
  warm: 'text-amber-900',
  cool: 'text-slate-800',
  minimal: 'text-gray-900',
  dark: 'text-gray-200 bg-gray-900',
};

const FONT_SIZES: Record<string, string> = {
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
};

// Facebook icon
const facebookIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-9 9H4v-3h2.5v-2h2v2h2.5v3zm5-6v4h-3v-4h3z" />
  </svg>
);

// Twitter/X icon
const twitterIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24-1.635-7.034-6.878-3.492-2.87 7.443-2.117-5.31h-2.917z" />
  </svg>
);

// LinkedIn icon
const linkedinIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.697-1.85 3.377-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065c0-1.156.905-2.063 2.063-2.063 1.156 0 2.063.907 2.063 2.063 0 1.156-.907 2.063-2.063 2.063zm4.672 11.327v-5.572c0-.668-.033-1.222-.53-1.853-.508-.572-1.544-.582-2.677-.582-1.892 0-2.818 1.489-2.818 3.437v5.667H5.417v-6.696c0-.424-.092-.846-.309-1.222a2.57 2.57 0 0 1-.91-.909c-.41-.508-.604-1.16-.593-1.784a3 3 0 0 1-.015-.711q0-.386.017-.772c.032-.527.194-.975.503-1.408q.415-.768 1.04-1.43 1.289-1.104 2.917-1.104 2.894 0 2.917 1.424.024.194.047.403.047.625 0 .22-.009.43-.014.641-.015.641-.004.807-.004 1.515.033 2.938-.063 5.235-.171 4.977-.309z" />
  </svg>
);

// WhatsApp icon
const whatsappIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.1 3.3C9.1 3.3 4.8 7.2 4.8 16.3c0 2.9.7 5.7 2.1 8 .5.4 1.1.8 1.7 1.1 1.1.2 2.3.1 3.4-.1 1.1-.2 2.1-.4 3.1-.8 1-.4 1.8-1 2.5-.2 1-.5 1.5-1 1.5-1q1-.5 1.5-1q.3-.2.6-.6c.1-.1.1-.3.1-.5q0-.2-.1-.4q-.2-.5-.7-1-.2-.2-.4-.3q-.3-.1-.5-.2-.5-.3-.8-.5-1-.6-1-1.2l-.1-.3q0-.3.1-.6t.2-.6q.1-.2.3-.3q.1-.2.3-.4q.2-.3.4-.5q.1-.2.3-.5q0-.2.1-.4q.1-.1.1-.2t0-.3c0-.4-.1-.9-.1-1.3-.1-.2-.1-.5-.3-.7-.1-.3-.2-.7-.4-.9-.2-.3-.4-.5-.4-.8-.1-.4-.2-.9-.2-1.4v-2.5c0-1 .1-2 .3-2.9 0-.4-.1-.8-.2-1.2-.2-.6-.4-1.1-.7-1.6-.3-.7-.4-1.3-.8-2-.1-.2-.3-.5-.3-.7q0-.2-.1-.3-.1-.5-.2-.8-.4-1.5-.4-3-.1-.5-.2-1-.2-1.5v-.8c0-2.7 1.9-4.9 4.5-4.9 2.5 0 4.6 1.7 4.9 4.2 0 .5-.1 1-.1 1.5z" />
  </svg>
);

export function BlogBlockRenderer({ blocks, seoMeta, design = {} }: BlockRendererProps) {
  const templateClass = TEMPLATE_CLASSES[design.template || 'single-column'] || TEMPLATE_CLASSES['single-column'];
  const colorClass = COLOR_SCHEME_CLASSES[design.colorScheme || 'default'] || COLOR_SCHEME_CLASSES['default'];
  const fontSize = FONT_SIZES[design.fontSize || 'base'] || FONT_SIZES['base'];

  const faqBlocks = blocks.filter((b: any) => b.type === 'faq');
  const howToBlocks = blocks.filter((b: any) => b.type === 'embed' || b.content?.schemaType === 'HowTo');
  const headingBlocks = blocks.filter((b: any) => b.type === 'heading');

  return (
    <div className={`${templateClass} ${colorClass}`} style={{ fontFamily: design.fontFamily || 'inherit', fontSize }}>
      {design.customCss && <style dangerouslySetInnerHTML={{ __html: design.customCss }} />}
      <article className="prose prose-lg max-w-none">
        {faqBlocks.length > 0 && (
          <JsonLd data={faqPageSchema(faqBlocks.map((b: any) => ({ question: b.content.question, answer: b.content.answer })))} />
        )}
        {howToBlocks.length > 0 && (
          <JsonLd data={howToSchema(howToBlocks.map((b: any) => ({ title: b.content.text || 'Step', description: b.content.text || '' })))} />
        )}

        {blocks.map((block: any, index: number) => {
          switch (block.type) {
            case 'heading': {
              const LevelTag = `h${block.content.level || 2}` as any;
              return (
                <LevelTag
                  key={index}
                  id={`heading-${index}`}
                  className={`font-bold text-gray-900 mt-8 mb-4 ${block.meta?.alignment === 'center' ? 'text-center' : block.meta?.alignment === 'right' ? 'text-right' : 'text-left'}`}
                  style={{
                    fontSize: block.meta?.fontSize === 'xl' ? '1.875rem' : block.meta?.fontSize === '2xl' ? '2.25rem' : block.meta?.fontSize === 'sm' ? '0.875rem' : '1.5rem',
                    color: block.meta?.color || undefined,
                  }}
                >
                  {block.content.text}
                </LevelTag>
              );
            }
            case 'paragraph': {
              return (
                <p
                  key={index}
                  className={`mb-6 text-gray-700 leading-relaxed ${block.meta?.alignment === 'center' ? 'text-center' : block.meta?.alignment === 'right' ? 'text-right' : 'text-left'}`}
                  style={{ fontSize: block.meta?.fontSize === 'lg' ? '1.125rem' : block.meta?.fontSize === 'sm' ? '0.875rem' : '1rem', color: block.meta?.color || undefined }}
                >
                  {block.content.text}
                </p>
              );
            }
            case 'image': {
              return (
                <figure key={index} className={`my-8 ${block.content.alignment === 'center' ? 'text-center' : block.content.alignment === 'left' ? 'float-left mr-4' : 'float-right ml-4'}`} style={{ maxWidth: block.content.width === '50%' ? '50%' : block.content.width === '25%' ? '25%' : block.content.width === '75%' ? '75%' : '100%' }}>
                  <Image
                    src={block.content.src}
                    alt={block.content.altText || ''}
                    className="rounded-lg shadow-lg"
                    sizes="(max-width: 768px) 100vw, 800px"
                    width={800}
                    height={450}
                    loading="lazy"
                  />
                  {block.content.caption && (
                    <figcaption className="mt-2 text-center text-sm text-gray-500 italic">{block.content.caption}</figcaption>
                  )}
                </figure>
              );
            }
            case 'video': {
              return (
                <div key={index} className="my-8 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                  {block.content.src.includes('youtube') || block.content.src.includes('youtu.be') ? (
                    <iframe
                      className="w-full h-[300px]"
                      src={block.content.src.replace('/watch?v=', '/embed/')}
                      title="Video"
                      frameBorder="0"
                      allowFullScreen
                      loading="lazy"
                    />
                  ) : (
                    <video
                      className="w-full h-[300px] object-cover"
                      poster={block.content.poster || undefined}
                      controls
                      preload="metadata"
                    >
                      <source src={block.content.src} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  )}
                  {block.content.captions && <p className="p-4 text-sm text-gray-500">{block.content.captions}</p>}
                </div>
              );
            }
            case 'audio': {
              return (
                <div key={index} className="my-8 rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <audio className="w-full" controls preload="metadata" src={block.content.src} />
                  {block.content.transcript && (
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-gray-900 mb-2">Transcript</p>
                      <p className="text-sm text-gray-600">{block.content.transcript}</p>
                    </div>
                  )}
                </div>
              );
            }
            case 'button': {
              return (
                <div key={index} className={`my-8 flex justify-${block.content.alignment || 'center'}`}>
                  <a
                    href={block.content.url || '#'}
                    className={`px-6 py-3 rounded-lg text-white font-medium transition-colors ${
                      block.content.style === 'primary'
                        ? 'bg-gradient-to-r from-[#B28B53] to-[#9A7540]'
                        : block.content.style === 'secondary'
                        ? 'bg-gray-700'
                        : 'border-2 border-[#B28B53] text-[#B28B53] bg-transparent'
                    }`}
                  >
                    {block.content.text}
                  </a>
                </div>
              );
            }
            case 'columns': {
              return (
                <div key={index} className="my-8 grid gap-6" style={{ gridTemplateColumns: `repeat(${block.content.colCount || 2}, 1fr)` }}>
                  {block.content.columns?.map((col: any, ci: number) => (
                    <div key={ci} className="space-y-4 p-4 rounded-lg border border-gray-100 bg-white">
                      {col.blocks?.map((b: any, bi: number) => (
                        <BlogBlockRenderer key={bi} blocks={[b]} seoMeta={seoMeta} design={design} />
                      ))}
                    </div>
                  ))}
                </div>
              );
            }
            case 'divider': {
              return (
                <hr key={index} className={`my-8 border-0 ${block.content.style === 'dashed' ? 'border-t-2 border-dashed' : 'border-t'} border-gray-200`} />
              );
            }
            case 'spacer': {
              return <div key={index} className="my-4" style={{ height: block.content.height || '2rem' }} />;
            }
            case 'blockquote': {
              return (
                <blockquote key={index} className="my-8 p-6 rounded-lg border-l-4 border-[#B28B53] bg-gray-50 italic text-gray-700">
                  <p className="text-lg">{block.content.text}</p>
                  {block.content.attribution && <p className="mt-4 text-right text-sm font-semibold text-gray-500">— {block.content.attribution}</p>}
                </blockquote>
              );
            }
            case 'callout': {
              return (
                <div key={index} className={`my-8 p-4 rounded-lg ${block.content.type === 'info' ? 'border-l-4 border-blue-500 bg-blue-50 text-blue-700' : block.content.type === 'warning' ? 'border-l-4 border-amber-500 bg-amber-50 text-amber-700' : block.content.type === 'error' ? 'border-l-4 border-red-500 bg-red-50 text-red-700' : 'border-l-4 border-emerald-500 bg-emerald-50 text-emerald-700'}`}>
                  <span className="font-bold mr-2">{block.content.type === 'info' ? 'ℹ️' : block.content.type === 'warning' ? '⚠️' : block.content.type === 'error' ? '❌' : '✅'}</span>
                  {block.content.text}
                </div>
              );
            }
            case 'faq': {
              return (
                <div key={index} className="my-8 rounded-lg border border-gray-200 bg-gray-50 p-6">
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-[#B28B53] font-bold text-sm">Q:</span>
                    <p className="text-gray-900">{block.content.question}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-gray-600 font-bold text-sm">A:</span>
                    <p className="text-gray-700">{block.content.answer}</p>
                  </div>
                </div>
              );
            }
            case 'toc': {
              return (
                <div key={index} className="my-8 p-6 rounded-lg border border-gray-200 bg-gray-50">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Table of Contents</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {headingBlocks.map((h: any, hi: number) => (
                      <li key={hi} className="pl-2 border-l-2 border-[#B28B53]/30">
                        <Link href={`#heading-${hi}`} className="hover:text-[#B28B53] transition-colors">
                          {h.content.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }
            case 'backlink': {
              return (
                <div key={index} className={`my-8 flex justify-${block.content.alignment || 'left'}`}>
                  <a
                    href={block.content.url || '#'}
                    className={`text-[#B28B53] hover:underline font-medium ${block.content.rel === 'nofollow' ? 'text-gray-500' : ''}`}
                    rel={block.content.rel === 'dofollow' ? undefined : block.content.rel}
                  >
                    {block.content.text || block.content.url}
                  </a>
                </div>
              );
            }
            case 'embed': {
              return (
                <div key={index} className="my-8 rounded-lg overflow-hidden border border-gray-200 max-w-md mx-auto">
                  <iframe className="w-full h-[300px]" src={block.content.url} title="Embed" frameBorder="0" loading="lazy" />
                </div>
              );
            }
            case 'spacer': {
              return null;
            }
            default: {
              return null;
            }
          }
        })}
      </article>
    </div>
  );
}
