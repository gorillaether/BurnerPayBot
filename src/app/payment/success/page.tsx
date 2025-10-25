'use client';

import { useEffect, Suspense } from 'react'; // ✅ ADDED Suspense import
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button'; // ✅ ADDED Button import

function SuccessPageContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (sessionId) {
      console.log("Stripe Session ID:", sessionId);
    }
  }, [sessionId]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center gap-4 animate-fade-in-up">
      <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
      <h1 className="text-4xl font-bold">Payment Successful!</h1>
      <p className="text-slate-400">
        Your subscription NFT is being minted and will appear in your wallet shortly.
      </p>
      <Link href="/creator/dashboard">
        <Button>Go to Dashboard</Button>
      </Link>
    </div>
  );
}

// Wrap in Suspense because it uses useSearchParams
export default function SuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SuccessPageContent />
        </Suspense>
    )
}