
export type ModelType = 'fast' | 'pro' | 'thinking' | 'search';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  joinedAt: number;
}

export interface Review {
  id: string;
  userId: string;
  username: string;
  rating: number;
  comment: string;
  createdAt: number;
}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  createdAt: number;
  author: string;
  authorId: string;
  ratings: Review[];
}

/**
 * ChatMessage represents a single interaction in a conversation.
 */
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}

export enum Category {
  CREATIVE = 'Creative',
  CODING = 'Coding',
  MARKETING = 'Marketing',
  ACADEMIC = 'Academic',
  SYSTEM = 'System',
  DATA = 'Data',
  WRITING = 'Writing',
  ART = 'Art',
  UTILITY = 'Utility'
}
