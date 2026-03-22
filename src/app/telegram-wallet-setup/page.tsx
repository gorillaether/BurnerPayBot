'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';

function TelegramWalletSetupContent() {
  const { login, user, authenticated, ready } = usePrivy();
  const searchParams = useSearchParams();
  const telegramUserId = searchParams.get('userId');
  const [status, setStatus] = useState<'idle' | 'creating' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (authenticated && user?.wallet && telegramUserId) {
      saveWalletToBackend();
    }
  }, [authenticated, user, telegramUserId]);

  const saveWalletToBackend = async () => {
    setStatus('creating');
    console.log('🔍 Full user object:', user);
    console.log('🔍 User wallet:', user?.wallet);
    console.log('🔍 Wallet address:', user?.wallet?.address);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/telegram-wallet`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          telegramUserId: telegramUserId,
          walletAddress: user?.wallet?.address,
          privyUserId: user?.id,
        }),
      });

      const data = await response.json();
      console.log('📥 Backend response:', data);

      if (!response.ok) throw new Error('Failed to save wallet');

      setStatus('success');
      
      setTimeout(() => {
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        
        if (isMobile) {
          const telegramUrl = 'tg://resolve?domain=burnerpay_bot&start=wallet_created';
          window.location.href = telegramUrl;
          
          setTimeout(() => {
            if (document.hasFocus()) {
              window.location.replace(telegramUrl);
            }
          }, 1000);
        } else {
          window.location.href = 'https://t.me/burnerpay_bot';
        }
      }, 1000);
    } catch (error) {
      console.error('❌ Error saving wallet:', error);
      setStatus('error');
    }
  };

  const handleReturnToTelegram = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const url = isMobile 
      ? 'tg://resolve?domain=burnerpay_bot&start=wallet_created' 
      : 'https://t.me/burnerpay_bot';
    window.location.href = url;
  };

  if (!ready) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-900 to-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-900 to-black flex items-center justify-center">
        <div className="text-center text-white max-w-md px-6">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold mb-4">Wallet Created!</h1>
          <p className="text-gray-300 mb-6">
            Your secure wallet has been created.
          </p>
          <button
            onClick={handleReturnToTelegram}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 mb-4"
          >
            Return to Telegram
          </button>
          <p className="text-sm text-gray-400">Redirecting automatically...</p>
          <div className="animate-pulse text-2xl mt-4">🔥 BurnerPay</div>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-900 to-black flex items-center justify-center">
        <div className="text-center text-white max-w-md px-6">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-3xl font-bold mb-4">Error</h1>
          <p className="text-gray-300 mb-6">
            Failed to create wallet. Please try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (status === 'creating') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-900 to-black flex items-center justify-center">
        <div className="text-center text-white max-w-md px-6">
          <div className="text-6xl mb-4 animate-spin">⏳</div>
          <h1 className="text-3xl font-bold mb-4">Creating Your Wallet...</h1>
          <p className="text-gray-300">This will only take a moment</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-black flex items-center justify-center">
      <div className="text-center text-white max-w-md px-6">
        <div className="text-6xl mb-6">🔥</div>
        <h1 className="text-4xl font-bold mb-4">Create Your BurnerPay Wallet</h1>
        <p className="text-gray-300 mb-8">
          Sign in with Google or Email to create a secure, non-custodial wallet.
        </p>
        <button
          onClick={login}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105"
        >
          🚀 Create Wallet with Privy
        </button>
        <div className="mt-8 text-sm text-gray-400 space-y-2">
          <p>✅ Non-custodial (you control your keys)</p>
          <p>✅ Export keys anytime at home.privy.io</p>
          <p>✅ Secured by Privy authentication</p>
        </div>
      </div>
    </div>
  );
}

export default function TelegramWalletSetup() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-purple-900 to-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    }>
      <TelegramWalletSetupContent />
    </Suspense>
  );
}