'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Snippet {
  id: string;
  title: string;
  content: string;
  language: string;
  createdAt: string;
  updatedAt: string;
}

export default function Home() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSnippets = async () => {
      try {
        const response = await fetch('/api/snippets');
        if (!response.ok) {
          throw new Error('Failed to fetch snippets');
        }
        const data = await response.json();
        setSnippets(data);
      } catch (error) {
        console.error('Error fetching snippets:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSnippets();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen p-8 max-w-4xl mx-auto flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto font-[family-name:var(--font-geist-sans)]">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Code Snippets</h1>
        <p className="text-gray-600 dark:text-gray-400">
          A collection of useful code snippets
        </p>
      </header>

      <div className="grid gap-4">
        {snippets.map((snippet) => (
          <div
            key={snippet.id}
            className="p-4 border rounded-lg dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <h2 className="text-xl font-semibold mb-2">{snippet.title}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              {snippet.language} • {new Date(snippet.createdAt).toLocaleDateString()}
            </p>
            <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto text-sm">
              <code>{snippet.content}</code>
            </pre>
          </div>
        ))}
        
        {snippets.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No snippets found. Create your first snippet!
          </div>
        )}
      </div>

      <div className="mt-8">
        <Link
          href="/snippets/new"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors inline-block"
        >
          Add New Snippet
        </Link>
      </div>
    </div>
  );
}
