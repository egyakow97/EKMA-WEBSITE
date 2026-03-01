
export enum PostStatus {
  PUBLISHED = 'published',
  DRAFT = 'draft',
  ARCHIVED = 'archived',
  SCHEDULED = 'scheduled'
}

export interface Profile {
  id: string;
  username: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  joinedAt: string;
  avatar: string;
  passwordResetRequired?: boolean;
}

// ─── PAGE ────────────────────────────────────────────────────────────────────
export interface Page {
  id: number;
  title: string;
  slug: string;          // 'home' | 'news' | 'document-hub' | 'departments' | 'urban-councils' | 'services' | 'contact'
  blocks: Block[];       // REPLACES any previous 'content' string field
  featured_image?: string;
  page_template?: string;
  author_id?: string;
  status: PostStatus;
  published_at?: string;
  created_at?: string;
  updated_at?: string;
  show_in_navigation?: boolean;
}

// ─── POST ────────────────────────────────────────────────────────────────────
export interface Post {
  id: number;
  title: string;
  slug: string;
  blocks: Block[];       // REPLACES any previous 'content' string field
  excerpt: string;
  featured_image: string;
  author_id: string;
  status: PostStatus;
  published_at: string;
  created_at: string;
  updated_at: string;
}

// ─── BLOCK UNION ─────────────────────────────────────────────────────────────
export type Block = {
  id: string;
  styles?: {
    padding?: { top: string; bottom: string; left: string; right: string };
    margin?: { top: string; bottom: string; left: string; right: string };
    backgroundColor?: string;
    textColor?: string;
    borderRadius?: string;
    boxShadow?: string;
    textAlign?: 'left' | 'center' | 'right';
  };
  animations?: {
    entrance?: 'none' | 'fade' | 'slide-up' | 'slide-left' | 'zoom';
    trigger?: 'scroll';
    duration?: number;
    delay?: number;
    hover?: 'none' | 'scale' | 'lift' | 'glow';
  };
} & (
  | { type: 'hero';                content: HeroBlock }
  | { type: 'text';                content: TextBlock }
  | { type: 'featured-news';       content: FeaturedNewsBlock }
  | { type: 'news-carousel';       content: NewsCarouselBlock }
  | { type: 'breaking-news';       content: BreakingNewsBlock }
  | { type: 'news-grid';           content: NewsGridBlock }
  | { type: 'doc-category-cards';  content: DocCategoryCardsBlock }
  | { type: 'stats-panel';         content: StatsPanelBlock }
  | { type: 'service-cards';       content: ServiceCardsBlock }
  | { type: 'contact-info-grid';   content: ContactInfoGridBlock }
  | { type: 'map-block';           content: MapBlock }
  | { type: 'urban-councils';      content: UrbanCouncilsBlock }
  | { type: 'department-grid';     content: DepartmentGridBlock }
  | { type: 'just-in-widget';      content: JustInWidgetBlock }
  | { type: 'alerts-widget';       content: AlertsWidgetBlock }
  | { type: 'recent-docs-widget';  content: RecentDocsWidgetBlock }
  | { type: 'categories-widget';   content: CategoriesWidgetBlock }
  | { type: 'doc-folders';         content: DocFoldersBlock }
  | { type: 'doc-files';           content: DocFilesBlock }
  | { type: 'pagination';          content: PaginationBlock }
  | { type: 'full-image';          content: FullImageBlock }
  | { type: 'form';                content: FormBlock }
  | { type: 'faq';                 content: FAQBlock }
);

// ─── BLOCK CONTENT INTERFACES ────────────────────────────────────────────────

export interface HeroBlock {
  headline: string;
  subheadline: string;
  backgroundImage: string;
  ctaButtons: Array<{ text: string; link: string; variant?: 'primary' | 'outline' }>;
  overlayOpacity?: number;
}

export interface TextBlock {
  html: string;           // Rich/plain HTML string
  alignment?: 'left' | 'center' | 'right';
}

export interface FeaturedNewsBlock {
  cards: Array<{
    image: string;
    category: string;
    title: string;
    date: string;
    link: string;
  }>;
}

export interface NewsCarouselBlock {
  slides: Array<{
    image: string;
    date: string;
    label: string;
    title: string;
    link: string;
  }>;
  autoplaySpeed?: number;           // seconds
  transitionEffect?: 'slide' | 'fade';
}

