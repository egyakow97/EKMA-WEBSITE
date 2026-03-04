import React from 'react';
import { Block } from '../../types';
import { Link } from 'react-router-dom';

interface BlockRendererProps {
  blocks: Block[];
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ blocks }) => {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'hero':
            return (
              <section 
                key={index}
                className="relative h-[80vh] flex items-center justify-center overflow-hidden"
              >
                <div className="absolute inset-0 z-0">
                  <img 
                    src={block.content.backgroundImage} 
                    alt="" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/50" style={{ opacity: block.content.overlayOpacity ?? 0.5 }}></div>
                </div>
                
                <div className="container mx-auto px-6 relative z-10 text-center">
                  <h1 className="text-5xl md:text-7xl font-black text-white mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    {block.content.headline}
                  </h1>
                  <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                    {block.content.subheadline}
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
                    {block.content.ctaButtons.map((btn, i) => (
                      <Link 
                        key={i}
                        to={btn.link}
                        className={`px-8 py-4 rounded-2xl font-bold transition-all ${
                          btn.variant === 'outline' 
                            ? 'border-2 border-white text-white hover:bg-white hover:text-black' 
                            : 'bg-primary text-white hover:bg-primary-600 shadow-xl shadow-primary/20'
                        }`}
                      >
                        {btn.text}
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            );

          case 'text':
            return (
              <section key={index} className="py-20 bg-white dark:bg-zinc-950">
                <div className={`container mx-auto px-6 max-w-4xl text-${block.content.alignment ?? 'left'}`}>
                  <div 
                    className="prose prose-lg dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: block.content.html }}
                  />
                </div>
              </section>
            );

          case 'stats-panel':
            return (
              <section key={index} className="py-20 bg-zinc-900 text-white relative overflow-hidden">
                {block.content.backgroundImage && (
                  <div className="absolute inset-0 opacity-20">
                    <img src={block.content.backgroundImage} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
                <div className="container mx-auto px-6 relative z-10">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                    {block.content.stats.map((stat, i) => (
                      <div key={i} className="text-center">
                        <div className="text-4xl md:text-5xl font-black text-primary mb-2">{stat.value}</div>
                        <div className="text-sm font-bold uppercase tracking-widest text-zinc-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );

          case 'faq':
            return (
              <section key={index} className="py-20 bg-zinc-50 dark:bg-zinc-900">
                <div className="container mx-auto px-6 max-w-3xl">
                  {block.content.title && (
                    <h2 className="text-3xl font-bold text-center mb-12 text-zinc-900 dark:text-white">{block.content.title}</h2>
                  )}
                  <div className="space-y-4">
                    {block.content.items.map((item, i) => (
                      <details key={i} className="group bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700 overflow-hidden">
                        <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                          <span className="font-bold text-zinc-900 dark:text-white">{item.question}</span>
                          <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                        </summary>
                        <div className="px-6 pb-6 text-zinc-600 dark:text-zinc-400">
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
              <div key={index} className="py-10 text-center text-zinc-400 italic border-y border-zinc-100 dark:border-zinc-800">
                Block type "{block.type}" renderer not implemented.
              </div>
            );
        }
      })}
    </>
  );
};
