'use client';

interface AudioPlayerProps {
  audioCid: string;
}

export function AudioPlayer({ audioCid }: AudioPlayerProps) {
  const gatewayUrl = `https://ipfs.io/ipfs/${audioCid}`;

  return (
    <div className="w-full p-4 bg-slate-700 rounded-t-lg">
      <audio
        src={gatewayUrl}
        controls
        preload="metadata"
        className="w-full"
      >
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}