
import React from 'react';
import { Block } from '../../types';

interface BlockRendererProps {
  blocks: Block[];
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ blocks }) => {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className="block-renderer">
      {blocks.map((block) => (
        <RenderBlock key={block.id} block={block} />
      ))}
    </div>
  );
};

const RenderBlock: React.FC<{ block: Block }> = ({ block }) => {
  const style = getStyleObject(block.styles);

  switch (block.type) {
    case 'hero':
      return (
        <section style={style} className="relative min-h-[500px] flex items-center justify-center text-center overflow-hidden">
          <img src={block.content.backgroundImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
          <div className="relative z-10 px-4 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">{block.content.headline}</h1>
            <p className="text-xl text-slate-100 mb-10 leading-relaxed max-w-2xl mx-auto">{block.content.subheadline}</p>
            <div className="flex flex-wrap justify-center gap-4">
              {block.content.ctaButtons.map((btn, i) => (
                <a 
                  key={i} 
                  href={btn.link}
                  className={`px-8 py-4 rounded-xl font-bold transition-all ${
                    btn.variant === 'outline' 
                      ? 'border-2 border-white text-white hover:bg-white/10' 
                      : 'bg-white text-slate-900 hover:shadow-xl'
                  }`}
                >
                  {btn.text}
                </a>
              ))}
            </div>
          </div>
        </section>
      );

    case 'text':
      return (
        <section style={style} className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div 
              className="prose dark:prose-invert max-w-none prose-lg prose-slate"
              dangerouslySetInnerHTML={{ __html: block.content.html }}
            />
          </div>
        </section>
      );

    case 'full-image':
      return (
        <section style={style} className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <figure>
              <img 
                src={block.content.src} 
                alt={block.content.alt} 
                className={`w-full rounded-3xl shadow-lg ${block.content.objectFit === 'contain' ? 'object-contain' : 'object-cover'}`} 
              />
              {block.content.caption && (
                <figcaption className="mt-4 text-center text-slate-500 italic">{block.content.caption}</figcaption>
              )}
            </figure>
          </div>
        </section>
      );

    case 'service-cards':
      return (
        <section style={style} className="py-20 px-4 bg-slate-50 dark:bg-slate-900/40">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {block.content.services.map((service, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 p-10 rounded-[32px] border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group">
                  <div className="size-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-4xl">{service.icon}</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">{service.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">{service.description}</p>
                  <a href={service.link} className="text-primary font-bold flex items-center gap-2 hover:underline">
                    Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'faq':
      return (
        <section style={style} className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            {block.content.title && <h2 className="text-3xl font-black mb-12 text-center uppercase tracking-widest">{block.content.title}</h2>}
            <div className="space-y-4">
              {block.content.items.map((item, i) => (
                <details key={i} className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
                  <summary className="p-6 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors list-none">
                    <h3 className="font-bold text-lg">{item.question}</h3>
                    <span className="material-symbols-outlined text-primary group-open:rotate-45 transition-transform">add</span>
                  </summary>
                  <div className="px-6 pb-6 text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      );

    default:
      return (
        <div className="p-8 border-2 border-dashed border-slate-200 text-slate-400 text-center rounded-xl m-4">
          Block type "{block.type}" renderer not implemented yet.
        </div>
      );
  }
};

const getStyleObject = (styles?: Block['styles']) => {
  if (!styles) return {};
  return {
    paddingTop: styles.padding?.top,
    paddingBottom: styles.padding?.bottom,
    paddingLeft: styles.padding?.left,
    paddingRight: styles.padding?.right,
    marginTop: styles.margin?.top,
    marginBottom: styles.margin?.bottom,
    marginLeft: styles.margin?.left,
    marginRight: styles.margin?.right,
    backgroundColor: styles.backgroundColor,
    color: styles.textColor,
    borderRadius: styles.borderRadius,
    boxShadow: styles.boxShadow,
    textAlign: styles.textAlign,
  };
};
