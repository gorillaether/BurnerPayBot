'use client';

import { useAccount, useReadContract } from 'wagmi';
import { abi } from '@/contracts/SubscriptionNFT.json'; // Import the ABI

const contractAddress = process.env.NEXT_PUBLIC_SUBSCRIPTION_NFT_CONTRACT_ADDRESS as `0x${string}`;

/**
 * A custom hook to check if a connected wallet has a valid subscription NFT.
 * @param creatorAddress The address of the creator to check the subscription for.
 * @param tier The tier required for access.
 * @returns An object with the subscription status and loading state.
 */
export function useSubscriptionStatus(creatorAddress: string, tier: number) {
  const { address: viewerAddress, isConnected } = useAccount();

  const { data: hasSubscription, isLoading } = useReadContract({
    address: contractAddress,
    abi,
    functionName: 'hasValidSubscription',
    args: [viewerAddress, creatorAddress, tier],
    // Only run this query if the viewer is connected and all arguments are ready
    query: {
      enabled: isConnected && !!viewerAddress && !!creatorAddress && tier > 0,
    },
  });

  return { hasSubscription: hasSubscription as boolean, isLoading };
}