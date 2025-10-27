import { createConfig, http } from 'wagmi';
import { polygon } from 'viem/chains';
import { injected, coinbaseWallet } from 'wagmi/connectors';

const metadata = {
  name: 'DID Platform',
  description: 'The platform for decentralized identity.',
  url: 'https://did.gorillaether.com',
  icons: ['https://avatars.githubusercontent.com/u/37784886'],
};

export const wagmiConfig = createConfig({
  chains: [polygon],
  connectors: [
    // Privy handles WalletConnect internally, so we only need injected wallets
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