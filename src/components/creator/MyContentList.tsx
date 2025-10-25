'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

// Define the type for a single piece of content
type Content = {
  id: string;
  title: string;
  contentType: 'video' | 'audio' | 'image';
  contentCid: string;
  createdAt: {
    _seconds: number;
    _nanoseconds: number;
  };
};

export function MyContentList() {
  const { address } = useAccount();
  const [content, setContent] = useState<Content[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!address) {
      setIsLoading(false);
      return;
    }

    const fetchContent = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/videos/${address}`);
        if (!res.ok) {
          throw new Error('Failed to fetch content.');
        }
        const data = await res.json();
        setContent(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchContent();
  }, [address]);

  // Helper function to sort content by type
  const videos = content.filter(item => item.contentType === 'video');
  const audios = content.filter(item => item.contentType === 'audio');
  const images = content.filter(item => item.contentType === 'image');

  if (isLoading) {
    return <div className="text-slate-400 mt-8">Loading your content...</div>;
  }
  
  if (error) {
    return <div className="text-red-400 mt-8">Error: {error}</div>;
  }

  return (
    <div className="w-full max-w-4xl p-8 space-y-8 bg-slate-800/50 rounded-lg shadow-md backdrop-blur-sm border border-slate-700 mt-8">
      <h3 className="text-2xl font-bold text-center text-white">My Uploaded Content</h3>

      {/* Videos Section */}
      <ContentSection title="Videos" items={videos} />

      {/* Audios Section */}
      <ContentSection title="Audio / Podcasts" items={audios} />

      {/* Images Section */}
      <ContentSection title="Images" items={images} />
    </div>
  );
}

// A reusable component to display a section of content
function ContentSection({ title, items }: { title: string, items: Content[] }) {
  if (items.length === 0) {
    return null; // Don't render the section if there's no content for it
  }

  return (
    <div>
      <h4 className="text-xl font-semibold text-pink-500 border-b border-slate-600 pb-2 mb-4">{title}</h4>
      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center p-3 bg-slate-700/50 rounded-md">
            <p className="font-medium text-white truncate col-span-1">{item.title}</p>
            <div className="col-span-1 flex items-center gap-2">
              <input 
                type="text" 
                readOnly 
                value={item.contentCid}
                className="w-full text-xs font-mono bg-slate-800 text-slate-400 px-2 py-1 rounded-md border border-slate-600"
              />
              <button 
                onClick={() => navigator.clipboard.writeText(item.contentCid)}
                className="p-1 text-slate-400 hover:text-white transition-colors"
                title="Copy IPFS Hash"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              </button>
            </div>
             <p className="text-xs text-slate-500 col-span-1 text-right">{new Date(item.createdAt._seconds * 1000).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}