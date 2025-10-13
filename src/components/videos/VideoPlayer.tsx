'use client';

interface VideoPlayerProps {
  videoCid: string;
}

export function VideoPlayer({ videoCid }: VideoPlayerProps) {
  // ✅ FIX: Switched to a more reliable, open IPFS gateway
  const gatewayUrl = `https://ipfs.io/ipfs/${videoCid}`;

  return (
    <div className="w-full aspect-video bg-black rounded-lg overflow-hidden">
      <video
        src={gatewayUrl}
        controls
        preload="metadata"
        className="w-full h-full"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}