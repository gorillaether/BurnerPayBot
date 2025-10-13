'use client';

type Links = {
  twitter?: string;
  youtube?: string;
  tiktok?: string;
  instagram?: string;
  website?: string; // <-- ADDED
};

interface SocialLinksProps {
  links: Links;
}

export function SocialLinks({ links }: SocialLinksProps) {
  const iconButtonStyle = "flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 text-slate-300 transition-colors hover:bg-pink-600 hover:text-white";

  return (
    <div className="flex items-center justify-center gap-4 mt-4">
      {/* Website Icon */}
      {links.website && (
        <a href={links.website} target="_blank" rel="noopener noreferrer" className={iconButtonStyle}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
          <span className="sr-only">Website</span>
        </a>
      )}
      {/* Twitter Icon */}
      {links.twitter && (
        <a href={links.twitter} target="_blank" rel="noopener noreferrer" className={iconButtonStyle}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          <span className="sr-only">Twitter</span>
        </a>
      )}
      {/* YouTube Icon */}
      {links.youtube && (
        <a href={links.youtube} target="_blank" rel="noopener noreferrer" className={iconButtonStyle}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10C2.5 6 7.5 4 12 4s9.5 2 9.5 3a24.12 24.12 0 0 1 0 10c0 1-4.5 3-9.5 3s-9.5-2-9.5-3Z" /><path d="m10 12 5-3-5-3v6Z" /></svg>
          <span className="sr-only">YouTube</span>
        </a>
      )}
      {/* TikTok Icon */}
      {links.tiktok && (
        <a href={links.tiktok} target="_blank" rel="noopener noreferrer" className={iconButtonStyle}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" /><path d="M12 12v8" /><path d="M8 8v8" /><path d="M16 8h-4" /></svg>
          <span className="sr-only">TikTok</span>
        </a>
      )}
      {/* Instagram Icon */}
      {links.instagram && (
        <a href={links.instagram} target="_blank" rel="noopener noreferrer" className={iconButtonStyle}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
          <span className="sr-only">Instagram</span>
        </a>
      )}
    </div>
  );
}