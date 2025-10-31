# AI Chat Interface - Next.js Assignment

A comprehensive AI chat interface built with Next.js 14, featuring server-side rendering (SSR), autocomplete search functionality, and nested comment threads. This project demonstrates modern frontend architecture, SSR/CSR patterns, and complex UI implementations.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwind-css)

## 🌟 Features

### 1. **AI Chat Interface**
- Real-time message exchange with simulated AI responses
- Multiple chat sessions with session management
- Message history with timestamps
- Smooth animations and transitions
- Loading states and user feedback
- Responsive design for all screen sizes

### 2. **Autocomplete Search**
- Instant search suggestions as you type
- Keyboard navigation (↑↓ arrows, Enter, Esc)
- Recent searches with localStorage persistence
- Category-based filtering and highlighting
- Click-outside detection to close dropdown
- Visual feedback for selected suggestions

### 3. **Nested Comment System**
- Multi-level comment threading (up to 5 levels deep)
- Reply to any comment to create nested discussions
- Collapsible comment threads
- Author avatars and timestamps
- Relative time display ("2h ago", "Just now")
- Add new comments and replies with inline forms

### 4. **Server-Side Rendering (SSR)**
- Initial page load with pre-rendered content
- Dynamic routes with SSR (`/chat/[id]`)
- API routes for data fetching
- Suspense boundaries with loading states
- SEO-friendly architecture

## 🏗️ Architecture

### Frontend Architecture

```
/app                    # Next.js 14 App Router
  /api                 # API Routes (Server-side)
    /chat              # Chat message handling
    /comments          # Comment CRUD operations
    /search            # Search suggestions API
  /chat/[id]          # Dynamic SSR chat session page
  layout.tsx          # Root layout with metadata
  page.tsx            # Home page (SSR)
  loading.tsx         # Global loading UI
  not-found.tsx       # 404 page
  globals.css         # Global styles + Tailwind

/components           # React Components (Client-side)
  ChatInterface.tsx   # Main chat component
  SearchBar.tsx       # Autocomplete search
  CommentsSection.tsx # Comments container
  CommentItem.tsx     # Individual comment with nesting

/lib                  # Utilities and data
  data.ts            # Mock data and data fetching functions

/types                # TypeScript type definitions
  index.ts           # Shared interfaces
```

### Key Technical Decisions

1. **Next.js App Router**: Modern approach with React Server Components
2. **TypeScript**: Type safety throughout the application
3. **Tailwind CSS**: Utility-first styling for rapid development
4. **Client Components**: Interactive features with `'use client'` directive
5. **Mock Data Layer**: Simulates real API/database without backend complexity

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. **Clone or navigate to the project directory**:
```bash
cd AssignementKamad
```

2. **Install dependencies**:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage Guide

### Chat Interface

1. **Create New Chat**: Click "New Chat" button in the sidebar
2. **Switch Sessions**: Click on any session in the sidebar
3. **Send Messages**: Type your message and press Enter or click Send
4. **View AI Response**: Wait for the simulated AI response (1-2 seconds)

### Autocomplete Search

1. **Start Typing**: Click the search bar and start typing
2. **Navigate Suggestions**: Use ↑↓ arrow keys or mouse
3. **Select**: Press Enter or click on a suggestion
4. **Recent Searches**: Cleared searches appear when input is empty
5. **Clear History**: Click "Clear" next to Recent Searches

### Nested Comments

1. **Add Comment**: Click "Add Comment" button at the top
2. **Reply to Comment**: Click "Reply" on any comment
3. **Collapse Threads**: Click the chevron icon to collapse/expand replies
4. **View Nesting**: Replies are visually indented with connecting lines

### SSR Demonstration

Visit `/chat/1` or `/chat/2` to see server-side rendered chat sessions with pre-fetched data.

## 🎨 Design Features

### UI/UX Highlights

