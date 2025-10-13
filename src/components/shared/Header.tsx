'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/Button';
import { useAuth } from '@/hooks/useAuth'; // For email/viewer users
import { useAccount, useDisconnect } from 'wagmi'; // For Web3/creator users
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import AnimatedDID from '../ui/AnimatedDID';

const Header = () => {
  const router = useRouter();

  // Get state for both types of users
  const { user: viewerUser, loading: viewerLoading } = useAuth();
  const { address: creatorAddress, isConnected: isCreatorConnected } = useAccount();
  const { disconnect: disconnectCreatorWallet } = useDisconnect();

  const handleViewerLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const handleCreatorLogout = () => {
    disconnectCreatorWallet();
    router.push('/');
  };

  const renderNavLinks = () => {
    // Show a loading state if either auth system is checking
    if (viewerLoading) {
      return <div className="h-8 w-20 animate-pulse bg-slate-700 rounded-md" />;
    }

    // --- Creator is Logged In ---
    if (isCreatorConnected && creatorAddress) {
      return (
        <>
          <Link href={`/creator?address=${creatorAddress}`}>
            <Button variant="ghost">My Public Page</Button>
          </Link>
          <Link href="/creator/dashboard">
            <Button>My Dashboard</Button>
          </Link>
          <Button onClick={handleCreatorLogout} className="bg-pink-600 hover:bg-pink-700">
            Disconnect
          </Button>
        </>
      );
    }

    // --- Viewer is Logged In ---
    if (viewerUser) {
      return (
        <>
          <span className="text-sm text-slate-400 hidden md:inline">Welcome, {viewerUser.email}</span>
          <Button onClick={handleViewerLogout} className="bg-pink-600 hover:bg-pink-700">
            Logout
          </Button>
        </>
      );
    }

    // --- No One is Logged In ---
    return (
      <>
        <Link href="/login">
          <Button variant="ghost">Login</Button>
        </Link>
        <Link href="/signup">
          <Button className="bg-pink-600 hover:bg-pink-700">
            Sign Up
          </Button>
        </Link>
      </>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-700/40 bg-slate-900/80 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/">
          <AnimatedDID size="sm" showParticles={false} />
        </Link>
        <nav className="flex items-center gap-4">
          {renderNavLinks()}
        </nav>
      </div>
    </header>
  );
};

export default Header;