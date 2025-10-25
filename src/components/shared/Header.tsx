'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useAccount } from 'wagmi';
import { ConnectWallet } from '../auth/ConnectWallet';
import { Button } from '../ui/Button';
import AnimatedDID from '../ui/AnimatedDID';

const Header = () => {
  const { user, loading, logout } = useAuth(); // Email/Pass user
  const { isConnected, address } = useAccount(); // Wallet user (Creator)

  const renderAuthLinks = () => {
    // --- SCENARIO 1: Creator is logged in (Wallet is connected) ---
    if (isConnected && address) {
      return (
        <div className="flex items-center gap-4">
          <Link href="/creator/dashboard">
            <Button className="bg-pink-600 hover:bg-pink-700">
              My Dashboard
            </Button>
          </Link>
          {/* ✅ ADDED "VIEW PUBLIC PAGE" LINK */}
          <Link href={`/creator?address=${address}`}>
            <Button variant="outline">
              View Public Page
            </Button>
          </Link>
          <ConnectWallet />
        </div>
      );
    }

    // --- SCENARIO 2: Viewer is logged in (Email/Pass) ---
    if (user) {
      return (
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-300 hidden md:block">{user.email}</span>
          <Button onClick={logout} variant="outline">
            Logout
          </Button>
        </div>
      );
    }

    // --- SCENARIO 3: No one is logged in ---
    if (!loading) {
      return (
        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/login">
            <Button variant="ghost">Viewer Login</Button>
          </Link>
          <Link href="/signup">
            <Button variant="outline" className="hidden md:block">
              Viewer Sign Up
            </Button>
          </Link>
          <Link href="/creator/dashboard">
            <Button className="bg-pink-600 hover:bg-pink-700">
              Creator Login
            </Button>
          </Link>
        </div>
      );
    }
    
    return null; // Show nothing while loading auth status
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