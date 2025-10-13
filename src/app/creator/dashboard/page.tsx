'use client';

import { useState, useEffect, useCallback } from 'react'; // Import useCallback
import { ConnectWallet } from '@/components/auth/ConnectWallet';
import { ProfileForm } from '@/components/creator/ProfileForm';
import { DisplayProfile } from '@/components/creator/DisplayProfile';
import { ProfileImageUploader } from '@/components/creator/ProfileImageUploader';
import { UploadForm } from '@/components/creator/UploadForm';
import { useAccount } from 'wagmi';

// Define the complete, up-to-date Profile type
type Profile = {
  displayName: string;
  bio: string;
  profileImageCid?: string;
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
  const { isConnected, address } = useAccount();
  const [isClient, setIsClient] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);

  // ✅ FIX: Wrap fetchProfile in useCallback
  const fetchProfile = useCallback(async () => {
    if (!address) return;
    setIsLoadingProfile(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/profile/${address}`);
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
        setIsEditMode(false); // Default to display mode if profile exists
      } else {
        setProfile(null);
        setIsEditMode(true); // Default to edit mode if no profile exists
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error);
      setProfile(null);
    } finally {
      setIsLoadingProfile(false);
    }
  }, [address]); // useCallback depends on address

  useEffect(() => {
    setIsClient(true);
    if (isConnected && address) {
      fetchProfile();
    }
  }, [isConnected, address, fetchProfile]); // ✅ FIX: Added fetchProfile to dependency array

  const handleProfileUpdate = () => {
    setIsEditMode(false);
    fetchProfile(); // Refetch profile to show the latest saved data
  };

  if (!isClient) {
    return null;
  }

  if (!isConnected || !address) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center gap-4 animate-fade-in-up">
        <h1 className="text-3xl font-bold">Creator Dashboard</h1>
        <p className="text-slate-400">Please connect your wallet to access this page.</p>
        <ConnectWallet />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 flex flex-col items-center animate-fade-in-up gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome, Creator!</h1>
        <p className="text-slate-400">Your connected wallet address is:</p>
        <p className="text-lg font-mono bg-slate-800 p-2 rounded-md mt-2 inline-block">{address}</p>
      </div>

      {isLoadingProfile ? (
        <div className="mt-8 text-slate-400">Loading profile...</div>
      ) : isEditMode || !profile ? (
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
          <UploadForm />
        </>
      )}
    </div>
  );
}