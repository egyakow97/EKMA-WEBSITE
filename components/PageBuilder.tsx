
import React, { useState, useEffect, useRef } from 'react';
import { Page, PostStatus } from '../types';

interface PageBuilderProps {
  page?: Partial<Page>;
  onSave: (page: Partial<Page>) => void;
  onCancel: () => void;
}

interface AnimationConfig {
  entrance?: 'none' | 'fade' | 'slide-up' | 'slide-left' | 'zoom';
  trigger?: 'scroll';
  duration?: number;
  delay?: number;
  hover?: 'none' | 'scale' | 'lift' | 'glow';
}

interface PageComponent {
  id: string;
  type: string;
  content: any;
  styles?: {
    padding?: { top: string; bottom: string; left: string; right: string };
    margin?: { top: string; bottom: string; left: string; right: string };
    backgroundColor?: string;
    textColor?: string;
    borderRadius?: string;
    boxShadow?: string;
    textAlign?: 'left' | 'center' | 'right';
  };
  animations?: AnimationConfig;
}

export const PageBuilder: React.FC<PageBuilderProps> = ({ page, onSave, onCancel }) => {
  const [title, setTitle] = useState(page?.title || '');
  const [slug, setSlug] = useState(page?.slug || '');
  const [status, setStatus] = useState<PostStatus>(page?.status || PostStatus.DRAFT);
  const [components, setComponents] = useState<PageComponent[]>([]);
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'content' | 'design' | 'animations' | 'advanced'>('content');

  const addComponent = (type: string) => {
    const newComp: PageComponent = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: getDefaultContent(type),
      styles: {
        padding: { top: '4rem', bottom: '4rem', left: '2rem', right: '2rem' },
        backgroundColor: 'transparent',
        textAlign: 'left'
      },
      animations: {
        entrance: 'none',
        trigger: 'scroll',
        duration: 0.6,
        delay: 0,
        hover: 'none'
      }
    };
    setComponents([...components, newComp]);
    setSelectedComponentId(newComp.id);
  };

  const moveComponent = (id: string, direction: 'up' | 'down') => {
    const index = components.findIndex(c => c.id === id);
    if (index === -1) return;
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= components.length) return;
    
    const newComponents = [...components];
    const [moved] = newComponents.splice(index, 1);
    newComponents.splice(newIndex, 0, moved);
    setComponents(newComponents);
  };

  const getDefaultContent = (type: string) => {
    switch (type) {
      case 'hero': return { 
        title: 'Ready for the Summer?', 
        titleAnimations: { entrance: 'none', duration: 0.6, delay: 0 },
        body: 'Discover our new collection...', 
        bodyAnimations: { entrance: 'none', duration: 0.6, delay: 0 },
        image: 'https://picsum.photos/seed/hero/1200/600', 
        buttonText: 'Shop Now' 
      };
      case 'text': return { 
        text: '<h2>Modern Governance</h2><p>Effia-Kwesimintsim Municipal Assembly is committed to excellence in service delivery...</p>',
        textAnimations: { entrance: 'none', duration: 0.6, delay: 0 }
      };
      case 'news': return { 
        title: 'Latest News', 
        count: 3,
        itemAnimations: { entrance: 'none', duration: 0.6, delay: 0 }
      };
      case 'features': return { 
        items: [
          { title: 'Education', icon: 'school' }, 
          { title: 'Health', icon: 'medical_services' }, 
          { title: 'Security', icon: 'security' }
        ],
        itemAnimations: { entrance: 'none', duration: 0.6, delay: 0 }
      };
      case 'gallery': return { 
        images: [
          'https://picsum.photos/seed/g1/800/600', 
          'https://picsum.photos/seed/g2/800/600', 
          'https://picsum.photos/seed/g3/800/600'
        ],
        imageAnimations: { entrance: 'none', duration: 0.6, delay: 0 }
      };
      case 'form': return { 
        title: 'Contact Us', 
        buttonText: 'Send Message',
        fields: [
          { label: 'Name', type: 'text', placeholder: 'Your Name' },
          { label: 'Email', type: 'email', placeholder: 'your@email.com' },
          { label: 'Message', type: 'textarea', placeholder: 'How can we help?' }
        ],
        fieldAnimations: { entrance: 'none', duration: 0.6, delay: 0 }
      };
      case 'faq': return { 
        title: 'Frequently Asked Questions', 
        items: [
          { question: 'What are the assembly hours?', answer: 'We are open Monday to Friday, 8am to 5pm.' },
          { question: 'How can I pay my property rates?', answer: 'You can pay at any of our zonal offices or via our online portal.' }
        ],
        itemAnimations: { entrance: 'none', duration: 0.6, delay: 0 }
      };
      default: return {};
    }
  };

  const selectedComponent = components.find(c => c.id === selectedComponentId);

  const updateComponentContent = (id: string, newContent: any) => {
    setComponents(components.map(c => c.id === id ? { ...c, content: { ...c.content, ...newContent } } : c));
  };

  const updateComponentStyles = (id: string, newStyles: any) => {
    setComponents(components.map(c => c.id === id ? { ...c, styles: { ...c.styles, ...newStyles } } : c));
  };

  const updateComponentAnimations = (id: string, newAnimations: any) => {
    setComponents(components.map(c => c.id === id ? { ...c, animations: { ...c.animations, ...newAnimations } } : c));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStyleObject = (styles?: PageComponent['styles']) => {
    if (!styles) return {};
    return {
      paddingTop: styles.padding?.top,
      paddingBottom: styles.padding?.bottom,
      paddingLeft: styles.padding?.left,
      paddingRight: styles.padding?.right,
      backgroundColor: styles.backgroundColor,
      color: styles.textColor,
      borderRadius: styles.borderRadius,
      boxShadow: styles.boxShadow,
      textAlign: styles.textAlign,
    };
  };

  const AnimatedElement: React.FC<{ animations?: AnimationConfig; children: React.ReactNode; className?: string }> = ({ animations, children, className = '' }) => {
    const elementRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      if (!animations || animations.entrance === 'none') {
        setIsVisible(true);
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.1 }
      );

      if (elementRef.current) {
        observer.observe(elementRef.current);
      }

      return () => observer.disconnect();
    }, [animations?.entrance]);

    const animationClasses = [
      className,
      animations?.entrance && animations.entrance !== 'none' ? 'animate-entrance' : '',
      animations?.entrance === 'fade' ? 'entrance-fade' : '',
      animations?.entrance === 'slide-up' ? 'entrance-slide-up' : '',
      animations?.entrance === 'slide-left' ? 'entrance-slide-left' : '',
      animations?.entrance === 'zoom' ? 'entrance-zoom' : '',
      isVisible ? 'is-visible' : '',
      animations?.hover === 'scale' ? 'hover-scale' : '',
      animations?.hover === 'lift' ? 'hover-lift' : '',
      animations?.hover === 'glow' ? 'hover-glow' : '',
    ].filter(Boolean).join(' ');

    const animationStyles = {
      '--duration': `${animations?.duration || 0.6}s`,
      '--delay': `${animations?.delay || 0}s`,
    } as React.CSSProperties;

    return (
      <div 
        ref={elementRef} 
        className={animationClasses} 
        style={animationStyles}
      >
        {children}
      </div>
    );
  };

  const AnimationControls: React.FC<{ 
    label: string; 
    animations?: AnimationConfig; 
    onChange: (newAnims: AnimationConfig) => void 
  }> = ({ label, animations, onChange }) => {
    return (
      <div className="space-y-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
        <div className="space-y-3">
          <div>
            <label className="text-[9px] text-slate-400 uppercase font-bold block mb-1">Entrance Effect</label>
            <select 
              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs p-2 focus:ring-primary"
              value={animations?.entrance || 'none'}
              onChange={(e) => onChange({ ...animations, entrance: e.target.value as any })}
            >
              <option value="none">None</option>
              <option value="fade">Fade In</option>
              <option value="slide-up">Slide Up</option>
              <option value="slide-left">Slide Left</option>
              <option value="zoom">Zoom In</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] text-slate-400 uppercase font-bold block mb-1">Duration (s)</label>
              <input 
                type="number" step="0.1" min="0.2" max="2"
                className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs p-2"
                value={animations?.duration || 0.6}
                onChange={(e) => onChange({ ...animations, duration: parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <label className="text-[9px] text-slate-400 uppercase font-bold block mb-1">Delay (s)</label>
              <input 
                type="number" step="0.1" min="0" max="1"
                className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs p-2"
                value={animations?.delay || 0}
                onChange={(e) => onChange({ ...animations, delay: parseFloat(e.target.value) })}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-background-light dark:bg-background-dark flex flex-col overflow-hidden animate-in fade-in duration-300">
      {/* Builder Header */}
      <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-6 flex-1">
          <button 
            onClick={onCancel}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex flex-col flex-1 max-w-xl">
            <input 
              className="bg-transparent border-none p-0 font-bold text-slate-900 dark:text-white focus:ring-0 text-lg w-full" 
              placeholder="Page Title..." 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <div className="flex items-center gap-1 text-[11px] text-slate-500">
              <span className="material-symbols-outlined text-[12px]">link</span>
              <span>ekma.gov.gh/pages/</span>
              <input 
                className="bg-transparent border-none p-0 focus:ring-0 text-[11px] w-auto text-primary font-medium" 
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="page-slug"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={status}
            onChange={(e) => setStatus(e.target.value as PostStatus)}
            className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-xs font-bold py-2 px-3 focus:ring-primary"
          >
            <option value={PostStatus.DRAFT}>Draft</option>
            <option value={PostStatus.PUBLISHED}>Published</option>
          </select>
          <button 
            onClick={() => onSave({ title, slug, status, content: components })}
            className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-primary/20"
          >
            Save Page
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Components */}
        <aside className="w-72 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Page Structure</h3>
            <div className="space-y-2">
              {components.map((comp, idx) => (
                <div 
                  key={comp.id}
                  onClick={() => setSelectedComponentId(comp.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all border group ${
                    selectedComponentId === comp.id 
                      ? 'bg-primary/5 border-primary/20 text-primary' 
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">
                    {comp.type === 'hero' ? 'view_quilt' : comp.type === 'text' ? 'text_fields' : comp.type === 'news' ? 'newspaper' : 'grid_view'}
                  </span>
                  <span className="text-sm font-bold capitalize truncate">{comp.type}</span>
                  <div className="ml-auto flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={(e) => { e.stopPropagation(); moveComponent(comp.id, 'up'); }} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded"><span className="material-symbols-outlined text-xs">arrow_upward</span></button>
                    <button onClick={(e) => { e.stopPropagation(); moveComponent(comp.id, 'down'); }} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded"><span className="material-symbols-outlined text-xs">arrow_downward</span></button>
                  </div>
                </div>
              ))}
              {components.length === 0 && (
                <p className="text-xs text-slate-400 italic text-center py-4">No components added yet</p>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Library</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { type: 'hero', icon: 'view_quilt', label: 'Hero' },
                { type: 'text', icon: 'text_fields', label: 'Text' },
                { type: 'news', icon: 'newspaper', label: 'News' },
                { type: 'features', icon: 'grid_view', label: 'Features' },
                { type: 'gallery', icon: 'collections', label: 'Gallery' },
                { type: 'form', icon: 'mail', label: 'Form' },
                { type: 'faq', icon: 'contact_support', label: 'FAQ' }
              ].map(item => (
                <button 
                  key={item.type}
                  onClick={() => addComponent(item.type)}
                  className="flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-xl hover:border-primary/40 hover:bg-primary/5 transition-all group"
                >
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary mb-2">{item.icon}</span>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Middle: Property Editor */}
        <aside className="w-80 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col shrink-0">
          <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
            <div className="h-12 flex items-center px-4">
              <h2 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-sm">tune</span>
                {selectedComponent ? `${selectedComponent.type} Settings` : 'Properties'}
              </h2>
            </div>
            {selectedComponent && (
              <div className="flex border-t border-slate-100 dark:border-slate-800">
                {(['content', 'design', 'animations', 'advanced'] as const).map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${
                      activeTab === tab ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            {selectedComponent ? (
              <div className="space-y-6">
                {activeTab === 'content' && (
                  <>
                    {selectedComponent.type === 'hero' && (
                      <div className="space-y-4">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Hero Content</label>
                        <input 
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-sm p-3 focus:ring-primary"
                          placeholder="Headline"
                          value={selectedComponent.content.title}
                          onChange={(e) => updateComponentContent(selectedComponent.id, { title: e.target.value })}
                        />
                        <textarea 
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-sm p-3 focus:ring-primary"
                          placeholder="Body Text"
                          rows={3}
                          value={selectedComponent.content.body}
                          onChange={(e) => updateComponentContent(selectedComponent.id, { body: e.target.value })}
                        />
                        <input 
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-sm p-3 focus:ring-primary"
                          placeholder="Button Text"
                          value={selectedComponent.content.buttonText}
                          onChange={(e) => updateComponentContent(selectedComponent.id, { buttonText: e.target.value })}
                        />
                        <div className="space-y-2">
                          <label className="block text-[9px] text-slate-400 uppercase font-bold">Background Image</label>
                          <div className="flex gap-2">
                            <input 
                              className="flex-1 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-xs p-2 focus:ring-primary"
                              placeholder="Image URL"
                              value={selectedComponent.content.image}
                              onChange={(e) => updateComponentContent(selectedComponent.id, { image: e.target.value })}
                            />
                            <label className="shrink-0 flex items-center justify-center w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-primary/10 hover:text-primary transition-all">
                              <span className="material-symbols-outlined text-sm">upload</span>
                              <input 
                                type="file" 
                                className="hidden" 
                                accept="image/*"
                                onChange={(e) => handleFileUpload(e, (url) => updateComponentContent(selectedComponent.id, { image: url }))}
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    )}
                    {selectedComponent.type === 'features' && (
                      <div className="space-y-4">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Feature Items</label>
                        {selectedComponent.content.items?.map((item: any, i: number) => (
                          <div key={i} className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
                            <input 
                              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded text-xs p-2"
                              value={item.title}
                              onChange={(e) => {
                                const newItems = [...selectedComponent.content.items];
                                newItems[i].title = e.target.value;
                                updateComponentContent(selectedComponent.id, { items: newItems });
                              }}
                            />
                            <input 
                              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded text-[10px] p-2"
                              value={item.icon}
                              onChange={(e) => {
                                const newItems = [...selectedComponent.content.items];
                                newItems[i].icon = e.target.value;
                                updateComponentContent(selectedComponent.id, { items: newItems });
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                    {selectedComponent.type === 'gallery' && (
                      <div className="space-y-4">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Gallery Images</label>
                        <div className="grid grid-cols-2 gap-2">
                          {selectedComponent.content.images?.map((img: string, i: number) => (
                            <div key={i} className="relative group aspect-square rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800">
                              <img src={img} alt="" className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                <label className="p-1.5 bg-white text-slate-900 rounded-md cursor-pointer hover:bg-primary hover:text-white transition-colors">
                                  <span className="material-symbols-outlined text-xs">upload</span>
                                  <input 
                                    type="file" 
                                    className="hidden" 
                                    accept="image/*"
                                    onChange={(e) => handleFileUpload(e, (url) => {
                                      const newImages = [...selectedComponent.content.images];
                                      newImages[i] = url;
                                      updateComponentContent(selectedComponent.id, { images: newImages });
                                    })}
                                  />
                                </label>
                                <button 
                                  onClick={() => {
                                    const newImages = selectedComponent.content.images.filter((_: any, idx: number) => idx !== i);
                                    updateComponentContent(selectedComponent.id, { images: newImages });
                                  }}
                                  className="p-1.5 bg-white text-red-500 rounded-md hover:bg-red-500 hover:text-white transition-colors"
                                >
                                  <span className="material-symbols-outlined text-xs">delete</span>
                                </button>
                              </div>
                            </div>
                          ))}
                          <button 
                            onClick={() => {
                              const newImages = [...(selectedComponent.content.images || []), 'https://picsum.photos/seed/new/800/600'];
                              updateComponentContent(selectedComponent.id, { images: newImages });
                            }}
                            className="aspect-square rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-all"
                          >
                            <span className="material-symbols-outlined">add</span>
                            <span className="text-[10px] font-bold uppercase">Add Image</span>
                          </button>
                        </div>
                      </div>
                    )}
                    {selectedComponent.type === 'text' && (
                      <div className="space-y-4">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">HTML Content</label>
                        <textarea 
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-sm p-3 font-mono focus:ring-primary"
                          rows={12}
                          value={selectedComponent.content.text}
                          onChange={(e) => updateComponentContent(selectedComponent.id, { text: e.target.value })}
                        />
                      </div>
                    )}
                    {selectedComponent.type === 'form' && (
                      <div className="space-y-4">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Form Settings</label>
                        <input 
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-sm p-3 focus:ring-primary"
                          placeholder="Form Title"
                          value={selectedComponent.content.title}
                          onChange={(e) => updateComponentContent(selectedComponent.id, { title: e.target.value })}
                        />
                        <input 
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-sm p-3 focus:ring-primary"
                          placeholder="Button Text"
                          value={selectedComponent.content.buttonText}
                          onChange={(e) => updateComponentContent(selectedComponent.id, { buttonText: e.target.value })}
                        />
                      </div>
                    )}
                    {selectedComponent.type === 'faq' && (
                      <div className="space-y-4">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">FAQ Items</label>
                        {selectedComponent.content.items?.map((item: any, i: number) => (
                          <div key={i} className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
                            <input 
                              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded text-xs p-2 font-bold"
                              placeholder="Question"
                              value={item.question}
                              onChange={(e) => {
                                const newItems = [...selectedComponent.content.items];
                                newItems[i].question = e.target.value;
                                updateComponentContent(selectedComponent.id, { items: newItems });
                              }}
                            />
                            <textarea 
                              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded text-xs p-2"
                              placeholder="Answer"
                              rows={2}
                              value={item.answer}
                              onChange={(e) => {
                                const newItems = [...selectedComponent.content.items];
                                newItems[i].answer = e.target.value;
                                updateComponentContent(selectedComponent.id, { items: newItems });
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {activeTab === 'design' && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Spacing (Padding)</label>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-bold">Top</label>
                          <input 
                            type="text"
                            className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-xs p-2"
                            value={selectedComponent.styles?.padding?.top}
                            onChange={(e) => updateComponentStyles(selectedComponent.id, { padding: { ...selectedComponent.styles?.padding, top: e.target.value } })}
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-bold">Bottom</label>
                          <input 
                            type="text"
                            className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-xs p-2"
                            value={selectedComponent.styles?.padding?.bottom}
                            onChange={(e) => updateComponentStyles(selectedComponent.id, { padding: { ...selectedComponent.styles?.padding, bottom: e.target.value } })}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Colors</label>
                      <div className="space-y-3">
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-bold block mb-1">Background Color</label>
                          <div className="flex gap-2">
                            <input 
                              type="color"
                              className="w-8 h-8 rounded border-none p-0 cursor-pointer"
                              value={selectedComponent.styles?.backgroundColor === 'transparent' ? '#ffffff' : selectedComponent.styles?.backgroundColor}
                              onChange={(e) => updateComponentStyles(selectedComponent.id, { backgroundColor: e.target.value })}
                            />
                            <input 
                              type="text"
                              className="flex-1 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-xs p-2"
                              value={selectedComponent.styles?.backgroundColor}
                              onChange={(e) => updateComponentStyles(selectedComponent.id, { backgroundColor: e.target.value })}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-bold block mb-1">Text Color</label>
                          <div className="flex gap-2">
                            <input 
                              type="color"
                              className="w-8 h-8 rounded border-none p-0 cursor-pointer"
                              value={selectedComponent.styles?.textColor || '#000000'}
                              onChange={(e) => updateComponentStyles(selectedComponent.id, { textColor: e.target.value })}
                            />
                            <input 
                              type="text"
                              className="flex-1 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-xs p-2"
                              value={selectedComponent.styles?.textColor}
                              onChange={(e) => updateComponentStyles(selectedComponent.id, { textColor: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Alignment</label>
                      <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                        {(['left', 'center', 'right'] as const).map(align => (
                          <button 
                            key={align}
                            onClick={() => updateComponentStyles(selectedComponent.id, { textAlign: align })}
                            className={`flex-1 py-1.5 rounded-md transition-all ${selectedComponent.styles?.textAlign === align ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-400'}`}
                          >
                            <span className="material-symbols-outlined text-sm">format_align_{align}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'animations' && (
                  <div className="space-y-6">
                    <AnimationControls 
                      label="Block Entrance"
                      animations={selectedComponent.animations}
                      onChange={(newAnims) => updateComponentAnimations(selectedComponent.id, newAnims)}
                    />

                    <div className="space-y-4">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Hover Interaction</label>
                      <div>
                        <label className="text-[9px] text-slate-400 uppercase font-bold block mb-1">Effect</label>
                        <select 
                          className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg text-xs p-2 focus:ring-primary"
                          value={selectedComponent.animations?.hover || 'none'}
                          onChange={(e) => updateComponentAnimations(selectedComponent.id, { hover: e.target.value as any })}
                        >
                          <option value="none">None</option>
                          <option value="scale">Scale</option>
                          <option value="lift">Lift</option>
                          <option value="glow">Glow</option>
                        </select>
                      </div>
                    </div>

                    {selectedComponent.type === 'hero' && (
                      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-6">
                        <h4 className="text-[10px] font-black text-primary uppercase tracking-widest">Individual Elements</h4>
                        <AnimationControls 
                          label="Headline Animation"
                          animations={selectedComponent.content.titleAnimations}
                          onChange={(newAnims) => updateComponentContent(selectedComponent.id, { titleAnimations: newAnims })}
                        />
                        <AnimationControls 
                          label="Body Text Animation"
                          animations={selectedComponent.content.bodyAnimations}
                          onChange={(newAnims) => updateComponentContent(selectedComponent.id, { bodyAnimations: newAnims })}
                        />
                      </div>
                    )}

                    {selectedComponent.type === 'text' && (
                      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-6">
                        <h4 className="text-[10px] font-black text-primary uppercase tracking-widest">Individual Elements</h4>
                        <AnimationControls 
                          label="Text Content Animation"
                          animations={selectedComponent.content.textAnimations}
                          onChange={(newAnims) => updateComponentContent(selectedComponent.id, { textAnimations: newAnims })}
                        />
                      </div>
                    )}

                    {selectedComponent.type === 'features' && (
                      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-6">
                        <h4 className="text-[10px] font-black text-primary uppercase tracking-widest">Individual Elements</h4>
                        <AnimationControls 
                          label="Items Animation"
                          animations={selectedComponent.content.itemAnimations}
                          onChange={(newAnims) => updateComponentContent(selectedComponent.id, { itemAnimations: newAnims })}
                        />
                      </div>
                    )}

                    {selectedComponent.type === 'gallery' && (
                      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-6">
                        <h4 className="text-[10px] font-black text-primary uppercase tracking-widest">Individual Elements</h4>
                        <AnimationControls 
                          label="Images Animation"
                          animations={selectedComponent.content.imageAnimations}
                          onChange={(newAnims) => updateComponentContent(selectedComponent.id, { imageAnimations: newAnims })}
                        />
                      </div>
                    )}

                    {selectedComponent.type === 'news' && (
                      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-6">
                        <h4 className="text-[10px] font-black text-primary uppercase tracking-widest">Individual Elements</h4>
                        <AnimationControls 
                          label="News Items Animation"
                          animations={selectedComponent.content.itemAnimations}
                          onChange={(newAnims) => updateComponentContent(selectedComponent.id, { itemAnimations: newAnims })}
                        />
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'advanced' && (
                  <div className="space-y-6">
                    <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 rounded-xl">
                      <p className="text-[10px] text-amber-700 dark:text-amber-400 font-bold uppercase tracking-wider mb-1">Developer Mode</p>
                      <p className="text-[11px] text-amber-600 dark:text-amber-500">Custom CSS and advanced animation controls coming soon.</p>
                    </div>
                  </div>
                )}

                <button 
                  onClick={() => {
                    setComponents(components.filter(c => c.id !== selectedComponentId));
                    setSelectedComponentId(null);
                  }}
                  className="w-full py-2.5 text-red-500 text-[10px] font-black uppercase tracking-widest border border-red-200 dark:border-red-900/50 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors mt-8"
                >
                  Delete Block
                </button>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center">
                <span className="material-symbols-outlined text-4xl mb-2">layers</span>
                <p className="text-xs font-bold uppercase tracking-widest opacity-50">Select a block to edit</p>
              </div>
            )}
          </div>
        </aside>

        {/* Right: Live Preview */}
        <section className="flex-1 bg-slate-100 dark:bg-slate-900/50 p-8 flex flex-col items-center overflow-y-auto custom-scrollbar">
          <div className="flex items-center gap-1 mb-6 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            {(['desktop', 'tablet', 'mobile'] as const).map(v => (
              <button 
                key={v}
                onClick={() => setViewport(v)}
                className={`p-2 rounded-lg transition-all ${viewport === v ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <span className="material-symbols-outlined text-lg">
                  {v === 'desktop' ? 'desktop_windows' : v === 'tablet' ? 'tablet_mac' : 'smartphone'}
                </span>
              </button>
            ))}
          </div>

          <div className={`bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-all duration-500 flex flex-col ${
            viewport === 'desktop' ? 'w-full max-w-5xl' : viewport === 'tablet' ? 'w-[768px]' : 'w-[375px]'
          }`}>
            {/* Browser Mock Header */}
            <div className="h-10 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center px-4 gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
              </div>
              <div className="flex-1 max-w-md mx-auto bg-white dark:bg-slate-900 h-6 rounded-md border border-slate-200 dark:border-slate-700 flex items-center px-3 gap-2">
                <span className="material-symbols-outlined text-[10px] text-slate-300">lock</span>
                <span className="text-[10px] text-slate-400 truncate">ekma.gov.gh/pages/{slug || 'untitled'}</span>
              </div>
            </div>

            {/* Canvas Area */}
            <div className="flex-1 min-h-[800px] overflow-y-auto custom-scrollbar">
              {components.map((comp) => (
                <div 
                  key={comp.id}
                  onClick={() => setSelectedComponentId(comp.id)}
                  style={getStyleObject(comp.styles)}
                  className={`relative group cursor-pointer transition-all ${selectedComponentId === comp.id ? 'ring-2 ring-primary ring-inset' : 'hover:ring-1 hover:ring-primary/30 hover:ring-inset'}`}
                >
                  {selectedComponentId === comp.id && (
                    <div className="absolute top-0 right-0 z-10 bg-primary text-white text-[10px] font-black px-2 py-1 uppercase rounded-bl-lg shadow-lg">
                      {comp.type} Block
                    </div>
                  )}
                  {comp.animations?.entrance !== 'none' && (
                    <div className="absolute top-0 left-0 z-10 bg-slate-800/80 text-white text-[8px] font-black px-1.5 py-0.5 uppercase rounded-br-lg flex items-center gap-1">
                      <span className="material-symbols-outlined text-[10px]">auto_awesome</span>
                      Animated
                    </div>
                  )}
                  
                  <AnimatedElement animations={comp.animations}>
                    {comp.type === 'hero' && (
                      <div className="relative min-h-[400px] flex items-center justify-center text-center overflow-hidden">
                        <img src={comp.content.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
                        <div className="relative z-10 px-10">
                          <AnimatedElement animations={comp.content.titleAnimations}>
                            <h1 className="text-5xl font-black text-white mb-4 tracking-tight leading-tight">{comp.content.title}</h1>
                          </AnimatedElement>
                          <AnimatedElement animations={comp.content.bodyAnimations}>
                            <p className="text-slate-100 max-w-lg mx-auto leading-relaxed mb-8">{comp.content.body}</p>
                          </AnimatedElement>
                          <button className="px-8 py-3 bg-white text-slate-900 font-bold rounded-full hover:shadow-xl transition-all">
                            {comp.content.buttonText || 'Learn More'}
                          </button>
                        </div>
                      </div>
                    )}

                    {comp.type === 'text' && (
                      <div className="max-w-4xl mx-auto">
                        <AnimatedElement animations={comp.content.textAnimations}>
                          <div 
                            className="prose dark:prose-invert max-w-none"
                            dangerouslySetInnerHTML={{ __html: comp.content.text }}
                          />
                        </AnimatedElement>
                      </div>
                    )}

                    {comp.type === 'features' && (
                      <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {comp.content.items?.map((item: any, i: number) => (
                            <AnimatedElement 
                              key={i} 
                              animations={{
                                ...comp.content.itemAnimations,
                                delay: (comp.content.itemAnimations?.delay || 0) + (i * 0.1)
                              }}
                            >
                              <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 text-center h-full">
                                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">Providing essential services to our community with transparency and efficiency.</p>
                              </div>
                            </AnimatedElement>
                          ))}
                        </div>
                      </div>
                    )}

                    {comp.type === 'gallery' && (
                      <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {comp.content.images?.map((img: string, i: number) => (
                            <AnimatedElement 
                              key={i} 
                              animations={{
                                ...comp.content.imageAnimations,
                                delay: (comp.content.imageAnimations?.delay || 0) + (i * 0.1)
                              }}
                            >
                              <div className="aspect-square rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700">
                                <img src={img} alt="" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                              </div>
                            </AnimatedElement>
                          ))}
                        </div>
                      </div>
                    )}

                    {comp.type === 'news' && (
                      <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl font-black mb-12 text-center uppercase tracking-widest">{comp.content.title}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {[1, 2, 3].map(i => (
                            <AnimatedElement 
                              key={i} 
                              animations={{
                                ...comp.content.itemAnimations,
                                delay: (comp.content.itemAnimations?.delay || 0) + (i * 0.1)
                              }}
                            >
                              <div className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 h-full">
                                <div className="aspect-video bg-slate-200 dark:bg-slate-700 relative overflow-hidden">
                                  <img src={`https://picsum.photos/seed/news${i}/600/400`} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="p-6">
                                  <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">Municipal Update</div>
                                  <h3 className="font-bold text-lg mb-3 line-clamp-2">New Infrastructure Project Launched in District {i}</h3>
                                  <p className="text-slate-500 text-sm line-clamp-2 mb-4">The assembly has approved the budget for the upcoming road expansion project...</p>
                                  <div className="text-xs text-slate-400">Oct {10 + i}, 2023</div>
                                </div>
                              </div>
                            </AnimatedElement>
                          ))}
                        </div>
                      </div>
                    )}

                    {comp.type === 'form' && (
                      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700">
                        <h2 className="text-2xl font-black mb-8 text-center uppercase tracking-widest">{comp.content.title}</h2>
                        <div className="space-y-6">
                          {comp.content.fields?.map((field: any, i: number) => (
                            <AnimatedElement 
                              key={i} 
                              animations={{
                                ...comp.content.fieldAnimations,
                                delay: (comp.content.fieldAnimations?.delay || 0) + (i * 0.1)
                              }}
                            >
                              <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{field.label}</label>
                                {field.type === 'textarea' ? (
                                  <textarea className="w-full bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all" placeholder={field.placeholder} rows={4} />
                                ) : (
                                  <input type={field.type} className="w-full bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all" placeholder={field.placeholder} />
                                )}
                              </div>
                            </AnimatedElement>
                          ))}
                          <button className="w-full py-4 bg-primary text-white font-black uppercase tracking-widest rounded-xl hover:shadow-2xl hover:shadow-primary/30 transition-all">
                            {comp.content.buttonText}
                          </button>
                        </div>
                      </div>
                    )}

                    {comp.type === 'faq' && (
                      <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-black mb-12 text-center uppercase tracking-widest">{comp.content.title}</h2>
                        <div className="space-y-4">
                          {comp.content.items?.map((item: any, i: number) => (
                            <AnimatedElement 
                              key={i} 
                              animations={{
                                ...comp.content.itemAnimations,
                                delay: (comp.content.itemAnimations?.delay || 0) + (i * 0.1)
                              }}
                            >
                              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
                                <div className="p-6 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                  <h3 className="font-bold text-lg">{item.question}</h3>
                                  <span className="material-symbols-outlined text-primary">add</span>
                                </div>
                                <div className="px-6 pb-6 text-slate-500 text-sm leading-relaxed">
                                  {item.answer}
                                </div>
                              </div>
                            </AnimatedElement>
                          ))}
                        </div>
                      </div>
                    )}
                  </AnimatedElement>
                </div>
              ))}

              {components.length === 0 && (
                <div className="h-[400px] flex flex-col items-center justify-center text-slate-300 border-2 border-dashed border-slate-100 dark:border-slate-800 m-12 rounded-3xl">
                  <span className="material-symbols-outlined text-6xl mb-4">add_circle</span>
                  <p className="font-bold uppercase tracking-widest text-sm">Drop components here to build your page</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
