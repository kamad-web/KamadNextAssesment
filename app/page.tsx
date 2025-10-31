import { Suspense } from 'react';
import ChatInterface from '@/components/ChatInterface';
import SearchBar from '@/components/SearchBar';
import CommentsSection from '@/components/CommentsSection';
import { getChatSessions, getComments } from '@/lib/data';
import { MessageSquare, Search, MessageCircle } from 'lucide-react';

// This component uses Server-Side Rendering
export default async function Home() {
  // Fetch data on the server
  const chatSessions = await getChatSessions();
  const comments = await getComments();

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Chat Interface
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Built with Next.js SSR, Autocomplete Search, and Nested Comments
          </p>
        </header>

        {/* Search Bar Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-5 h-5 text-blue-600" />
            <h2 className="text-2xl font-semibold">Search</h2>
          </div>
          <Suspense fallback={<div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-12 rounded-lg"></div>}>
            <SearchBar />
          </Suspense>
        </section>

        {/* Chat Interface Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <h2 className="text-2xl font-semibold">AI Chat</h2>
          </div>
          <Suspense fallback={<div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-96 rounded-lg"></div>}>
            <ChatInterface initialSessions={chatSessions} />
          </Suspense>
        </section>

        {/* Comments Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle className="w-5 h-5 text-blue-600" />
            <h2 className="text-2xl font-semibold">Comments</h2>
          </div>
          <Suspense fallback={<div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-64 rounded-lg"></div>}>
            <CommentsSection initialComments={comments} />
          </Suspense>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500 dark:text-gray-400 mt-12 pb-4">
          <p>Demonstrates SSR with Next.js App Router, Client-Side Interactivity, and Modern UI/UX</p>
        </footer>
      </div>
    </main>
  );
}

