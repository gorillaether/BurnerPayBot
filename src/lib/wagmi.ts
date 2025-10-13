'use client';

import { createWeb3Modal, defaultWagmiConfig } from '@web3modal/wagmi/react';
import { polygonAmoy } from 'viem/chains';

// Get your WalletConnect Project ID from https://cloud.walletconnect.com
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!;
if (!projectId) {
  throw new Error('NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set in .env.local');
}

const metadata = {
  name: 'DID Platform',
  description: 'The platform for decentralized identity.',
  url: 'https://did.gorillaether.com', // ✅ FIX: Use the frontend URL
  icons: ['https://avatars.githubusercontent.com/u/37784886'],
};

const chains = [polygonAmoy] as const;
export const wagmiConfig = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
});

createWeb3Modal({
  wagmiConfig,
  projectId,
});