- **Modern Gradient Background**: Subtle blue-to-purple gradient
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Smooth Animations**: Fade-in and slide-in effects
- **Micro-interactions**: Hover states, focus rings, transitions
- **Responsive Layout**: Mobile-first design with breakpoints
- **Accessibility**: Keyboard navigation, ARIA labels, semantic HTML

### Color Palette

- **Primary**: Blue (600-700) - CTAs and important actions
- **Secondary**: Purple (100-600) - Accents and gradients
- **Neutral**: Gray scale for text and backgrounds
- **Success**: Green for positive states
- **Error**: Red for error states (if needed)

## 🧪 Testing SSR vs CSR

### Server-Side Rendering (SSR)

**Pages that use SSR:**
- `/` - Home page (initial chat sessions and comments fetched on server)
- `/chat/[id]` - Individual chat session pages

**How to verify:**
1. View page source (right-click → View Page Source)
2. Look for pre-rendered content in HTML
3. Check Network tab - initial HTML includes data
4. Disable JavaScript - content still visible

### Client-Side Rendering (CSR)

**Components that use CSR:**
- `ChatInterface` - Interactive message sending
- `SearchBar` - Real-time autocomplete
- `CommentsSection` - Dynamic comment adding/replying

**How to verify:**
1. Open React DevTools
2. Watch state updates in real-time
3. Check Network tab for API calls after interaction
4. See dynamic DOM updates without page reload

## 🔧 Customization

### Adding Real AI Integration

Replace the mock AI in `/lib/data.ts`:

```typescript
// Before (Mock)
export function generateAIResponse(userMessage: string): string {
  return "Mock response";
}

// After (Real API)
export async function generateAIResponse(userMessage: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{ role: 'user', content: userMessage }],
    }),
  });
  const data = await response.json();
  return data.choices[0].message.content;
}
```

### Adding Database Integration

Replace mock data functions with real database queries (Prisma, MongoDB, etc.):

```typescript
// Example with Prisma
import { prisma } from '@/lib/prisma';

export async function getChatSessions() {
  return await prisma.chatSession.findMany({
    include: { messages: true },
    orderBy: { createdAt: 'desc' },
  });
}
```

## 📦 Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🏆 Technical Highlights

### SSR Implementation
- **Server Components**: Default in App Router for optimal performance
- **Data Fetching**: `async/await` directly in components
- **Streaming**: Suspense boundaries for progressive rendering
- **Metadata**: Dynamic metadata generation for SEO

### Performance Optimizations
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Next.js Image component (if images added)
- **Font Optimization**: Automatic font optimization
- **CSS**: Tailwind with purged unused styles in production

### Developer Experience
- **TypeScript**: Full type safety across the codebase
- **ESLint**: Code quality and consistency
- **Hot Reload**: Fast refresh during development
- **Path Aliases**: Clean imports with `@/` prefix

## 📝 Project Structure Details

### Key Files

- **`app/page.tsx`**: Main page with SSR data fetching
- **`app/layout.tsx`**: Root layout with global styles
- **`components/ChatInterface.tsx`**: Complete chat functionality
- **`components/SearchBar.tsx`**: Autocomplete with keyboard nav
- **`components/CommentsSection.tsx`**: Comment management
- **`components/CommentItem.tsx`**: Recursive nested comments
- **`lib/data.ts`**: Mock data layer and business logic
- **`types/index.ts`**: TypeScript interfaces

## 🎯 Learning Outcomes

This project demonstrates:

1. ✅ **Next.js 14 App Router** - Modern SSR patterns
2. ✅ **Server/Client Component Split** - Optimal rendering strategy
3. ✅ **Complex State Management** - Multi-level nested data
4. ✅ **Advanced UI Patterns** - Autocomplete, nested threads
5. ✅ **TypeScript Best Practices** - Type-safe development
6. ✅ **Responsive Design** - Mobile-first approach
7. ✅ **Performance Optimization** - Code splitting, lazy loading
8. ✅ **Accessibility** - Keyboard navigation, semantic HTML

## 🤝 Contributing

This is an assignment project, but suggestions are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is created for educational purposes.

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

For questions or issues, please open an issue on the repository.

