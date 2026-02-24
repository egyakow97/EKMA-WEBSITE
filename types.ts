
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

// Added User interface to fix 'Module "../types" has no exported member "User"' error
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  joinedAt: string;
  avatar: string;
  passwordResetRequired?: boolean;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: any; // jsonb
  excerpt: string;
  featured_image: string;
  author_id: string;
  status: PostStatus;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface Page {
  id: number;
  title: string;
  slug: string;
  content: any;
  featured_image: string;
  page_template: string;
  author_id: string;
  status: PostStatus;
  published_at: string;
  created_at: string;
  updated_at: string;
  show_in_navigation: boolean;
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
