export function InfoSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-800/50 border-t border-b border-slate-700">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl graffiti-text">
              What is DID?
            </h2>
            <p className="max-w-[900px] text-slate-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Decentralized Identity (DID) puts you back in control. Instead of relying on centralized platforms, your identity and content are secured on the blockchain, owned and controlled by you. This platform provides the tools for creators to build a sovereign digital presence.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          {/* Placeholder for Tutorial Video */}
          <div className="flex items-center justify-center w-full aspect-video rounded-lg bg-slate-700">
            <p className="text-slate-400">Tutorial Video 1: Getting Started</p>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <ul className="grid gap-6">
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold text-white">Own Your Content</h3>
                  <p className="text-slate-400">
                    Upload your videos to decentralized storage (IPFS). No one can de-platform you or censor your work.
                  </p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold text-white">Own Your Audience</h3>
                  {/* ✅ FIX: Changed creator's to creator&apos;s */}
                  <p className="text-slate-400">
                    Subscriptions are managed on-chain via NFTs, creating a direct link between you and your supporters that can&apos;t be broken.
                  </p>
                </div>
              </li>
              <li>
                <div className="grid gap-1">
                  <h3 className="text-xl font-bold text-white">Get Paid Directly</h3>
                  <p className="text-slate-400">
                    Accept payments in both traditional currency and crypto, with low platform fees and direct payouts.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}