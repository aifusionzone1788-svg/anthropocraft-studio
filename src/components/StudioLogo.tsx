import React, { useState } from 'react';

export const STUDIO_LOGO_URL =
  'https://user72250.na.imgto.link/public/20261211/8561bafcc03177d3de4a7f59-black-and-cream-urban-clothing-brand-logo-1.avif';
export const STUDIO_LOGO_FALLBACK = '/artworks/anthrocraft-logo.avif';

interface StudioLogoProps {
  className?: string;
  alt?: string;
}

export const StudioLogo: React.FC<StudioLogoProps> = ({
  className = 'w-10 h-10',
  alt = 'AnthroCraft Studio Logo',
}) => {
  const [src, setSrc] = useState(STUDIO_LOGO_URL);

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-[#C5A059]/45 bg-[#050505] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        onError={() => {
          if (src !== STUDIO_LOGO_FALLBACK) {
            setSrc(STUDIO_LOGO_FALLBACK);
          }
        }}
        className="w-full h-full object-cover select-none"
      />
    </div>
  );
};
