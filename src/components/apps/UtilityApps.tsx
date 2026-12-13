import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Camera as CameraIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock as ClockIcon,
  Cloud,
  CloudRain,
  Compass,
  FolderOpen,
  Heart,
  Image as ImageIcon,
  Info,
  LayoutGrid,
  LocateFixed,
  MapPin,
  Mic,
  Pause,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Search,
  Send,
  Sun,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {
  AlarmItem,
  CalendarEvent,
  MailItem,
  MailScriptedCompose,
  NoteItem,
  PhotoItem,
  VoiceRecordingItem,
  WeatherCity,
} from '../../types/phone';
import { AVAILABLE_WEATHER_CITIES } from '../../data/initialData';
import { playPageTurnSound } from '../../utils/sounds';

/* ---------------- 1. PHOTOS / GALLERY & CAMERA ROLL ---------------- */
const PHOTO_MONTH_META: {
  aliases: string[];
  monthIndex: number;
  label: string;
  short: string;
}[] = [
  { aliases: ['jan', 'january', 'janeiro'], monthIndex: 0, label: 'January 2026', short: 'Jan' },
  { aliases: ['feb', 'february', 'fev', 'fevereiro'], monthIndex: 1, label: 'February 2026', short: 'Feb' },
  { aliases: ['mar', 'march', 'março', 'marco'], monthIndex: 2, label: 'March 2026', short: 'Mar' },
  { aliases: ['apr', 'april', 'abr', 'abril'], monthIndex: 3, label: 'April 2026', short: 'Apr' },
  { aliases: ['may', 'mai', 'maio'], monthIndex: 4, label: 'May 2026', short: 'May' },
  { aliases: ['jun', 'june', 'junho'], monthIndex: 5, label: 'June 2026', short: 'Jun' },
  { aliases: ['jul', 'july', 'julho'], monthIndex: 6, label: 'July 2026', short: 'Jul' },
  { aliases: ['aug', 'august', 'ago', 'agosto'], monthIndex: 7, label: 'August 2026', short: 'Aug' },
  { aliases: ['sep', 'sept', 'september', 'set', 'setembro'], monthIndex: 8, label: 'September 2026', short: 'Sep' },
  { aliases: ['oct', 'october', 'out', 'outubro'], monthIndex: 9, label: 'October 2026', short: 'Oct' },
  { aliases: ['nov', 'november', 'novembro'], monthIndex: 10, label: 'November 2026', short: 'Nov' },
  { aliases: ['dec', 'december', 'dez', 'dezembro'], monthIndex: 11, label: 'December 2026', short: 'Dec' },
];

function parsePhotoDateInfo(dateStr: string, fallbackMonthLabel: string) {
  const normalized = (dateStr || '').trim().toLowerCase();
  const matchedMonth = PHOTO_MONTH_META.find((m) =>
    m.aliases.some((alias) => new RegExp(`\\b${alias}\\b`, 'i').test(normalized))
  );
  const fallbackMeta = PHOTO_MONTH_META.find((m) =>
    fallbackMonthLabel.toLowerCase().includes(m.aliases[1] ?? m.aliases[0])
  );
  const monthMeta = matchedMonth ?? fallbackMeta ?? PHOTO_MONTH_META[9];
  const dayMatch = normalized.match(/\b(\d{1,2})\b(?!\s*:)/);
  const day = dayMatch ? Number.parseInt(dayMatch[1], 10) : 31;
  const timeMatch = normalized.match(/(\d{1,2}):(\d{2})/);
  const minutes = timeMatch
    ? Number.parseInt(timeMatch[1], 10) * 60 + Number.parseInt(timeMatch[2], 10)
    : 0;
  const sortScore = monthMeta.monthIndex * 100_000 + day * 1_500 + minutes;
  return {
    monthTitle: matchedMonth ? matchedMonth.label : fallbackMonthLabel,
    monthShort: monthMeta.short,
    monthIndex: monthMeta.monthIndex,
    sortScore,
  };
}

function groupPhotosByMonth(items: PhotoItem[], fallbackMonthLabel: string) {
  const sorted = [...items].sort((a, b) => {
    const scoreA = parsePhotoDateInfo(a.date, fallbackMonthLabel).sortScore;
    const scoreB = parsePhotoDateInfo(b.date, fallbackMonthLabel).sortScore;
    return scoreB - scoreA;
  });

  const groups: { monthTitle: string; items: PhotoItem[] }[] = [];
  for (const photo of sorted) {
    const { monthTitle } = parsePhotoDateInfo(photo.date, fallbackMonthLabel);
    const existing = groups.find((g) => g.monthTitle === monthTitle);
    if (existing) {
      existing.items.push(photo);
    } else {
      groups.push({ monthTitle, items: [photo] });
    }
  }
  return { sorted, groups };
}

