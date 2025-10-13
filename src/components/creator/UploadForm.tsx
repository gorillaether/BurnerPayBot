'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Button } from '../ui/Button';

export function UploadForm() {
  const { address } = useAccount();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [contentType, setContentType] = useState<'video' | 'audio'>('video');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !address) {
      setMessage('Please select a file and ensure your wallet is connected.');
      return;
    }

    setIsLoading(true);
    setMessage('Uploading...');

    const formData = new FormData();
    formData.append('contentFile', file);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('creatorAddress', address);
    formData.append('contentType', contentType);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed. Please try again.');
      }

      const result = await response.json();
      setMessage(`Upload successful! IPFS Hash: ${result.ipfsHash}`);
      // Clear the form
      setTitle('');
      setDescription('');
      setFile(null);
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg p-8 space-y-6 bg-slate-800/50 rounded-lg shadow-md backdrop-blur-sm border border-slate-700 mt-8">
      <h3 className="text-xl font-bold text-center text-white">Upload New Content</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title, Description, and Content Type inputs remain the same */}
        <div>
          <label htmlFor="title" className="text-sm font-medium text-slate-300">Title</label>
          <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
        </div>
        <div>
          <label htmlFor="description" className="text-sm font-medium text-slate-300">Description</label>
          <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
        </div>
        <div>
          <label htmlFor="contentType" className="text-sm font-medium text-slate-300">Content Type</label>
          <select
            id="contentType"
            value={contentType}
            onChange={(e) => setContentType(e.target.value as 'video' | 'audio')}
            className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="video">Video</option>
            <option value="audio">Audio / Podcast</option>
          </select>
        </div>

        <div>
          <label htmlFor="contentFile" className="text-sm font-medium text-slate-300">Media File</label>
          <input
            id="contentFile"
            type="file"
            onChange={handleFileChange}
            required
            // ✅ FIX: Added 'audio/mp4' to the accept attribute for .m4a files
            accept={contentType === 'video' ? 'video/mp4,video/quicktime' : 'audio/mpeg,audio/wav,audio/mp4'}
            className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-pink-600 file:text-white hover:file:bg-pink-700"
          />
        </div>
        <Button type="submit" disabled={isLoading} className="w-full bg-pink-600 hover:bg-pink-700">
          {isLoading ? 'Uploading...' : 'Upload Content'}
        </Button>
      </form>
      {message && <p className="text-center text-sm mt-4 text-slate-300">{message}</p>}
    </div>
  );
}