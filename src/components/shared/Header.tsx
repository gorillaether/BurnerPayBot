'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { Button } from '../ui/Button';
import AnimatedDID from '../ui/AnimatedDID';

const Header = () => {
  const { ready, authenticated, login, logout } = usePrivy();
  const { wallets } = useWallets();
  const connectedWallet = wallets[0];
  
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  const renderAuthLinks = () => {
    if (!isClient || !ready) {
      return null;
    }

    // --- SCENARIO 1: User is LOGGED IN ---
    if (authenticated) {
      return (
        <div className="flex items-center gap-4">
          {/* Only show dashboard link if they have a wallet */}
          {connectedWallet && (
            <>
              <Link href="/creator/dashboard">
                <Button className="bg-pink-600 hover:bg-pink-700">
                  My Dashboard
                </Button>
              </Link>
              
              <Link href={`/creator?address=${connectedWallet.address}`}>
                <Button variant="outline">
                  View Public Page
                </Button>
              </Link>
            </>
          )}

          {/* If no wallet, prompt to connect one */}
          {!connectedWallet && (
            <Button onClick={login} variant="outline">
              Connect Wallet
            </Button>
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
