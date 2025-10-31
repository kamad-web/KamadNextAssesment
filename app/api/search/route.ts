import { NextRequest, NextResponse } from 'next/server';
import { searchSuggestions } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || '';

    const results = searchSuggestions(query);

    return NextResponse.json({
      query,
      suggestions: results,
      count: results.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch suggestions' },
      { status: 500 }
    );
  }
}

