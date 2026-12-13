import React from 'react';
import { AppId, MinseokGameId } from '../types/phone';
import { resolveAssetUrl } from '../utils/assets';

interface AppIconProps {
  id: AppId;
  size?: number;
  weekdayLabel?: string;
  dayNumber?: number;
}

const ICON_ASSETS: Partial<
  Record<
    AppId,
    {
      src: string;
      alt: string;
      bg?: string;
      imgClassName?: string;
    }
  >
> = {
  photos: {
    src: '/assets/media/Photos_3d8b02b6.png',
    alt: 'Photos',
    bg: '#ffffff',
    imgClassName: 'h-full w-full object-cover scale-[1.08]',
  },
  mail: {
    src: '/assets/media/Mail__iOS_.svg_f25b004a.webp',
    alt: 'Mail',
    bg: 'linear-gradient(180deg, #1b88ff 0%, #3ab4ff 100%)',
    imgClassName: 'h-full w-full object-cover scale-[1.1]',
  },
  notes: {
    src: '/assets/media/Notes__iOS_26__app_icon_5310a313.png',
    alt: 'Notes',
    bg: '#ffffff',
    imgClassName: 'h-full w-full object-cover scale-[1.03]',
  },
  maps: {
    src: '/assets/media/Apple_Maps_iOS_26_icon_8ccd13a3.png',
    alt: 'Maps',
    bg: '#f8fafc',
    imgClassName: 'h-full w-full object-cover scale-[1.03]',
  },
  clock: {
    src: '/assets/media/OIP_652e9cb4.webp',
    alt: 'Clock',
    bg: '#ffffff',
    imgClassName: 'h-full w-full object-cover scale-[1.06]',
  },
  journal: {
    src: '/assets/media/Apple_Journal_-_App_Icon_-_iOS17_99cbba2d.png',
    alt: 'Journal',
    bg: '#1e2033',
    imgClassName: 'h-full w-full object-cover scale-[1.04]',
  },
  instagram: {
    src: '/assets/media/instagram_4faa8c79.png',
    alt: 'Instagram',
    bg: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)',
    imgClassName: 'h-full w-full object-cover scale-[1.12]',
  },
  safari: {
    src: '/assets/media/safari_4f3d0013.png',
    alt: 'Safari',
    bg: '#ffffff',
    imgClassName: 'h-full w-full object-cover scale-[1.11]',
  },
  whatsapp: {
    src: '/assets/media/whatsapp-logo-png-green-square-400x400_917b1043.png',
    alt: 'WhatsApp',
    bg: '#25d366',
    imgClassName: 'h-full w-full object-cover',
  },
  recorder: {
    src: '/assets/media/ios12-voice-memos-app-2x_16897460.png',
    alt: 'Voice Memos',
    bg: '#1c1c1e',
    imgClassName: 'h-full w-full object-cover scale-[1.22]',
  },
  files: {
    src: '/assets/media/pasta_41688744.png',
    alt: 'Files',
    bg: 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
    imgClassName: 'h-[74%] w-[74%] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]',
  },
  dossiers: {
    src: '/assets/media/pasta_41688744.png',
    alt: 'Files',
    bg: 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
    imgClassName: 'h-[74%] w-[74%] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]',
  },
  pdfs: {
    src: '/assets/media/pasta_41688744.png',
    alt: 'Files',
    bg: 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
    imgClassName: 'h-[74%] w-[74%] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]',
  },
};

