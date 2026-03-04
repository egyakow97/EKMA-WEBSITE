import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Save, 
  ArrowLeft, 
  GripVertical, 
  Trash2, 
  ChevronUp, 
  ChevronDown,
  Settings2,
  Eye,
  Layout,
  Type,
  Image as ImageIcon,
  FileText,
  Map as MapIcon,
  Users,
  Bell,
  List,
  Grid,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { motion, Reorder } from 'motion/react';
import { Block, Page, PostStatus } from '../types';

const BLOCK_TYPES = [
  { type: 'hero', label: 'Hero Section', icon: Layout, description: 'Large headline with background image' },
  { type: 'text', label: 'Text Block', icon: Type, description: 'Rich text or HTML content' },
  { type: 'featured-news', label: 'Featured News', icon: Grid, description: 'Grid of featured news cards' },
  { type: 'news-carousel', label: 'News Carousel', icon: ImageIcon, description: 'Rotating news slides' },
  { type: 'breaking-news', label: 'Breaking News', icon: Bell, description: 'Scrolling news ticker' },
  { type: 'doc-category-cards', label: 'Doc Categories', icon: FileText, description: 'Cards for document types' },
  { type: 'stats-panel', label: 'Stats Panel', icon: Grid, description: 'Key statistics with icons' },
  { type: 'service-cards', label: 'Service Cards', icon: List, description: 'Municipal service listings' },
  { type: 'contact-info-grid', label: 'Contact Info', icon: MessageSquare, description: 'Phone, email, and address grid' },
  { type: 'map-block', label: 'Map Block', icon: MapIcon, description: 'Embedded Google Map' },
  { type: 'urban-councils', label: 'Urban Councils', icon: Users, description: 'Council details and contacts' },
  { type: 'department-grid', label: 'Departments', icon: Grid, description: 'Grid of municipal departments' },
  { type: 'faq', label: 'FAQ Block', icon: HelpCircle, description: 'Frequently asked questions' },
];

