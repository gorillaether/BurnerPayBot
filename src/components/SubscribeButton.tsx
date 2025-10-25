'use client';

import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
// import { useAuth } from '@/hooks/useAuth'; // ✅ REMOVED this line
import { useAccount } from 'wagmi';
import { Button } from './ui/Button';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export function SubscribeButton({ creatorAddress }: { creatorAddress: string }) {
  // const { user: viewerUser } = useAuth(); // ✅ REMOVED this line
  const { address: viewerWalletAddress, isConnected } = useAccount();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async () => {
    // ✅ SIMPLIFIED: We only check for a connected wallet, as it's required for the NFT
    if (!isConnected || !viewerWalletAddress) {
      alert("Please connect your wallet to subscribe. This is where your subscription NFT will be sent.");
      return;
    }

    const subscriberAddress = viewerWalletAddress;
    
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/checkout/create-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscriberAddress, creatorAddress }),
      });

      const session = await response.json();
      if (!response.ok) {
        throw new Error(session.error || 'Failed to create payment session.');
      }

      const stripe = await stripePromise;
      if (stripe) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (stripe as any).redirectToCheckout({ sessionId: session.id });
        
        if (error) {
          console.error("Stripe redirect error:", error);
          alert(error.message);
        }
      }
    } catch (error) {
      alert((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button onClick={handleSubscribe} disabled={isLoading} className="bg-pink-600 hover:bg-pink-700">
      {isLoading ? 'Redirecting...' : 'Subscribe for $1.00'}
    </Button>
  );
}