'use client';

import { useState } from 'react';
import { usePrivy, useWallets } from '@privy-io/react-auth'; // ✅ NEW IMPORTS
import { Button } from './ui/Button';

// We removed useAccount, as Privy now handles this
// import { useAccount } from 'wagmi';

export function SubscribeButton({ creatorAddress }: { creatorAddress: string }) {
  const { ready, authenticated, login } = usePrivy(); // Get auth state
  const { wallets } = useWallets(); // Get wallet state
  const [isLoading, setIsLoading] = useState(false);

  // Find the user's active wallet. This could be their embedded (email) wallet
  // or their connected MetaMask.
  const activeWallet = wallets[0];
  const viewerWalletAddress = activeWallet?.address;

  const handleSubscribe = async () => {
    // 1. Check if user is logged in AND has a wallet.
    // If not, open the Privy modal to prompt them to log in or connect.
    if (!ready || !authenticated || !activeWallet) {
      login(); // This will open the Privy modal
      return;
    }

    setIsLoading(true);

    try {
      // 2. Call your backend to create a checkout session
      // This logic remains the same.
      const response = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/checkout/create-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          subscriberAddress: viewerWalletAddress, 
          creatorAddress 
        }),
      });

      const session = await response.json();
      if (!response.ok || !session.url) {
        throw new Error(session.error || 'Failed to create payment session.');
      }

      // 3. Redirect to Stripe's checkout page
      // This logic also remains the same.
      window.location.href = session.url;

    } catch (error) {
      alert((error as Error).message);
      setIsLoading(false);
    }
  };

  return (
    <Button onClick={handleSubscribe} disabled={isLoading || !ready} className="bg-pink-600 hover:bg-pink-700">
      {isLoading ? 'Redirecting...' : 'Subscribe for $1.00'}
    </Button>
  );
}