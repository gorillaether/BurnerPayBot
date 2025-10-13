'use client';
import React, { useEffect, useState } from 'react';

interface AnimatedDIDProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showParticles?: boolean;
}

const AnimatedDID: React.FC<AnimatedDIDProps> = ({
  size = 'lg',
  className = '',
  showParticles = true,
}) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const sizeConfig = {
    sm: { container: 'w-24 h-16', text: 'text-3xl' },
    md: { container: 'w-48 h-24', text: 'text-5xl' },
    lg: { container: 'w-64 h-32', text: 'text-6xl' },
    xl: { container: 'w-80 h-40', text: 'text-7xl' },
  };
  const config = sizeConfig[size];

  if (!mounted) {
    return (
      <div className={`${config.container} ${className} flex items-center justify-center`}>
        <div className={`${config.text} graffiti-text`}>DID</div>
      </div>
    );
  }

  return (
    <div className={`relative ${config.container} ${className} flex items-center justify-center`}>
      <div className={`absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.3)_0%,transparent_70%)] animate-sprayPulse`} />
      <div className={`absolute inset-4 rounded-full border border-pink-400/20 animate-sprayOrbit`} />
      <div className={`relative z-10 ${config.text} graffiti-text`}>
        DID
        <span className="absolute left-1/2 top-full w-1 h-6 bg-pink-500/70 rounded-full blur-[1px] animate-drip" />
      </div>
      {showParticles &&
        Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-pink-400/70 rounded-full blur-[1px] animate-floatParticleGraffiti"
            style={{
              left: `${50 + 40 * Math.cos((Math.PI * 2 * i) / 10)}%`,
              top: `${50 + 40 * Math.sin((Math.PI * 2 * i) / 10)}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
    </div>
  );
};

export default AnimatedDID;