
export enum PostStatus {
  PUBLISHED = 'Published',
  DRAFT = 'Draft',
  ARCHIVED = 'Archived',
  SCHEDULED = 'Scheduled'
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  author: string;
  status: PostStatus;
  date: string;
  excerpt: string;
  category: string;
  imageUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Chatbot' | 'Viewer';
  avatar: string;
  joinedAt: string;
}

export interface MediaFile {
  id: string;
  name: string;
  type: 'image' | 'video' | 'pdf' | 'doc';
  size: string;
  date: string;
  url: string;
}
