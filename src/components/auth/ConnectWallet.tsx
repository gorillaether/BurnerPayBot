'use client';

import { usePrivy } from '@privy-io/react-auth';
import { Button } from '../ui/Button';

export function ConnectWallet() {
  const { login, logout, authenticated, user } = usePrivy();

  if (authenticated && user) {
    // Get the wallet address (embedded or linked)
    const address = user.wallet?.address || user.linkedAccounts?.find(a => a.type === 'wallet')?.address;
    
    return (
      <div className="flex items-center gap-4">
        {address && (
          <span className="text-sm font-mono bg-slate-700 px-3 py-1 rounded-md">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
        )}
        <Button variant="outline" onClick={logout}>
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <Button onClick={login} className="bg-indigo-600 hover:bg-indigo-700">
      Connect Wallet
    </Button>
  );
}
