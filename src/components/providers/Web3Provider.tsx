'use client';

import { ReactNode } from 'react';
import { WagmiProvider } from 'wagmi';
import { wagmiConfig } from '@/lib/wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PrivyProvider } from '@privy-io/react-auth';

const queryClient = new QueryClient();

const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
if (!privyAppId) {
  throw new Error('NEXT_PUBLIC_PRIVY_APP_ID is not set in .env.local');
}

export function Web3Provider({ children }: { children: ReactNode }) {
  return (
    <PrivyProvider
      appId={privyAppId!}
      config={{
        loginMethods: ['email', 'wallet'],
        appearance: {
          theme: 'dark',
          accentColor: '#EC4899',
          logo: '/icon.png',
        },
        // Configure embedded wallets for email users
        embeddedWallets: {
          // ✅ FIX: Added the 'ethereum' nested object
          ethereum: {
            createOnLogin: 'users-without-wallets',
          }
        },
      }}
    >
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </WagmiProvider>
    </PrivyProvider>
  );
}