export const AppIcon: React.FC<AppIconProps> = ({
  id,
  size = 58,
  weekdayLabel = 'Thursday',
  dayNumber = 22,
}) => {
  const baseClass =
    'relative flex items-center justify-center overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.28)] select-none';
  const style: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: Math.round(size * 0.225),
  };

  const asset = ICON_ASSETS[id];
  if (asset) {
    return (
      <div
        className={baseClass}
        style={{
          ...style,
          background: asset.bg ?? 'transparent',
        }}
      >
        <img
          src={resolveAssetUrl(asset.src)}
          alt={asset.alt}
          draggable={false}
          className={asset.imgClassName ?? 'h-full w-full object-cover'}
        />
      </div>
    );
  }

  switch (id) {
    case 'weather':
      return (
        <div
          className={baseClass}
          style={{
            ...style,
            background: 'linear-gradient(180deg, #2b83e8 0%, #66b8ff 100%)',
          }}
        >
          <svg viewBox="0 0 64 64" className="h-[82%] w-[82%]">
            <circle cx="24" cy="24" r="10.5" fill="#ffd60a" />
            <path
              d="M22 45 H45 C49.5 45 53 41.5 53 37 C53 32.8 49.8 29.3 45.7 29 C44.2 23.8 39.4 20 33.8 20 C27.2 20 21.8 25.1 21.5 31.6 C17.8 32.3 15 35.5 15 39.3 C15 42.5 18.1 45 22 45 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      );

    case 'calendar':
      return (
        <div
          className={baseClass}
          style={{
            ...style,
            background: '#ffffff',
          }}
        >
          <div className="flex h-full w-full flex-col items-center justify-center leading-none">
            <span
              className="font-semibold tracking-tight text-[#ff3b30]"
              style={{ fontSize: size * 0.165 }}
            >
              {weekdayLabel}
            </span>
            <span
              className="mt-0.5 font-normal text-[#111827] tabular-nums"
              style={{ fontSize: size * 0.45 }}
            >
              {dayNumber}
            </span>
          </div>
        </div>
      );

    case 'x':
      return (
        <div
          className={baseClass}
          style={{
            ...style,
            background: '#050507',
          }}
        >
          <svg viewBox="0 0 64 64" className="h-[62%] w-[62%]">
            <path
              d="M14 14 L27 32 L14 50 H19.5 L30 35.8 L40.5 50 H50 L36.2 31.2 L48.8 14 H43.3 L33.4 27.4 L23.5 14 H14 Z M20.5 17.5 H22.8 L43.5 46.5 H41.2 L20.5 17.5 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      );

    case 'camera':
      return (
        <div
          className={baseClass}
          style={{
            ...style,
            background: 'linear-gradient(180deg, #e5e7eb 0%, #b8bcc4 100%)',
          }}
        >
          <svg viewBox="0 0 64 64" className="h-[72%] w-[72%]">
            <path
              d="M12 22 C12 19.5 14 18 16.5 18 H22 L25 14 H39 L42 18 H47.5 C50 18 52 19.5 52 22 V45 C52 47.5 50 49 47.5 49 H16.5 C14 49 12 47.5 12 45 Z"
              fill="#27272a"
            />
            <circle cx="32" cy="34" r="9.5" fill="#9ca3af" />
            <circle cx="32" cy="34" r="6.2" fill="#18181b" />
            <circle cx="44" cy="24" r="2" fill="#facc15" />
          </svg>
        </div>
      );

    case 'phone':
      return (
        <div
          className={baseClass}
          style={{
            ...style,
            background: 'linear-gradient(180deg, #57f079 0%, #24c349 100%)',
          }}
        >
          <svg viewBox="0 0 64 64" className="h-[66%] w-[66%]">
            <path
              d="M21 15 C19 15 16 17 16 21 C16 33 31 48 43 48 C47 48 49 45 49 43 L49 38 C49 36.5 47.5 35.5 46 35.5 L39 35.5 C37.8 35.5 36.8 36.2 36.2 37.2 L34.8 39.5 C31.2 37.8 26.2 32.8 24.5 29.2 L26.8 27.8 C27.8 27.2 28.5 26.2 28.5 25 V18 C28.5 16.5 27.5 15 26 15 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      );

    case 'narrations':
      return (
        <div
          className={baseClass}
          style={{
            ...style,
            background: 'linear-gradient(180deg, #4338ca 0%, #1e1b4b 100%)',
          }}
        >
          <svg viewBox="0 0 64 64" className="h-[74%] w-[74%]">
            <rect x="13" y="14" width="38" height="36" rx="5" fill="#eef2ff" />
            <rect x="13" y="14" width="9" height="36" rx="2" fill="#312e81" />
            <circle cx="17.5" cy="22" r="1.5" fill="#a5b4fc" />
            <circle cx="17.5" cy="32" r="1.5" fill="#a5b4fc" />
            <circle cx="17.5" cy="42" r="1.5" fill="#a5b4fc" />
            <line x1="27" y1="23" x2="45" y2="23" stroke="#312e81" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="27" y1="31" x2="43" y2="31" stroke="#4f46e5" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="27" y1="39" x2="39" y2="39" stroke="#6366f1" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'spy':
      return (
      <div
          className={baseClass}
          style={{
            ...style,
            background: 'linear-gradient(155deg, #FFFFFF 0%, #FFFFFF 58%, #FFFFFF 100%)',
          }}
        >
          <svg viewBox="0 0 64 64" className="h-[78%] w-[78%]">
            <circle cx="32" cy="32" r="22" fill="none" stroke="#10b981" strokeWidth="1.4" strokeOpacity="0.35" />
            <circle cx="32" cy="32" r="15" fill="none" stroke="#34d399" strokeWidth="1.2" strokeOpacity="0.45" />
            <path
              d="M12 32 C17 21 24 17 32 17 C40 17 47 21 52 32 C47 43 40 47 32 47 C24 47 17 43 12 32 Z"
              fill="#FFFF"
              stroke="#34d399"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="32" r="7" fill="#10b981" />
            <circle cx="32" cy="32" r="3.1" fill="#020617" />
            <circle cx="34.2" cy="29.8" r="1.3" fill="#ecfdf5" />
          </svg>
        </div>
      );
  }
};

const GAME_ICON_ASSETS: Record<
  MinseokGameId,
  { src: string; alt: string; bg: string }
> = {
  'game-rift': {
    src: '/assets/media/Wild_Rift_b8bc687d.jpg',
    alt: 'Wild Rift',
    bg: '#0ea5e9',
  },
  'game-stardew': {
    src: '/assets/media/Stardew_Valley_3786dbf1.png',
    alt: 'Stardew Valley',
    bg: '#0284c7',
  },
  'game-pokemon': {
    src: '/assets/media/pokemongo_169ae41c.png',
    alt: 'Pokémon GO',
    bg: '#0f172a',
  },
  'game-hsr': {
    src: '/assets/media/Honkai_Star_Rail_24d6cd34.webp',
    alt: 'Honkai: Star Rail',
    bg: '#18181b',
  },
};

export const GameAppIcon: React.FC<{ id: MinseokGameId; size?: number }> = ({
  id,
  size = 54,
}) => {
  const asset = GAME_ICON_ASSETS[id];
  return (
    <div
      className="relative flex items-center justify-center overflow-hidden shadow-[0_4px_12px_rgba(15,23,42,0.22)] select-none"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.225),
        background: asset.bg,
      }}
    >
      <img
        src={resolveAssetUrl(asset.src)}
        alt={asset.alt}
        draggable={false}
        className="h-full w-full object-cover"
      />
    </div>
  );
};
