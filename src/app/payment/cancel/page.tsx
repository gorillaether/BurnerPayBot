import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function CancelPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center gap-4 animate-fade-in-up">
       <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" x2="12" y1="8" y2="12"/>
        <line x1="12" x2="12.01" y1="16" y2="16"/>
      </svg>
      <h1 className="text-4xl font-bold">Payment Canceled</h1>
      <p className="text-slate-400">
        Your payment process was canceled. You can try subscribing again anytime.
      </p>
      <Link href="/">
        <Button variant="outline">Back to Homepage</Button>
      </Link>
    </div>
  );
}