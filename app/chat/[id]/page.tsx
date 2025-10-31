import { notFound } from 'next/navigation';
import { getChatSession } from '@/lib/data';
import { ArrowLeft, Calendar, MessageSquare } from 'lucide-react';
import Link from 'next/link';

interface PageProps {
  params: {
    id: string;
  };
}

// This demonstrates SSR with dynamic routes
export default async function ChatSessionPage({ params }: PageProps) {
  const session = await getChatSession(params.id);

  if (!session) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Session Details */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 mb-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{session.title}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(session.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4" />
                  {session.messages.length} messages
                </div>
              </div>
            </div>
          </div>

          {/* Session Metadata */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Session ID</div>
              <div className="font-mono text-sm">{session.id}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Last Updated</div>
              <div className="text-sm">
                {new Date(session.updatedAt).toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold mb-4">Conversation</h2>
          <div className="space-y-4">
            {session.messages.map((message, index) => (
              <div
                key={message.id}
                className={`animate-fade-in ${
                  message.role === 'user' ? 'ml-8' : 'mr-8'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`p-4 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-blue-100 dark:bg-blue-900 border border-blue-200 dark:border-blue-800'
                      : 'bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                      {message.role}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(message.timestamp).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SSR Info */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>🚀 Server-Side Rendered:</strong> This page was rendered on the server using Next.js App Router. 
            The chat session data was fetched before the page was sent to the browser, providing instant content visibility 
            and better SEO.
          </p>
        </div>
      </div>
    </main>
  );
}

// Generate static params for SSG (optional)
export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
  ];
}

