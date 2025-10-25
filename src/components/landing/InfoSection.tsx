"use client";

import { useState } from 'react';

export function InfoSection() {
  const [videoLoading, setVideoLoading] = useState(true);
  const [videoError, setVideoError] = useState(false);

  // IPFS CID
  const videoCID = "bafybeihqa7qirfx7dm6wrzstpzmdzx4bn5avda7aqxojncgsqlxiu6cqgi";

  // Multiple IPFS gateway options using the CID
  const videoSources = [
    `https://aqua-gigantic-haddock-37.mypinata.cloud/ipfs/${videoCID}`,
    `https://gateway.pinata.cloud/ipfs/${videoCID}`,
    `https://ipfs.io/ipfs/${videoCID}`,
    `https://cloudflare-ipfs.com/ipfs/${videoCID}`,
    `https://dweb.link/ipfs/${videoCID}`
  ];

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
          {/* Tutorial Video */}
          <div className="flex items-center justify-center w-full aspect-video rounded-lg bg-slate-700 overflow-hidden relative">
            {videoLoading && !videoError && (
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="flex flex-col items-center gap-2">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
                  <p className="text-slate-400 text-sm">Loading video from IPFS...</p>
                </div>
              </div>
            )}
            
            {videoError && (
              <div className="absolute inset-0 flex items-center justify-center p-4 z-10">
                <div className="text-center">
                  <p className="text-slate-400 mb-2">Video loading issue</p>
                  <a 
                    href={videoSources[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline text-sm"
                  >
                    Open video in new tab
                  </a>
                </div>
              </div>
            )}

            <video 
              controls 
              preload="metadata"
              className="w-full h-full"
              onLoadedData={() => setVideoLoading(false)}
              onError={() => {
                setVideoError(true);
                setVideoLoading(false);
              }}
            >
              {videoSources.map((src, index) => (
                <source key={index} src={src} type="video/mp4" />
              ))}
              Your browser does not support the video tag.
            </video>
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
