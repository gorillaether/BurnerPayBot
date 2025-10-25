// src/components/landing/AnalogySection.tsx

import { Building, Truck, Key, Archive, BookUser } from 'lucide-react';

export function AnalogySection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-900 border-t border-slate-700">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl graffiti-text">
            Stop Renting. Start Owning.
          </h2>
          {/* ✅ FIX: Replaced ' with &apos; */}
          <p className="max-w-[900px] text-slate-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            You&apos;ve built a following on other platforms, but do you really own it? 
            Here&apos;s the difference between them and DID, explained with a simple analogy.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 lg:grid-cols-2 lg:gap-12">
          
          {/* Column 1: The Rented Stall (Web2) */}
          <div className="flex flex-col justify-center space-y-4 p-6 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="flex items-center gap-4">
              <div className="bg-slate-700 p-3 rounded-full">
                <Building className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">The Old Way: The Rented Stall</h3>
            </div>
            <p className="text-slate-400">
              Using platforms like YouTube, Discord, or Patreon is like renting a stall in a giant, privately-owned market.
            </p>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-3">
                <Key className="h-5 w-5 text-red-400 flex-shrink-0 mt-1" />
                <span><strong>Your Identity:</strong> The market owner gives you a name badge (username/password). If you get kicked out, they take it back.</span>
              </li>
              <li className="flex items-start gap-3">
                <Archive className="h-5 w-5 text-red-400 flex-shrink-0 mt-1" />
                <span><strong>Your Content:</strong> You must put all your products (videos, files) on *their* shelves. They can remove your products at any time.</span>
              </li>
              <li className="flex items-start gap-3">
                <BookUser className="h-5 w-5 text-red-400 flex-shrink-0 mt-1" />
                <span><strong>Your Audience:</strong> The market owner keeps the *only* list of your customers. You can&apos;t take that list with you.</span>
              </li>
            </ul>
            <p className="font-semibold text-red-400">If the market kicks you out, you lose your badge, your products, and your customers. You walk away with nothing.</p>
          </div>

          {/* Column 2: The Owned Food Truck (DID) */}
          <div className="flex flex-col justify-center space-y-4 p-6 bg-slate-800/50 rounded-lg border border-pink-500/50 shadow-lg shadow-pink-500/10">
            <div className="flex items-center gap-4">
              <div className="bg-slate-700 p-3 rounded-full">
                <Truck className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">The New Way: The Food Truck You Own</h3>
            </div>
            {/* ✅ FIX: Replaced " with &quot; */}
            <p className="text-slate-400">
              Your DID DApp is your own personal &quot;food truck.&quot; You own your business, and our platform is just the first, best place to park it.
            </p>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-3">
                <Key className="h-5 w-5 text-pink-400 flex-shrink-0 mt-1" />
                <span><strong>Your Identity:</strong> Your crypto wallet is the **key to your truck**. You own it, and only you control it.</span>
              </li>
              <li className="flex items-start gap-3">
                <Archive className="h-5 w-5 text-pink-400 flex-shrink-0 mt-1" />
                <span><strong>Your Content:</strong> IPFS is a **global, public parking lot**. You park your content there and hold the receipts (IPFS hashes).</span>
              </li>
              <li className="flex items-start gap-3">
                <BookUser className="h-5 w-5 text-pink-400 flex-shrink-0 mt-1" />
                <span><strong>Your Audience:</strong> The blockchain is a **global, public phone book**. The list of who owns your Subscription NFTs is public.</span>
              </li>
            </ul>
            <p className="font-semibold text-pink-400">If you leave our platform, you just take your keys and drive your truck to another lot. Your content and customer list come with you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}