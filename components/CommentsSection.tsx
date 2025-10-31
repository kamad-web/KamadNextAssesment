'use client';

import { useState } from 'react';
import { Comment } from '@/types';
import CommentItem from './CommentItem';
import { MessageCircle, Plus } from 'lucide-react';

interface CommentsSectionProps {
  initialComments: Comment[];
}

export default function CommentsSection({ initialComments }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newCommentContent, setNewCommentContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [showAddComment, setShowAddComment] = useState(false);

  const addComment = (content: string, author: string, parentId?: string) => {
    const newComment: Comment = {
      id: `c${Date.now()}`,
      content,
      author,
      timestamp: new Date(),
      replies: [],
      parentId,
    };

    if (parentId) {
      // Add reply to existing comment
      setComments(prev => addReplyToComment(prev, parentId, newComment));
    } else {
      // Add top-level comment
      setComments(prev => [...prev, newComment]);
    }
  };

  const addReplyToComment = (comments: Comment[], parentId: string, reply: Comment): Comment[] => {
    return comments.map(comment => {
      if (comment.id === parentId) {
        return {
          ...comment,
          replies: [...comment.replies, reply],
        };
      }
      if (comment.replies.length > 0) {
        return {
          ...comment,
          replies: addReplyToComment(comment.replies, parentId, reply),
        };
      }
      return comment;
    });
  };

  const handleSubmitNewComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentContent.trim() || !authorName.trim()) return;

    addComment(newCommentContent, authorName);
    setNewCommentContent('');
    setShowAddComment(false);
  };

  const countTotalComments = (comments: Comment[]): number => {
    return comments.reduce((total, comment) => {
      return total + 1 + countTotalComments(comment.replies);
    }, 0);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-blue-600" />
          <h3 className="text-xl font-semibold">
            Discussion ({countTotalComments(comments)} comments)
          </h3>
        </div>
        <button
          onClick={() => setShowAddComment(!showAddComment)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Comment
        </button>
      </div>

      {/* Add New Comment Form */}
      {showAddComment && (
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 animate-fade-in">
          <form onSubmit={handleSubmitNewComment} className="space-y-3">
            <div>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                required
              />
            </div>
            <div>
              <textarea
                value={newCommentContent}
                onChange={(e) => setNewCommentContent(e.target.value)}
                placeholder="Write your comment..."
                rows={3}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
                required
              />
            </div>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowAddComment(false);
                  setNewCommentContent('');
                  setAuthorName('');
                }}
                className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Post Comment
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No comments yet. Be the first to comment!</p>
          </div>
        ) : (
          comments.map((comment, index) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onReply={addComment}
              depth={0}
              index={index}
            />
          ))
        )}
      </div>
    </div>
  );
}