export interface BreakingNewsBlock {
  items: Array<{ text: string; link: string }>;
  label?: string;                   // e.g. "Breaking News"
}

export interface NewsGridBlock {
  articles: Array<{
    image: string;
    category: string;
    title: string;
    date: string;
    excerpt: string;
    link: string;
  }>;
  layout?: 'grid' | 'list';
}

export interface DocCategoryCardsBlock {
  cards: Array<{
    icon: string;                   // Material Symbol name
    title: string;
    description: string;
    link: string;
    count?: number;
  }>;
}

export interface StatsPanelBlock {
  stats: Array<{
    value: string;
    label: string;
    icon?: string;
  }>;
  backgroundImage?: string;
}

export interface ServiceCardsBlock {
  services: Array<{
    icon: string;
    title: string;
    description: string;
    link: string;
    color?: string;
  }>;
}

export interface ContactInfoGridBlock {
  items: Array<{
    icon: string;
    label: string;
    value: string;
    link?: string;
  }>;
}

export interface MapBlock {
  embedUrl: string;
  height?: number;
  title?: string;
}

export interface UrbanCouncilsBlock {
  councils: Array<{
    name: string;
    image: string;
    description: string;
    link: string;
  }>;
}

export interface DepartmentGridBlock {
  departments: Array<{
    name: string;
    desc: string;
    icon: string;
    color: string;
  }>;
}

export interface JustInWidgetBlock {
  items: Array<{ title: string; time: string; link: string }>;
  title?: string;
}

export interface AlertsWidgetBlock {
  alerts: Array<{ text: string; severity: 'info' | 'warning' | 'danger' }>;
  title?: string;
}

export interface RecentDocsWidgetBlock {
  docs: Array<{ title: string; date: string; fileType: string; link: string }>;
  title?: string;
}

export interface CategoriesWidgetBlock {
  categories: Array<{ label: string; count: number; link: string }>;
  title?: string;
}

export interface DocFoldersBlock {
  folders: Array<{ name: string; count: number; icon?: string; link: string }>;
}

export interface DocFilesBlock {
  files: Array<{
    name: string;
    size: string;
    fileType: string;
    date: string;
    downloadLink: string;
    isNew?: boolean;
  }>;
}

export interface PaginationBlock {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

export interface FullImageBlock {
  src: string;
  alt: string;
  caption?: string;
  objectFit?: 'cover' | 'contain';
}

export interface FormBlock {
  fields: Array<{
    name: string;
    label: string;
    type: 'text' | 'email' | 'textarea' | 'select' | 'checkbox';
    placeholder?: string;
    required?: boolean;
    options?: string[];
  }>;
  submitLabel?: string;
  successMessage?: string;
  title?: string;
}

export interface FAQBlock {
  items: Array<{ question: string; answer: string }>;
  title?: string;
}

// ─── SITE SETTINGS ───────────────────────────────────────────────────────────
export interface SiteSettings {
  logo: string;
  navigation: Array<{ label: string; url: string; openInNewTab?: boolean }>;
  footerColumns: Array<{
    title: string;
    links: Array<{ label: string; url: string }>;
  }>;
  socialLinks: Array<{ platform: string; url: string; icon?: string }>;
  contact: {
    phone: string;
    email: string;
    address: string;
    hours: string;
  };
  chatButton: {
    enabled: boolean;
    tooltip: string;
  };
}

export interface Media {
  id: string;
  name: string;
  file_url: string;
  uploaded_by: string;
  created_at: string;
}

export interface Document {
  id: string;
  name: string;
  file_url: string;
  folder: string;
  file_type: string;
  file_size: number;
  uploaded_by: string;
  created_at: string;
  published_at: string;
}

export interface Feedback {
  id: number;
  user_email: string;
  subject: string;
  message: string;
  created_at: string;
  is_read: boolean;
  is_replied: boolean;
}

export interface CarouselSlide {
  id: number;
  post_id: number;
  image_url: string;
  title: string;
  caption: string;
  order: number;
}

export interface ChatConversation {
  id: string;
  created_at: string;
}

export interface ChatMessage {
  id: number;
  session_id: string;
  user_message: string;
  bot_response: string;
  is_handled: boolean;
  handled_by: string;
  created_at: string;
}
