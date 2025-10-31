# Quick Start Guide

Get up and running in 60 seconds! 🚀

## Installation

```bash
# Navigate to project directory
cd AssignementKamad

# Install dependencies
npm install

# Start development server
npm run dev
```

## Access the Application

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Try These Features

### 1. Chat Interface (Main Feature)
1. Look for the "AI Chat" section on the homepage
2. Click "New Chat" to create a new conversation
3. Type a message like "What is machine learning?"
4. Press Enter or click Send
5. Watch the AI respond (simulated, 1-2 second delay)
6. Switch between chat sessions using the sidebar

### 2. Autocomplete Search
1. Find the search bar at the top of the page
2. Start typing (try "machine", "next", or "react")
3. See instant suggestions appear
4. Use ↑↓ arrow keys to navigate
5. Press Enter to select a suggestion
6. Your searches are saved in "Recent Searches"

### 3. Nested Comments
1. Scroll to the "Comments" section
2. Click "Add Comment" to post a new comment
3. Click "Reply" on any comment to create a nested response
4. Try replying to a reply - see multi-level nesting
5. Click the chevron icon to collapse/expand comment threads

### 4. Server-Side Rendering Demo
Visit these URLs to see SSR in action:
- `/chat/1` - First chat session (pre-rendered)
- `/chat/2` - Second chat session (pre-rendered)

**Verify SSR:**
- Right-click → View Page Source
- See the content is already in the HTML!

## Project Structure at a Glance

```
AssignementKamad/
├── app/                    # Next.js App Router
│   ├── api/               # API endpoints
│   ├── chat/[id]/         # Dynamic chat pages (SSR)
│   ├── page.tsx           # Home page (SSR)
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ChatInterface.tsx  # Main chat UI
│   ├── SearchBar.tsx      # Autocomplete search
│   ├── CommentsSection.tsx
│   └── CommentItem.tsx    # Nested comments
├── lib/                   # Utilities
│   └── data.ts           # Mock data & functions
├── types/                 # TypeScript types
│   └── index.ts
└── package.json
```

## Common Commands

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Production
npm run build        # Build for production
npm start           # Start production server

# Code Quality
npm run lint        # Run ESLint
```

## What's Included?

✅ **Next.js 14** with App Router  
✅ **TypeScript** for type safety  
✅ **Tailwind CSS** for styling  
✅ **Lucide Icons** for beautiful icons  
✅ **Mock AI responses** (no API key needed)  
✅ **localStorage** for recent searches  
✅ **Responsive design** (mobile-friendly)  
✅ **Dark mode support** (automatic)  

## No External Services Required

This project works completely **out of the box**:
- ❌ No API keys needed
- ❌ No database setup required
- ❌ No authentication setup
- ✅ Just install and run!

All data is mocked and stored in memory/localStorage for demonstration purposes.

## Browser Requirements

- **Recommended**: Chrome, Firefox, Safari, Edge (latest versions)
- **JavaScript**: Required for interactive features
- **localStorage**: Used for recent searches

## Troubleshooting

### Port 3000 already in use?
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### Dependencies not installing?
```bash
# Clear npm cache and try again
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors?
```bash
# Rebuild TypeScript
npm run build
```

## Next Steps

1. ✅ Explore all three main features
2. ✅ Check the code in `components/` folder
3. ✅ Read the full README.md for detailed docs
4. ✅ Review FEATURES.md for technical details
5. ✅ Customize the mock data in `lib/data.ts`

## Need Help?

- 📖 Read the [README.md](./README.md) for full documentation
- 🎯 Check [FEATURES.md](./FEATURES.md) for feature details
- 💻 Review the code comments in each file
- 🔍 Inspect browser DevTools to see SSR vs CSR

## Ready to Customize?

### Add Your Own AI
Edit `lib/data.ts` → `generateAIResponse()` function

### Change the Mock Data
Edit `lib/data.ts` → Update `mockChatSessions` and `mockComments`

### Modify Styles
Edit `app/globals.css` and component Tailwind classes

### Add New Features
Create new components in `components/` folder

---

**🎉 You're all set! Start exploring the features.**

