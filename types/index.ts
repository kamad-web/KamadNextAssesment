export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface Comment {
  id: string;
  content: string;
  author: string;
  timestamp: Date;
  replies: Comment[];
  parentId?: string;
}

export interface SearchSuggestion {
  id: string;
  text: string;
  category: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

