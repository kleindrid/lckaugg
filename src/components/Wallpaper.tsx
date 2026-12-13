import React from 'react';
import { WallpaperId } from '../types/phone';
import { resolveAssetUrl } from '../utils/assets';

interface WallpaperProps {
  wallpaper: WallpaperId;
  blurred?: boolean;
}

export const Wallpaper: React.FC<WallpaperProps> = ({ wallpaper, blurred = false }) => {
  if (wallpaper === 'minseok') {
    return (
      <div
        className={`absolute inset-0 overflow-hidden transition-all duration-300 ${
          blurred ? 'scale-105 blur-xl' : ''
        }`}
      >
        <img
          src={resolveAssetUrl('/assets/media/f7e49e2cd85a9a006f94bc771d3a5fcc_57d75b26.jpg')}
          alt="Minseok Wallpaper"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`absolute inset-0 overflow-hidden bg-black transition-all duration-300 ${
        blurred ? 'scale-105 blur-xl' : ''
      }`}
    >
      <img
        src={resolveAssetUrl('/assets/media/d72e116be9b7c2808b6d0d6d91abae69_63db10f0.jpg')}
        alt="Gyeong-gwan Night Street Wallpaper"
        className="h-full w-full object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.48) 100%)',
        }}
      />
    </div>
  );
};
