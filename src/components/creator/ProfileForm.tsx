'use client';

import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';

// Define the types for the profile data
type Links = {
  twitter?: string;
  youtube?: string;
  tiktok?: string;
  instagram?: string;
};

type Contact = {
  email?: string;
  phone?: string;
};

type Profile = {
  displayName: string;
  bio: string;
  links: Links;
  website?: string;
  contact: Contact;
};

interface ProfileFormProps {
  address: string;
  existingProfile?: Profile | null;
  onProfileUpdate: () => void;
}

export function ProfileForm({ address, existingProfile, onProfileUpdate }: ProfileFormProps) {
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [twitter, setTwitter] = useState('');
  const [youtube, setYoutube] = useState('');
  const [tiktok, setTiktok] = useState('');
  const [instagram, setInstagram] = useState('');
  const [website, setWebsite] = useState(''); // <-- ADDED
  const [contactEmail, setContactEmail] = useState(''); // <-- ADDED
  const [contactPhone, setContactPhone] = useState(''); // <-- ADDED
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Pre-fill the form if existing data is provided
  useEffect(() => {
    if (existingProfile) {
      setDisplayName(existingProfile.displayName || '');
      setBio(existingProfile.bio || '');
      setTwitter(existingProfile.links?.twitter || '');
      setYoutube(existingProfile.links?.youtube || '');
      setTiktok(existingProfile.links?.tiktok || '');
      setInstagram(existingProfile.links?.instagram || '');
      setWebsite(existingProfile.website || ''); // <-- ADDED
      setContactEmail(existingProfile.contact?.email || ''); // <-- ADDED
      setContactPhone(existingProfile.contact?.phone || ''); // <-- ADDED
    }
  }, [existingProfile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          address,
          displayName,
          bio,
          links: { twitter, youtube, tiktok, instagram },
          website, // <-- ADDED
          contact: { email: contactEmail, phone: contactPhone }, // <-- ADDED
        }),
      });

      if (!response.ok) throw new Error('Failed to update profile');
      setMessage('Profile updated successfully!');
      onProfileUpdate();
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg p-8 space-y-6 bg-slate-800/50 rounded-lg shadow-md backdrop-blur-sm border border-slate-700 mt-8">
      <h3 className="text-xl font-bold text-center text-white">Your Creator Profile</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Basic Info */}
        <div>
          <label htmlFor="displayName" className="text-sm font-medium text-slate-300">Display Name</label>
          <input id="displayName" type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
        </div>
        <div>
          <label htmlFor="bio" className="text-sm font-medium text-slate-300">Bio</label>
          <textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
        </div>
        
        {/* Website URL */}
        <div>
          <label htmlFor="website" className="text-sm font-medium text-slate-300">Website URL</label>
          <input id="website" type="url" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://yourwebsite.com" className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="twitter" className="text-sm font-medium text-slate-300">Twitter URL</label>
            <input id="twitter" type="url" value={twitter} onChange={(e) => setTwitter(e.target.value)} placeholder="https://x.com/yourhandle" className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
          </div>
          <div>
            <label htmlFor="youtube" className="text-sm font-medium text-slate-300">YouTube URL</label>
            <input id="youtube" type="url" value={youtube} onChange={(e) => setYoutube(e.target.value)} placeholder="https://youtube.com/c/yourchannel" className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
          </div>
          <div>
            <label htmlFor="tiktok" className="text-sm font-medium text-slate-300">TikTok URL</label>
            <input id="tiktok" type="url" value={tiktok} onChange={(e) => setTiktok(e.target.value)} placeholder="https://tiktok.com/@yourhandle" className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
          </div>
          <div>
            <label htmlFor="instagram" className="text-sm font-medium text-slate-300">Instagram URL</label>
            <input id="instagram" type="url" value={instagram} onChange={(e) => setInstagram(e.target.value)} placeholder="https://instagram.com/yourhandle" className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label htmlFor="contactEmail" className="text-sm font-medium text-slate-300">Public Email</label>
                <input id="contactEmail" type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="contact@yourbrand.com" className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
            </div>
            <div>
                <label htmlFor="contactPhone" className="text-sm font-medium text-slate-300">Public Phone</label>
                <input id="contactPhone" type="tel" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} placeholder="(555) 123-4567" className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
            </div>
        </div>
        
        <Button type="submit" disabled={isLoading} className="w-full bg-pink-600 hover:bg-pink-700">
          {isLoading ? 'Saving...' : 'Save Profile'}
        </Button>
      </form>
      {message && <p className="text-center text-sm mt-4 text-slate-300">{message}</p>}
    </div>
  );
}