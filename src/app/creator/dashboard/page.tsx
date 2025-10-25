'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePrivy, useWallets } from '@privy-io/react-auth'; // ✅ NEW IMPORTS
import { ProfileForm } from '@/components/creator/ProfileForm';
import { DisplayProfile } from '@/components/creator/DisplayProfile';
import { ProfileImageUploader } from '@/components/creator/ProfileImageUploader';
import { UploadForm } from '@/components/creator/UploadForm';
import { MyContentList } from '@/components/creator/MyContentList';
import { EventForm } from '@/components/creator/EventForm';
import { MonetizationSettings } from '@/components/creator/MonetizationSettings';
import { RequestList } from '@/components/creator/RequestList';
import { Button } from '@/components/ui/Button'; // For the login button

// We no longer import useAccount or ConnectWallet
// import { useAccount } from 'wagmi';
// import { ConnectWallet } from '@/components/auth/ConnectWallet';

// Define the complete, up-to-date Profile type
type Profile = {
  displayName: string;
  bio: string;
  profileImageCid?: string;
  stripeAccountId?: string;
  links: {
    twitter?: string;
    youtube?: string;
    tiktok?: string;
    instagram?: string;
  };
  website?: string;
  contact: {
    email?: string;
    phone?: string;
  };
};

export default function CreatorDashboard() {
  // ✅ GET AUTH STATE FROM PRIVY
  const { ready, authenticated, login } = usePrivy();
  const { wallets } = useWallets();
  const activeWallet = wallets[0];
  const address = activeWallet?.address as `0x${string}` | undefined;

  const [isClient, setIsClient] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);

  const fetchProfile = useCallback(async () => {
    if (!address) return;
    setIsLoadingProfile(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/profile/${address}`);
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
        setIsEditMode(false);
      } else {
        setProfile(null);
        setIsEditMode(true);
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error);
      setProfile(null);
    } finally {
      setIsLoadingProfile(false);
    }
  }, [address]);

  useEffect(() => {
    setIsClient(true);
    if (ready && authenticated && address) {
      fetchProfile();
    } else if (ready && authenticated && !address) {
      // User is logged in (e.g., via email) but hasn't connected a wallet yet
      setIsLoadingProfile(false);
    } else if (ready && !authenticated) {
      // User is not logged in
      setIsLoadingProfile(false);
    }
  }, [ready, authenticated, address, fetchProfile]);

  const handleProfileUpdate = () => {
    setIsEditMode(false);
    fetchProfile();
  };

  // Wait for Privy to be ready and client to be mounted
  if (!isClient || !ready) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <p>Loading...</p>
      </div>
    );
  }

  // --- SCENARIO 1: User is not logged in ---
  if (!authenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center gap-4 animate-fade-in-up">
        <h1 className="text-3xl font-bold">Creator Dashboard</h1>
        <p className="text-slate-400">Please log in or connect your wallet to access this page.</p>
        <Button onClick={login} className="bg-pink-600 hover:bg-pink-700">
          Login / Sign Up
        </Button>
      </div>
    );
  }

  // --- SCENARIO 2: User is logged in (e.g., email) but has NO wallet ---
  if (!activeWallet || !address) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center gap-4 animate-fade-in-up">
        <h1 className="text-3xl font-bold">Creator Dashboard</h1>
        <p className="text-slate-400">Please connect a wallet to manage your creator profile.</p>
        <Button onClick={login} className="bg-pink-600 hover:bg-pink-700">
          Connect Wallet
        </Button>
      </div>
    );
  }

  // --- SCENARIO 3: User is logged in WITH a wallet ---
  return (
    <div className="container mx-auto py-10 flex flex-col items-center animate-fade-in-up gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome, Creator!</h1>
        <p className="text-slate-400">Your connected wallet address is:</p>
        <p className="text-lg font-mono bg-slate-800 p-2 rounded-md mt-2 inline-block">{address}</p>
      </div>

      {isLoadingProfile ? (
        <div className="mt-8 text-slate-400">Loading profile...</div>
      ) : (
        <>
          {isEditMode || !profile ? (
            <ProfileForm 
              address={address} 
              existingProfile={profile} 
              onProfileUpdate={handleProfileUpdate} 
            />
          ) : (
            <>
              <DisplayProfile 
                profile={profile} 
                onEdit={() => setIsEditMode(true)} 
              />
              <ProfileImageUploader />
            </>
          )}
        </>
      )}

      {/* Content Management Section */}
      {profile && !isEditMode && (
        <>
          <MonetizationSettings creatorProfile={profile} />
          <RequestList />
          <UploadForm />
          <EventForm />
          <MyContentList />
        </>
      )}
    </div>
  );
}