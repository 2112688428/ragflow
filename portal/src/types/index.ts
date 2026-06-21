export interface News {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'company' | 'industry' | 'announcement';
  coverImage: string;
  author: string;
  publishDate: string;
  tags: string[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  category: string;
  images: string[];
  features: string[];
  useCases: string[];
  price?: string;
  material?: string;
  dimensions?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  avatar: string;
  bio: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon?: string;
}