export const PhotosApp: React.FC<{
  photos: PhotoItem[];
  readOnly?: boolean;
  onToggleFav: (id: string) => void;
  onDeletePhoto: (id: string) => void;
  onOpenCamera?: () => void;
  initialTab?: 'all' | 'dormitory' | 'camera' | 'favorites';
  monthLabel?: string;
}> = ({
  photos,
  readOnly = false,
  onToggleFav,
  onDeletePhoto,
  onOpenCamera,
  initialTab = 'all',
  monthLabel = 'October 2026',
}) => {
  const [bottomTab, setBottomTab] = useState<'library' | 'collections'>(
    initialTab === 'all' ? 'library' : 'collections'
  );
  const [collectionFilter, setCollectionFilter] = useState<
    'all' | 'dormitory' | 'camera' | 'favorites' | null
  >(initialTab === 'all' ? null : initialTab);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hideChrome, setHideChrome] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const { sorted: sortedLibraryPhotos, groups: allGroups } = useMemo(
    () => groupPhotosByMonth(photos, monthLabel),
    [photos, monthLabel]
  );

  const dormitoryPhotos = sortedLibraryPhotos.filter(
    (p) => p.folder?.toLowerCase() === 'dormitory'
  );
  const cameraPhotos = sortedLibraryPhotos.filter(
    (p) => p.source === 'camera' || p.id.startsWith('cap-')
  );
  const favoritePhotos = sortedLibraryPhotos.filter((p) => p.favorite);

  const activeFilter = bottomTab === 'library' ? 'all' : collectionFilter ?? 'all';
  const filtered =
    activeFilter === 'dormitory'
      ? dormitoryPhotos
      : activeFilter === 'camera'
      ? cameraPhotos
      : activeFilter === 'favorites'
      ? favoritePhotos
      : sortedLibraryPhotos;

  const selectedIndex = filtered.findIndex((p) => p.id === selectedId);
  const selected =
    selectedIndex >= 0
      ? filtered[selectedIndex]
      : photos.find((p) => p.id === selectedId) ?? null;

  const goPrev = () => {
    if (filtered.length <= 1 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filtered.length) % filtered.length;
    setSelectedId(filtered[prevIdx].id);
  };

  const goNext = () => {
    if (filtered.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filtered.length;
    setSelectedId(filtered[nextIdx].id);
  };

  if (selected) {
    const sourceLabel =
      selected.folder
        ? `${selected.folder} Folder`
        : selected.source === 'camera' || selected.id.startsWith('cap-')
        ? 'Camera Roll'
        : selected.source === 'gallery'
        ? 'Gallery Folder'
        : 'Device Archive';

    return (
      <div className="relative flex h-full flex-col justify-between bg-white pt-[90px] pb-7 text-zinc-950 select-none">
        {/* Top Light HUD */}
        <div
          className={`z-20 flex items-center justify-between px-4 pb-2 transition-opacity duration-200 ${
            hideChrome ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setSelectedId(null);
              setHideChrome(false);
              setShowInfo(false);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1 text-[13px] font-medium text-zinc-900 hover:bg-zinc-200"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>
              {bottomTab === 'collections' && collectionFilter === 'dormitory'
                ? 'Dormitory'
                : bottomTab === 'collections'
                ? 'Collections'
                : 'Library'}
            </span>
          </button>

          <div className="min-w-0 px-2 text-center">
            {selected.title && (
              <p className="truncate text-[13px] font-semibold text-zinc-950">
                {selected.title}
              </p>
            )}
            <p
              className={`truncate ${
                selected.title
                  ? 'text-[11px] text-zinc-500'
                  : 'text-[12.5px] font-semibold text-zinc-900'
              }`}
            >
              {filtered.length > 1 && selectedIndex >= 0
                ? `${selectedIndex + 1} of ${filtered.length} · `
                : ''}
              {selected.date}
            </p>
          </div>

          <div className="flex items-center gap-1">
            {(selected.title || selected.caption || selected.location) && (
              <button
                type="button"
                onClick={() => setShowInfo((v) => !v)}
                aria-label="Photo info"
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  showInfo
                    ? 'bg-zinc-950 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                <Info className="h-4 w-4" />
              </button>
            )}
            {!readOnly && (
              <button
                type="button"
                onClick={() => {
                  const nextPhoto =
                    filtered[selectedIndex + 1] ?? filtered[selectedIndex - 1] ?? null;
                  onDeletePhoto(selected.id);
                  setSelectedId(nextPhoto ? nextPhoto.id : null);
                  setShowInfo(false);
                }}
                aria-label="Delete photo"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-red-500 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Media Canvas */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden px-1">
          <button
            type="button"
            onClick={() => setHideChrome((v) => !v)}
            aria-label="Toggle full screen controls"
            className="flex h-full w-full items-center justify-center focus:outline-none"
          >
            {selected.dataUrl ? (
              <img
                src={selected.dataUrl}
                alt={selected.title}
                referrerPolicy="no-referrer"
                className="max-h-full w-full rounded-lg object-contain"
              />
            ) : (
              <div
                className="mx-3 flex aspect-[3/4] w-full flex-col justify-end rounded-2xl p-5 text-left text-white shadow-lg"
                style={{
                  background: `linear-gradient(155deg, ${selected.palette[0]} 0%, ${selected.palette[1]} 55%, ${selected.palette[2]} 100%)`,
                }}
              >
                <span className="mb-2 inline-block w-fit rounded-md bg-black/35 px-2 py-0.5 text-[10.5px] font-semibold tracking-wider text-white/90 uppercase">
                  {sourceLabel}
                </span>
                <p className="text-[19px] font-bold">{selected.title}</p>
                <p className="mt-1 text-[13px] text-white/85">{selected.caption}</p>
              </div>
            )}
          </button>

          {!hideChrome && filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-zinc-900 shadow-md backdrop-blur-md hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-zinc-900 shadow-md backdrop-blur-md hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {showInfo &&
            !hideChrome &&
            Boolean(selected.title || selected.caption || selected.location) && (
              <div className="absolute right-3 bottom-3 left-3 z-30 rounded-2xl border border-zinc-200 bg-white/95 p-3.5 text-left shadow-xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-wider text-blue-600 uppercase">
                    {sourceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowInfo(false)}
                    className="text-zinc-400 hover:text-zinc-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                {selected.title && (
                  <p className="mt-1 text-[14.5px] font-bold text-zinc-950">
                    {selected.title}
                  </p>
                )}
                {selected.caption && (
                  <p className="mt-0.5 text-[12px] text-zinc-600">
                    {selected.caption}
                  </p>
                )}
                <div className="mt-2 flex items-center justify-between border-t border-zinc-100 pt-2 text-[11px] text-zinc-500">
                  <span>{selected.location}</span>
                  <span>{selected.date}</span>
                </div>
              </div>
            )}
        </div>

        {/* Bottom Filmstrip & Favorite Action */}
        <div
          className={`z-20 space-y-2.5 px-3 pt-2 transition-opacity duration-200 ${
            hideChrome ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          {filtered.length > 1 && (
            <div className="no-scrollbar flex justify-center gap-1.5 overflow-x-auto px-2 py-1">
              {filtered.map((item) => {
                const active = item.id === selected.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`h-10 w-10 shrink-0 overflow-hidden rounded-lg border-2 transition-transform ${
                      active
                        ? 'scale-105 border-zinc-950'
                        : 'border-transparent opacity-55 hover:opacity-85'
                    }`}
                  >
                    {item.dataUrl ? (
                      <img
                        src={item.dataUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        className="h-full w-full"
                        style={{
                          background: `linear-gradient(145deg, ${item.palette[0]}, ${item.palette[1]}, ${item.palette[2]})`,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between px-3">
            <span className="text-[11.5px] text-zinc-500">
              {selected.location || selected.date}
            </span>
            <button
              type="button"
              onClick={() => onToggleFav(selected.id)}
              aria-label="Favorite photo"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 hover:bg-zinc-200"
            >
              <Heart
                className={`h-5 w-5 ${
                  selected.favorite ? 'fill-red-500 text-red-500' : 'text-zinc-800'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const dormCover = dormitoryPhotos[0];
  const allCover = sortedLibraryPhotos[0];
  const camCover = cameraPhotos[0];
  const favCover = favoritePhotos[0];

  const recentsSubtitle =
    allGroups.length > 1
      ? `${parsePhotoDateInfo(sortedLibraryPhotos[sortedLibraryPhotos.length - 1]?.date ?? '', monthLabel).monthShort} – ${parsePhotoDateInfo(sortedLibraryPhotos[0]?.date ?? '', monthLabel).monthShort} 2026`
      : monthLabel;

  const renderGrid = (items: PhotoItem[], emptyKind?: 'camera' | 'dormitory' | 'favorites') => {
    if (items.length === 0) {
      return (
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-500">
            {emptyKind === 'camera' ? (
              <CameraIcon className="h-7 w-7" />
            ) : emptyKind === 'dormitory' ? (
              <FolderOpen className="h-7 w-7" />
            ) : (
              <ImageIcon className="h-7 w-7" />
            )}
          </div>
          <p className="mt-3 text-[15px] font-semibold text-zinc-900">
            {emptyKind === 'camera'
              ? 'No camera snapshots yet'
              : emptyKind === 'dormitory'
              ? 'Dormitory folder is empty'
              : emptyKind === 'favorites'
              ? 'No favorite photos'
              : 'No photos yet'}
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-zinc-500">
            {emptyKind === 'camera'
              ? 'Take a photo in the Camera app to view it here in your Camera Roll.'
              : emptyKind === 'dormitory'
              ? 'No dormitory photos saved on this phone.'
              : emptyKind === 'favorites'
              ? 'Tap the heart inside any photo to bookmark it here.'
              : 'Your photo library is empty.'}
          </p>
          {emptyKind === 'camera' && onOpenCamera && (
            <button
              type="button"
              onClick={onOpenCamera}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-2 text-[13px] font-semibold text-white hover:bg-zinc-800"
            >
              <CameraIcon className="h-4 w-4" />
              <span>Open Camera</span>
            </button>
          )}
        </div>
      );
    }

    const { groups } = groupPhotosByMonth(items, monthLabel);

    return (
      <div className="no-scrollbar flex-1 overflow-y-auto pb-28">
        {groups.map((group) => (
          <div key={group.monthTitle} className="mb-3 last:mb-0">
            <h2 className="px-4 pt-3 pb-2 text-[17px] font-bold tracking-tight text-zinc-950">
              {group.monthTitle}
            </h2>
            <div className="grid grid-cols-3 gap-[2px]">
              {group.items.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(photo.id);
                    setHideChrome(false);
                    setShowInfo(false);
                  }}
                  className="relative aspect-square overflow-hidden bg-zinc-100 transition-opacity active:opacity-80"
                >
                  {photo.dataUrl ? (
                    <img
                      src={photo.dataUrl}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-end p-2 text-left"
                      style={{
                        background: `linear-gradient(145deg, ${photo.palette[0]}, ${photo.palette[1]}, ${photo.palette[2]})`,
                      }}
                    >
                      <span className="truncate text-[10px] font-semibold text-white/95">
                        {photo.title}
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const collectionTitle =
    collectionFilter === 'dormitory'
      ? 'Dormitory'
      : collectionFilter === 'camera'
      ? 'Camera Roll'
      : collectionFilter === 'favorites'
      ? 'Favorites'
      : collectionFilter === 'all'
      ? 'All Photos'
      : 'Collections';

  return (
    <div className="relative flex h-full flex-col bg-white pt-[90px] text-[#0f1419]">
      {/* Header */}
      <div className="px-4 pb-2">
        {bottomTab === 'collections' && collectionFilter ? (
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setCollectionFilter(null)}
              className="inline-flex items-center gap-1 text-[14px] font-semibold text-blue-600"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Collections</span>
            </button>
            <h1 className="truncate text-[17px] font-bold tracking-tight text-zinc-950">
              {collectionTitle}
            </h1>
            <span className="text-[12px] text-zinc-500 tabular-nums">
              {filtered.length}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-[30px] leading-none font-bold tracking-tight text-black">
              {bottomTab === 'library' ? 'Library' : 'Collections'}
            </h1>
            {bottomTab === 'collections' && onOpenCamera && (
              <button
                type="button"
                onClick={onOpenCamera}
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-[12px] font-semibold text-zinc-900 hover:bg-zinc-200"
              >
                <CameraIcon className="h-3.5 w-3.5 text-zinc-700" />
                <span>Camera</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Main Content */}
      {bottomTab === 'library' ? (
        renderGrid(photos)
      ) : collectionFilter ? (
        renderGrid(
          filtered,
          collectionFilter === 'camera'
            ? 'camera'
            : collectionFilter === 'dormitory'
            ? 'dormitory'
            : collectionFilter === 'favorites'
            ? 'favorites'
            : undefined
        )
      ) : (
        <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 pt-2 pb-28">
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                {
                  id: 'all',
                  title: 'Recents',
                  count: sortedLibraryPhotos.length,
                  cover: allCover,
                  subtitle: recentsSubtitle,
                },
                {
                  id: 'dormitory',
                  title: 'Dormitory',
                  count: dormitoryPhotos.length,
                  cover: dormCover,
                  subtitle: 'Dorm 304 snapshots',
                },
                {
                  id: 'camera',
                  title: 'Camera Roll',
                  count: cameraPhotos.length,
                  cover: camCover,
                  subtitle: 'Captured on device',
                },
                {
                  id: 'favorites',
                  title: 'Favorites',
                  count: favoritePhotos.length,
                  cover: favCover,
                  subtitle: 'Bookmarked items',
                },
              ] as const
            ).map((album) => (
              <button
                key={album.id}
                type="button"
                onClick={() => setCollectionFilter(album.id)}
                className="group overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50 text-left transition-transform active:scale-[0.98]"
              >
                <div className="aspect-square w-full overflow-hidden bg-zinc-200">
                  {album.cover?.dataUrl ? (
                    <img
                      src={album.cover.dataUrl}
                      alt={album.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : album.cover ? (
                    <div
                      className="h-full w-full"
                      style={{
                        background: `linear-gradient(145deg, ${album.cover.palette[0]}, ${album.cover.palette[1]}, ${album.cover.palette[2]})`,
                      }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-400">
                      {album.id === 'camera' ? (
                        <CameraIcon className="h-7 w-7" />
                      ) : album.id === 'favorites' ? (
                        <Heart className="h-7 w-7" />
                      ) : (
                        <FolderOpen className="h-7 w-7" />
                      )}
                    </div>
                  )}
                </div>
                <div className="p-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-[13.5px] font-semibold text-zinc-950">
                      {album.title}
                    </span>
                    <span className="text-[12px] font-medium text-zinc-500 tabular-nums">
                      {album.count}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-zinc-500">
                    {album.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Floating Frosted Glass Bottom Pill (Library | Collections) */}
      <div className="pointer-events-none absolute right-4 bottom-7 left-4 z-20 flex justify-center">
        <div className="pointer-events-auto grid w-full max-w-[330px] grid-cols-2 rounded-full border border-white/75 bg-white/75 p-1 shadow-[0_8px_28px_rgba(0,0,0,0.16)] backdrop-blur-2xl">
          <button
            type="button"
            onClick={() => {
              setBottomTab('library');
              setCollectionFilter(null);
            }}
            className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-[12.5px] transition-colors ${
              bottomTab === 'library'
                ? 'bg-black/[0.08] font-semibold text-zinc-950'
                : 'font-medium text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>Library</span>
          </button>
          <button
            type="button"
            onClick={() => setBottomTab('collections')}
            className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-[12.5px] transition-colors ${
              bottomTab === 'collections'
                ? 'bg-black/[0.08] font-semibold text-zinc-950'
                : 'font-medium text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Collections</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 2. MAIL ---------------- */
function formatMailAudioTime(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const MailApp: React.FC<{
  mails: MailItem[];
  scriptedCompose?: MailScriptedCompose | null;
  autoStartScripted?: boolean;
  repliedMailIds?: string[];
  savedAudioRecordingIds?: string[];
  completedAudioMailIds?: string[];
  onReadMail: (id: string) => void;
  onCloseMail?: (id: string) => void;
  onSendMail: (to: string, subject: string, body: string) => void;
  onCompleteScriptedMail?: (compose: MailScriptedCompose) => void;
  onQuickReplyMail?: (mailId: string) => void;
  onOpenAudioAttachment?: (mailId: string, recording: VoiceRecordingItem) => void;
}> = ({
  mails,
  scriptedCompose = null,
  autoStartScripted = false,
  repliedMailIds = [],
  savedAudioRecordingIds = [],
  completedAudioMailIds = [],
  onReadMail,
  onCloseMail,
  onSendMail,
  onCompleteScriptedMail,
  onQuickReplyMail,
  onOpenAudioAttachment,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [composing, setComposing] = useState(false);
  const [to, setTo] = useState('lieutenant.park@ggpd.gov');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [typedIndex, setTypedIndex] = useState(0);
  const completedComposeRef = useRef<string | null>(null);

  useEffect(() => {
    setTypedIndex(0);
    completedComposeRef.current = null;
  }, [scriptedCompose?.id]);

  useEffect(() => {
    if (!scriptedCompose || !autoStartScripted) return;
    if (typedIndex >= scriptedCompose.body.length) {
      if (completedComposeRef.current === scriptedCompose.id) return;
      const doneTimer = setTimeout(() => {
        if (completedComposeRef.current === scriptedCompose.id) return;
        completedComposeRef.current = scriptedCompose.id;
        onCompleteScriptedMail?.(scriptedCompose);
      }, 1100);
      return () => clearTimeout(doneTimer);
    }

    const stepDelay = typedIndex === 0 ? 450 : 18;
    const typeTimer = setTimeout(() => {
      setTypedIndex((prev) => Math.min(scriptedCompose.body.length, prev + 1));
    }, stepDelay);
    return () => clearTimeout(typeTimer);
  }, [scriptedCompose, autoStartScripted, typedIndex, onCompleteScriptedMail]);

  const selected = mails.find((m) => m.id === selectedId) ?? null;

  if (scriptedCompose) {
    const visibleBody = scriptedCompose.body.slice(0, typedIndex);
    const isTyping = typedIndex < scriptedCompose.body.length;
    const triggerSend = () => {
      if (completedComposeRef.current === scriptedCompose.id) return;
      completedComposeRef.current = scriptedCompose.id;
      onCompleteScriptedMail?.(scriptedCompose);
    };

    return (
      <div className="flex h-full flex-col bg-[#0c0c0e] pt-[90px] pb-6 text-white">
        <div className="flex items-center justify-between border-b border-white/10 px-4 pb-3">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-sky-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
            {isTyping ? 'Composing...' : 'Sending...'}
          </span>
          <span className="text-[15px] font-semibold">New Message</span>
          <button
            type="button"
            onClick={triggerSend}
            className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-blue-400 hover:text-blue-300"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{isTyping ? 'Skip & Send' : 'Send'}</span>
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
          <div className="border-b border-white/10 pb-2 text-[13.5px]">
            <span className="text-zinc-500">To: </span>
            <span className="font-medium text-sky-300">{scriptedCompose.to}</span>
          </div>
          <div className="border-b border-white/10 pb-2 text-[13.5px]">
            <span className="text-zinc-500">Subject: </span>
            <span className="font-semibold text-white">{scriptedCompose.subject}</span>
          </div>
          <div className="flex-1 whitespace-pre-line text-[13.5px] leading-relaxed text-zinc-200">
            <span>{visibleBody}</span>
            {isTyping && (
              <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-sky-400 align-middle" />
            )}
          </div>
        </div>
      </div>
    );
  }

  if (composing) {
    return (
      <div className="flex h-full flex-col bg-[#0c0c0e] pt-[90px] pb-6 text-white">
        <div className="flex items-center justify-between border-b border-white/10 px-4 pb-3">
          <button
            type="button"
            onClick={() => setComposing(false)}
            className="text-[14px] text-blue-400"
          >
            Cancel
          </button>
          <span className="text-[15px] font-semibold">New Message</span>
          <button
            type="button"
            onClick={() => {
              if (!subject.trim()) return;
              onSendMail(to, subject.trim(), body.trim());
              setComposing(false);
              setSubject('');
              setBody('');
            }}
            className="text-[14px] font-semibold text-blue-400"
          >
            Send
          </button>
        </div>
        <div className="flex-1 space-y-3 p-4">
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="To"
            className="w-full border-b border-white/10 bg-transparent pb-2 text-[14px] outline-none"
          />
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="w-full border-b border-white/10 bg-transparent pb-2 text-[14px] outline-none"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your email..."
            rows={10}
            className="w-full resize-none bg-transparent text-[14px] outline-none placeholder:text-zinc-500"
          />
        </div>
      </div>
    );
  }

  if (selected) {
    const attachment = selected.audioAttachment;
    const isAudioCompleted = completedAudioMailIds.includes(selected.id);
    const isAudioSaved = attachment
      ? savedAudioRecordingIds.includes(attachment.id)
      : false;
    const hasReplied = repliedMailIds.includes(selected.id);

    return (
      <div className="flex h-full flex-col bg-[#0c0c0e] pt-[90px] pb-6 text-white">
        <div className="flex items-center justify-between border-b border-white/10 px-3 pb-3">
          <button
            type="button"
            onClick={() => {
              onCloseMail?.(selected.id);
              setSelectedId(null);
            }}
            className="inline-flex items-center gap-1 text-[14px] font-medium text-blue-400"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Inbox</span>
          </button>
          <span className="text-[12px] text-zinc-400">{selected.time}</span>
        </div>
        <div className="no-scrollbar flex-1 overflow-y-auto p-4">
          <h2 className="text-[19px] font-bold">{selected.subject}</h2>
          <p className="mt-1 text-[13px] text-zinc-400">
            From: <span className="text-white">{selected.from}</span> ({selected.email})
          </p>
          <div className="mt-5 whitespace-pre-line text-[14.5px] leading-relaxed text-zinc-200">
            {selected.body}
          </div>

          {selected.quickReplyLabel && (
            <div className="mt-5 border-t border-white/10 pt-4">
              {hasReplied ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-[12.5px] font-medium text-emerald-300">
                  Reply sent to Inspector Kang
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onQuickReplyMail?.(selected.id)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-blue-500 active:scale-[0.99]"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>{selected.quickReplyLabel}</span>
                </button>
              )}
            </div>
          )}

          {attachment && (
            <div className="mt-5 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => onOpenAudioAttachment?.(selected.id, attachment)}
                className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#13151d] p-4 text-left transition-colors hover:border-red-500/40 hover:bg-[#181b25] active:scale-[0.99]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
                    <Mic className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-white">
                      {attachment.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-zinc-400">
                      Voice File · {formatMailAudioTime(attachment.durationSeconds)} ·{' '}
                      {isAudioCompleted
                        ? 'Statement Heard'
                        : isAudioSaved
                        ? 'Saved to Voice Memos'
                        : 'Tap to open in Voice Memos'}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold text-red-400">
                  <span>{isAudioCompleted ? 'Listen' : 'Open'}</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </button>
              {(isAudioSaved || isAudioCompleted) && (
                <p className="mt-2 px-1 text-[11.5px] font-medium text-emerald-400">
                  Saved to Sanghyeok&apos;s Voice Memos files ✓
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-[#0c0c0e] pt-[90px] pb-6 text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-4 pb-3">
        <h1 className="text-[28px] font-bold">Inbox</h1>
        <button
          type="button"
          onClick={() => setComposing(true)}
          aria-label="Compose Email"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/20 text-blue-400"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>
      <div className="no-scrollbar flex-1 divide-y divide-white/10 overflow-y-auto">
        {mails.map((mail) => (
          <button
            key={mail.id}
            type="button"
            onClick={() => {
              onReadMail(mail.id);
              setSelectedId(mail.id);
            }}
            className="flex w-full items-start gap-3 px-4 py-3.5 text-left hover:bg-white/5"
          >
            <div className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-transparent">
              {mail.unread && <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[15px] font-semibold">{mail.from}</span>
                <span className="shrink-0 text-[12px] text-zinc-400">{mail.time}</span>
              </div>
              <p className="truncate text-[13.5px] font-medium text-zinc-200">
                {mail.subject}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[12.5px] text-zinc-400">
                {mail.preview}
              </p>
              {mail.audioAttachment && (
                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-[11px] font-medium text-red-300">
                  <Mic className="h-3 w-3 shrink-0" />
                  <span>Voice File Attached</span>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 3. WEATHER ---------------- */
export const WeatherApp: React.FC<{
  selectedCity: WeatherCity | null;
  tempUnit: 'C' | 'F';
  onSelectCity: (city: WeatherCity | null) => void;
  onToggleUnit: () => void;
}> = ({ selectedCity, tempUnit, onSelectCity, onToggleUnit }) => {
  const formatTemp = (c: number) =>
    tempUnit === 'F' ? Math.round((c * 9) / 5 + 32) : c;

  return (
    <div
      className="no-scrollbar flex h-full flex-col overflow-y-auto px-4 pt-[90px] pb-8 text-white"
      style={{
        background: 'linear-gradient(180deg, #1d4e89 0%, #3d72b4 55%, #162e52 100%)',
      }}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-[26px] font-bold">Weather</h1>
        <button
          type="button"
          onClick={onToggleUnit}
          className="rounded-full bg-white/15 px-3 py-1 text-[13px] font-semibold"
        >
          °{tempUnit}
        </button>
      </div>

      {selectedCity ? (
        <div className="mt-5 rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[22px] font-semibold">{selectedCity.name}</p>
              <p className="text-[14px] text-white/80">{selectedCity.condition}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectCity(null)}
              className="rounded-full bg-black/25 px-2.5 py-1 text-[11px] text-white/80"
            >
              Clear Widget
            </button>
          </div>
          <div className="mt-3 text-[54px] font-light leading-none tabular-nums">
            {formatTemp(selectedCity.tempC)}°
          </div>
          <p className="mt-2 text-[13px] text-white/80 tabular-nums">
            H:{formatTemp(selectedCity.highC)}° · L:{formatTemp(selectedCity.lowC)}°
          </p>

          <div className="mt-5 grid grid-cols-5 gap-2 border-t border-white/15 pt-4 text-center">
            {selectedCity.hourly.map((h) => (
              <div key={h.time} className="flex flex-col items-center gap-1.5 text-[12px]">
                <span className="text-white/75">{h.time}</span>
                {h.icon === 'sun' ? (
                  <Sun className="h-4 w-4 text-amber-300" />
                ) : h.icon === 'rain' ? (
                  <CloudRain className="h-4 w-4 text-sky-200" />
                ) : (
                  <Cloud className="h-4 w-4 text-white" />
                )}
                <span className="font-semibold tabular-nums">
                  {formatTemp(h.tempC)}°
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-[24px] border border-white/15 bg-white/10 p-5 text-center backdrop-blur-xl">
          <Cloud className="mx-auto h-9 w-9 text-white/80" />
          <p className="mt-2 text-[15px] font-semibold">No forecast added</p>
          <p className="mt-1 text-[12.5px] text-white/75">
            Tap a city below to display live weather on the Home Screen widget.
          </p>
        </div>
      )}

      <p className="mt-6 mb-2 text-[12px] font-semibold tracking-wide text-white/70">
        SELECT LOCATION
      </p>
      <div className="space-y-2.5">
        {AVAILABLE_WEATHER_CITIES.map((city) => {
          const active = selectedCity?.id === city.id;
          return (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelectCity(city)}
              className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                active
                  ? 'border-white bg-white/25'
                  : 'border-white/10 bg-black/20 hover:bg-black/30'
              }`}
            >
              <div>
                <p className="text-[16px] font-semibold">{city.name}</p>
                <p className="text-[12.5px] text-white/75">{city.condition}</p>
              </div>
              <span className="text-[28px] font-light tabular-nums">
                {formatTemp(city.tempC)}°
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- 4. CALENDAR ---------------- */
export const CalendarApp: React.FC<{
  events: CalendarEvent[];
  onAddEvent: (day: number, title: string, time: string, location: string) => void;
  chapterNumber?: number;
  currentDay?: number;
}> = ({ events, onAddEvent, chapterNumber = 1, currentDay }) => {
  const isDecember = chapterNumber >= 16;
  const isNovember = chapterNumber >= 12 && !isDecember;
  const todayDay = currentDay ?? (isDecember ? 12 : isNovember ? 1 : 22);
  const [selectedDay, setSelectedDay] = useState(todayDay);
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('18:00');

  useEffect(() => {
    setSelectedDay(todayDay);
  }, [todayDay, isNovember, isDecember]);

  const activeMonth = isDecember ? 'dec' : isNovember ? 'nov' : 'oct';
  const monthEvents = events.filter((e) => (e.month ?? 'oct') === activeMonth);
  const dayEvents = monthEvents.filter((e) => e.day === selectedDay);
  const leadingEmptySlots = isDecember ? 2 : isNovember ? 0 : 4;
  const daysInMonth = isNovember ? 30 : 31;

  return (
    <div className="flex h-full flex-col bg-[#111114] pt-[90px] pb-6 text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-4 pb-3">
        <div>
          <p className="text-[12px] font-semibold text-[#ff453a]">
            {isDecember ? 'DECEMBER 2026' : isNovember ? 'NOVEMBER 2026' : 'OCTOBER 2026'}
          </p>
          <h1 className="text-[24px] font-bold">Calendar</h1>
        </div>
        <button
          type="button"
          onClick={() => setAdding((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff453a]/20 text-[#ff453a]"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      {/* Month Grid */}
      <div className="px-4 pt-3">
        <div className="grid grid-cols-7 text-center text-[11px] font-medium text-zinc-500">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-7 gap-y-1.5 text-center text-[14px] tabular-nums">
          {/* Oct 1, 2026 is Thursday -> 4 empty slots; Nov 1, 2026 is Sunday -> 0 empty slots; Dec 1, 2026 is Tuesday -> 2 empty slots */}
          {Array.from({ length: leadingEmptySlots }).map((_, i) => (
            <span key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const hasEvent = monthEvents.some((e) => e.day === day);
            const isSelected = selectedDay === day;
            const isToday = day === todayDay;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className="relative mx-auto flex h-9 w-9 flex-col items-center justify-center rounded-full"
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full font-medium ${
                    isSelected
                      ? 'bg-[#ff453a] text-white'
                      : isToday
                        ? 'text-[#ff453a]'
                        : 'text-white'
                  }`}
                >
                  {day}
                </span>
                {hasEvent && !isSelected && (
                  <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-zinc-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {adding && (
        <div className="mx-4 mt-3 space-y-2 rounded-2xl bg-[#1c1c1e] p-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event title"
            className="w-full rounded-lg bg-black/40 px-3 py-2 text-[13px] outline-none"
          />
          <div className="flex gap-2">
            <input
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Time"
              className="w-24 rounded-lg bg-black/40 px-3 py-2 text-[13px] outline-none tabular-nums"
            />
            <button
              type="button"
              onClick={() => {
                if (!title.trim()) return;
                onAddEvent(selectedDay, title.trim(), time, 'Added on device');
                setTitle('');
                setAdding(false);
              }}
              className="flex-1 rounded-lg bg-[#ff453a] py-2 text-[13px] font-semibold"
            >
              Add to {isNovember ? 'Nov' : 'Oct'} {selectedDay}
            </button>
          </div>
        </div>
      )}

      <div className="no-scrollbar mt-4 flex-1 space-y-2.5 overflow-y-auto px-4">
        <p className="text-[12px] font-semibold text-zinc-400">
          {isNovember ? 'November' : 'October'} {selectedDay}
        </p>
        {dayEvents.length === 0 ? (
          <p className="text-[13.5px] text-zinc-500">No events scheduled.</p>
        ) : (
          dayEvents.map((ev) => (
            <div
              key={ev.id}
              className="flex items-center justify-between rounded-2xl bg-[#1c1c1e] px-4 py-3"
            >
              <div>
                <p className="text-[14.5px] font-semibold">{ev.title}</p>
                <p className="text-[12px] text-zinc-400">{ev.location}</p>
              </div>
              <span
                className="text-[13px] font-semibold tabular-nums"
                style={{ color: ev.color }}
              >
                {ev.time}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

/* ---------------- 5. NOTES ---------------- */
function renderNoteInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
      <strong key={idx} className="font-bold text-white">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

function isNoteSectionOrDayHeading(rawLine: string): boolean {
  const line = rawLine.trim();
  if (!line) return false;
  if (line.startsWith('**') && line.endsWith('**') && line.indexOf('**', 2) === line.length - 2) {
    return true;
  }
  const stripped = line.replace(/\*\*/g, '').trim();
  if (/^(?:Day\s+\d+|Chapter\s+\d+)\b/i.test(stripped) && !stripped.startsWith('-')) {
    return true;
  }
  if (/^[A-Z][A-Za-z0-9\s/()'’&-]{1,50}:$/.test(stripped) && !/^(?:Cause|Name|Age|Status|Time|Date):/i.test(stripped)) {
    return true;
  }
  // All-caps header (allowing parenthetical date/age hints like (Sept 20 · ...))
  const withoutParens = stripped.replace(/\([^)]*\)/g, '').trim();
  const letters = withoutParens.replace(/[^A-Za-z]/g, '');
  if (letters.length >= 4 && letters === letters.toUpperCase() && !stripped.startsWith('-')) {
    return true;
  }
  return false;
}

function renderFormattedNoteLine(rawLine: string, lineIdx: number): React.ReactNode {
  const line = rawLine.trim();
  if (!line) return null;

  if (isNoteSectionOrDayHeading(line)) {
    const clean = line.replace(/^\*\*(.*)\*\*$/, '$1');
    return (
      <p
        key={lineIdx}
        className="text-[15.5px] font-bold leading-snug tracking-tight text-white"
      >
        {renderNoteInlineBold(clean)}
      </p>
    );
  }

  if (line.startsWith('- ')) {
    const content = line.slice(2).trim();
    const labelMatch = content.match(/^([^:—]+?:\s*)(.+)$/);
    return (
      <div
        key={lineIdx}
        className="flex items-start gap-2.5 pl-0.5 text-[14.5px] leading-[1.7] text-zinc-200"
      >
        <span className="mt-[2px] text-[#ffd60a]/85">•</span>
        <span className="flex-1">
          {labelMatch ? (
            <>
              <span className="font-semibold text-white">{renderNoteInlineBold(labelMatch[1])}</span>
              {renderNoteInlineBold(labelMatch[2])}
            </>
          ) : (
            renderNoteInlineBold(content)
          )}
        </span>
      </div>
    );
  }

  const fieldMatch = line.match(
    /^((?:Cause\s*\/\s*Status|Cause of death|Name|Age|Status|Location|Witness|Outcome|Update)\s*:\s*)(.+)$/i
  );
  if (fieldMatch) {
    return (
      <p key={lineIdx} className="text-[14.5px] leading-[1.7] text-zinc-300">
        <span className="font-semibold text-zinc-100">{fieldMatch[1]}</span>
        {renderNoteInlineBold(fieldMatch[2])}
      </p>
    );
  }

  return (
    <p key={lineIdx} className="text-[14.5px] leading-[1.7] text-zinc-200">
      {renderNoteInlineBold(line)}
    </p>
  );
}

export const NotesApp: React.FC<{
  notes: NoteItem[];
  readOnly?: boolean;
  soundMuted?: boolean;
  onSaveNote: (note: NoteItem) => void;
  onCreateNote: () => NoteItem;
  onDeleteNote: (id: string) => void;
}> = ({
  notes,
  readOnly = false,
  soundMuted = false,
  onSaveNote,
  onCreateNote,
  onDeleteNote,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isEditingContent, setIsEditingContent] = useState(false);
  const [query, setQuery] = useState('');
  const detailScrollRef = useRef<HTMLDivElement>(null);

  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.body.toLowerCase().includes(query.toLowerCase())
  );

  const editingNote = notes.find((n) => n.id === editingId) ?? null;

  useEffect(() => {
    if (editingId && detailScrollRef.current) {
      detailScrollRef.current.scrollTop = 0;
    }
  }, [editingId]);

  if (editingNote) {
    const paragraphs = (editingNote.body || '')
      .replace(/\r\n/g, '\n')
      .split(/\n\s*\n+/)
      .map((block) => block.split('\n').filter((l) => l.trim().length > 0))
      .filter((lines) => lines.length > 0);

    const orderedNotes = filtered.some((n) => n.id === editingNote.id)
      ? filtered
      : notes;
    const currentIndex = orderedNotes.findIndex((n) => n.id === editingNote.id);
    // notes are sorted newest-chapter-first, so index + 1 is earlier (anterior)
    // and index - 1 is later (sucessor)
    const prevNote =
      currentIndex >= 0 && currentIndex < orderedNotes.length - 1
        ? orderedNotes[currentIndex + 1]
        : null;
    const nextNote = currentIndex > 0 ? orderedNotes[currentIndex - 1] : null;
    const chronologicalPos =
      currentIndex >= 0 ? orderedNotes.length - currentIndex : 1;

    return (
      <div className="flex h-full flex-col bg-[#121214] pt-[90px] pb-6 text-white">
        <div className="flex items-center justify-between border-b border-white/10 px-4 pb-3">
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setIsEditingContent(false);
            }}
            className="inline-flex items-center gap-1 text-[14px] font-medium text-[#ffd60a]"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Notes</span>
          </button>
          {!readOnly && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsEditingContent((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-full bg-[#ffd60a]/15 px-3 py-1 text-[12.5px] font-semibold text-[#ffd60a] transition-colors hover:bg-[#ffd60a]/25"
              >
                {isEditingContent ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Done</span>
                  </>
                ) : (
                  <>
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteNote(editingNote.id);
                  setEditingId(null);
                  setIsEditingContent(false);
                }}
                className="text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {isEditingContent && !readOnly ? (
          <div className="flex flex-1 flex-col p-4">
            <input
              value={editingNote.title}
              onChange={(e) => {
                onSaveNote({ ...editingNote, title: e.target.value, updatedAt: 'Just now' });
              }}
              placeholder="Title"
              className="bg-transparent text-[22px] font-bold text-white outline-none"
            />
            <textarea
              value={editingNote.body}
              onChange={(e) => {
                onSaveNote({ ...editingNote, body: e.target.value, updatedAt: 'Just now' });
              }}
              placeholder="Start typing..."
              className="mt-3 flex-1 resize-none bg-transparent text-[15px] leading-[1.7] text-zinc-200 outline-none"
            />
          </div>
        ) : (
          <>
            <div
              ref={detailScrollRef}
              className="no-scrollbar flex-1 overflow-y-auto px-5 pt-4 pb-6"
            >
              <h2 className="text-[22px] font-bold leading-snug tracking-tight text-white">
                {editingNote.title || 'Untitled Note'}
              </h2>
              {editingNote.updatedAt && (
                <p className="mt-1 text-[12px] font-medium text-[#ffd60a]/80">
                  {editingNote.updatedAt}
                </p>
              )}
              <div className="mt-3.5 border-t border-white/10 pt-4">
                {paragraphs.length === 0 ? (
                  <p className="text-[14px] italic text-zinc-500">Empty note</p>
                ) : (
                  <div className="space-y-5">
                    {paragraphs.map((lines, pIdx) => (
                      <div key={pIdx} className="space-y-2">
                        {lines.map((line, lIdx) => renderFormattedNoteLine(line, lIdx))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {orderedNotes.length > 1 && (
              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-white/10 bg-[#121214] px-4 pt-2.5 pb-1">
                <button
                  type="button"
                  disabled={!prevNote}
                  onClick={() => {
                    if (!prevNote) return;
                    if (!soundMuted) playPageTurnSound('prev');
                    setIsEditingContent(false);
                    setEditingId(prevNote.id);
                  }}
                  aria-label="Previous note"
                  className="inline-flex h-9 items-center gap-1 rounded-full border border-white/10 bg-[#1c1c1e] px-3 text-[12.5px] font-semibold whitespace-nowrap text-[#ffd60a] transition-colors hover:bg-[#262629] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" />
                  <span>Previous</span>
                </button>

                <span className="text-[11.5px] font-medium text-zinc-400 tabular-nums">
                  {chronologicalPos} / {orderedNotes.length}
                </span>

                <button
                  type="button"
                  disabled={!nextNote}
                  onClick={() => {
                    if (!nextNote) return;
                    if (!soundMuted) playPageTurnSound('next');
                    setIsEditingContent(false);
                    setEditingId(nextNote.id);
                  }}
                  aria-label="Next note"
                  className="inline-flex h-9 items-center gap-1 rounded-full border border-white/10 bg-[#1c1c1e] px-3 text-[12.5px] font-semibold whitespace-nowrap text-[#ffd60a] transition-colors hover:bg-[#262629] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-[#121214] px-4 pt-[90px] pb-6 text-white">
      <div className="flex items-center justify-between">
        <h1 className="text-[30px] font-bold">Notes</h1>
        {!readOnly && (
          <button
            type="button"
            onClick={() => {
              const created = onCreateNote();
              setEditingId(created.id);
              setIsEditingContent(true);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffd60a]/20 text-[#ffd60a]"
          >
            <Plus className="h-5 w-5" />
          </button>
        )}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#1c1c1e] px-3 py-2">
        <Search className="h-4 w-4 text-zinc-500" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes"
          className="w-full bg-transparent text-[14px] outline-none placeholder:text-zinc-500"
        />
      </div>
      <div className="no-scrollbar mt-4 flex-1 space-y-3 overflow-y-auto pb-2">
        {filtered.map((note) => (
          <button
            key={note.id}
            type="button"
            onClick={() => {
              setEditingId(note.id);
              setIsEditingContent(false);
            }}
            className="w-full rounded-2xl bg-[#1c1c1e] p-3.5 text-left transition-colors hover:bg-[#262629]"
          >
            <p className="truncate text-[15px] font-semibold text-white">
              {note.title || 'Untitled Note'}
            </p>
            <p className="mt-1 truncate text-[13px] text-zinc-400">
              {note.updatedAt} · {note.body.replace(/\*\*/g, '').replace(/\n+/g, ' ')}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

/* ---------------- 6. MAPS ---------------- */
interface CityMapPin {
  id: string;
  name: string;
  shortLabel: string;
  category: 'campus' | 'shops' | 'city';
  x: number;
  y: number;
  etaFromDorm: string;
  etaFromDowntown: string;
}

const MAP_WORLD_W = 2600;
const MAP_WORLD_H = 1760;

const MAP_PINS: CityMapPin[] = [
  // Dorms row (100 - 200 - 300 in sequential order)
  {
    id: 'dorms-100',
    name: 'Dorms 100',
    shortLabel: 'Dorms 100',
    category: 'campus',
    x: 92,
    y: 472,
    etaFromDorm: '180 m · 2 min walk',
    etaFromDowntown: '3.8 km · 11 min drive',
  },
  {
    id: 'dorms-200',
    name: 'Dorms 200',
    shortLabel: 'Dorms 200',
    category: 'campus',
    x: 184,
    y: 472,
    etaFromDorm: '90 m · 1 min walk',
    etaFromDowntown: '3.7 km · 11 min drive',
  },
  {
    id: 'dorm',
    name: 'Dorms 300',
    shortLabel: 'Dorms 300',
    category: 'campus',
    x: 276,
    y: 472,
    etaFromDorm: 'Gyeong-gwan University · West Dorms',
    etaFromDowntown: '3.6 km · 11 min drive',
  },

  // Campus Dorms 400, 500, 600 side by side
  {
    id: 'dorms-400',
    name: 'Dorms 400',
    shortLabel: 'Dorms 400',
    category: 'campus',
    x: 590,
    y: 472,
    etaFromDorm: '480 m · 6 min walk',
    etaFromDowntown: '3.1 km · 9 min drive',
  },
  {
    id: 'dorms-500',
    name: 'Dorms 500',
    shortLabel: 'Dorms 500',
    category: 'campus',
    x: 682,
    y: 472,
    etaFromDorm: '560 m · 7 min walk',
    etaFromDowntown: '3.2 km · 9 min drive',
  },
  {
    id: 'dorms-600',
    name: 'Dorms 600',
    shortLabel: 'Dorms 600',
    category: 'campus',
    x: 774,
    y: 472,
    etaFromDorm: '640 m · 8 min walk',
    etaFromDowntown: '3.3 km · 10 min drive',
  },

  // University Academic Buildings, Quad, Sports Court & Restaurant
  {
    id: 'humanities',
    name: 'Humanities Building',
    shortLabel: 'Humanities',
    category: 'campus',
    x: 215,
    y: 562,
    etaFromDorm: '220 m · 3 min walk',
    etaFromDowntown: '3.5 km · 10 min drive',
  },
  {
    id: 'arts',
    name: 'Arts Building',
    shortLabel: 'Arts',
    category: 'campus',
    x: 365,
    y: 562,
    etaFromDorm: '310 m · 4 min walk',
    etaFromDowntown: '3.4 km · 10 min drive',
  },
  {
    id: 'business',
    name: 'Business Building',
    shortLabel: 'Business',
    category: 'campus',
    x: 525,
    y: 562,
    etaFromDorm: '430 m · 5 min walk',
    etaFromDowntown: '3.3 km · 9 min drive',
  },
  {
    id: 'univ-restaurant',
    name: 'University Restaurant',
    shortLabel: 'Univ. Restaurant',
    category: 'campus',
    x: 690,
    y: 562,
    etaFromDorm: '550 m · 7 min walk',
    etaFromDowntown: '3.4 km · 10 min drive',
  },
  {
    id: 'university',
    name: 'Main Quad',
    shortLabel: 'Main Quad',
    category: 'campus',
    x: 445,
    y: 650,
    etaFromDorm: '380 m · 5 min walk',
    etaFromDowntown: '3.6 km · 11 min drive',
  },
  {
    id: 'sciences',
    name: 'Sciences Building',
    shortLabel: 'Sciences',
    category: 'campus',
    x: 215,
    y: 740,
    etaFromDorm: '340 m · 4 min walk',
    etaFromDowntown: '3.8 km · 11 min drive',
  },
  {
    id: 'health',
    name: 'Health Sciences Building',
    shortLabel: 'Health Sci',
    category: 'campus',
    x: 375,
    y: 740,
    etaFromDorm: '420 m · 5 min walk',
    etaFromDowntown: '3.8 km · 11 min drive',
  },
  {
    id: 'esports',
    name: 'Esports Building',
    shortLabel: 'Esports',
    category: 'campus',
    x: 545,
    y: 740,
    etaFromDorm: '520 m · 6 min walk',
    etaFromDowntown: '3.9 km · 12 min drive',
  },
  {
    id: 'campus-court',
    name: 'University Sports Court',
    shortLabel: 'Sports Court',
    category: 'campus',
    x: 695,
    y: 740,
    etaFromDorm: '620 m · 7 min walk',
    etaFromDowntown: '4.0 km · 12 min drive',
  },

  // Shops, Cafes & Bistros around the City
  {
    id: 'shopping',
    name: 'Seongnam Shopping Mall',
    shortLabel: 'Shopping Mall',
    category: 'shops',
    x: 405,
    y: 160,
    etaFromDorm: '3.4 km · 10 min drive',
    etaFromDowntown: '450 m · 5 min walk',
  },
  {
    id: 'market',
    name: 'Seongnam Street Shops',
    shortLabel: 'Street Shops',
    category: 'shops',
    x: 675,
    y: 196,
    etaFromDorm: '3.9 km · 11 min drive',
    etaFromDowntown: '420 m · 5 min walk',
  },
  {
    id: 'cafe',
    name: 'Terrace Cafe',
    shortLabel: 'Terrace Cafe',
    category: 'shops',
    x: 385,
    y: 280,
    etaFromDorm: '2.1 km · 7 min drive',
    etaFromDowntown: '1.2 km · 4 min drive',
  },
  {
    id: 'minimarket',
    name: '24h Minimarket',
    shortLabel: 'Minimarket',
    category: 'shops',
    x: 215,
    y: 344,
    etaFromDorm: '1.1 km · 4 min drive',
    etaFromDowntown: '2.5 km · 8 min drive',
  },
  {
    id: 'bookshop',
    name: 'Corner Bookshop & Cafe',
    shortLabel: 'Bookshop Cafe',
    category: 'shops',
    x: 108,
    y: 392,
    etaFromDorm: '780 m · 9 min walk',
    etaFromDowntown: '2.9 km · 9 min drive',
  },
  {
    id: 'bistro',
    name: 'Riverside Bistro',
    shortLabel: 'Riverside Bistro',
    category: 'shops',
    x: 755,
    y: 374,
    etaFromDorm: '1.6 km · 5 min drive',
    etaFromDowntown: '2.3 km · 7 min drive',
  },

  // City Landmarks, Hospital, Police & Vast Rear Woods
  {
    id: 'precinct',
    name: 'Gyeong-gwan Central Precinct',
    shortLabel: 'Police Stn',
    category: 'city',
    x: 110,
    y: 140,
    etaFromDorm: '3.5 km · 10 min drive',
    etaFromDowntown: '2.5 km · 7 min drive',
  },
  {
    id: 'park',
    name: 'Gyeong-gwan Park',
    shortLabel: 'Park Sector',
    category: 'city',
    x: 275,
    y: 78,
    etaFromDorm: '4.3 km · 12 min drive',
    etaFromDowntown: '1.9 km · 6 min drive',
  },
  {
    id: 'downtown',
    name: 'Downtown Gyeong-gwan',
    shortLabel: 'City Center',
    category: 'city',
    x: 545,
    y: 155,
    etaFromDorm: '3.6 km · 11 min drive',
    etaFromDowntown: 'Seongnam-ro · City Center',
  },
  {
    id: 'allstar',
    name: 'AllStar Rehearsal Garage',
    shortLabel: 'AllStar Garage',
    category: 'city',
    x: 748,
    y: 80,
    etaFromDorm: '5.5 km · 15 min drive',
    etaFromDowntown: '2.2 km · 6 min drive',
  },
  {
    id: 'hospital',
    name: 'Gyeong-gwan General Hospital',
    shortLabel: 'Hospital',
    category: 'city',
    x: 745,
    y: 274,
    etaFromDorm: '2.3 km · 7 min drive',
    etaFromDowntown: '1.8 km · 6 min drive',
  },
  {
    id: 'residential',
    name: 'Seongnam Residential District',
    shortLabel: 'Residential',
    category: 'city',
    x: 1145,
    y: 272,
    etaFromDorm: '2.9 km · 9 min drive',
    etaFromDowntown: '2.2 km · 7 min drive',
  },
  {
    id: 'seongnam-flats',
    name: 'Dorm 500',
    shortLabel: 'Dorm 500',
    category: 'city',
    x: 928,
    y: 370,
    etaFromDorm: '2.5 km · 7 min drive',
    etaFromDowntown: '2.0 km · 6 min drive',
  },
  {
    id: 'woods',
    name: 'Campus Woods',
    shortLabel: 'Campus Woods',
    category: 'city',
    x: 465,
    y: 1090,
    etaFromDorm: '1.6 km · 20 min hike',
    etaFromDowntown: '5.3 km · 17 min drive + trail',
  },
  {
    id: 'ridge',
    name: 'Seongnam Forest Ridge',
    shortLabel: 'Forest Ridge',
    category: 'city',
    x: 280,
    y: 1385,
    etaFromDorm: '2.7 km · 34 min hike',
    etaFromDowntown: '6.4 km · 22 min drive + trail',
  },
  {
    id: 'east-woods-trail',
    name: 'Eastern Forest Trail (Km 4)',
    shortLabel: 'East Woods · 4km',
    category: 'city',
    x: 1685,
    y: 985,
    etaFromDorm: '4.4 km · 55 min hike',
    etaFromDowntown: '6.8 km · 18 min drive + trail',
  },
  {
    id: 'far-east-woods',
    name: 'Far Eastern Timberline (Km 7)',
    shortLabel: 'Deep East · 7km',
    category: 'city',
    x: 2320,
    y: 720,
    etaFromDorm: '7.1 km · 1h 30m hike',
    etaFromDowntown: '8.9 km · 24 min drive + trail',
  },
  {
    id: 'city-exit',
    name: 'Gyeong-gwan East Exit Highway',
    shortLabel: 'City Exit Hwy →',
    category: 'city',
    x: 2010,
    y: 344,
    etaFromDorm: '5.5 km · 13 min drive',
    etaFromDowntown: '4.8 km · 11 min drive',
  },
];

const SUHWAN_LIVE_PIN: CityMapPin = {
  id: 'suhwan-shed',
  name: 'Suhwan & Mingyu · Live Location (Deep Woods)',
  shortLabel: 'Suhwan · Live',
  category: 'city',
  x: 1435,
  y: 1065,
  etaFromDorm: '3.8 km · 48 min hike',
  etaFromDowntown: '6.1 km · 16 min drive + trail',
};

const SANGHYEOK_TRAIL_PIN: CityMapPin = {
  id: 'sanghyeok-trail',
  name: 'Sanghyeok · Live Route (~3.1 km off Woods Road)',
  shortLabel: 'Sanghyeok · 3km',
  category: 'city',
  x: 1120,
  y: 1020,
  etaFromDorm: '3.1 km · 38 min hike',
  etaFromDowntown: '5.3 km · 14 min drive + trail',
};

export const MapsApp: React.FC<{
  chapter?: number;
  showSuhwanLive?: boolean;
  showSanghyeokLive?: boolean;
  initialFocusPinId?: string | null;
}> = ({
  chapter: _chapter = 1,
  showSuhwanLive = false,
  showSanghyeokLive = false,
  initialFocusPinId = null,
}) => {
  const allPins = useMemo(() => {
    const extra: CityMapPin[] = [];
    if (showSuhwanLive) extra.push(SUHWAN_LIVE_PIN);
    if (showSanghyeokLive) extra.push(SANGHYEOK_TRAIL_PIN);
    return extra.length > 0 ? [...MAP_PINS, ...extra] : MAP_PINS;
  }, [showSuhwanLive, showSanghyeokLive]);
  const [selectedPinId, setSelectedPinId] = useState(
    initialFocusPinId && allPins.some((p) => p.id === initialFocusPinId)
      ? initialFocusPinId
      : 'university'
  );
  const [zoom, setZoom] = useState(0.75);
  const [pan, setPan] = useState({ x: -120, y: -220 });
  const [isDragging, setIsDragging] = useState(false);
  const [animateTransform, setAnimateTransform] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const suppressClickRef = useRef(false);
  const animTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
    moved: boolean;
  } | null>(null);
  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);
  zoomRef.current = zoom;
  panRef.current = pan;

  const triggerSmoothTransition = useCallback(() => {
    setAnimateTransform(true);
    if (animTimerRef.current !== null) {
      window.clearTimeout(animTimerRef.current);
    }
    animTimerRef.current = window.setTimeout(() => {
      setAnimateTransform(false);
      animTimerRef.current = null;
    }, 240);
  }, []);

  useEffect(() => {
    return () => {
      if (animTimerRef.current !== null) {
        window.clearTimeout(animTimerRef.current);
      }
    };
  }, []);

  const clampPan = useCallback(
    (x: number, y: number, targetZoom: number) => {
      const el = viewportRef.current;
      const vw = el?.clientWidth || 350;
      const vh = el?.clientHeight || 420;
      const scaledW = MAP_WORLD_W * targetZoom;
      const scaledH = MAP_WORLD_H * targetZoom;
      const pad = 48;
      const minX = scaledW > vw ? vw - scaledW - pad : (vw - scaledW) / 2 - pad;
      const maxX = scaledW > vw ? pad : (vw - scaledW) / 2 + pad;
      const minY = scaledH > vh ? vh - scaledH - pad : (vh - scaledH) / 2 - pad;
      const maxY = scaledH > vh ? pad : (vh - scaledH) / 2 + pad;
      return {
        x: Math.max(minX, Math.min(maxX, x)),
        y: Math.max(minY, Math.min(maxY, y)),
      };
    },
    []
  );

  const centerOnPoint = useCallback(
    (wx: number, wy: number, targetZoom?: number, smooth = true) => {
      const el = viewportRef.current;
      const vw = el?.clientWidth || 350;
      const vh = el?.clientHeight || 420;
      const z = targetZoom ?? zoomRef.current;
      const rawX = vw / 2 - wx * z;
      const rawY = vh / 2 - wy * z;
      if (smooth) triggerSmoothTransition();
      setPan(clampPan(rawX, rawY, z));
    },
    [clampPan, triggerSmoothTransition]
  );

  useLayoutEffect(() => {
    const focusPin = initialFocusPinId
      ? allPins.find((p) => p.id === initialFocusPinId)
      : undefined;
    const startPin =
      focusPin ??
      allPins.find((p) => p.id === 'university') ??
      allPins[0];
    const initialZoom = focusPin ? 0.65 : 0.75;
    setZoom(initialZoom);
    if (focusPin) {
      setSelectedPinId(focusPin.id);
      centerOnPoint(focusPin.x, focusPin.y, initialZoom, false);
    } else {
      centerOnPoint(startPin.x, startPin.y, initialZoom, false);
    }
  }, [initialFocusPinId, allPins, centerOnPoint]);

  useEffect(() => {
    if (initialFocusPinId && allPins.some((p) => p.id === initialFocusPinId)) {
      setSelectedPinId(initialFocusPinId);
      return;
    }
    setSelectedPinId('university');
  }, [initialFocusPinId, allPins]);

  const applyZoomAroundCenter = useCallback(
    (nextZoomRaw: number, smooth = true) => {
      const nextZ = Math.max(0.22, Math.min(1.85, Number(nextZoomRaw.toFixed(2))));
      const el = viewportRef.current;
      const vw = el?.clientWidth || 350;
      const vh = el?.clientHeight || 420;
      const currZ = zoomRef.current;
      const currPan = panRef.current;
      const worldCenterX = (vw / 2 - currPan.x) / currZ;
      const worldCenterY = (vh / 2 - currPan.y) / currZ;
      const nextX = vw / 2 - worldCenterX * nextZ;
      const nextY = vh / 2 - worldCenterY * nextZ;
      if (smooth) triggerSmoothTransition();
      setZoom(nextZ);
      setPan(clampPan(nextX, nextY, nextZ));
    },
    [clampPan, triggerSmoothTransition]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('button')) return;
    setAnimateTransform(false);
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPanX: panRef.current.x,
      startPanY: panRef.current.y,
      moved: false,
    };
  };

  useEffect(() => {
    const handleWindowPointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || !drag.active || drag.pointerId !== e.pointerId) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) > 5) {
        drag.moved = true;
        setIsDragging(true);
      }
      if (drag.moved) {
        setPan(clampPan(drag.startPanX + dx, drag.startPanY + dy, zoomRef.current));
      }
    };

    const handleWindowPointerUp = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      if (drag.moved) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 60);
      }
      dragStateRef.current = null;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);
    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    };
  }, [clampPan]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setAnimateTransform(false);
      if (e.ctrlKey || e.metaKey) {
        const delta = -e.deltaY * 0.0028;
        applyZoomAroundCenter(zoomRef.current + delta, false);
        return;
      }
      const nextX = panRef.current.x - e.deltaX;
      const nextY = panRef.current.y - e.deltaY;
      setPan(clampPan(nextX, nextY, zoomRef.current));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
    };
  }, [applyZoomAroundCenter, clampPan]);

  const selectedPin =
    allPins.find((p) => p.id === selectedPinId) ??
    allPins.find((p) => p.id === 'university') ??
    allPins[0];
  const locationSubtitle =
    selectedPin.id === 'suhwan-shed'
      ? 'Deep Woods · Live Location'
      : selectedPin.id === 'sanghyeok-trail'
      ? 'Woods Trail · Live Location'
      : selectedPin.id === 'downtown'
      ? 'Seongnam-ro · City Center'
      : selectedPin.category === 'campus'
      ? 'Gyeong-gwan University Campus'
      : selectedPin.category === 'shops'
      ? 'Seongnam Commercial District'
      : 'Gyeong-gwan City & Woods';

  const selectPinAndFocus = (pin: CityMapPin, recenter = false) => {
    setSelectedPinId(pin.id);
    if (recenter) {
      centerOnPoint(pin.x, pin.y, undefined, true);
    }
  };

  return (
    <div className="relative flex h-full flex-col bg-[#141a24] pt-[90px] pb-6 text-white">
      {/* Interactive Pan & Zoom SVG City Map */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        className={`relative flex-1 overflow-hidden select-none touch-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          style={{
            width: MAP_WORLD_W,
            height: MAP_WORLD_H,
            transformOrigin: '0 0',
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transition:
              animateTransform && !isDragging
                ? 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none',
            willChange: 'transform',
          }}
        >
          <svg
            width={MAP_WORLD_W}
            height={MAP_WORLD_H}
            viewBox={`0 0 ${MAP_WORLD_W} ${MAP_WORLD_H}`}
            className="block"
          >
            <rect width={MAP_WORLD_W} height={MAP_WORLD_H} fill="#18202d" />

            {/* Urban City Blocks (Far North Downtown, Shopping & Precinct) */}
            <g fill="#1f2939" opacity="0.88">
              <rect x="40" y="96" width="142" height="86" rx="12" />
              <rect x="355" y="114" width="106" height="82" rx="10" />
              <rect x="478" y="108" width="136" height="88" rx="12" />
              <rect x="628" y="148" width="110" height="80" rx="10" />
              <rect x="658" y="34" width="176" height="84" rx="12" />
              <rect x="325" y="238" width="124" height="74" rx="10" />
              <rect x="150" y="302" width="128" height="72" rx="10" />
              <rect x="46" y="352" width="120" height="72" rx="10" />
              <rect x="688" y="336" width="134" height="74" rx="10" />
            </g>

            {/* North Park Sector */}
            <path d="M188 26 L422 22 L410 132 L196 124 Z" fill="#183831" />
            <text
              x="305"
              y="52"
              textAnchor="middle"
              fill="#6ee7b7"
              opacity="0.45"
              fontSize="11"
              fontWeight="700"
              letterSpacing="1.2"
            >
              NORTH PARK SECTOR
            </text>

            {/* Medical District Block (Gyeong-gwan General Hospital) */}
            <rect
              x="672"
              y="232"
              width="150"
              height="84"
              rx="14"
              fill="#241c2c"
              stroke="#fb7185"
              strokeOpacity="0.36"
              strokeWidth="1.6"
            />
            <text
              x="747"
              y="249"
              textAnchor="middle"
              fill="#fda4af"
              opacity="0.78"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="1"
            >
              MEDICAL DISTRICT
            </text>

            {/* Residential District (East of Medical District & Hospital) */}
            <rect
              x="858"
              y="148"
              width="446"
              height="252"
              rx="18"
              fill="#1b2236"
              stroke="#818cf8"
              strokeOpacity="0.34"
              strokeWidth="1.6"
            />
            <text
              x="1081"
              y="166"
              textAnchor="middle"
              fill="#a5b4fc"
              opacity="0.82"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.3"
            >
              SEONGNAM RESIDENTIAL DISTRICT
            </text>
            {/* Residential Neighborhood Blocks, Flats & Parklet */}
            <g fill="#232d45" stroke="#818cf8" strokeOpacity="0.2" strokeWidth="1">
              {/* Row 1 (above 222–232 arterial) */}
              <rect x="878" y="175" width="98" height="36" rx="6" />
              <rect x="998" y="175" width="72" height="36" rx="6" />
              <rect x="1104" y="175" width="84" height="36" rx="6" />
              <rect x="1204" y="175" width="82" height="36" rx="6" />
              {/* Row 2 (between 222–232 and 324–338 arterials) */}
              <rect x="878" y="250" width="98" height="48" rx="7" />
              <rect x="998" y="250" width="72" height="48" rx="6" />
              <rect x="1104" y="250" width="84" height="48" rx="6" />
              <rect x="1204" y="250" width="82" height="48" rx="6" />
              {/* Row 3 (below 324–338 arterial): Seongnam Flats Cluster near Hospital */}
              <rect x="878" y="348" width="98" height="42" rx="8" fill="#27324e" />
              <rect x="998" y="348" width="72" height="42" rx="6" />
              <rect x="1104" y="348" width="84" height="42" rx="6" />
              <rect x="1204" y="348" width="82" height="42" rx="6" />
            </g>
            {/* Residential Courtyard Green */}
            <rect x="1014" y="261" width="38" height="26" rx="4" fill="#183831" opacity="0.85" />
            {/* Residential Side Streets */}
            <g stroke="#2a3650" strokeWidth="4.5" opacity="0.85">
              <line x1="864" y1="311" x2="1298" y2="313" />
              <line x1="987" y1="172" x2="987" y2="394" />
              <line x1="1196" y1="172" x2="1196" y2="394" />
            </g>

            {/* EXPANSIVE, HIGH-DENSITY REAR & EASTERN FOREST TERRITORY (STRETCHING HORIZONTALLY FOR LONG KMS) */}
            <path
              d="M0 590 Q58 574 118 616 L124 778 Q285 772 475 786 Q685 802 802 772 L836 530 Q950 502 1140 492 Q1320 480 1358 416 Q1388 265 1396 112 Q1456 30 1580 16 L2600 12 L2600 1760 L0 1760 Z"
              fill="#133026"
            />
            <path
              d="M0 845 Q240 814 510 852 Q860 890 1280 832 Q1780 778 2220 844 Q2440 874 2600 832 L2600 1760 L0 1760 Z"
              fill="#102a21"
            />
            <path
              d="M0 995 Q220 958 485 1002 Q890 1048 1340 982 Q1820 924 2260 996 Q2460 1024 2600 982 L2600 1760 L0 1760 Z"
              fill="#0d231b"
            />
            <path
              d="M0 1165 Q270 1126 545 1172 Q940 1216 1420 1148 Q1920 1094 2320 1166 Q2480 1192 2600 1152 L2600 1760 L0 1760 Z"
              fill="#0a1d17"
            />
            <path
              d="M0 1350 Q250 1308 525 1358 Q960 1402 1460 1332 Q1960 1282 2360 1354 Q2500 1378 2600 1336 L2600 1760 L0 1760 Z"
              fill="#081813"
            />
            <path
              d="M0 1515 Q265 1478 555 1522 Q980 1564 1480 1502 Q1980 1456 2380 1518 Q2510 1538 2600 1504 L2600 1760 L0 1760 Z"
              fill="#06130f"
            />

            {/* Topographic Elevation Contours across the Giant Forest & Eastern Expanse */}
            <g
              fill="none"
              stroke="#34d399"
              strokeOpacity="0.15"
              strokeWidth="1.6"
              strokeDasharray="8 6"
            >
              <path d="M1440 185 Q1720 145 2020 192 T2580 172" />
              <path d="M1420 330 Q1710 288 2010 338 T2580 315" />
              <path d="M1380 485 Q1690 442 2000 492 T2580 468" />
              <path d="M880 650 Q1340 605 1820 655 T2580 632" />
              <path d="M18 825 Q250 792 475 832 T942 814 T1520 835 T2100 812 T2580 828" />
              <path d="M14 918 Q275 884 515 928 T946 908 T1560 932 T2140 906 T2580 924" />
              <path d="M22 1020 Q260 982 495 1028 T938 1006 T1540 1030 T2120 1004 T2580 1022" />
              <path d="M16 1128 Q270 1088 530 1138 T944 1116 T1580 1142 T2160 1114 T2580 1132" />
              <path d="M24 1244 Q285 1204 545 1254 T938 1234 T1550 1258 T2150 1230 T2580 1248" />
              <path d="M18 1368 Q275 1326 530 1378 T942 1358 T1570 1380 T2170 1354 T2580 1372" />
              <path d="M20 1488 Q285 1448 545 1498 T940 1478 T1560 1502 T2160 1476 T2580 1494" />
              <path d="M24 1598 Q295 1560 560 1608 T938 1588 T1580 1612 T2180 1586 T2580 1604" />
            </g>

            {/* Winding Forest Dirt & Ridge Trails (Campus Woods -> Long Horizontal Eastern Trails & Highway Spurs) */}
            <path
              d="M445 776 Q442 910 465 1090 Q495 1230 595 1365 Q675 1480 735 1640 M215 782 Q245 925 352 1030 Q412 1068 465 1090 M465 1090 Q355 1225 280 1385 Q215 1515 155 1645 M695 784 Q720 945 635 1045 Q555 1105 465 1090 M75 610 Q56 760 112 910 Q175 1055 280 1385 M848 600 Q872 785 812 985 Q745 1175 595 1365 M848 600 Q1140 670 1480 618 Q1860 565 2180 675 Q2360 725 2560 660 M812 985 Q1160 935 1490 1005 Q1760 1050 2090 955 Q2340 895 2565 985 M595 1365 Q1020 1305 1440 1385 Q1860 1445 2210 1335 Q2420 1280 2560 1345 M1640 326 Q1830 225 2120 192 Q2355 168 2550 224 M1530 352 Q1635 470 1685 610 Q1715 795 1685 985 Q1655 1190 1720 1410 M2255 358 Q2330 520 2320 720 Q2305 960 2260 1285"
              fill="none"
              stroke="#85786c"
              strokeOpacity="0.34"
              strokeWidth="3.2"
              strokeDasharray="6 6"
            />

            {/* High-Density Multi-Shade Forest Canopy Clusters (Flanks, Deep Woods & Eastern Kilometers) */}
            <g fill="#15392d" opacity="0.82">
              {/* West & East Flanking Woods */}
              <circle cx="42" cy="642" r="22" />
              <circle cx="76" cy="676" r="20" />
              <circle cx="38" cy="722" r="26" />
              <circle cx="82" cy="758" r="24" />
              <circle cx="858" cy="624" r="24" />
              <circle cx="905" cy="656" r="22" />
              <circle cx="872" cy="712" r="27" />
              <circle cx="922" cy="748" r="24" />
              {/* Upper Woods Belt */}
              <circle cx="145" cy="832" r="28" />
              <circle cx="198" cy="865" r="24" />
              <circle cx="272" cy="838" r="26" />
              <circle cx="332" cy="872" r="25" />
              <circle cx="565" cy="844" r="29" />
              <circle cx="628" cy="878" r="24" />
              <circle cx="715" cy="836" r="27" />
              <circle cx="788" cy="874" r="28" />
              <circle cx="885" cy="848" r="26" />
              {/* Mid Woods */}
              <circle cx="68" cy="968" r="30" />
              <circle cx="122" cy="1008" r="26" />
              <circle cx="195" cy="964" r="27" />
              <circle cx="268" cy="1018" r="29" />
              <circle cx="348" cy="978" r="25" />
              <circle cx="595" cy="992" r="28" />
              <circle cx="672" cy="964" r="30" />
              <circle cx="758" cy="1012" r="28" />
              <circle cx="842" cy="976" r="29" />
              <circle cx="912" cy="1028" r="25" />
              {/* Deep Woods & Ravine */}
              <circle cx="88" cy="1138" r="32" />
              <circle cx="156" cy="1178" r="27" />
              <circle cx="238" cy="1132" r="28" />
              <circle cx="322" cy="1188" r="30" />
              <circle cx="408" cy="1212" r="26" />
              <circle cx="535" cy="1175" r="30" />
              <circle cx="615" cy="1222" r="28" />
              <circle cx="705" cy="1168" r="31" />
              <circle cx="792" cy="1215" r="29" />
              <circle cx="892" cy="1174" r="31" />
              {/* Ridge & Lower Forest */}
              <circle cx="74" cy="1312" r="30" />
              <circle cx="148" cy="1364" r="28" />
              <circle cx="395" cy="1342" r="31" />
              <circle cx="468" cy="1388" r="27" />
              <circle cx="565" cy="1335" r="29" />
              <circle cx="685" cy="1368" r="32" />
              <circle cx="775" cy="1324" r="28" />
              <circle cx="878" cy="1378" r="30" />
              {/* Far Deep Riverbank Woods */}
              <circle cx="95" cy="1496" r="32" />
              <circle cx="185" cy="1548" r="29" />
              <circle cx="288" cy="1512" r="28" />
              <circle cx="385" cy="1556" r="31" />
              <circle cx="485" cy="1518" r="29" />
              <circle cx="595" cy="1564" r="32" />
              <circle cx="695" cy="1516" r="28" />
              <circle cx="798" cy="1558" r="30" />
              <circle cx="898" cy="1518" r="28" />
              {/* Long Eastern Woods Expanse (x: 980 -> 2550) */}
              <circle cx="1475" cy="112" r="28" />
              <circle cx="1585" cy="154" r="31" />
              <circle cx="1715" cy="108" r="29" />
              <circle cx="1845" cy="162" r="30" />
              <circle cx="1985" cy="116" r="32" />
              <circle cx="2125" cy="164" r="28" />
              <circle cx="2265" cy="112" r="31" />
              <circle cx="2405" cy="158" r="29" />
              <circle cx="2525" cy="118" r="27" />

              <circle cx="1445" cy="242" r="29" />
              <circle cx="1560" cy="264" r="26" />
              <circle cx="1690" cy="238" r="31" />
              <circle cx="1820" cy="262" r="28" />
              <circle cx="1960" cy="244" r="30" />
              <circle cx="2105" cy="268" r="28" />
              <circle cx="2240" cy="242" r="31" />
              <circle cx="2385" cy="266" r="28" />
              <circle cx="2510" cy="246" r="30" />

              <circle cx="1470" cy="396" r="26" />
              <circle cx="1605" cy="402" r="28" />
              <circle cx="1745" cy="394" r="27" />
              <circle cx="1885" cy="404" r="28" />
              <circle cx="2035" cy="408" r="27" />
              <circle cx="2175" cy="402" r="29" />
              <circle cx="2315" cy="396" r="27" />
              <circle cx="2455" cy="404" r="28" />

              <circle cx="1415" cy="458" r="28" />
              <circle cx="1545" cy="492" r="30" />
              <circle cx="1675" cy="448" r="29" />
              <circle cx="1805" cy="502" r="31" />
              <circle cx="1945" cy="454" r="27" />
              <circle cx="2085" cy="496" r="32" />
              <circle cx="2225" cy="452" r="29" />
              <circle cx="2365" cy="498" r="30" />
              <circle cx="2505" cy="456" r="28" />

              <circle cx="1015" cy="568" r="28" />
              <circle cx="1125" cy="606" r="29" />
              <circle cx="1245" cy="562" r="27" />
              <circle cx="1365" cy="614" r="31" />
              <circle cx="1495" cy="574" r="28" />
              <circle cx="1625" cy="622" r="30" />
              <circle cx="1765" cy="576" r="29" />
              <circle cx="1905" cy="628" r="31" />
              <circle cx="2045" cy="572" r="28" />
              <circle cx="2185" cy="624" r="30" />
              <circle cx="2325" cy="578" r="29" />
              <circle cx="2465" cy="622" r="31" />

              <circle cx="995" cy="734" r="29" />
              <circle cx="1115" cy="772" r="31" />
              <circle cx="1235" cy="728" r="28" />
              <circle cx="1365" cy="776" r="30" />
              <circle cx="1505" cy="732" r="29" />
              <circle cx="1635" cy="778" r="32" />
              <circle cx="1775" cy="734" r="28" />
              <circle cx="1915" cy="782" r="30" />
              <circle cx="2055" cy="738" r="31" />
              <circle cx="2195" cy="784" r="28" />
              <circle cx="2445" cy="768" r="30" />

              <circle cx="1005" cy="912" r="30" />
              <circle cx="1135" cy="952" r="28" />
              <circle cx="1265" cy="908" r="31" />
              <circle cx="1395" cy="958" r="29" />
              <circle cx="1535" cy="914" r="30" />
              <circle cx="1795" cy="928" r="31" />
              <circle cx="1935" cy="968" r="29" />
              <circle cx="2075" cy="918" r="30" />
              <circle cx="2215" cy="964" r="32" />
              <circle cx="2355" cy="916" r="28" />
              <circle cx="2495" cy="962" r="31" />

              <circle cx="1015" cy="1108" r="31" />
              <circle cx="1145" cy="1152" r="29" />
              <circle cx="1285" cy="1104" r="32" />
              <circle cx="1425" cy="1158" r="28" />
              <circle cx="1565" cy="1112" r="30" />
              <circle cx="1705" cy="1162" r="29" />
              <circle cx="1845" cy="1114" r="31" />
              <circle cx="1985" cy="1158" r="30" />
              <circle cx="2125" cy="1112" r="32" />
              <circle cx="2265" cy="1156" r="28" />
              <circle cx="2405" cy="1114" r="30" />
              <circle cx="2535" cy="1154" r="28" />

              <circle cx="995" cy="1318" r="31" />
              <circle cx="1125" cy="1364" r="29" />
              <circle cx="1265" cy="1314" r="30" />
              <circle cx="1405" cy="1368" r="32" />
              <circle cx="1545" cy="1318" r="28" />
              <circle cx="1685" cy="1364" r="31" />
              <circle cx="1825" cy="1316" r="29" />
              <circle cx="1965" cy="1368" r="30" />
              <circle cx="2105" cy="1322" r="32" />
              <circle cx="2245" cy="1364" r="28" />
              <circle cx="2385" cy="1318" r="31" />
              <circle cx="2515" cy="1362" r="29" />

              <circle cx="1015" cy="1518" r="30" />
              <circle cx="1155" cy="1564" r="29" />
              <circle cx="1295" cy="1516" r="32" />
              <circle cx="1435" cy="1562" r="28" />
              <circle cx="1575" cy="1514" r="31" />
              <circle cx="1715" cy="1566" r="29" />
              <circle cx="1855" cy="1518" r="30" />
              <circle cx="1995" cy="1564" r="32" />
              <circle cx="2135" cy="1516" r="28" />
              <circle cx="2275" cy="1562" r="31" />
              <circle cx="2415" cy="1518" r="29" />
              <circle cx="2535" cy="1558" r="28" />
            </g>

            {/* Brighter Mid-Canopy & Conifer Accents for Visual Richness */}
            <g fill="#1d4f3d" opacity="0.68">
              <circle cx="58" cy="662" r="14" />
              <circle cx="888" cy="642" r="15" />
              <circle cx="162" cy="845" r="17" />
              <circle cx="305" cy="856" r="16" />
              <circle cx="592" cy="862" r="18" />
              <circle cx="746" cy="852" r="17" />
              <circle cx="102" cy="992" r="19" />
              <circle cx="298" cy="1002" r="18" />
              <circle cx="645" cy="988" r="19" />
              <circle cx="812" cy="1004" r="18" />
              <circle cx="122" cy="1162" r="19" />
              <circle cx="356" cy="1172" r="18" />
              <circle cx="575" cy="1195" r="20" />
              <circle cx="755" cy="1192" r="19" />
              <circle cx="112" cy="1342" r="19" />
              <circle cx="432" cy="1364" r="18" />
              <circle cx="635" cy="1352" r="20" />
              <circle cx="828" cy="1354" r="19" />
              <circle cx="142" cy="1522" r="20" />
              <circle cx="342" cy="1534" r="18" />
              <circle cx="545" cy="1542" r="19" />
              <circle cx="745" cy="1536" r="19" />
              {/* Eastern Expanse Mid-Canopy */}
              <circle cx="1520" cy="135" r="18" />
              <circle cx="1780" cy="138" r="19" />
              <circle cx="2050" cy="142" r="18" />
              <circle cx="2330" cy="136" r="19" />
              <circle cx="1620" cy="256" r="18" />
              <circle cx="1890" cy="258" r="18" />
              <circle cx="2170" cy="262" r="18" />
              <circle cx="2450" cy="258" r="19" />
              <circle cx="1535" cy="410" r="17" />
              <circle cx="1815" cy="412" r="18" />
              <circle cx="2105" cy="414" r="18" />
              <circle cx="2385" cy="410" r="18" />
              <circle cx="1070" cy="586" r="18" />
              <circle cx="1310" cy="592" r="19" />
              <circle cx="1560" cy="596" r="19" />
              <circle cx="1835" cy="598" r="20" />
              <circle cx="2115" cy="594" r="19" />
              <circle cx="2395" cy="596" r="19" />
              <circle cx="1175" cy="752" r="19" />
              <circle cx="1435" cy="756" r="19" />
              <circle cx="1705" cy="758" r="20" />
              <circle cx="1985" cy="762" r="19" />
              <circle cx="2265" cy="756" r="19" />
              <circle cx="1075" cy="932" r="19" />
              <circle cx="1330" cy="936" r="19" />
              <circle cx="1605" cy="938" r="20" />
              <circle cx="1865" cy="942" r="19" />
              <circle cx="2145" cy="938" r="19" />
              <circle cx="2425" cy="940" r="19" />
              <circle cx="1080" cy="1132" r="20" />
              <circle cx="1355" cy="1134" r="19" />
              <circle cx="1635" cy="1136" r="20" />
              <circle cx="1915" cy="1134" r="19" />
              <circle cx="2195" cy="1136" r="20" />
              <circle cx="2470" cy="1132" r="19" />
              <circle cx="1065" cy="1342" r="19" />
              <circle cx="1335" cy="1344" r="20" />
              <circle cx="1615" cy="1340" r="19" />
              <circle cx="1895" cy="1346" r="20" />
              <circle cx="2175" cy="1342" r="19" />
              <circle cx="2450" cy="1340" r="19" />
              <circle cx="1085" cy="1542" r="20" />
              <circle cx="1365" cy="1538" r="19" />
              <circle cx="1645" cy="1542" r="20" />
              <circle cx="1925" cy="1538" r="19" />
              <circle cx="2205" cy="1540" r="20" />
              <circle cx="2475" cy="1536" r="19" />
            </g>

            {/* Pointed Evergreen Silhouettes */}
            <g fill="#225e49" opacity="0.62">
              <polygon points="104,884 92,910 116,910" />
              <polygon points="242,912 229,940 255,940" />
              <polygon points="698,904 684,934 712,934" />
              <polygon points="866,918 853,946 879,946" />
              <polygon points="172,1072 158,1102 186,1102" />
              <polygon points="642,1084 628,1114 656,1114" />
              <polygon points="828,1088 814,1118 842,1118" />
              <polygon points="212,1268 198,1298 226,1298" />
              <polygon points="498,1264 484,1294 512,1294" />
              <polygon points="742,1274 728,1304 756,1304" />
              <polygon points="438,1448 424,1478 452,1478" />
              <polygon points="664,1442 650,1472 678,1472" />
              <polygon points="854,1446 840,1476 868,1476" />
              {/* Eastern Woods Silhouettes */}
              <polygon points="1505,196 1491,226 1519,226" />
              <polygon points="1755,210 1741,240 1769,240" />
              <polygon points="2035,198 2021,228 2049,228" />
              <polygon points="2315,208 2301,238 2329,238" />
              <polygon points="1485,396 1471,426 1499,426" />
              <polygon points="1865,400 1851,430 1879,430" />
              <polygon points="2165,396 2151,426 2179,426" />
              <polygon points="2435,398 2421,428 2449,428" />
              <polygon points="1185,672 1171,702 1199,702" />
              <polygon points="1445,678 1431,708 1459,708" />
              <polygon points="1745,670 1731,700 1759,700" />
              <polygon points="2015,682 2001,712 2029,712" />
              <polygon points="2285,674 2271,704 2299,704" />
              <polygon points="2515,680 2501,710 2529,710" />
              <polygon points="1055,1018 1041,1048 1069,1048" />
              <polygon points="1345,1022 1331,1052 1359,1052" />
              <polygon points="1615,1028 1601,1058 1629,1058" />
              <polygon points="1885,1018 1871,1048 1899,1048" />
              <polygon points="2165,1024 2151,1054 2179,1054" />
              <polygon points="2445,1020 2431,1050 2459,1050" />
              <polygon points="1175,1232 1161,1262 1189,1262" />
              <polygon points="1485,1238 1471,1268 1499,1268" />
              <polygon points="1775,1228 1761,1258 1789,1258" />
              <polygon points="2055,1236 2041,1266 2069,1266" />
              <polygon points="2345,1230 2331,1260 2359,1260" />
              <polygon points="1135,1442 1121,1472 1149,1472" />
              <polygon points="1445,1446 1431,1476 1459,1476" />
              <polygon points="1755,1438 1741,1468 1769,1468" />
              <polygon points="2065,1448 2051,1478 2079,1478" />
              <polygon points="2365,1442 2351,1472 2379,1472" />
            </g>

            <text
              x="475"
              y="816"
              textAnchor="middle"
              fill="#6ee7b7"
              opacity="0.52"
              fontSize="14"
              fontWeight="700"
              letterSpacing="2.4"
            >
              CAMPUS WOODS &amp; GYEONG-GWAN FOREST
            </text>
            <text
              x="1280"
              y="816"
              textAnchor="middle"
              fill="#6ee7b7"
              opacity="0.48"
              fontSize="14"
              fontWeight="700"
              letterSpacing="2.4"
            >
              EASTERN WOODS EXPANSE · KM 1–4
            </text>
            <text
              x="2080"
              y="816"
              textAnchor="middle"
              fill="#6ee7b7"
              opacity="0.46"
              fontSize="14"
              fontWeight="700"
              letterSpacing="2.4"
            >
              DEEP EASTERN FOREST · KM 4–8
            </text>
            <text
              x="675"
              y="1192"
              textAnchor="middle"
              fill="#6ee7b7"
              opacity="0.38"
              fontSize="12"
              fontWeight="700"
              letterSpacing="2"
            >
              DEEP FOREST TERRITORY
            </text>
            <text
              x="1560"
              y="1192"
              textAnchor="middle"
              fill="#6ee7b7"
              opacity="0.38"
              fontSize="12"
              fontWeight="700"
              letterSpacing="2"
            >
              LONG HORIZONTAL RIDGE TRAIL · 5.5 KM
            </text>
            <text
              x="2190"
              y="1192"
              textAnchor="middle"
              fill="#6ee7b7"
              opacity="0.36"
              fontSize="12"
              fontWeight="700"
              letterSpacing="2"
            >
              EASTERN TIMBERLINE · 8+ KM
            </text>
            <text
              x="485"
              y="1474"
              textAnchor="middle"
              fill="#6ee7b7"
              opacity="0.36"
              fontSize="12"
              fontWeight="700"
              letterSpacing="1.8"
            >
              SEONGNAM RIDGE &amp; REAR TRAILS
            </text>
            <text
              x="1685"
              y="1474"
              textAnchor="middle"
              fill="#6ee7b7"
              opacity="0.36"
              fontSize="12"
              fontWeight="700"
              letterSpacing="1.8"
            >
              SOUTHEASTERN FOREST BELT · LONG KM EXPANSE
            </text>

            {/* Outer Seongnam River along bottom forest boundary */}
            <path
              d="M0 1668 Q265 1628 535 1668 Q920 1712 1380 1656 Q1880 1608 2320 1666 Q2480 1686 2600 1656 L2600 1760 L0 1760 Z"
              fill="#113657"
            />
            <text
              x="765"
              y="1720"
              textAnchor="middle"
              fill="#7dd3fc"
              opacity="0.48"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="2"
            >
              SEONGNAM RIVER
            </text>
            <text
              x="1680"
              y="1720"
              textAnchor="middle"
              fill="#7dd3fc"
              opacity="0.45"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="2"
            >
              SEONGNAM RIVER · EAST REACH
            </text>
            <text
              x="2340"
              y="1720"
              textAnchor="middle"
              fill="#7dd3fc"
              opacity="0.42"
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="2"
            >
              SEONGNAM RIVER
            </text>

            {/* Major City Arterial Roads (extending east into Seongnam Residential District) */}
            <path d="M0 132 L1328 140" stroke="#28374d" strokeWidth="10" />
            <path d="M0 222 L1342 232" stroke="#314159" strokeWidth="16" />
            <path d="M0 324 L1342 338" stroke="#28364b" strokeWidth="12" />
            <path d="M0 416 L1360 416" stroke="#2d3c53" strokeWidth="11" />
            <path d="M168 0 L185 430" stroke="#303f56" strokeWidth="13" />
            <path d="M492 0 L504 430" stroke="#3b4d68" strokeWidth="16" />
            <path d="M720 0 L728 430" stroke="#2a394f" strokeWidth="11" />
            <path d="M844 134 L848 416" stroke="#2e3f57" strokeWidth="11" />
            <path d="M1085 135 L1090 416" stroke="#2b3b52" strokeWidth="10" />
            <path d="M1320 138 L1326 416" stroke="#28374d" strokeWidth="10" />
            <path d="M44 430 L880 105" stroke="#28374d" strokeWidth="9" />

            {/* City Exit Highway cutting east through the forest (forest continues north & south) */}
            <g fill="none" strokeLinecap="butt">
              {/* Cleared corridor shoulder */}
              <path
                d="M1324 337 C1520 342 1740 318 1980 344 C2200 368 2400 334 2600 342"
                stroke="#182635"
                strokeWidth="28"
              />
              {/* Main arterial connector ramp from north-east avenue */}
              <path
                d="M1322 232 Q1395 236 1455 338"
                stroke="#182635"
                strokeWidth="20"
              />
              <path
                d="M1322 232 Q1395 236 1455 338"
                stroke="#31425b"
                strokeWidth="12"
              />
              {/* Paved highway surface */}
              <path
                d="M1324 337 C1520 342 1740 318 1980 344 C2200 368 2400 334 2600 342"
                stroke="#364863"
                strokeWidth="17"
              />
              {/* Center dashed lane divider */}
              <path
                d="M1336 337 C1525 342 1740 318 1980 344 C2200 368 2400 334 2600 342"
                stroke="#cbd5e1"
                strokeOpacity="0.52"
                strokeWidth="1.8"
                strokeDasharray="16 12"
              />
            </g>
            <text
              x="1690"
              y="314"
              textAnchor="middle"
              fill="#cbd5e1"
              opacity="0.78"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="1.8"
            >
              CITY EXIT HIGHWAY →
            </text>
            <text
              x="2345"
              y="324"
              textAnchor="middle"
              fill="#cbd5e1"
              opacity="0.72"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="1.6"
            >
              OUT OF CITY · EASTBOUND →
            </text>

            {/* Dorms Strip Container (Dorms 100 · Dorms 200 · Dorms 300) */}
            <rect
              x="42"
              y="436"
              width="284"
              height="72"
              rx="14"
              fill="#17283b"
              stroke="#60a5fa"
              strokeOpacity="0.32"
              strokeWidth="1.6"
            />
            <text
              x="184"
              y="450"
              textAnchor="middle"
              fill="#93c5fd"
              opacity="0.72"
              fontSize="9"
              fontWeight="700"
              letterSpacing="1.2"
            >
              UNIVERSITY DORMITORIES
            </text>
            {/* Dorm Building Footprints (100 · 200 · 300) */}
            <rect x="66" y="458" width="52" height="32" rx="5" fill="#1e3a5f" opacity="0.85" />
            <rect x="158" y="458" width="52" height="32" rx="5" fill="#1e3a5f" opacity="0.85" />
            <rect x="250" y="458" width="52" height="32" rx="5" fill="#1e3a5f" opacity="0.85" />

            {/* Campus Dorms Row Container (Dorms 400 · 500 · 600 side by side) */}
            <rect
              x="538"
              y="436"
              width="290"
              height="72"
              rx="14"
              fill="#163038"
              stroke="#2dd4bf"
              strokeOpacity="0.32"
              strokeWidth="1.6"
            />
            <text
              x="683"
              y="450"
              textAnchor="middle"
              fill="#5eead4"
              opacity="0.72"
              fontSize="9"
              fontWeight="700"
              letterSpacing="1.2"
            >
              CAMPUS DORMS ROW
            </text>
            <rect x="564" y="458" width="52" height="32" rx="5" fill="#134e4a" opacity="0.85" />
            <rect x="656" y="458" width="52" height="32" rx="5" fill="#134e4a" opacity="0.85" />
            <rect x="748" y="458" width="52" height="32" rx="5" fill="#134e4a" opacity="0.85" />

            {/* University Campus Masterplan Zone */}
            <rect
              x="128"
              y="520"
              width="664"
              height="256"
              rx="24"
              fill="#152e35"
              stroke="#2dd4bf"
              strokeOpacity="0.28"
              strokeWidth="1.8"
            />
            <text
              x="148"
              y="538"
              fill="#5eead4"
              opacity="0.65"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.2"
            >
              GYEONG-GWAN UNIVERSITY CAMPUS
            </text>

            {/* Campus Building Footprints */}
            <g fill="#1d424b" stroke="#2dd4bf" strokeOpacity="0.25" strokeWidth="1.2">
              {/* North Row: Humanities, Arts, Business, Restaurant */}
              <rect x="172" y="544" width="86" height="42" rx="7" />
              <rect x="322" y="544" width="86" height="42" rx="7" />
              <rect x="482" y="544" width="86" height="42" rx="7" />
              <rect x="646" y="544" width="90" height="42" rx="7" />
              {/* South Row: Sciences, Health Sci, Esports */}
              <rect x="172" y="718" width="86" height="42" rx="7" />
              <rect x="332" y="718" width="86" height="42" rx="7" />
              <rect x="502" y="718" width="86" height="42" rx="7" />
            </g>

            {/* Central Main Quad Lawn */}
            <rect
              x="345"
              y="606"
              width="200"
              height="88"
              rx="16"
              fill="#18433b"
              stroke="#34d399"
              strokeOpacity="0.32"
              strokeWidth="1.5"
            />
            <path
              d="M345 650 L545 650 M445 606 L445 694 M360 616 L530 684 M530 616 L360 684"
              stroke="#5eead4"
              strokeOpacity="0.22"
              strokeWidth="2"
            />

            {/* University Sports Court Footprint */}
            <rect
              x="648"
              y="710"
              width="94"
              height="54"
              rx="6"
              fill="#1c453c"
              stroke="#6ee7b7"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <line
              x1="695"
              y1="710"
              x2="695"
              y2="764"
              stroke="#6ee7b7"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <circle
              cx="695"
              cy="737"
              r="10"
              fill="none"
              stroke="#6ee7b7"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />

            {/* Campus Pedestrian Walkways */}
            <path
              d="M276 504 L215 544 M215 586 L345 636 M365 586 L410 606 M525 586 L485 606 M690 586 L545 636 M215 718 L345 664 M375 718 L415 694 M545 718 L495 694 M648 736 L545 668"
              fill="none"
              stroke="#2dd4bf"
              strokeOpacity="0.26"
              strokeWidth="3"
              strokeDasharray="5 5"
            />

            {/* Pins */}
            {allPins.map((pin) => {
              const active = pin.id === selectedPin.id;
              const isPolice = pin.id === 'precinct';
              const isHospital = pin.id === 'hospital';
              const isResidential =
                pin.id === 'residential' || pin.id === 'seongnam-flats';
              const isSuhwanLive = pin.id === 'suhwan-shed';
              const isSanghyeokLive = pin.id === 'sanghyeok-trail';
              const isWoods =
                pin.id === 'woods' ||
                pin.id === 'ridge' ||
                pin.id === 'east-woods-trail' ||
                pin.id === 'far-east-woods';
              const isShop = pin.category === 'shops';
              const isCampus = pin.category === 'campus';

              return (
                <g
                  key={pin.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (suppressClickRef.current) return;
                    selectPinAndFocus(pin, false);
                  }}
                  className="cursor-pointer"
                >
                  {isSuhwanLive && (
                    <>
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="38"
                        fill="#f97316"
                        opacity="0.16"
                      />
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="24"
                        fill="#f97316"
                        opacity="0.28"
                      />
                    </>
                  )}
                  {isSanghyeokLive && (
                    <>
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="38"
                        fill="#38bdf8"
                        opacity="0.16"
                      />
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="24"
                        fill="#38bdf8"
                        opacity="0.28"
                      />
                    </>
                  )}
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={
                      active
                        ? 15
                        : isSuhwanLive || isSanghyeokLive
                        ? 13
                        : 11.5
                    }
                    fill={
                      isSuhwanLive
                        ? '#ea580c'
                        : isSanghyeokLive
                        ? '#0284c7'
                        : isHospital
                        ? '#e11d48'
                        : isResidential
                        ? '#4f46e5'
                        : isPolice
                        ? '#1d4ed8'
                        : isWoods
                        ? '#15803d'
                        : isShop
                        ? '#d97706'
                        : active
                        ? '#ef4444'
                        : isCampus
                        ? '#0d9488'
                        : '#334155'
                    }
                    stroke="#ffffff"
                    strokeWidth="2.4"
                  />
                  {isHospital ? (
                    <g fill="#ffffff">
                      <rect x={pin.x - 1.8} y={pin.y - 5.5} width="3.6" height="11" rx="0.8" />
                      <rect x={pin.x - 5.5} y={pin.y - 1.8} width="11" height="3.6" rx="0.8" />
                    </g>
                  ) : (
                    <circle cx={pin.x} cy={pin.y} r="3.8" fill="#ffffff" />
                  )}
                  <text
                    x={pin.x}
                    y={pin.y + (active ? 28 : 24)}
                    textAnchor="middle"
                    fill={
                      isSuhwanLive
                        ? '#fdba74'
                        : isSanghyeokLive
                        ? '#7dd3fc'
                        : isHospital
                        ? '#fda4af'
                        : isResidential
                        ? '#a5b4fc'
                        : isWoods
                        ? '#86efac'
                        : isShop
                        ? '#fcd34d'
                        : isCampus
                        ? '#99f6e4'
                        : '#e2e8f0'
                    }
                    fontSize="11"
                    fontWeight="700"
                    stroke="#111827"
                    strokeWidth="3"
                    paintOrder="stroke"
                  >
                    {pin.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Top Location Pill & Zoom/Center Controls */}
        <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-start justify-between gap-2">
          <div className="pointer-events-auto flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="flex items-center gap-2 rounded-2xl bg-black/80 px-3.5 py-2 backdrop-blur-xl">
              <Compass className="h-4 w-4 shrink-0 text-blue-400" />
              <span className="truncate text-[13px] font-medium">
                {selectedPin.name}
              </span>
            </div>
          </div>

          <div className="pointer-events-auto flex flex-col overflow-hidden rounded-xl bg-black/80 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => applyZoomAroundCenter(zoomRef.current + 0.18)}
              className="px-3 py-1.5 text-[15px] font-bold hover:bg-white/10"
              aria-label="Zoom in"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => applyZoomAroundCenter(zoomRef.current - 0.18)}
              className="border-t border-white/10 px-3 py-1.5 text-[15px] font-bold hover:bg-white/10"
              aria-label="Zoom out"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => centerOnPoint(selectedPin.x, selectedPin.y)}
              className="flex items-center justify-center border-t border-white/10 px-2.5 py-2 hover:bg-white/10"
              aria-label="Center on selected place"
              title="Center map"
            >
              <LocateFixed className="h-3.5 w-3.5 text-blue-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Sheet */}
      <div className="rounded-t-[24px] border-t border-white/10 bg-[#1c1c1e] px-4 pt-3 pb-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <MapPin
                className={`h-4 w-4 shrink-0 ${
                  selectedPin.id === 'hospital'
                    ? 'text-rose-400'
                    : selectedPin.id === 'residential' ||
                      selectedPin.id === 'seongnam-flats'
                    ? 'text-indigo-400'
                    : selectedPin.id === 'woods' ||
                      selectedPin.id === 'ridge' ||
                      selectedPin.id === 'east-woods-trail' ||
                      selectedPin.id === 'far-east-woods'
                    ? 'text-emerald-400'
                    : selectedPin.category === 'shops'
                    ? 'text-amber-400'
                    : selectedPin.category === 'campus'
                    ? 'text-teal-400'
                    : 'text-red-500'
                }`}
              />
              <h2 className="truncate text-[15.5px] font-bold">
                {selectedPin.name}
              </h2>
            </div>
            <p className="mt-1 text-[12.5px] font-medium text-zinc-400">
              {locationSubtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 7. CAMERA ---------------- */
function renderSimulatedCameraSnapshot(zoom: '1x' | '2x', flash: boolean): string | undefined {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 540;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const grad = ctx.createRadialGradient(270, 260, 40, 270, 360, 480);
    grad.addColorStop(0, flash ? '#4f46e5' : '#312e81');
    grad.addColorStop(0.55, '#1e1b4b');
    grad.addColorStop(1, '#09090b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle dormitory window / streetlight geometry
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(70, 140, 140, 210);
    ctx.fillRect(330, 140, 140, 210);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.22)';
    ctx.beginPath();
    ctx.arc(270, 220, zoom === '2x' ? 42 : 28, 0, Math.PI * 2);
    ctx.fill();

    // Subtle viewfinder stamp
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(`CAM · ${zoom} ${flash ? '· FLASH' : ''}`, 26, 665);
    ctx.font = '14px monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillText('SEONGNAM-RO · DORM 304', 26, 690);

    return canvas.toDataURL('image/jpeg', 0.88);
  } catch {
    return undefined;
  }
}

export const CameraApp: React.FC<{
  latestPhoto?: PhotoItem;
  onCapturePhoto: (photo: PhotoItem) => void;
  onOpenCameraRoll?: () => void;
}> = ({ latestPhoto, onCapturePhoto, onOpenCameraRoll }) => {
  const [flash, setFlash] = useState(false);
  const [zoom, setZoom] = useState<'1x' | '2x'>('1x');
  const [mode, setMode] = useState<'PHOTO' | 'VIDEO'>('PHOTO');
  const [shutterFlash, setShutterFlash] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const handleShutter = () => {
    setShutterFlash(true);
    setTimeout(() => setShutterFlash(false), 180);

    const dataUrl = renderSimulatedCameraSnapshot(zoom, flash);

    const timeLabel = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    onCapturePhoto({
      id: `cap-${Date.now()}`,
      title: `IMG ${timeLabel}`,
      date: `Today · ${timeLabel}`,
      location: 'Lee S. Camera',
      palette: ['#0f172a', '#4f46e5', '#38bdf8'],
      dataUrl,
      favorite: false,
      caption: `Captured on device (${zoom}${flash ? ', flash on' : ''}).`,
      source: 'camera',
    });

    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1600);
  };

  return (
    <div className="relative flex h-full flex-col justify-between bg-black pt-[90px] pb-6 text-white">
      {/* Top Controls */}
      <div className="flex items-center justify-between px-5">
        <button
          type="button"
          onClick={() => setFlash((f) => !f)}
          className={`flex h-9 w-9 items-center justify-center rounded-full ${
            flash ? 'bg-amber-400 text-black' : 'bg-white/10 text-white'
          }`}
        >
          <Zap className="h-4 w-4" />
        </button>
        <span className="text-[12px] font-semibold text-amber-400">
          {savedToast ? 'Saved to Camera Roll' : mode}
        </span>
        <button
          type="button"
          onClick={() => setZoom((z) => (z === '1x' ? '2x' : '1x'))}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[12px] font-bold"
        >
          {zoom}
        </button>
      </div>

      {/* Viewfinder */}
      <div className="relative mx-3 my-3 flex-1 overflow-hidden rounded-[22px] bg-[#0d111a]">
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-transform duration-300 ${
            zoom === '2x' ? 'scale-125' : 'scale-100'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 40%, #312e81 0%, #1e1b4b 55%, #09090b 100%)',
          }}
        >
          <CameraIcon className="h-10 w-10 text-white/30" />
          <p className="mt-3 text-[13px] font-medium text-white/70">
            Lens Ready · {zoom}
          </p>
          <p className="mt-1 text-[11px] text-white/45">
            Tap shutter to save into Camera Roll
          </p>
        </div>

        {/* Rule of thirds grid */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="border border-white/10" />
          ))}
        </div>

        {shutterFlash && <div className="absolute inset-0 bg-white/80" />}
      </div>

      {/* Mode & Shutter Bar with Camera Roll Thumbnail */}
      <div className="flex flex-col items-center gap-4 px-6">
        <div className="flex gap-5 text-[12px] font-bold tracking-wider">
          {(['PHOTO', 'VIDEO'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={mode === m ? 'text-amber-400' : 'text-zinc-500'}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="flex w-full items-center justify-between">
          <button
            type="button"
            onClick={onOpenCameraRoll}
            aria-label="Open Camera Roll"
            className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-white/25 bg-zinc-900 transition-transform active:scale-90"
          >
            {latestPhoto?.dataUrl ? (
              <img
                src={latestPhoto.dataUrl}
                alt={latestPhoto.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <ImageIcon className="h-5 w-5 text-white/75" />
            )}
          </button>

          <button
            type="button"
            onClick={handleShutter}
            aria-label="Take photo"
            className="flex h-[68px] w-[68px] items-center justify-center rounded-full border-4 border-white p-1 transition-transform active:scale-90"
          >
            <span
              className={`h-full w-full rounded-full ${
                mode === 'VIDEO' ? 'bg-red-500' : 'bg-white'
              }`}
            />
          </button>

          <div className="flex h-12 w-12 items-center justify-center">
            <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] font-semibold text-zinc-300">
              {zoom}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 8. CLOCK ---------------- */
export const ClockApp: React.FC<{
  alarms: AlarmItem[];
  onToggleAlarm: (id: string) => void;
}> = ({ alarms, onToggleAlarm }) => {
  const [tab, setTab] = useState<'alarm' | 'stopwatch' | 'timer'>('alarm');
  const [swRunning, setSwRunning] = useState(false);
  const [swMs, setSwMs] = useState(0);
  const [timerSec, setTimerSec] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!swRunning) return;
    const id = setInterval(() => setSwMs((v) => v + 50), 50);
    return () => clearInterval(id);
  }, [swRunning]);

  useEffect(() => {
    if (!timerRunning || timerSec <= 0) {
      if (timerSec <= 0) setTimerRunning(false);
      return;
    }
    const id = setInterval(() => setTimerSec((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerSec]);

  const formatSw = (ms: number) => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const cs = Math.floor((ms % 1000) / 10);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
  };

  return (
    <div className="flex h-full flex-col justify-between bg-black pt-[90px] pb-6 text-white">
      <div className="px-4">
        <h1 className="text-[28px] font-bold">
          {tab === 'alarm' ? 'Alarms' : tab === 'stopwatch' ? 'Stopwatch' : 'Timer'}
        </h1>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-4 pt-4">
        {tab === 'alarm' && (
          <div className="divide-y divide-white/10">
            {alarms.map((alarm) => (
              <div
                key={alarm.id}
                className="flex items-center justify-between py-4"
              >
                <div>
                  <p
                    className={`text-[36px] font-light leading-none tabular-nums ${
                      alarm.enabled ? 'text-white' : 'text-zinc-600'
                    }`}
                  >
                    {alarm.time}
                  </p>
                  <p className="mt-1 text-[13px] text-zinc-400">{alarm.label}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleAlarm(alarm.id)}
                  className={`relative h-[30px] w-[50px] rounded-full transition-colors ${
                    alarm.enabled ? 'bg-[#34c759]' : 'bg-[#39393d]'
                  }`}
                >
                  <span
                    className={`absolute top-[2px] left-[2px] h-[26px] w-[26px] rounded-full bg-white transition-transform ${
                      alarm.enabled ? 'translate-x-[20px]' : ''
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'stopwatch' && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="text-[48px] font-light tabular-nums">
              {formatSw(swMs)}
            </div>
            <div className="mt-8 flex gap-6">
              <button
                type="button"
                onClick={() => {
                  setSwRunning(false);
                  setSwMs(0);
                }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800 text-zinc-200"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setSwRunning((r) => !r)}
                className={`flex h-16 w-16 items-center justify-center rounded-full ${
                  swRunning
                    ? 'bg-red-500/25 text-red-400'
                    : 'bg-emerald-500/25 text-emerald-400'
                }`}
              >
                {swRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </button>
            </div>
          </div>
        )}

        {tab === 'timer' && (
          <div className="flex flex-col items-center justify-center py-10">
            <div className="text-[52px] font-light tabular-nums">
              {String(Math.floor(timerSec / 60)).padStart(2, '0')}:
              {String(timerSec % 60).padStart(2, '0')}
            </div>
            <div className="mt-4 flex gap-2">
              {[60, 180, 300].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSec(s);
                  }}
                  className="rounded-full bg-zinc-800 px-3 py-1.5 text-[12px] font-medium"
                >
                  {s / 60}m
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="mt-8 rounded-full bg-amber-500 px-8 py-3 text-[15px] font-semibold text-black"
            >
              {timerRunning ? 'Pause' : 'Start Timer'}
            </button>
          </div>
        )}
      </div>

      {/* Bottom Tabs */}
      <div className="flex justify-around border-t border-white/10 pt-3 text-[12px] font-medium">
        {(['alarm', 'stopwatch', 'timer'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex flex-col items-center gap-1 capitalize ${
              tab === t ? 'text-amber-400' : 'text-zinc-500'
            }`}
          >
            <ClockIcon className="h-4 w-4" />
            <span>{t}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
