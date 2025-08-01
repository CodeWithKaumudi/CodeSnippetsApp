import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const snippets = await prisma.snippet.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    
    // Map to match the frontend's expected format
    const formattedSnippets = snippets.map(snippet => ({
      id: snippet.id.toString(),
      title: snippet.title,
      content: snippet.code, // For backward compatibility
      code: snippet.code,
      language: 'javascript', // Default language since it's not in our model yet
      createdAt: snippet.createdAt.toISOString(),
      updatedAt: snippet.updatedAt.toISOString()
    }));
    
    return NextResponse.json(formattedSnippets);
  } catch (error) {
    console.error('Error fetching snippets:', error);
    return NextResponse.json(
      { error: 'Failed to fetch snippets' },
      { status: 500 }
    );
  }
}

interface SnippetData {
  title: string;
  code?: string;
  content?: string;
  language?: string;
}

export async function POST(request: Request) {
  try {
    const { title, code, content, language } = await request.json() as SnippetData;
    
    // Use content if code is not provided (for backward compatibility)
    const snippetCode = code || content;
    
    if (!title || !snippetCode) {
      return NextResponse.json(
        { error: 'Title and code/content are required' },
        { status: 400 }
      );
    }

    const snippet = await prisma.snippet.create({
      data: {
        title,
        code: snippetCode,
      },
    });

    return NextResponse.json(snippet, { status: 201 });
  } catch (error) {
    console.error('Error creating snippet:', error);
    return NextResponse.json(
      { error: 'Failed to create snippet' },
      { status: 500 }
    );
  }
}
