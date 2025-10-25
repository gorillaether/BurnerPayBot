'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { VideoPlayer } from '@/components/videos/VideoPlayer';
import { AudioPlayer } from '@/components/videos/AudioPlayer';
import { SocialLinks } from '@/components/creator/SocialLinks';
import { Button } from '@/components/ui/Button';
import { useSubscriptionStatus } from '@/hooks/useSubscriptionStatus';
import { SubscribeButton } from '@/components/SubscribeButton';
import { EventList } from '@/components/creator/EventList';
import { ShareProfileModal } from '@/components/creator/ShareProfileModal';
import { ServiceRequestForm } from '@/components/creator/ServiceRequestForm';
import { Share2 } from 'lucide-react';

// --- TYPE DEFINITIONS ---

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

type Content = {
  id: string;
  title: string;
  description: string;
  contentCid: string;
  contentType: 'video' | 'audio' | 'image' | 'digitalProduct';
  tierRequired: number;
};

type Event = {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
};

// --- REUSABLE COMPONENTS ---

function Paywall({ creatorAddress }: { creatorAddress: string }) {
  return (
    <div className="w-full aspect-video bg-slate-700/50 flex flex-col items-center justify-center text-center p-4 rounded-t-lg backdrop-blur-sm border-b border-slate-600 gap-4">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-500"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      <div className="space-y-1">
        <p className="text-white font-semibold">Subscriber-Only Content</p>
        <p className="text-slate-400 text-sm">Subscribe to this creator to unlock.</p>
      </div>
      <SubscribeButton creatorAddress={creatorAddress} />
    </div>
  );
}

function ContentCard({ item, creatorAddress }: { item: Content, creatorAddress: string }) {
  const { hasSubscription, isLoading } = useSubscriptionStatus(creatorAddress, item.tierRequired);
  const isLocked = item.tierRequired > 0 && !hasSubscription;

  const renderContent = () => {
    if (item.tierRequired > 0 && isLoading) {
      return <div className="w-full aspect-video bg-slate-700 flex items-center justify-center"><p className="text-slate-400">Checking subscription...</p></div>;
    }
    if (isLocked) {
      return <Paywall creatorAddress={creatorAddress} />;
    }
    switch (item.contentType) {
      case 'video': return <VideoPlayer videoCid={item.contentCid} />;
      case 'audio': return <AudioPlayer audioCid={item.contentCid} />;
      case 'image': return <div className="w-full aspect-video bg-black overflow-hidden flex items-center justify-center"><img src={`https://ipfs.io/ipfs/${item.contentCid}`} alt={item.title} className="w-full h-full object-cover" /></div>;
      case 'digitalProduct': return <div className="w-full aspect-video bg-slate-700 flex flex-col items-center justify-center text-center p-4"><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 mb-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg><p className="text-slate-300 font-semibold">Digital Product</p></div>;
      default: return null;
    }
  };
  
  const renderDownloadButton = () => {
    if (item.contentType !== 'digitalProduct') return null;
    if (isLocked) {
      return <Button disabled className="mt-4 text-center w-full bg-slate-600 text-slate-400 font-bold py-2 px-4 rounded">Subscribe to Download</Button>;
    }
    return <a href={`https://ipfs.io/ipfs/${item.contentCid}`} download target="_blank" rel="noopener noreferrer" className="mt-4 text-center w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition-colors">Download</a>;
  };

  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg flex flex-col">
      {renderContent()}
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="text-lg font-bold text-white">{item.title}</h3>
        <p className="text-sm text-slate-400 mt-1 line-clamp-2 flex-grow">{item.description}</p>
        {renderDownloadButton()}
      </div>
    </div>
  );
}

function ContentSection({ title, items, creatorAddress }: { title: string, items: Content[], creatorAddress: string }) {
  if (items.length === 0) return null;

  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-pink-500 border-b border-slate-700 pb-2 mb-8">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <ContentCard key={item.id} item={item} creatorAddress={creatorAddress} />
        ))}
      </div>
    </div>
  );
}


// --- MAIN PAGE COMPONENT ---

function CreatorPageContent() {
  const searchParams = useSearchParams();
  const address = searchParams.get('address');

  const [profile, setProfile] = useState<Profile | null>(null);
  const [content, setContent] = useState<Content[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  useEffect(() => {
    if (!address) {
      setError('No creator address provided.');
      setIsLoading(false);
      return;
    }

    async function fetchData() {
      try {
        const [profileRes, contentRes, eventsRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/profile/${address}`),
          fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/videos/${address}`),
          fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/events/${address}`)
        ]);

        if (!profileRes.ok) throw new Error('Creator not found.');

        const profileData = await profileRes.json();
        const contentData = contentRes.ok ? await contentRes.json() : [];
        const eventsData = eventsRes.ok ? await eventsRes.json() : [];

        setProfile(profileData);
        setContent(contentData);
        setEvents(eventsData);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [address]);

  // Sort content into categories
  const videos = content.filter(item => item.contentType === 'video');
  const audios = content.filter(item => item.contentType === 'audio');
  const images = content.filter(item => item.contentType === 'image');
  const digitalProducts = content.filter(item => item.contentType === 'digitalProduct');

  if (isLoading) return <div className="flex items-center justify-center min-h-[80vh]"><p>Loading...</p></div>;
  if (error || !profile) return <div className="flex items-center justify-center min-h-[80vh]"><h1 className="text-2xl">{error || 'Creator not found.'}</h1></div>;
  
  const allLinks = { ...profile.links, website: profile.website };
  const hasContent = videos.length > 0 || audios.length > 0 || images.length > 0 || digitalProducts.length > 0;

  return (
    <>
      <div className="container mx-auto py-10 animate-fade-in-up">
        {/* Creator Profile Header */}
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
          
          <div className="flex items-center justify-center gap-4 mt-4">
            <SocialLinks links={allLinks} />
            <button 
              onClick={() => setIsShareModalOpen(true)}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 text-slate-300 transition-colors hover:bg-pink-600 hover:text-white"
              title="Share Profile"
            >
              <Share2 size={20} />
              <span className="sr-only">Share Profile</span>
            </button>
          </div>

          <div className="flex justify-center gap-4 mt-4 text-sm text-slate-500">
            {profile.contact?.email && <span>{profile.contact.email}</span>}
            {profile.contact?.phone && <span>{profile.contact.phone}</span>}
          </div>
          <p className="text-sm font-mono text-slate-500 mt-4">{address}</p>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col items-center gap-16">
          
          {/* Event List */}
          <EventList events={events} />

          {/* Content Sections */}
          {hasContent ? (
            <>
              <ContentSection title="Videos" items={videos} creatorAddress={address!} />
              <ContentSection title="Audio & Podcasts" items={audios} creatorAddress={address!} />
              <ContentSection title="Images" items={images} creatorAddress={address!} />
              <ContentSection title="Digital Products" items={digitalProducts} creatorAddress={address!} />
            </>
          ) : (
            <p className="text-center text-slate-400">This creator hasn&apos;t uploaded any content yet.</p>
          )}

          {/* Service Request Form ✅ MOVED TO THE BOTTOM */}
          <ServiceRequestForm creatorAddress={address!} />

        </div>
      </div>

      {/* The Modal (conditionally rendered) */}
      {isShareModalOpen && address && (
        <ShareProfileModal 
          creatorAddress={address} 
          onClose={() => setIsShareModalOpen(false)} 
        />
      )}
    </>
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