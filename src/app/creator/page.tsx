'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { VideoPlayer } from '@/components/videos/VideoPlayer';
import { AudioPlayer } from '@/components/videos/AudioPlayer'; // <-- Import AudioPlayer
import { SocialLinks } from '@/components/creator/SocialLinks';

// Define the complete Profile and Content types
type Profile = {
  displayName: string;
  bio: string;
  profileImageCid?: string;
  website?: string;
  links: {
    twitter?: string;
    youtube?: string;
    tiktok?: string;
    instagram?: string;
  };
  contact: {
    email?: string;
    phone?: string;
  };
};

// Renamed from Video to Content, added contentType
type Content = {
  id: string;
  title: string;
  description: string;
  contentCid: string;
  contentType: 'video' | 'audio';
};

function CreatorPageContent() {
  const searchParams = useSearchParams();
  const address = searchParams.get('address');

  const [profile, setProfile] = useState<Profile | null>(null);
  const [content, setContent] = useState<Content[]>([]); // Renamed from videos
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // ... (fetchData function remains the same, but now fetches from /api/videos which gets content)
    if (!address) {
      setError('No creator address provided.');
      setIsLoading(false);
      return;
    }
    async function fetchData() {
      try {
        const [profileRes, contentRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/profile/${address}`),
          fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/videos/${address}`) // This endpoint now fetches 'content'
        ]);
        if (!profileRes.ok) throw new Error('Creator not found.');
        const profileData = await profileRes.json();
        const contentData = contentRes.ok ? await contentRes.json() : [];
        setProfile(profileData);
        setContent(contentData); // Set content state
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [address]);

  // ... (loading and error states remain the same)
  if (isLoading) return <div className="flex items-center justify-center min-h-[80vh]"><p>Loading...</p></div>;
  if (error || !profile) return <div className="flex items-center justify-center min-h-[80vh]"><h1 className="text-2xl">{error || 'Creator not found.'}</h1></div>;

  const allLinks = { ...profile.links, website: profile.website };

  return (
    <div className="container mx-auto py-10 animate-fade-in-up">
      {/* Creator Profile Header remains the same */}
      <div className="text-center mb-12">
        <div className="w-24 h-24 bg-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden">
          {profile.profileImageCid ? (
            <img src={`https://ipfs.io/ipfs/${profile.profileImageCid}`} alt={profile.displayName} className="w-full h-full object-cover" />
          ) : (
            <span className="text-4xl font-bold text-white">{profile.displayName.charAt(0)}</span>
          )}
        </div>
        <h1 className="text-4xl font-bold">{profile.displayName}</h1>
        <p className="text-slate-400 mt-2 max-w-2xl mx-auto">{profile.bio}</p>
        <SocialLinks links={allLinks} />
        <div className="flex justify-center gap-4 mt-4 text-sm text-slate-500">
          {profile.contact?.email && <span>{profile.contact.email}</span>}
          {profile.contact?.phone && <span>{profile.contact.phone}</span>}
        </div>
        <p className="text-sm font-mono text-slate-500 mt-4">{address}</p>
      </div>

      {/* ✅ UPDATED Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {content.length > 0 ? (
          content.map((item) => (
            <div key={item.id} className="bg-slate-800 rounded-lg overflow-hidden shadow-lg flex flex-col">
              {/* Conditional Rendering: Show Video or Audio player based on type */}
              {item.contentType === 'video' ? (
                <VideoPlayer videoCid={item.contentCid} />
              ) : (
                <AudioPlayer audioCid={item.contentCid} />
              )}
              <div className="p-4 flex-grow">
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-slate-400 mt-1 line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-slate-400">This creator hasn&apos;t uploaded any content yet.</p>
        )}
      </div>
    </div>
  );
}

// Wrap the component in Suspense
export default function CreatorPage() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <CreatorPageContent />
    </Suspense>
  );
}