const PageBuilder: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [page, setPage] = useState<Page | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [activeBlockIndex, setActiveBlockIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Mock loading page data
    if (id === 'new') {
      setPage({
        id: 0,
        title: 'New Page',
        slug: '',
        blocks: [],
        status: PostStatus.DRAFT,
      });
      setBlocks([]);
    } else {
      // In a real app, fetch from API
      setPage({
        id: Number(id),
        title: 'Home Page',
        slug: 'home',
        blocks: [
          { type: 'hero', content: { headline: 'Welcome to Effia-Kwesimintsim', subheadline: 'Serving our community with excellence', backgroundImage: 'https://picsum.photos/seed/ekma/1920/1080', ctaButtons: [{ text: 'Our Services', link: '/services' }] } },
          { type: 'text', content: { html: '<p>This is a custom text block.</p>', alignment: 'center' } }
        ],
        status: PostStatus.PUBLISHED,
      });
      setBlocks([
        { type: 'hero', content: { headline: 'Welcome to Effia-Kwesimintsim', subheadline: 'Serving our community with excellence', backgroundImage: 'https://picsum.photos/seed/ekma/1920/1080', ctaButtons: [{ text: 'Our Services', link: '/services' }] } },
        { type: 'text', content: { html: '<p>This is a custom text block.</p>', alignment: 'center' } }
      ]);
    }
  }, [id]);

  const addBlock = (type: string) => {
    const newBlock: Block = {
      type: type as any,
      content: {} as any // Default content based on type would be better
    };
    
    // Initialize default content for better UX
    switch(type) {
      case 'text': newBlock.content = { html: '<h2>New Text Block</h2><p>Start typing here...</p>', alignment: 'left' }; break;
      case 'hero': newBlock.content = { headline: 'New Headline', subheadline: 'Subheadline text', backgroundImage: '', ctaButtons: [] }; break;
      case 'faq': newBlock.content = { items: [{ question: 'Sample Question?', answer: 'Sample Answer.' }] }; break;
      // ... add more defaults as needed
    }

    setBlocks([...blocks, newBlock]);
    setActiveBlockIndex(blocks.length);
  };

  const removeBlock = (index: number) => {
    const newBlocks = [...blocks];
    newBlocks.splice(index, 1);
    setBlocks(newBlocks);
    if (activeBlockIndex === index) setActiveBlockIndex(null);
  };

  const updateBlockContent = (index: number, content: any) => {
    const newBlocks = [...blocks];
    newBlocks[index] = { ...newBlocks[index], content };
    setBlocks(newBlocks);
  };

  const savePage = async () => {
    setIsSaving(true);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Saving page:', { ...page, blocks });
    setIsSaving(false);
    // navigate('/admin/pages');
  };

  if (!page) return <div className="p-8">Loading...</div>;

  return (
    <div className="flex flex-col h-screen bg-zinc-50 dark:bg-zinc-950 overflow-hidden">
      {/* Top Header */}
      <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/admin/pages')}
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-zinc-500" />
          </button>
          <div>
            <input 
              type="text" 
              value={page.title}
              onChange={(e) => setPage({ ...page, title: e.target.value })}
              className="text-lg font-semibold bg-transparent border-none focus:ring-0 p-0 text-zinc-900 dark:text-zinc-100"
              placeholder="Page Title"
            />
            <div className="text-xs text-zinc-500 flex items-center gap-2">
              <span>Slug: /</span>
              <input 
                type="text" 
                value={page.slug}
                onChange={(e) => setPage({ ...page, slug: e.target.value })}
                className="bg-transparent border-none focus:ring-0 p-0 text-zinc-500 w-32"
                placeholder="page-slug"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button 
            onClick={savePage}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Block Library */}
        <aside className="w-72 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-y-auto p-4 flex flex-col gap-4">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-2">Add Content</h3>
          <div className="grid grid-cols-1 gap-2">
            {BLOCK_TYPES.map((block) => (
              <button
                key={block.type}
                onClick={() => addBlock(block.type)}
                className="flex items-start gap-3 p-3 text-left hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 transition-all group"
              >
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg group-hover:bg-white dark:group-hover:bg-zinc-700 transition-colors">
                  <block.icon className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{block.label}</div>
                  <div className="text-xs text-zinc-500 line-clamp-1">{block.description}</div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Canvas */}
        <main className="flex-1 overflow-y-auto p-8 bg-zinc-50 dark:bg-zinc-950">
          <div className="max-w-4xl mx-auto space-y-4">
            {blocks.length === 0 ? (
              <div className="border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-20 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-4">
                  <Plus className="w-8 h-8 text-zinc-400" />
                </div>
                <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">Your page is empty</h3>
                <p className="text-zinc-500 mt-1">Start adding blocks from the library on the left.</p>
              </div>
            ) : (
              <Reorder.Group axis="y" values={blocks} onReorder={setBlocks} className="space-y-4">
                {blocks.map((block, index) => (
                  <Reorder.Item 
                    key={index} 
                    value={block}
                    className={`group relative bg-white dark:bg-zinc-900 border ${activeBlockIndex === index ? 'border-zinc-900 dark:border-zinc-100 ring-2 ring-zinc-900/5 dark:ring-zinc-100/5' : 'border-zinc-200 dark:border-zinc-800'} rounded-2xl transition-all overflow-hidden`}
                  >
                    {/* Block Toolbar */}
                    <div className="absolute left-0 top-0 bottom-0 w-10 flex flex-col items-center py-4 border-r border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/50 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="cursor-grab active:cursor-grabbing p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
                        <GripVertical className="w-4 h-4" />
                      </div>
                      <div className="mt-auto flex flex-col gap-2">
                        <button 
                          onClick={() => removeBlock(index)}
                          className="p-1.5 text-zinc-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Block Header */}
                    <div 
                      className="pl-12 pr-4 py-3 flex items-center justify-between cursor-pointer"
                      onClick={() => setActiveBlockIndex(activeBlockIndex === index ? null : index)}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-zinc-400 uppercase">{block.type}</span>
                        <h4 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                          {BLOCK_TYPES.find(t => t.type === block.type)?.label}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2">
                        {activeBlockIndex === index ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                      </div>
                    </div>

                    {/* Block Content Editor (Expanded) */}
                    {activeBlockIndex === index && (
                      <div className="pl-12 pr-6 pb-6 pt-2 border-t border-zinc-100 dark:border-zinc-800 animate-in fade-in slide-in-from-top-2 duration-200">
                        <BlockEditor 
                          block={block} 
                          onChange={(content) => updateBlockContent(index, content)} 
                        />
                      </div>
                    )}
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            )}
            
            <button 
              onClick={() => addBlock('text')}
              className="w-full py-4 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center justify-center gap-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="text-sm font-medium">Add Block</span>
            </button>
          </div>
        </main>

        {/* Right Sidebar: Settings/Inspector */}
        <aside className="w-80 border-l border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 overflow-y-auto">
          <div className="flex items-center gap-2 mb-6">
            <Settings2 className="w-5 h-5 text-zinc-400" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Page Settings</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-medium text-zinc-500 uppercase mb-2">Status</label>
              <select 
                value={page.status}
                onChange={(e) => setPage({ ...page, status: e.target.value as PostStatus })}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm focus:ring-zinc-500 focus:border-zinc-500"
              >
                <option value={PostStatus.DRAFT}>Draft</option>
                <option value={PostStatus.PUBLISHED}>Published</option>
                <option value={PostStatus.ARCHIVED}>Archived</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 uppercase mb-2">Featured Image</label>
              <div className="aspect-video bg-zinc-100 dark:bg-zinc-800 rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-700 flex flex-col items-center justify-center text-center p-4 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors">
                <ImageIcon className="w-8 h-8 text-zinc-400 mb-2" />
                <span className="text-xs text-zinc-500">Click to upload</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm text-zinc-700 dark:text-zinc-300">Show in Navigation</label>
              <input 
                type="checkbox" 
                checked={page.show_in_navigation}
                onChange={(e) => setPage({ ...page, show_in_navigation: e.target.checked })}
                className="w-4 h-4 text-zinc-900 rounded focus:ring-zinc-500"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

// ─── BLOCK EDITOR COMPONENT ──────────────────────────────────────────────────

const BlockEditor: React.FC<{ block: Block; onChange: (content: any) => void }> = ({ block, onChange }) => {
  const content = block.content;

  const handleFieldChange = (field: string, value: any) => {
    onChange({ ...content, [field]: value });
  };

  switch (block.type) {
    case 'hero':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">Headline</label>
            <input 
              type="text" 
              value={(content as any).headline}
              onChange={(e) => handleFieldChange('headline', e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">Subheadline</label>
            <textarea 
              value={(content as any).subheadline}
              onChange={(e) => handleFieldChange('subheadline', e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm h-20"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">Background Image URL</label>
            <input 
              type="text" 
              value={(content as any).backgroundImage}
              onChange={(e) => handleFieldChange('backgroundImage', e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
            />
          </div>
        </div>
      );

    case 'text':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">HTML Content</label>
            <textarea 
              value={(content as any).html}
              onChange={(e) => handleFieldChange('html', e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-mono h-40"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">Alignment</label>
            <select 
              value={(content as any).alignment}
              onChange={(e) => handleFieldChange('alignment', e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
        </div>
      );

    case 'faq':
      return (
        <div className="space-y-4">
          <label className="block text-xs font-medium text-zinc-500 mb-1">FAQ Items</label>
          {(content as any).items?.map((item: any, i: number) => (
            <div key={i} className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl space-y-3 relative group/item">
              <button 
                onClick={() => {
                  const newItems = [...(content as any).items];
                  newItems.splice(i, 1);
                  handleFieldChange('items', newItems);
                }}
                className="absolute top-2 right-2 p-1 text-zinc-400 hover:text-red-500 opacity-0 group-hover/item:opacity-100 transition-opacity"
              >
                <Trash2 className="w-3 h-3" />
              </button>
              <input 
                type="text" 
                placeholder="Question"
                value={item.question}
                onChange={(e) => {
                  const newItems = [...(content as any).items];
                  newItems[i] = { ...newItems[i], question: e.target.value };
                  handleFieldChange('items', newItems);
                }}
                className="w-full bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
              />
              <textarea 
                placeholder="Answer"
                value={item.answer}
                onChange={(e) => {
                  const newItems = [...(content as any).items];
                  newItems[i] = { ...newItems[i], answer: e.target.value };
                  handleFieldChange('items', newItems);
                }}
                className="w-full bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm h-20"
              />
            </div>
          ))}
          <button 
            onClick={() => {
              const newItems = [...((content as any).items || []), { question: '', answer: '' }];
              handleFieldChange('items', newItems);
            }}
            className="w-full py-2 border border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg text-xs font-medium text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
          >
            + Add FAQ Item
          </button>
        </div>
      );

    default:
      return (
        <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-center">
          <p className="text-sm text-zinc-500 italic">Editor for "{block.type}" block is coming soon.</p>
          <pre className="mt-2 text-[10px] text-left overflow-x-auto p-2 bg-black/5 dark:bg-white/5 rounded">
            {JSON.stringify(content, null, 2)}
          </pre>
        </div>
      );
  }
};

export default PageBuilder;
