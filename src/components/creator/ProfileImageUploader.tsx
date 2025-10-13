'use client';

import { useState, ChangeEvent } from 'react';
import { useAccount } from 'wagmi';
import { Button } from '../ui/Button';

export function ProfileImageUploader() {
  const { address } = useAccount();
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file || !address) {
      setMessage('Please select an image file.');
      return;
    }

    setIsLoading(true);
    setMessage('Uploading image...');

    const formData = new FormData();
    formData.append('profileImage', file);
    formData.append('address', address);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/profile/image`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Image upload failed.');
      }

      const result = await response.json();
      setMessage(`Success! Image updated. IPFS Hash: ${result.ipfsHash}`);
      setFile(null); // Clear the file input
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg p-8 space-y-4 bg-slate-800/50 rounded-lg shadow-md backdrop-blur-sm border border-slate-700 mt-8">
      <h3 className="text-xl font-bold text-center text-white">Upload Profile Image</h3>
      <div>
        <label htmlFor="profileImage" className="text-sm font-medium text-slate-300">PNG or JPG File</label>
        <input
          id="profileImage" type="file"
          onChange={handleFileChange} required
          accept="image/png, image/jpeg"
          className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-pink-600 file:text-white hover:file:bg-pink-700"
        />
      </div>
      <Button onClick={handleSubmit} disabled={isLoading || !file} className="w-full bg-indigo-600 hover:bg-indigo-700">
        {isLoading ? 'Uploading...' : 'Upload Image'}
      </Button>
      {message && <p className="text-center text-sm mt-4 text-slate-300">{message}</p>}
    </div>
  );
}