'use client';

import { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Button } from '../ui/Button';
import { Copy, X, Download } from 'lucide-react';

interface ShareProfileModalProps {
  creatorAddress: string;
  onClose: () => void;
}

export function ShareProfileModal({ creatorAddress, onClose }: ShareProfileModalProps) {
  const [isCopied, setIsCopied] = useState(false);
  const qrCodeRef = useRef<HTMLDivElement>(null);
  
  // Construct the full public URL
  const profileUrl = `https://did.gorillaether.com/creator?address=${creatorAddress}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(profileUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const downloadQRCode = () => {
    const canvas = qrCodeRef.current?.querySelector('canvas');
    if (canvas) {
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'did-profile-qr.png';
      a.click();
    }
  };

  return (
    // Modal Overlay
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Modal Content */}
      <div 
        className="w-full max-w-md p-6 bg-slate-800 rounded-lg shadow-xl border border-slate-700"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Share Your Profile</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-6">
          {/* The QR Code */}
          <div 
            ref={qrCodeRef} 
            className="p-4 bg-white rounded-lg" // White background for scannability
          >
            <QRCodeCanvas value={profileUrl} size={256} />
          </div>

          {/* URL Input and Copy Button */}
          <div className="flex w-full">
            <input 
              type="text" 
              readOnly 
              value={profileUrl} 
              className="w-full px-3 py-2 text-sm text-slate-300 bg-slate-700 border border-slate-600 rounded-l-md" 
            />
            <Button 
              onClick={copyToClipboard}
              className="rounded-l-none px-3"
            >
              <Copy size={18} />
              {isCopied && <span className="ml-2">Copied!</span>}
            </Button>
          </div>

          {/* Download Button */}
          <Button onClick={downloadQRCode} variant="outline" className="w-full">
            <Download size={18} className="mr-2" />
            Download QR Code
          </Button>
        </div>
      </div>
    </div>
  );
}