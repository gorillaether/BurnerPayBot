'use client';

import { Button } from "../ui/Button";

// Define the complete Profile type
type Profile = {
  displayName: string;
  bio: string;
  profileImageCid?: string; // <-- ADDED
};

interface DisplayProfileProps {
  profile: Profile;
  onEdit: () => void;
}

export function DisplayProfile({ profile, onEdit }: DisplayProfileProps) {
  return (
    <div className="w-full max-w-lg p-8 space-y-4 bg-slate-800/50 rounded-lg shadow-md backdrop-blur-sm border border-slate-700 mt-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-white">Your Creator Profile</h3>
        <Button variant="ghost" onClick={onEdit}>Edit Profile</Button>
      </div>

      {/* Profile Image Display */}
      <div className="flex justify-center">
        <div className="w-24 h-24 bg-pink-600 rounded-full flex items-center justify-center overflow-hidden">
          {profile.profileImageCid ? (
            <img 
              src={`https://ipfs.io/ipfs/${profile.profileImageCid}`} 
              alt={profile.displayName} 
              className="w-full h-full object-cover" 
            />
          ) : (
            <span className="text-4xl font-bold text-white">{profile.displayName.charAt(0)}</span>
          )}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-slate-400">Display Name</p>
        <p className="text-lg text-white p-2 bg-slate-700/50 rounded-md mt-1">{profile.displayName}</p>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-400">Bio</p>
        <p className="text-lg text-white p-2 bg-slate-700/50 rounded-md mt-1">{profile.bio || 'Not set'}</p>
      </div>
    </div>
  );
}