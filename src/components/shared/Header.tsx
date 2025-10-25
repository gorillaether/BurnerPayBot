'use client';

import { useState, useEffect } from 'react'; // Added for hydration fix
import Link from 'next/link';
import { usePrivy, useWallets } from '@privy-io/react-auth'; // ✅ IMPORTED PRIVY HOOKS
import { Button } from '../ui/Button';
import AnimatedDID from '../ui/AnimatedDID';

// We no longer import useAuth, useAccount, or ConnectWallet
// import { useAuth } from '@/hooks/useAuth';
// import { useAccount } from 'wagmi';
// import { ConnectWallet } from '../auth/ConnectWallet';

const Header = () => {
  // ✅ GET AUTH STATE FROM PRIVY
  const { ready, authenticated, login, logout } = usePrivy();
  
  // Get wallet info from Privy's wallet hook
  const { wallets } = useWallets();
  const connectedWallet = wallets[0]; // Gets the primary connected wallet (embedded or external)
  
  // This state prevents React hydration errors
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  const renderAuthLinks = () => {
    // Wait until the client has loaded and Privy is ready
    if (!isClient || !ready) {
      return null;
    }

    // --- SCENARIO 1: User is LOGGED IN ---
    if (authenticated) {
      return (
        <div className="flex items-center gap-4">
          <Link href="/creator/dashboard">
            <Button className="bg-pink-600 hover:bg-pink-700">
              My Dashboard
            </Button>
          </Link>
          
          {/* Only show "View Public Page" if they have a wallet address to link to */}
          {connectedWallet && (
            <Link href={`/creator?address=${connectedWallet.address}`}>
              <Button variant="outline">
                View Public Page
              </Button>
            </Link>
          )}

          <Button onClick={logout} variant="ghost">
            Logout
          </Button>
        </div>
      );
    }

    // --- SCENARIO 2: User is LOGGED OUT ---
    return (
      <div className="flex items-center gap-2 md:gap-4">
        {/* This one button handles ALL login types */}
        <Button onClick={login} className="bg-pink-600 hover:bg-pink-700">
          Login / Sign Up
        </Button>
      </div>
    );
  };

  return (
    <header className="w-full border-b border-slate-700/40 bg-slate-900/80 backdrop-blur sticky top-0 z-40">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <AnimatedDID size="sm" showParticles={false} />
          <span className="text-2xl font-bold text-white">DID</span>
        </Link>
        <nav>
          {renderAuthLinks()}
        </nav>
      </div>
    </header>
  );
};

export default Header;