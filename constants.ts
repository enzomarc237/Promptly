
import { Prompt, Category } from './types';

export const GEMINI_MODELS = {
  FAST: 'gemini-flash-lite-latest',
  STANDARD: 'gemini-3-flash-preview',
  PRO: 'gemini-3-pro-preview',
  SEARCH: 'gemini-3-flash-preview',
};

export const INITIAL_PROMPTS: Prompt[] = [
  {
    id: '1',
    title: 'TypeScript Refactor Pro',
    content: 'Refactor the following TypeScript component to be more functional and use modern hooks. Focus on type safety and performance optimization.',
    category: Category.CODING,
    tags: ['typescript', 'react', 'refactoring'],
    createdAt: Date.now() - 1000000,
    author: 'Admin',
    authorId: 'user-admin',
    ratings: [
      { id: 'r1', userId: 'user-2', username: 'DevGuru', rating: 5, comment: 'Saves so much time!', createdAt: Date.now() - 500000 }
    ]
  },
  {
    id: '2',
    title: 'Product Launch Storyboard',
    content: 'Create a detailed marketing storyboard for a new sustainable tech gadget. Include visual descriptions, emotional triggers, and key messaging pillars.',
    category: Category.MARKETING,
    tags: ['marketing', 'copywriting', 'storytelling'],
    createdAt: Date.now() - 2000000,
    author: 'CreativeBot',
    authorId: 'user-bot',
    ratings: []
  },
  {
    id: '3',
    title: 'Academic Summary Engine',
    content: 'Summarize this complex research paper for a non-expert audience while retaining all critical data points and scientific nuances.',
    category: Category.ACADEMIC,
    tags: ['research', 'education', 'summary'],
    createdAt: Date.now() - 3000000,
    author: 'ScholarAI',
    authorId: 'user-scholar',
    ratings: [
      { id: 'r2', userId: 'user-admin', username: 'Admin', rating: 4, comment: 'Very accurate summaries.', createdAt: Date.now() - 100000 }
    ]
  }
];
