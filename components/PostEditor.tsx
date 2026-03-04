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
  Clock,
  User as UserIcon,
  Tag
} from 'lucide-react';
import { motion, Reorder } from 'motion/react';
import { Block, Post, PostStatus } from '../types';

const BLOCK_TYPES = [
  { type: 'text', label: 'Text Content', icon: Type, description: 'Rich text or HTML content' },
  { type: 'full-image', label: 'Image', icon: ImageIcon, description: 'Full width image with caption' },
  { type: 'faq', label: 'FAQ / Q&A', icon: Layout, description: 'Questions and answers' },
];

const PostEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [activeBlockIndex, setActiveBlockIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (id === 'new') {
      setPost({
        id: 0,
        title: 'New Post',
        slug: '',
        blocks: [],
        excerpt: '',
        featured_image: '',
        author_id: '1',
        status: PostStatus.DRAFT,
        published_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      setBlocks([]);
    } else {
      // Mock loading post data
      setPost({
        id: Number(id),
        title: 'Municipal Assembly Launches New Digital Portal',
        slug: 'digital-portal-launch',
        blocks: [
          { type: 'text', content: { html: '<p>Effia-Kwesimintsim Municipal Assembly is proud to announce the launch of its new digital portal...</p>', alignment: 'left' } },
          { type: 'full-image', content: { src: 'https://picsum.photos/seed/launch/1200/600', alt: 'Portal Launch', caption: 'The new portal interface' } }
        ],
        excerpt: 'EKMA launches new digital services for citizens.',
        featured_image: 'https://picsum.photos/seed/portal/800/400',
        author_id: '1',
        status: PostStatus.PUBLISHED,
        published_at: '2024-03-20T10:00:00Z',
        created_at: '2024-03-15T08:00:00Z',
        updated_at: '2024-03-20T10:00:00Z',
      });
      setBlocks([
        { type: 'text', content: { html: '<p>Effia-Kwesimintsim Municipal Assembly is proud to announce the launch of its new digital portal...</p>', alignment: 'left' } },
        { type: 'full-image', content: { src: 'https://picsum.photos/seed/launch/1200/600', alt: 'Portal Launch', caption: 'The new portal interface' } }
      ]);
    }
  }, [id]);

  const addBlock = (type: string) => {
    const newBlock: Block = {
      type: type as any,
      content: {} as any
    };
    
    switch(type) {
      case 'text': newBlock.content = { html: '<p>Start writing...</p>', alignment: 'left' }; break;
      case 'full-image': newBlock.content = { src: '', alt: '', caption: '' }; break;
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

  const savePost = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Saving post:', { ...post, blocks });
    setIsSaving(false);
  };

  if (!post) return <div className="p-8">Loading...</div>;

  return (
    <div className="flex flex-col h-screen bg-zinc-50 dark:bg-zinc-950 overflow-hidden">
      {/* Top Header */}
      <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/admin/posts')}
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-zinc-500" />
          </button>
          <div>
            <input 
              type="text" 
              value={post.title}
              onChange={(e) => setPost({ ...post, title: e.target.value })}
              className="text-lg font-semibold bg-transparent border-none focus:ring-0 p-0 text-zinc-900 dark:text-zinc-100"
              placeholder="Post Title"
            />
            <div className="text-xs text-zinc-500 flex items-center gap-2">
              <span>Slug: /news/</span>
              <input 
                type="text" 
                value={post.slug}
                onChange={(e) => setPost({ ...post, slug: e.target.value })}
                className="bg-transparent border-none focus:ring-0 p-0 text-zinc-500 w-48"
                placeholder="post-slug"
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
            onClick={savePost}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save Post'}
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Block Library */}
        <aside className="w-72 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-y-auto p-4 flex flex-col gap-4">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-2">Content Blocks</h3>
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
          <div className="max-w-3xl mx-auto space-y-4">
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

                  {/* Block Content Editor */}
                  {activeBlockIndex === index && (
                    <div className="pl-12 pr-6 pb-6 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                      <BlockEditor 
                        block={block} 
                        onChange={(content) => updateBlockContent(index, content)} 
                      />
                    </div>
                  )}
                </Reorder.Item>
              ))}
            </Reorder.Group>
            
            <button 
              onClick={() => addBlock('text')}
              className="w-full py-4 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center justify-center gap-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="text-sm font-medium">Add Block</span>
            </button>
          </div>
        </main>

        {/* Right Sidebar: Post Settings */}
        <aside className="w-80 border-l border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 overflow-y-auto">
          <div className="flex items-center gap-2 mb-6">
            <Settings2 className="w-5 h-5 text-zinc-400" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Post Settings</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-medium text-zinc-500 uppercase mb-2">Status</label>
              <select 
                value={post.status}
                onChange={(e) => setPost({ ...post, status: e.target.value as PostStatus })}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
              >
                <option value={PostStatus.DRAFT}>Draft</option>
                <option value={PostStatus.PUBLISHED}>Published</option>
                <option value={PostStatus.ARCHIVED}>Archived</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 uppercase mb-2">Excerpt</label>
              <textarea 
                value={post.excerpt}
                onChange={(e) => setPost({ ...post, excerpt: e.target.value })}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm h-24"
                placeholder="Short summary for news grid..."
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 uppercase mb-2">Featured Image</label>
              <div className="aspect-video bg-zinc-100 dark:bg-zinc-800 rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-700 flex flex-col items-center justify-center text-center p-4 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors">
                {post.featured_image ? (
                  <img src={post.featured_image} alt="Featured" className="w-full h-full object-cover rounded-lg" referrerPolicy="no-referrer" />
                ) : (
                  <>
                    <ImageIcon className="w-8 h-8 text-zinc-400 mb-2" />
                    <span className="text-xs text-zinc-500">Click to upload</span>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Clock className="w-3.5 h-3.5" />
                <span>Published: {new Date(post.published_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <UserIcon className="w-3.5 h-3.5" />
                <span>Author: Admin</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Tag className="w-3.5 h-3.5" />
                <span>Categories: News, Announcements</span>
              </div>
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
    case 'text':
      return (
        <div className="space-y-4">
          <textarea 
            value={(content as any).html}
            onChange={(e) => handleFieldChange('html', e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-mono h-60"
            placeholder="Write your content here (HTML supported)..."
          />
        </div>
      );

    case 'full-image':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">Image URL</label>
            <input 
              type="text" 
              value={(content as any).src}
              onChange={(e) => handleFieldChange('src', e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1">Caption</label>
            <input 
              type="text" 
              value={(content as any).caption}
              onChange={(e) => handleFieldChange('caption', e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
            />
          </div>
        </div>
      );

    default:
      return <div className="text-xs text-zinc-400 italic">Editor for {block.type} not implemented.</div>;
  }
};

export default PostEditor;
