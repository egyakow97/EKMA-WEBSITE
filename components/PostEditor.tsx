
import React, { useState } from 'react';
import { Post, PostStatus, CarouselSlide, Block } from '../types';

interface PostEditorProps {
  post?: Post;
  onSave: (post: Partial<Post>, slides?: CarouselSlide[]) => void;
  onCancel: () => void;
}

export const PostEditor: React.FC<PostEditorProps> = ({ post, onSave, onCancel }) => {
  const [title, setTitle] = useState(post?.title || '');
  const [slug, setSlug] = useState(post?.slug || '');
  const [blocks, setBlocks] = useState<Block[]>(post?.blocks || [{ type: 'text', content: { html: '' } }]);
  const [excerpt, setExcerpt] = useState(post?.excerpt || '');
  const [status, setStatus] = useState<PostStatus>(post?.status || PostStatus.DRAFT);
  const [featuredImage, setFeaturedImage] = useState(post?.featured_image || '');
  const [publishedAt, setPublishedAt] = useState(post?.published_at || new Date().toISOString().slice(0, 16));
  
  // Carousel state
  const [slides, setSlides] = useState<Partial<CarouselSlide>[]>([]);
  const [showCarouselSection, setShowCarouselSection] = useState(false);

  const handleAddSlide = () => {
    setSlides([...slides, { id: Date.now(), title: '', caption: '', image_url: '', order: slides.length }]);
  };

  const handleRemoveSlide = (id: number) => {
    setSlides(slides.filter(s => s.id !== id));
  };

  const handleSlideChange = (id: number, field: keyof CarouselSlide, value: string | number) => {
    setSlides(slides.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleSave = () => {
    onSave({
      title,
      slug,
      blocks,
      excerpt,
      status,
      featured_image: featuredImage,
      published_at: publishedAt,
    }, slides as CarouselSlide[]);
  };

  const addBlock = (type: Block['type']) => {
    const newBlock: Block = { id: Math.random().toString(36).substr(2, 9), type, content: getDefaultBlockContent(type) } as Block;
    setBlocks([...blocks, newBlock]);
  };

  const removeBlock = (index: number) => {
    setBlocks(blocks.filter((_, i) => i !== index));
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= blocks.length) return;
    const newBlocks = [...blocks];
    const [moved] = newBlocks.splice(index, 1);
    newBlocks.splice(newIndex, 0, moved);
    setBlocks(newBlocks);
  };

  const updateBlockContent = (index: number, newContent: any) => {
    setBlocks(blocks.map((b, i) => i === index ? { ...b, content: { ...b.content, ...newContent } } : b) as Block[]);
  };

  const getDefaultBlockContent = (type: Block['type']) => {
    switch (type) {
      case 'text': return { html: '' };
      case 'hero': return { headline: '', subheadline: '', backgroundImage: '', ctaButtons: [] };
      case 'full-image': return { src: '', alt: '' };
      case 'faq': return { items: [] };
      case 'form': return { fields: [] };
      default: return {};
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {post ? 'Edit Post' : 'Create New Post'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            {post ? `Editing: ${post.title}` : 'Draft your next municipal update'}
          </p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button 
            onClick={onCancel}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            Back
          </button>
          <button 
            onClick={handleSave}
            className="flex-1 sm:flex-none bg-primary hover:bg-primary-600 text-white px-8 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">save</span>
            {post ? 'Update Post' : 'Publish Post'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-8 space-y-8">
            <div className="space-y-2">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Post Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter a descriptive title..."
                className="w-full bg-transparent border-none p-0 text-4xl font-black text-slate-900 dark:text-white placeholder:text-slate-200 dark:placeholder:text-slate-800 focus:ring-0 transition-all"
              />
            </div>

            <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl px-4 py-2 border border-slate-100 dark:border-slate-800">
              <span className="material-symbols-outlined text-slate-400 text-lg">link</span>
              <div className="flex items-center text-sm">
                <span className="text-slate-400">ekma.gov.gh/posts/</span>
                <input 
                  type="text" 
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="post-url-slug"
                  className="bg-transparent border-none p-0 text-primary font-bold focus:ring-0 min-w-[100px]"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Content Blocks</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => addBlock('text')}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">add_box</span>
                    ADD TEXT
                  </button>
                  <button 
                    onClick={() => addBlock('full-image')}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">image</span>
                    ADD IMAGE
                  </button>
                  <button 
                    onClick={() => addBlock('hero')}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">view_quilt</span>
                    ADD HERO
                  </button>
                  <button 
                    onClick={() => addBlock('faq')}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">contact_support</span>
                    ADD FAQ
                  </button>
                  <button 
                    onClick={() => setShowCarouselSection(!showCarouselSection)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${showCarouselSection ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'}`}
                  >
                    <span className="material-symbols-outlined text-sm">view_carousel</span>
                    {showCarouselSection ? 'HIDE CAROUSEL' : 'ADD CAROUSEL'}
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                {blocks.map((block, idx) => (
                  <div key={idx} className="group relative bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 transition-all hover:border-primary/30">
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => moveBlock(idx, 'up')} className="p-1 bg-white dark:bg-slate-900 shadow-md rounded-full text-slate-400 hover:text-primary"><span className="material-symbols-outlined text-sm">arrow_upward</span></button>
                      <button onClick={() => moveBlock(idx, 'down')} className="p-1 bg-white dark:bg-slate-900 shadow-md rounded-full text-slate-400 hover:text-primary"><span className="material-symbols-outlined text-sm">arrow_downward</span></button>
                    </div>
                    <button onClick={() => removeBlock(idx)} className="absolute -right-2 -top-2 p-1 bg-red-500 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"><span className="material-symbols-outlined text-xs">close</span></button>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{block.type} BLOCK</span>
                    </div>

                    {block.type === 'text' && (
                      <textarea 
                        value={block.content.html}
                        onChange={(e) => updateBlockContent(idx, { html: e.target.value })}
                        rows={6}
                        placeholder="Write something..."
                        className="w-full bg-transparent border-none focus:ring-0 p-0 text-slate-700 dark:text-slate-300 leading-relaxed font-serif"
                      />
                    )}

                    {block.type === 'full-image' && (
                      <div className="space-y-3">
                        <input 
                          type="text"
                          value={block.content.src}
                          onChange={(e) => updateBlockContent(idx, { src: e.target.value })}
                          placeholder="Image URL"
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm"
                        />
                        <input 
                          type="text"
                          value={block.content.alt}
                          onChange={(e) => updateBlockContent(idx, { alt: e.target.value })}
                          placeholder="Alt text"
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm"
                        />
                        {block.content.src && (
                          <img src={block.content.src} alt={block.content.alt} className="w-full h-48 object-cover rounded-xl" />
                        )}
                      </div>
                    )}

                    {block.type === 'hero' && (
                      <div className="space-y-3">
                        <input 
                          type="text"
                          value={block.content.headline}
                          onChange={(e) => updateBlockContent(idx, { headline: e.target.value })}
                          placeholder="Hero Headline"
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm font-bold"
                        />
                        <textarea 
                          value={block.content.subheadline}
                          onChange={(e) => updateBlockContent(idx, { subheadline: e.target.value })}
                          placeholder="Hero Subheadline"
                          rows={2}
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm"
                        />
                        <input 
                          type="text"
                          value={block.content.backgroundImage}
                          onChange={(e) => updateBlockContent(idx, { backgroundImage: e.target.value })}
                          placeholder="Background Image URL"
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                    )}

                    {block.type === 'faq' && (
                      <div className="space-y-4">
                        {block.content.items.map((item, qIdx) => (
                          <div key={qIdx} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-700 space-y-2 relative group/faq">
                            <button 
                              onClick={() => {
                                const newItems = [...block.content.items];
                                newItems.splice(qIdx, 1);
                                updateBlockContent(idx, { items: newItems });
                              }}
                              className="absolute -right-2 -top-2 size-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/faq:opacity-100 transition-opacity"
                            >
                              <span className="material-symbols-outlined text-xs">close</span>
                            </button>
                            <input 
                              type="text"
                              value={item.question}
                              onChange={(e) => {
                                const newItems = [...block.content.items];
                                newItems[qIdx] = { ...item, question: e.target.value };
                                updateBlockContent(idx, { items: newItems });
                              }}
                              placeholder="Question"
                              className="w-full bg-transparent border-none p-0 font-bold text-sm focus:ring-0"
                            />
                            <textarea 
                              value={item.answer}
                              onChange={(e) => {
                                const newItems = [...block.content.items];
                                newItems[qIdx] = { ...item, answer: e.target.value };
                                updateBlockContent(idx, { items: newItems });
                              }}
                              placeholder="Answer"
                              rows={2}
                              className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 text-slate-500"
                            />
                          </div>
                        ))}
                        <button 
                          onClick={() => {
                            const newItems = [...block.content.items, { question: '', answer: '' }];
                            updateBlockContent(idx, { items: newItems });
                          }}
                          className="w-full py-2 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 text-xs font-bold hover:border-primary hover:text-primary transition-all"
                        >
                          + ADD FAQ ITEM
                        </button>
                      </div>
                    )}

                    {block.type === 'hero' && (
                      <div className="space-y-3">
                        <input 
                          type="text"
                          value={block.content.headline}
                          onChange={(e) => updateBlockContent(idx, { headline: e.target.value })}
                          placeholder="Hero Headline"
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm font-bold"
                        />
                        <textarea 
                          value={block.content.subheadline}
                          onChange={(e) => updateBlockContent(idx, { subheadline: e.target.value })}
                          placeholder="Hero Subheadline"
                          rows={2}
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm"
                        />
                        <input 
                          type="text"
                          value={block.content.backgroundImage}
                          onChange={(e) => updateBlockContent(idx, { backgroundImage: e.target.value })}
                          placeholder="Background Image URL"
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                    )}

                    {block.type === 'faq' && (
                      <div className="space-y-4">
                        {block.content.items.map((item, qIdx) => (
                          <div key={qIdx} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-700 space-y-2 relative group/faq">
                            <button 
                              onClick={() => {
                                const newItems = [...block.content.items];
                                newItems.splice(qIdx, 1);
                                updateBlockContent(idx, { items: newItems });
                              }}
                              className="absolute -right-2 -top-2 size-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/faq:opacity-100 transition-opacity"
                            >
                              <span className="material-symbols-outlined text-xs">close</span>
                            </button>
                            <input 
                              type="text"
                              value={item.question}
                              onChange={(e) => {
                                const newItems = [...block.content.items];
                                newItems[qIdx] = { ...item, question: e.target.value };
                                updateBlockContent(idx, { items: newItems });
                              }}
                              placeholder="Question"
                              className="w-full bg-transparent border-none p-0 font-bold text-sm focus:ring-0"
                            />
                            <textarea 
                              value={item.answer}
                              onChange={(e) => {
                                const newItems = [...block.content.items];
                                newItems[qIdx] = { ...item, answer: e.target.value };
                                updateBlockContent(idx, { items: newItems });
                              }}
                              placeholder="Answer"
                              rows={2}
                              className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 text-slate-500"
                            />
                          </div>
                        ))}
                        <button 
                          onClick={() => {
                            const newItems = [...block.content.items, { question: '', answer: '' }];
                            updateBlockContent(idx, { items: newItems });
                          }}
                          className="w-full py-2 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 text-xs font-bold hover:border-primary hover:text-primary transition-all"
                        >
                          + ADD FAQ ITEM
                        </button>
                      </div>
                    )}

                    {/* Add more block type editors as needed */}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Carousel Management Section */}
          {showCarouselSection && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-primary/20 dark:border-primary/30 shadow-xl p-6 space-y-6 animate-in zoom-in-95 duration-300">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">view_carousel</span>
                    Image Carousel
                  </h3>
                  <p className="text-sm text-slate-500">Add multiple images to create a sliding gallery in this post</p>
                </div>
                <button 
                  onClick={handleAddSlide}
                  className="flex items-center gap-2 bg-primary/10 text-primary hover:bg-primary/20 px-4 py-2 rounded-lg text-sm font-bold transition-all"
                >
                  <span className="material-symbols-outlined text-lg">add</span>
                  Add Slide
                </button>
              </div>

              {slides.length === 0 ? (
                <div className="py-12 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-400">
                  <span className="material-symbols-outlined text-4xl mb-2">collections</span>
                  <p>No slides added yet. Click "Add Slide" to begin.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {slides.map((slide, index) => (
                    <div key={slide.id} className="group bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700 relative">
                      <button 
                        onClick={() => handleRemoveSlide(slide.id as number)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-1">
                          <div className="aspect-video bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center overflow-hidden relative">
                            {slide.image_url ? (
                              <img src={slide.image_url} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <span className="material-symbols-outlined text-slate-400">image</span>
                            )}
                            <input 
                              type="text" 
                              placeholder="Image URL"
                              value={slide.image_url}
                              onChange={(e) => handleSlideChange(slide.id as number, 'image_url', e.target.value)}
                              className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[10px] px-2 py-1 border-none focus:ring-0 placeholder:text-slate-300"
                            />
                          </div>
                        </div>
                        <div className="md:col-span-3 space-y-2">
                          <input 
                            type="text" 
                            placeholder="Slide Title (Optional)"
                            value={slide.title}
                            onChange={(e) => handleSlideChange(slide.id as number, 'title', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm focus:ring-primary"
                          />
                          <textarea 
                            placeholder="Slide Caption"
                            value={slide.caption}
                            onChange={(e) => handleSlideChange(slide.id as number, 'caption', e.target.value)}
                            rows={2}
                            className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm focus:ring-primary"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-6 space-y-6">
            <h3 className="font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4">Publish Settings</h3>
            
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Status</label>
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value as PostStatus)}
                className="w-full bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:ring-primary"
              >
                <option value={PostStatus.DRAFT}>Draft</option>
                <option value={PostStatus.PUBLISHED}>Published</option>
                <option value={PostStatus.SCHEDULED}>Scheduled</option>
                <option value={PostStatus.ARCHIVED}>Archived</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Publish Date & Time</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">calendar_today</span>
                <input 
                  type="datetime-local" 
                  value={publishedAt}
                  onChange={(e) => setPublishedAt(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-primary transition-all"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-2 italic">
                Set a future date to schedule, or a past date to backdate.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Featured Image</label>
              <div className="aspect-video bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-400 overflow-hidden relative group">
                {featuredImage ? (
                  <>
                    <img src={featuredImage} alt="Featured" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button 
                        onClick={() => setFeaturedImage('')}
                        className="bg-white text-slate-900 px-3 py-1 rounded-lg text-xs font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-3xl mb-1">add_photo_alternate</span>
                    <span className="text-xs">Click to upload</span>
                    <input 
                      type="text" 
                      placeholder="Or paste image URL"
                      className="mt-2 w-4/5 text-[10px] bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded px-2 py-1"
                      onBlur={(e) => setFeaturedImage(e.target.value)}
                    />
                  </>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Excerpt</label>
              <textarea 
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows={4}
                placeholder="Brief summary for search results..."
                className="w-full bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:ring-primary"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">SEO Preview</h3>
            <div className="space-y-2">
              <div className="text-blue-600 dark:text-blue-400 text-lg font-medium hover:underline cursor-pointer truncate">
                {title || 'Post Title Preview'}
              </div>
              <div className="text-emerald-700 dark:text-emerald-500 text-xs truncate">
                ekma.gov.gh › posts › {slug || 'post-slug'}
              </div>
              <div className="text-slate-500 dark:text-slate-400 text-xs line-clamp-2">
                {excerpt || 'The excerpt of your post will appear here in search engine results. Make it catchy!'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
