'use client';

import { useState } from 'react';
import { useWallets } from '@privy-io/react-auth';
import { Button } from '../ui/Button';

// This prop will be passed from the main dashboard page
interface MonetizationSettingsProps {
  creatorProfile: {
    email?: string;
    stripeAccountId?: string;
  };
}

export function MonetizationSettings({ creatorProfile }: MonetizationSettingsProps) {
  const { wallets } = useWallets();
  const address = wallets[0]?.address;
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConnectStripe = async () => {
    if (!address) {
      setError('Please connect a wallet first');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/stripe-connect/create-account`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creatorAddress: address,
          email: creatorProfile.email || '', // Pass the creator's email if we have it
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create Stripe account.');
      }

      // 3. Redirect to the Stripe onboarding URL
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setError((err as Error).message);
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg p-8 space-y-6 bg-slate-800/50 rounded-lg shadow-md backdrop-blur-sm border border-slate-700 mt-8">
      <h3 className="text-xl font-bold text-center text-white">Monetization</h3>
      
      {creatorProfile.stripeAccountId ? (
        <div className="text-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500 mx-auto mb-2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <p className="font-semibold text-white">Stripe Account Connected!</p>
          <p className="text-sm text-slate-400">Your account is ready to receive payments.</p>
          <p className="text-xs text-slate-500 font-mono mt-2">ID: {creatorProfile.stripeAccountId}</p>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-slate-300 mb-4">
            Connect your bank account via Stripe to securely receive payments from your subscribers.
          </p>
          <Button onClick={handleConnectStripe} disabled={isLoading || !address} className="w-full bg-blue-600 hover:bg-blue-700">
            {isLoading ? 'Connecting...' : 'Connect Stripe to Get Paid'}
          </Button>
          {error && <p className="text-center text-sm mt-4 text-red-500">{error}</p>}
        </div>
      )}
    </div>
  );
}
