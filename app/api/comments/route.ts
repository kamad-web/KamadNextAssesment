import { NextRequest, NextResponse } from 'next/server';
import { getComments } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const comments = await getComments();

    return NextResponse.json({
      comments,
      count: comments.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch comments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { content, author, parentId } = await request.json();

    if (!content || !author) {
      return NextResponse.json(
        { error: 'Content and author are required' },
        { status: 400 }
      );
    }

    // In a real app, this would save to a database
    const newComment = {
      id: `c${Date.now()}`,
      content,
      author,
      timestamp: new Date(),
      replies: [],
      parentId,
    };

    return NextResponse.json(newComment, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    );
  }
}

