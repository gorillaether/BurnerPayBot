import { createConfig, http } from 'wagmi';
import { polygon } from 'viem/chains';
import { walletConnect, injected, coinbaseWallet } from 'wagmi/connectors';

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!;

if (!projectId) {
  throw new Error('NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set in .env.local');
}

const metadata = {
  name: 'DID Platform',
  description: 'The platform for decentralized identity.',
  url: 'https://did.gorillaether.com',
  icons: ['https://avatars.githubusercontent.com/u/37784886'],
};

export const wagmiConfig = createConfig({
  chains: [polygon],
  connectors: [
    walletConnect({ 
      projectId,
      metadata,
      showQrModal: true, // Enable QR modal for mobile wallets
    }),
    injected({ shimDisconnect: true }),
    coinbaseWallet({
      appName: metadata.name,
      appLogoUrl: metadata.icons[0],
    }),
  ],
  transports: {
    [polygon.id]: http(),
  },
});