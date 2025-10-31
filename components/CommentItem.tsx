'use client';

import { useState } from 'react';
import { Comment } from '@/types';
import { Reply, ChevronDown, ChevronUp, User, Clock } from 'lucide-react';

interface CommentItemProps {
  comment: Comment;
  onReply: (content: string, author: string, parentId: string) => void;
  depth: number;
  index: number;
}

const MAX_DEPTH = 5; // Maximum nesting depth for visual clarity

export default function CommentItem({ comment, onReply, depth, index }: CommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [replyAuthor, setReplyAuthor] = useState('');
  const [collapsed, setCollapsed] = useState(false);

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim() || !replyAuthor.trim()) return;

    onReply(replyContent, replyAuthor, comment.id);
    setReplyContent('');
    setReplyAuthor('');
    setShowReplyForm(false);
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: new Date(date).getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
  };

  const indentClass = depth > 0 ? 'ml-8 border-l-2 border-gray-200 dark:border-gray-700 pl-4' : '';
  const shouldShowReplies = depth < MAX_DEPTH;

  return (
    <div
      className={`animate-fade-in ${indentClass}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Comment Card */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
        {/* Comment Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
              {comment.author.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{comment.author}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatTimestamp(comment.timestamp)}
                </span>
              </div>
              {depth > 0 && (
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Replying to thread
                </div>
              )}
            </div>
          </div>
          {comment.replies.length > 0 && (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
              title={collapsed ? 'Expand replies' : 'Collapse replies'}
            >
              {collapsed ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Comment Content */}
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">
          {comment.content}
        </p>

        {/* Comment Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowReplyForm(!showReplyForm)}
            className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-colors"
          >
            <Reply className="w-3 h-3" />
            Reply
          </button>
          {comment.replies.length > 0 && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}
            </span>
          )}
        </div>

        {/* Reply Form */}
        {showReplyForm && (
          <div className="mt-4 p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 animate-fade-in">
            <form onSubmit={handleSubmitReply} className="space-y-2">
              <input
                type="text"
                value={replyAuthor}
                onChange={(e) => setReplyAuthor(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                required
              />
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Write your reply..."
                rows={2}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
                required
              />
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowReplyForm(false);
                    setReplyContent('');
                    setReplyAuthor('');
                  }}
                  className="px-3 py-1.5 text-xs text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium transition-colors"
                >
                  Post Reply
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Nested Replies */}
      {!collapsed && shouldShowReplies && comment.replies.length > 0 && (
        <div className="mt-4 space-y-4">
          {comment.replies.map((reply, replyIndex) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              onReply={onReply}
              depth={depth + 1}
              index={replyIndex}
            />
          ))}
        </div>
      )}

      {/* Depth Limit Warning */}
      {depth >= MAX_DEPTH && comment.replies.length > 0 && (
        <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 italic">
          Maximum nesting depth reached. {comment.replies.length} more {comment.replies.length === 1 ? 'reply' : 'replies'} hidden.
        </div>
      )}
    </div>
  );
}

