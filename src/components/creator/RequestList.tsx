'use client';

import { useState, useEffect, useCallback } from 'react'; // ✅ ADDED useCallback
import { usePrivy, useWallets } from '@privy-io/react-auth'; // ✅ Use Privy hooks
import { Mail, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';

// Define the type for a single request
type ServiceRequest = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: {
    _seconds: number;
    _nanoseconds: number;
  };
};

// Helper function to format the date
function formatRequestDate(seconds: number) {
  const date = new Date(seconds * 1000);
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function RequestList() {
  // ✅ Get auth state from Privy
  const { ready, authenticated } = usePrivy();
  const { wallets } = useWallets();
  const activeWallet = wallets[0];
  const address = activeWallet?.address;

  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ✅ WRAPPED fetchRequests in useCallback
  // This makes it a stable dependency for useEffect
  const fetchRequests = useCallback(async () => {
    if (!address) {
      setIsLoading(false);
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/requests/${address}`);
      if (!res.ok) {
        throw new Error('Failed to fetch service requests.');
      }
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }, [address]); // 'address' is the dependency

  useEffect(() => {
    // Only run if Privy is ready and the user is logged in with a wallet
    if (ready && authenticated && address) {
      fetchRequests();
    } else if (ready) {
      // If user is logged in with email-only, or logged out, don't fetch
      setIsLoading(false);
    }
  }, [ready, authenticated, address, fetchRequests]); // ✅ 'fetchRequests' is now a stable dependency

  return (
    <div className="w-full max-w-4xl p-8 space-y-6 bg-slate-800/50 rounded-lg shadow-md backdrop-blur-sm border border-slate-700 mt-8">
      <div className="flex justify-between items-center border-b border-slate-700 pb-2 mb-4">
        <h3 className="text-2xl font-bold text-white">Service Requests</h3>
        <Button onClick={fetchRequests} variant="ghost" size="sm" disabled={isLoading}>
          <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
          <span className="ml-2">Refresh</span>
        </Button>
      </div>

      {isLoading && <p className="text-slate-400">Loading requests...</p>}
      {error && <p className="text-red-500">{error}</p>}
      
      {!isLoading && !error && requests.length === 0 && (
        <p className="text-slate-400">You have no new service requests.</p>
      )}

      <div className="space-y-4">
        {requests.map((req) => (
          <div key={req.id} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
            <div className="flex justify-between items-center mb-2">
              <span className="text-lg font-semibold text-white">{req.name}</span>
              <span className="text-xs text-slate-400">
                {formatRequestDate(req.createdAt._seconds)}
              </span>
            </div>
            <a 
              href={`mailto:${req.email}`} 
              className="text-sm text-pink-400 hover:text-pink-300 flex items-center gap-1"
            >
              <Mail size={14} />
              {req.email}
            </a>
            <p className="text-slate-300 mt-3 p-3 bg-slate-800 rounded-md">
              {req.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}