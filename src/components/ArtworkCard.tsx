import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Artwork } from '../types';
import { useStudio } from '../context/StudioContext';
import { CornerCrosshairs, StarSparkle } from './DecorativeElements';
import { Maximize2, Trash2, AlertCircle, Play, Folder } from 'lucide-react';
import { useTiltAnimation } from '../hooks/useTiltAnimation';

interface ArtworkCardProps {
  artwork: Artwork;
  className?: string;
  showActions?: boolean;
}

export const ArtworkCard: React.FC<ArtworkCardProps> = ({
  artwork,
  className = '',
  showActions,
}) => {
  const { openLightbox, isOwnerMode, removeArtwork } = useStudio();
  const [imgSrc, setImgSrc] = useState(artwork.imageUrl);
  const isVideo = Boolean(artwork.videoUrl || (typeof artwork.imageUrl === 'string' && artwork.imageUrl.includes('.mp4')));
  const initialVidSrc = artwork.videoUrl || (typeof artwork.imageUrl === 'string' && artwork.imageUrl.includes('.mp4') ? artwork.imageUrl : '');
  const [vidSrc, setVidSrc] = useState(initialVidSrc);
  const [hasError, setHasError] = useState(false);

  // 60fps 3D Parallax Tilt with dynamic specular reflection
  const { cardRef, style: tiltStyle, glareBackground, bind: tiltBind } = useTiltAnimation({
    maxTilt: 6.5,
    scale: 1.022,
    perspective: 1100,
  });

  useEffect(() => {
    setImgSrc(artwork.imageUrl);
    setVidSrc(artwork.videoUrl || (typeof artwork.imageUrl === 'string' && artwork.imageUrl.includes('.mp4') ? artwork.imageUrl : ''));
    setHasError(false);
  }, [artwork.imageUrl, artwork.videoUrl]);

  const folderItems = artwork.mediaItems && artwork.mediaItems.length > 1 ? artwork.mediaItems : null;

  const handleVideoError = () => {
    if (vidSrc.startsWith('http') && !vidSrc.includes('/artworks/')) {
      if (vidSrc.includes('1797570333085')) {
        setVidSrc('/artworks/anthropocraftstudio-vtuber-rig-showcase-4.mp4');
      } else if (vidSrc.includes('1797211051715')) {
        setVidSrc('/artworks/anthropocraftstudio-vtuber-character-folder-video.mp4');
      } else if (vidSrc.includes('1794353075701') || vidSrc.includes('anthropocraftstudio-22')) {
        setVidSrc('/artworks/anthropocraftstudio-22-video.mp4');
      } else if (vidSrc.includes('1790896353227')) {
        setVidSrc('/artworks/anthropocraftstudio-vtuber-rig-showcase-3.mp4');
      } else if (vidSrc.includes('1790896083869')) {
        setVidSrc('/artworks/anthropocraftstudio-vtuber-rig-showcase-2.mp4');
      } else {
        setVidSrc('/artworks/anthropocraftstudio-vtuber-rig-showcase.mp4');
      }
    } else {
      setHasError(true);
    }
  };

  const handleImageError = () => {
    if (imgSrc.includes('b2728623affa4b298dd0bf17-anthropocraftstudio-4')) {
      if (imgSrc.startsWith('http') && !imgSrc.includes('/artworks/')) {
        setImgSrc('/artworks/b2728623affa4b298dd0bf17-anthropocraftstudio-4.avif');
      } else {
        setHasError(true);
      }
      return;
    }
    if (imgSrc.includes('058472394cff9d429c59e769-anthropocraftstudio-2')) {
      if (imgSrc.startsWith('http') && !imgSrc.includes('/artworks/')) {
        setImgSrc('/artworks/058472394cff9d429c59e769-anthropocraftstudio-2.avif');
      } else {
        setHasError(true);
      }
      return;
    }
    if (imgSrc.includes('b9f921deb6a962e6da9fb1d5-anthropocraftstudio-1')) {
      if (imgSrc.startsWith('http') && !imgSrc.includes('/artworks/')) {
        setImgSrc('/artworks/b9f921deb6a962e6da9fb1d5-anthropocraftstudio-1.avif');
      } else {
        setHasError(true);
      }
      return;
    }
    if (imgSrc.includes('49ae08e06690c510e0918cc5-anthropocraftstudio-26')) {
      if (imgSrc.startsWith('http') && !imgSrc.includes('/artworks/')) {
        setImgSrc('/artworks/49ae08e06690c510e0918cc5-anthropocraftstudio-26.avif');
      } else {
        setHasError(true);
      }
      return;
    }
    const match = imgSrc.match(/(anthropo[c]?raftstudio(?:-\d+(?:-\d+)*)?)/);
    if (match) {
      if (imgSrc.startsWith('http') && !imgSrc.includes('/artworks/')) {
        setImgSrc(`/artworks/${match[1]}.avif`);
      } else if (!imgSrc.includes('.webp')) {
        setImgSrc(`/artworks/${match[1]}.webp`);
      } else {
        setHasError(true);
      }
    } else if (imgSrc.includes('your-paragraph-text')) {
      if (imgSrc.startsWith('http') && !imgSrc.includes('/artworks/')) {
        setImgSrc('/artworks/your-paragraph-text.avif');
      } else {
        setHasError(true);
      }
    } else if (imgSrc.includes('mascot') && !imgSrc.includes('.webp')) {
      setImgSrc('/artworks/mascot.webp');
    } else {
      setHasError(true);
    }
  };

  const isManagementVisible = showActions !== undefined ? showActions : isOwnerMode;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to remove "${artwork.title}" from the atelier portfolio?`)) {
      removeArtwork(artwork.id);
    }
  };

  const aspectClassMap = {
    square: 'aspect-square',
    portrait: 'aspect-[4/5]',
    tall: 'aspect-[3/5]',
    wide: 'aspect-[16/10]',
  };

  const aspectClass = artwork.aspectRatio ? aspectClassMap[artwork.aspectRatio] : 'aspect-[4/5]';

  return (
    <motion.div
      ref={cardRef}
      id={`artwork-${artwork.id}`}
      onClick={() => openLightbox(artwork)}
      style={tiltStyle}
      {...tiltBind}
      className={`group relative overflow-hidden border border-white/10 bg-[#0c0c0c] transition-colors duration-300 hover:border-[#C5A059]/70 cursor-pointer ${aspectClass} ${className} will-change-transform`}
    >
      <CornerCrosshairs color="border-zinc-800 group-hover:border-[#C5A059]/70" />

      {/* Dynamic 3D Specular Light Reflection Glare */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 transition-opacity"
        style={{ background: glareBackground }}
      />

      {/* Main Image/Video or Error Placeholder */}
      {!hasError ? (
        isVideo && vidSrc ? (
          <div className="h-full w-full overflow-hidden bg-black flex items-center justify-center">
            <video
              src={vidSrc}
              poster={artwork.posterUrl || (!artwork.imageUrl.includes('.mp4') ? artwork.imageUrl : undefined)}
              autoPlay
              muted
              loop
              playsInline
              onError={handleVideoError}
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <img
            src={imgSrc}
            alt={artwork.title}
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        )
      ) : (
        <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-[#0d0d0f] border border-dashed border-red-500/20">
          <AlertCircle className="w-8 h-8 text-amber-500/80 mb-2" />
          <span className="text-xs font-display tracking-widest text-zinc-300 uppercase font-semibold">
            {artwork.title}
          </span>
          <span className="text-[10px] font-mono text-amber-400/80 mt-1 uppercase tracking-wider">
            Remote link unavailable (404)
          </span>
          <span className="text-[9px] text-zinc-500 mt-2 max-w-[200px] leading-tight">
            Click to view details or replace in Owner Mode
          </span>
        </div>
      )}

      {/* Gradient Overlay for Editorial Depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/30 to-[#050505]/40 opacity-70 group-hover:opacity-85 transition-opacity" />

      {/* Top Bar Details */}
      <div className="absolute top-0 inset-x-0 z-10 flex items-center justify-between p-3.5 text-[10px] tracking-widest uppercase">
        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-[#050505]/80 backdrop-blur-sm border border-white/10 text-zinc-300">
          <StarSparkle size="xs" variant="gold" />
          {artwork.category}
        </span>
        <div className="flex items-center gap-1.5">
          {folderItems ? (
            <span className="flex items-center gap-1 px-2 py-0.5 font-mono bg-[#C5A059]/25 border border-[#C5A059]/60 text-[#C5A059] text-[9px] font-bold tracking-wider">
              <Folder className="w-2.5 h-2.5 fill-[#C5A059]/30" />
              <span>FOLDER · {folderItems.length} FILES</span>
            </span>
          ) : (
            isVideo && (
              <span className="flex items-center gap-1 px-2 py-0.5 font-mono bg-[#C5A059]/20 border border-[#C5A059]/50 text-[#C5A059] text-[9px] font-bold tracking-wider">
                <Play className="w-2.5 h-2.5 fill-[#C5A059]" />
                <span>LIVE2D RIG</span>
              </span>
            )
          )}
          {artwork.year && (
            <span className="px-2 py-0.5 font-mono bg-[#050505]/80 backdrop-blur-sm border border-white/10 text-zinc-400 text-[10px]">
              {artwork.year}
            </span>
          )}
          {isManagementVisible && (
            <button
              type="button"
              onClick={handleDelete}
              className="p-1 rounded-xs bg-red-950/80 text-red-400 border border-red-500/50 hover:bg-red-900 hover:text-white transition-colors cursor-pointer"
              title="Delete Artwork (Owner Mode)"
              aria-label="Delete Artwork"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Hover Center Indicator */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
        <div className="flex items-center gap-2 px-4 py-2 bg-[#050505]/90 text-[#C5A059] border border-[#C5A059] text-xs font-display font-bold tracking-widest uppercase shadow-xl backdrop-blur-sm">
          {folderItems ? (
            <>
              <Folder className="h-4 w-4" />
              <span>OPEN CHARACTER FOLDER ({folderItems.length})</span>
            </>
          ) : isVideo ? (
            <>
              <Play className="h-4 w-4 fill-[#C5A059]" />
              <span>WATCH LIVE2D ANIMATION</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-4 w-4" />
              <span>VIEW FULL RESOLUTION</span>
            </>
          )}
        </div>
      </div>

      {/* Bottom Title & Medium Caption */}
      <div className="absolute bottom-0 inset-x-0 z-10 p-4">
        {folderItems && (
          <div className="mb-2 flex items-center gap-1.5">
            {folderItems.map((item) => (
              <div
                key={item.id}
                className="relative h-8 w-11 overflow-hidden border border-[#C5A059]/50 bg-black/80 shadow-md"
              >
                <img
                  src={item.type === 'video' ? item.posterUrl || item.fallbackUrl || artwork.posterUrl : item.fallbackUrl || item.url}
                  alt={item.label}
                  className="h-full w-full object-cover opacity-90"
                  loading="lazy"
                />
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Play className="w-2.5 h-2.5 text-[#C5A059] fill-[#C5A059]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        <h4 className="font-display text-sm sm:text-base font-bold tracking-wider text-[#F5F5F5] uppercase drop-shadow-md truncate">
          {artwork.title}
        </h4>
        <div className="flex items-center justify-between text-[11px] text-zinc-400 mt-0.5">
          <span className="tracking-wider text-zinc-300 truncate">{artwork.medium || 'Original Digital Art'}</span>
          <span className="text-[10px] text-[#C5A059] tracking-widest font-mono shrink-0 ml-2">
            {folderItems ? 'CHARACTER FOLDER' : 'ARCHIVE'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
