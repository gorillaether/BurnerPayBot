'use client';

import { useState } from 'react';
import { Button } from '../ui/Button';

interface ServiceRequestFormProps {
  creatorAddress: string;
}

export function ServiceRequestForm({ creatorAddress }: ServiceRequestFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setErrorMessage('Please fill out all fields.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creatorAddress,
          name,
          email,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send request. Please try again.');
      }

      setStatus('success');
      // Clear the form
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      setStatus('error');
      setErrorMessage((error as Error).message);
    }
  };

  if (status === 'success') {
    return (
      <div className="w-full max-w-4xl p-8 bg-slate-800/50 rounded-lg shadow-md border border-slate-700">
        <h2 className="text-3xl font-bold text-pink-500 mb-4">Request Sent!</h2>
        <p className="text-slate-300">Your message has been sent to the creator. They will get back to you at the email you provided.</p>
        <Button onClick={() => setStatus('idle')} className="mt-4">
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl p-8 bg-slate-800/50 rounded-lg shadow-md border border-slate-700">
      <h2 className="text-3xl font-bold text-pink-500 border-b border-slate-700 pb-2 mb-8">Request Services</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium text-slate-300">Your Name</label>
            <input 
              id="name" 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" 
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium text-slate-300">Your Email</label>
            <input 
              id="email" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" 
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
          <textarea 
            id="message" 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
            rows={5} 
            required 
            placeholder="Describe the service you're looking for, your budget, timeline, etc."
            className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500" 
          />
        </div>
        
        <Button type="submit" disabled={status === 'loading'} className="w-full bg-indigo-600 hover:bg-indigo-700">
          {status === 'loading' ? 'Sending...' : 'Send Request'}
        </Button>
      </form>
      {status === 'error' && <p className="text-center text-sm mt-4 text-red-500">{errorMessage}</p>}
    </div>
  );
}