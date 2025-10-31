import { ChatSession, Comment, SearchSuggestion } from '@/types';

// Mock data for SSR demonstration
export const mockChatSessions: ChatSession[] = [
  {
    id: '1',
    title: 'Getting Started with AI',
    messages: [
      {
        id: 'm1',
        content: 'Hello! How can I help you today?',
        role: 'assistant',
        timestamp: new Date('2025-10-31T10:00:00'),
      },
      {
        id: 'm2',
        content: 'Can you explain what machine learning is?',
        role: 'user',
        timestamp: new Date('2025-10-31T10:01:00'),
      },
      {
        id: 'm3',
        content: 'Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing computer programs that can access data and use it to learn for themselves.',
        role: 'assistant',
        timestamp: new Date('2025-10-31T10:01:30'),
      },
    ],
    createdAt: new Date('2025-10-31T10:00:00'),
    updatedAt: new Date('2025-10-31T10:01:30'),
  },
  {
    id: '2',
    title: 'Web Development Questions',
    messages: [
      {
        id: 'm4',
        content: 'What is Next.js?',
        role: 'user',
        timestamp: new Date('2025-10-31T11:00:00'),
      },
      {
        id: 'm5',
        content: 'Next.js is a React framework that enables server-side rendering, static site generation, and many other powerful features for building modern web applications. It provides an excellent developer experience with features like automatic code splitting, optimized performance, and built-in routing.',
        role: 'assistant',
        timestamp: new Date('2025-10-31T11:00:30'),
      },
    ],
    createdAt: new Date('2025-10-31T11:00:00'),
    updatedAt: new Date('2025-10-31T11:00:30'),
  },
];

export const mockComments: Comment[] = [
  {
    id: 'c1',
    content: 'This is a great AI chat interface! Really impressed with the SSR implementation.',
    author: 'John Doe',
    timestamp: new Date('2025-10-31T09:00:00'),
    replies: [
      {
        id: 'c2',
        content: 'I agree! The autocomplete feature is particularly smooth.',
        author: 'Jane Smith',
        timestamp: new Date('2025-10-31T09:15:00'),
        parentId: 'c1',
        replies: [
          {
            id: 'c3',
            content: 'Yes, and the nested comments work perfectly!',
            author: 'Bob Johnson',
            timestamp: new Date('2025-10-31T09:30:00'),
            parentId: 'c2',
            replies: [],
          },
        ],
      },
      {
        id: 'c4',
        content: 'The UI is very clean and modern.',
        author: 'Alice Williams',
        timestamp: new Date('2025-10-31T09:20:00'),
        parentId: 'c1',
        replies: [],
      },
    ],
  },
  {
    id: 'c5',
    content: 'How does the server-side rendering work here?',
    author: 'Charlie Brown',
    timestamp: new Date('2025-10-31T09:45:00'),
    replies: [
      {
        id: 'c6',
        content: 'Next.js handles it automatically with React Server Components and the App Router.',
        author: 'Diana Prince',
        timestamp: new Date('2025-10-31T10:00:00'),
        parentId: 'c5',
        replies: [],
      },
    ],
  },
];

export const mockSearchSuggestions: SearchSuggestion[] = [
  { id: 's1', text: 'What is machine learning?', category: 'AI Basics' },
  { id: 's2', text: 'How to use Next.js with TypeScript?', category: 'Web Development' },
  { id: 's3', text: 'Explain server-side rendering', category: 'Web Development' },
  { id: 's4', text: 'What is neural network?', category: 'AI Basics' },
  { id: 's5', text: 'How to implement authentication in Next.js?', category: 'Web Development' },
  { id: 's6', text: 'What is React Server Components?', category: 'Web Development' },
  { id: 's7', text: 'Explain deep learning', category: 'AI Basics' },
  { id: 's8', text: 'How to optimize React performance?', category: 'Web Development' },
  { id: 's9', text: 'What is natural language processing?', category: 'AI Basics' },
  { id: 's10', text: 'How to use Tailwind CSS?', category: 'Styling' },
];

// Simulate AI response generation
export function generateAIResponse(userMessage: string): string {
  const responses: Record<string, string> = {
    'hello': 'Hello! How can I assist you today?',
    'hi': 'Hi there! What can I help you with?',
    'machine learning': 'Machine learning is a subset of AI that enables systems to learn from data and improve over time without explicit programming.',
    'next.js': 'Next.js is a powerful React framework that provides features like SSR, SSG, API routes, and optimized performance out of the box.',
    'typescript': 'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript, providing better tooling and error detection.',
  };

  const lowerMessage = userMessage.toLowerCase();
  
  for (const [key, response] of Object.entries(responses)) {
    if (lowerMessage.includes(key)) {
      return response;
    }
  }

  return `I understand you're asking about "${userMessage}". This is a demo AI interface. In a production app, this would connect to an actual AI service like OpenAI's GPT, Anthropic's Claude, or similar. The response would be generated based on advanced language models trained on vast amounts of data.`;
}

// Server-side data fetching simulation
export async function getChatSessions(): Promise<ChatSession[]> {
  // Simulate async data fetching
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockChatSessions;
}

export async function getChatSession(id: string): Promise<ChatSession | null> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockChatSessions.find(session => session.id === id) || null;
}

export async function getComments(): Promise<Comment[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockComments;
}

export function searchSuggestions(query: string): SearchSuggestion[] {
  if (!query) return mockSearchSuggestions.slice(0, 5);
  
  const lowerQuery = query.toLowerCase();
  return mockSearchSuggestions.filter(suggestion =>
    suggestion.text.toLowerCase().includes(lowerQuery)
  );
}

