// src/app/page.tsx

import Link from 'next/link';
import AnimatedDID from "@/components/ui/AnimatedDID";
import { Button } from "@/components/ui/Button";
import { InfoSection } from '@/components/landing/InfoSection';
import { AnalogySection } from '@/components/landing/AnalogySection';
import { ValueSection } from '@/components/landing/ValueSection';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center animate-fade-in-up">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl flex items-center justify-center flex-wrap gap-4">
                Welcome to 
                {/* ✅ FIX: Added 'overflow-visible' to the wrapper div */}
                <div className="px-4 py-2 overflow-visible">
                  <AnimatedDID size="md" showParticles={true} />
                </div>
              </h1>
              <p className="mx-auto max-w-[700px] text-slate-300 md:text-xl">
                The platform where creators build their digital nation. Own your content, your audience, and your future.
              </p>
            </div>
            <div className="space-x-4 mt-6">
              <Link href="/signup">
                <Button size="lg" className="bg-pink-600 hover:bg-pink-700">
                  Get Started
                </Button>
              </Link>
              <Link href="/creator/dashboard">
                <Button size="lg" variant="outline">
                  Creator Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Informational Section */}
      <InfoSection />

      {/* Analogy Section */}
      <AnalogySection />

      {/* Value Section */}
      <ValueSection />
    </div>
  );
}