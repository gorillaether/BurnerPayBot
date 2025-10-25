// src/components/landing/ValueSection.tsx

import { XCircle, Sparkles, Link, DollarSign } from 'lucide-react';

export function ValueSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-800/50 border-t border-slate-700">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl graffiti-text">
            Free to Sign Up, No Strings Attached
          </h2>
          <p className="max-w-[900px] text-slate-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A simple way to share your artistic vision. Ditch the monthly website bills and complex setups. 
            It&apos;s free to build your page—we only make money when you do (a 10% platform fee on sales).
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 lg:grid-cols-2">

          {/* Feature 1: No More Update Fees */}
          <div className="flex flex-col h-full justify-center space-y-4 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex items-center gap-4">
              <div className="bg-slate-700 p-3 rounded-full">
                <XCircle className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Fire Your Web Designer</h3>
            </div>
            <p className="text-slate-400">
              The old way: you have a new event. You email your designer, wait three days, and get a $150 invoice 
              just to add one line of text.
            </p>
            <p className="text-slate-300">
              <strong>The DID Way:</strong> You log in to your dashboard, open the &quot;Events&quot; form, type in the details, 
              and click &quot;Add Event.&quot; It&apos;s live on your public page *instantly*. You are in complete control.
            </p>
          </div>

          {/* Feature 2: Free to Build & Transparent Pricing */}
          <div className="flex flex-col h-full justify-center space-y-4 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex items-center gap-4">
              <div className="bg-slate-700 p-3 rounded-full">
                <DollarSign className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Free to Build, Simple to Earn</h3>
            </div>
            <p className="text-slate-400">
              Signing up and building your DID page is completely free. No hosting fees, no domain costs, no monthly bills. 
              You can add your profile, share your content, and post your events at no cost.
            </p>
            <p className="text-slate-300">
              <strong>The DID Way:</strong> When you&apos;re ready to monetize, we keep it simple. 
              For every sale you make, we take a transparent 10% platform fee. 
              You keep 90%. It&apos;s that simple.
            </p>
          </div>

          {/* Feature 3: Standalone or Complimentary */}
          <div className="flex flex-col h-full justify-center space-y-4 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex items-center gap-4">
              <div className="bg-slate-700 p-3 rounded-full">
                <Link className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Your New Website, or Your Best Tool</h3>
            </div>
            <p className="text-slate-400">
              <strong>Don&apos;t have a website?</strong> Congratulations, this is your new website. It&apos;s the one link 
              you put in your social media bios. It&apos;s the QR code you put on your business card.
            </p>
            <p className="text-slate-300">
              <strong>Already have a website?</strong> Perfect. Use your DID page as the ultimate, super-powered 
              &quot;link-in-bio&quot; page. Let your main site host your blog, and use your DID page as the 
              central hub for your *paid content* and booking form.
            </p>
          </div>

          {/* Feature 4: Convenience and Ease of Use */}
          <div className="flex flex-col h-full justify-center space-y-4 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex items-center gap-4">
              <div className="bg-slate-700 p-3 rounded-full">
                <Sparkles className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Convenience and Ease of Use</h3>
            </div>
            <p className="text-slate-400">
              You shouldn&apos;t need to be a tech-expert to have a web presence. If you can write an email, 
              you can run your entire digital business on DID.
            </p>
            <p className="text-slate-300">
              Our dashboard is just a set of simple forms. You type, you click, and your public page updates instantly.
              We handle all the complex technology (like blockchain, IPFS, and payments) 
              so you can focus on what you do best: creating.
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
}