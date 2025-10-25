'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Button } from '../ui/Button';

export function EventForm() {
  const { address } = useAccount();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address || !title || !date) {
      setMessage('Please fill in a title and date.');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      // Convert local datetime to ISO string for the backend
      const isoDate = new Date(date).toISOString();

      const response = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creatorAddress: address,
          title,
          date: isoDate,
          location,
          description,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create event.');
      }

      setMessage('Event added successfully!');
      // Clear the form
      setTitle('');
      setDate('');
      setLocation('');
      setDescription('');
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg p-8 space-y-6 bg-slate-800/50 rounded-lg shadow-md backdrop-blur-sm border border-slate-700 mt-8">
      <h3 className="text-xl font-bold text-center text-white">Add Upcoming Event</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="eventTitle" className="text-sm font-medium text-slate-300">Event Title</label>
          <input id="eventTitle" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="eventDate" className="text-sm font-medium text-slate-300">Date & Time</label>
            <input id="eventDate" type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} required className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
          </div>
          <div>
            <label htmlFor="eventLocation" className="text-sm font-medium text-slate-300">Location</label>
            <input id="eventLocation" type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g., 'Online' or 'New York, NY'" className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
          </div>
        </div>

        <div>
          <label htmlFor="eventDescription" className="text-sm font-medium text-slate-300">Description (Optional)</label>
          <textarea id="eventDescription" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" />
        </div>
        
        <Button type="submit" disabled={isLoading} className="w-full bg-indigo-600 hover:bg-indigo-700">
          {isLoading ? 'Adding Event...' : 'Add Event'}
        </Button>
      </form>
      {message && <p className="text-center text-sm mt-4 text-slate-300">{message}</p>}
    </div>
  );
}