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
  'two-column': 'max-w-6xl mx-auto',
  grid: 'max-w-6xl mx-auto',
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

const HEADING_FONT_SIZES: Record<string, string> = {
  sm: '1rem',
  md: '1.5rem',
  lg: '1.875rem',
  xl: '2.25rem',
  '2xl': '2.75rem',
};

const PARA_FONT_SIZES: Record<string, string> = {
  sm: '0.875rem',
  md: '1rem',
  lg: '1.125rem',
};

function alignClass(a?: string) {
  if (a === 'center') return 'text-center';
  if (a === 'right') return 'text-right';
  if (a === 'justify') return 'text-justify';
  return 'text-left';
}

function justifyClass(a?: string) {
  if (a === 'right') return 'justify-end';
  if (a === 'left') return 'justify-start';
  return 'justify-center';
}

export function BlogBlockRenderer({ blocks, seoMeta, design = {} }: BlockRendererProps) {
  const list = Array.isArray(blocks) ? blocks : [];
  const templateClass = TEMPLATE_CLASSES[design.template || 'single-column'] || TEMPLATE_CLASSES['single-column'];
  const colorClass = COLOR_SCHEME_CLASSES[design.colorScheme || 'default'] || COLOR_SCHEME_CLASSES['default'];
  const fontSize = FONT_SIZES[design.fontSize || 'base'] || FONT_SIZES['base'];

  const faqBlocks = list.filter((b: any) => b.type === 'faq');
  const howToBlocks = list.filter((b: any) => b.content?.schemaType === 'HowTo');

  const getHeadingId = (block: any, index: number) => `heading-${block?.id || index}`;

  return (
    <div className={`${templateClass} ${colorClass}`} style={{ fontFamily: design.fontFamily || 'inherit', fontSize }}>
      {design.customCss ? <style dangerouslySetInnerHTML={{ __html: design.customCss }} /> : null}
      <article className="blog-block-article" style={{ width: design.width || '100%' }}>
        {faqBlocks.length > 0 && (
          <JsonLd data={faqPageSchema(faqBlocks.map((b: any) => ({ question: b.content?.question || '', answer: b.content?.answer || '' })))} />
        )}
        {howToBlocks.length > 0 && (
          <JsonLd data={howToSchema(howToBlocks.map((b: any) => ({ title: b.content?.text || 'Step', description: b.content?.text || '' })))} />
        )}

        {list.map((block: any, index: number) => {
          const content = block?.content || {};
          const meta = block?.meta || {};
          const key = block?.id || index;

          switch (block?.type) {
            case 'heading': {
              const level = Math.min(6, Math.max(1, Number(content.level) || 2));
              const LevelTag = `h${level}` as any;
              const size = HEADING_FONT_SIZES[meta.fontSize] || (level === 1 ? '2.25rem' : level === 2 ? '1.5rem' : '1.25rem');
              return (
                <LevelTag
                  key={key}
                  id={getHeadingId(block, index)}
                  className={`font-bold mt-8 mb-4 ${alignClass(meta.alignment)}`}
                  style={{ fontSize: size, color: meta.color && meta.color !== 'inherit' ? meta.color : undefined, fontFamily: meta.fontFamily && meta.fontFamily !== 'inherit' ? meta.fontFamily : undefined }}
                >
                  {content.text || ''}
                </LevelTag>
              );
            }
            case 'paragraph': {
              return (
                <p
                  key={key}
                  className={`mb-6 leading-relaxed ${alignClass(meta.alignment)}`}
                  style={{ fontSize: PARA_FONT_SIZES[meta.fontSize] || '1rem', color: meta.color && meta.color !== 'inherit' ? meta.color : undefined, fontFamily: meta.fontFamily && meta.fontFamily !== 'inherit' ? meta.fontFamily : undefined }}
                >
                  {content.text || ''}
                </p>
              );
            }
            case 'image': {
              if (!content.src) return null;
              const width = content.width === '25%' ? '25%' : content.width === '50%' ? '50%' : content.width === '75%' ? '75%' : '100%';
              const align = content.alignment || meta.alignment || 'center';
              const figureAlign = align === 'center' ? 'mx-auto text-center' : align === 'right' ? 'ml-auto text-right' : 'mr-auto text-left';
              return (
                <figure key={key} className={`my-8 ${figureAlign}`} style={{ maxWidth: width, width: width === '100%' ? '100%' : undefined }}>
                  <Image
                    src={content.src}
                    alt={content.altText || ''}
                    className="rounded-lg shadow-lg w-full h-auto"
                    sizes="(max-width: 768px) 100vw, 800px"
                    width={1200}
                    height={675}
                    loading="lazy"
                    style={{ width: '100%', height: 'auto' }}
                  />
                  {content.caption ? (
                    <figcaption className="mt-2 text-center text-sm text-gray-500 italic">{content.caption}</figcaption>
                  ) : null}
                </figure>
              );
            }
            case 'video': {
              if (!content.src) return null;
              const isYoutube = content.src.includes('youtube') || content.src.includes('youtu.be') || content.src.includes('youtube-nocookie');
              let embed = content.src;
              if (embed.includes('watch?v=')) embed = embed.replace('watch?v=', 'embed/');
              if (embed.includes('youtu.be/')) embed = embed.replace('youtu.be/', 'www.youtube.com/embed/');
              return (
                <div key={key} className="my-8 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                  {isYoutube ? (
                    <iframe className="w-full aspect-video" src={embed} title="Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
                  ) : (
                    <video className="w-full aspect-video object-cover" poster={content.poster || undefined} controls preload="metadata">
                      <source src={content.src} />
                    </video>
                  )}
                  {content.captions ? <p className="p-4 text-sm text-gray-500 whitespace-pre-wrap">{content.captions}</p> : null}
                </div>
              );
            }
            case 'audio': {
              if (!content.src) return null;
              return (
                <div key={key} className="my-8 rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <audio className="w-full" controls preload="metadata" src={content.src} />
                  {content.transcript ? (
                    <div className="mt-4">
                      <p className="text-sm font-semibold mb-2">Transcript</p>
                      <p className="text-sm whitespace-pre-wrap">{content.transcript}</p>
                    </div>
                  ) : null}
                </div>
              );
            }
            case 'button': {
              const style = content.style || 'primary';
              const cls = style === 'secondary'
                ? 'bg-gray-700 text-white hover:bg-gray-800'
                : style === 'outline'
                ? 'border-2 border-[#B28B53] text-[#B28B53] bg-transparent hover:bg-[#B28B53]/10'
                : 'bg-gradient-to-r from-[#B28B53] to-[#9A7540] text-white hover:opacity-95';
              return (
                <div key={key} className={`my-8 flex ${justifyClass(content.alignment || meta.alignment)}`}>
                  <a href={content.url || '#'} className={`px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center justify-center ${cls}`} style={{ fontSize: PARA_FONT_SIZES[meta.fontSize] || undefined }}>
                    {content.text || 'Button'}
                  </a>
                </div>
              );
            }
            case 'columns': {
              const count = Math.max(1, Number(content.colCount) || (Array.isArray(content.columns) ? content.columns.length : 2));
              const cols = Array.isArray(content.columns) ? content.columns : [];
              return (
                <div key={key} className="my-8 grid gap-6" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
                  {Array.from({ length: count }).map((_, ci) => {
                    const col = cols[ci] || { blocks: [] };
                    const inner = Array.isArray(col.blocks) ? col.blocks : [];
                    return (
                      <div key={ci} className="space-y-4 min-w-0">
                        {inner.length > 0 ? <BlogBlockRenderer blocks={inner} seoMeta={seoMeta} design={{ ...design, template: 'single-column' }} /> : null}
                      </div>
                    );
                  })}
                </div>
              );
            }
            case 'divider': {
              const dashed = content.style === 'dashed';
              return <hr key={key} className={`my-8 border-gray-200 ${dashed ? 'border-t-2 border-dashed' : 'border-t'}`} />;
            }
            case 'spacer': {
              return <div key={key} style={{ height: content.height || '2rem' }} aria-hidden="true" />;
            }
            case 'blockquote': {
              return (
                <blockquote key={key} className={`my-8 p-6 rounded-lg border-l-4 border-[#B28B53] bg-gray-50 italic ${alignClass(meta.alignment)}`}>
                  <p className="text-lg">{content.text || ''}</p>
                  {content.attribution ? <p className="mt-4 text-right text-sm font-semibold text-gray-500 not-italic">- {content.attribution}</p> : null}
                </blockquote>
              );
            }
            case 'callout': {
              const t = content.type || 'info';
              const cls = t === 'warning'
                ? 'border-l-4 border-amber-500 bg-amber-50 text-amber-800'
                : t === 'error'
                ? 'border-l-4 border-red-500 bg-red-50 text-red-800'
                : t === 'success'
                ? 'border-l-4 border-emerald-500 bg-emerald-50 text-emerald-800'
                : 'border-l-4 border-blue-500 bg-blue-50 text-blue-800';
              const icon = t === 'warning' ? '!' : t === 'error' ? 'x' : t === 'success' ? 'v' : 'i';
              return (
                <div key={key} className={`my-8 p-4 rounded-lg flex gap-3 ${cls}`}>
                  <span className="font-bold inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/60 shrink-0">{icon}</span>
                  <div className="whitespace-pre-wrap min-w-0">{content.text || ''}</div>
                </div>
              );
            }
            case 'faq': {
              return (
                <div key={key} className="my-8 rounded-lg border border-gray-200 bg-gray-50 p-6">
                  <div className="flex items-start gap-2 mb-3">
                    <span className="text-[#B28B53] font-bold">Q:</span>
                    <p className="font-semibold">{content.question || ''}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-gray-600 font-bold">A:</span>
                    <p className="whitespace-pre-wrap">{content.answer || ''}</p>
                  </div>
                </div>
              );
            }
            case 'toc': {
              const levels = Array.isArray(content.headingLevels) ? content.headingLevels.map(Number) : [1, 2, 3, 4, 5, 6];
              const items = list
                .map((b: any, i: number) => ({ b, i }))
                .filter(({ b }) => b?.type === 'heading' && levels.includes(Number(b?.content?.level || 2)))
                .filter(({ b }) => b?.content?.text);
              return (
                <nav key={key} className="my-8 p-6 rounded-lg border border-gray-200 bg-gray-50" aria-label="Table of contents">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Table of Contents</h3>
                  {items.length > 0 ? (
                    <ul className="space-y-2 text-sm">
                      {items.map(({ b, i }) => {
                        const lvl = Number(b.content?.level || 2);
                        return (
                          <li key={b.id || i} style={{ paddingLeft: `${Math.max(0, lvl - 1) * 12}px` }}>
                            <Link href={`#${getHeadingId(b, i)}`} className="hover:text-[#B28B53] underline-offset-2 hover:underline">
                              {b.content.text}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="text-sm opacity-70">No headings yet.</p>
                  )}
                </nav>
              );
            }
            case 'backlink': {
              const rel = content.rel === 'nofollow' ? 'nofollow' : content.rel === 'sponsored' ? 'sponsored' : content.rel === 'ugc' ? 'ugc' : undefined;
              return (
                <div key={key} className={`my-8 flex ${justifyClass(content.alignment || meta.alignment || 'left')}`}>
                  <a href={content.url || '#'} className="text-[#B28B53] hover:underline font-medium" rel={rel} target={content.url?.startsWith('http') ? '_blank' : undefined}>
                    {content.text || content.url || 'Link'}
                  </a>
                </div>
              );
            }
            case 'embed': {
              if (!content.url) return null;
              return (
                <div key={key} className="my-8 rounded-lg overflow-hidden border border-gray-200">
                  <iframe className="w-full min-h-[320px]" src={content.url} title={content.provider || 'Embed'} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
              );
            }
            default:
              return null;
          }
        })}
      </article>
    </div>
  );
}