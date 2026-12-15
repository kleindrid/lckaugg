import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Search,
  X,
  Download,
  Check,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import { MinseokFriendProfile } from '../../types/phone';
import { resolveAssetUrl } from '../../utils/assets';

interface PdfViewerModalProps {
  title: string;
  profiles: MinseokFriendProfile[];
  isDownloaded?: boolean;
  onDownload?: () => void;
  onClose: () => void;
}

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({
  title,
  profiles,
  isDownloaded = false,
  onDownload,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return profiles;
    return profiles.filter((p) =>
      [
        p.name,
        p.relation,
        p.whereWeMet,
        p.closeness,
        p.recently,
        p.routine,
        p.hangsOutWith,
        p.notes ?? '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [profiles, query]);

  const handleDownloadClick = () => {
    onDownload?.();
    setToastMessage('Saved to Files on your device');
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 z-[56] flex flex-col bg-[#1b1e25] pt-[84px] pb-6 text-white"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            className="absolute top-[96px] left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-2xl bg-zinc-900/95 border border-emerald-500/40 px-4 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.8)] backdrop-blur-md"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
              <Check className="h-3.5 w-3.5" />
            </div>
            <span className="text-[13px] font-semibold text-white">
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PDF Reader Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#14171d] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/20 text-red-400">
            <FileText className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold text-white">
              {title}
            </p>
            <p className="text-[10.5px] text-zinc-400 tabular-nums">
              {profiles.length} {profiles.length === 1 ? 'Profile' : 'Profiles'} · Compiled by Minseok
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleDownloadClick}
            aria-label="Download PDF"
            className={`flex h-8 items-center gap-1 rounded-lg px-2.5 text-[12px] font-semibold transition-colors ${
              isDownloaded
                ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                : 'bg-white/10 text-zinc-200 hover:bg-white/25 hover:text-white'
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isDownloaded ? 'Saved' : 'Download'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close PDF"
            className="flex h-8 items-center gap-1 rounded-lg bg-white/10 px-2.5 text-[12px] font-semibold text-zinc-200 transition-colors hover:bg-white/20 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
            <span>Done</span>
          </button>
        </div>
      </div>

      {/* Quick Filter */}
      <div className="border-b border-white/10 bg-[#171a21] px-4 py-2">
        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/25 px-2.5 py-1.5">
          <Search className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, routine, or detail..."
            className="w-full bg-transparent text-[12.5px] text-white outline-none placeholder:text-zinc-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear filter"
              className="text-zinc-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Document Pages */}
      <div className="no-scrollbar flex-1 space-y-3.5 overflow-y-auto px-3.5 py-3.5">
        <div className="rounded-xl border border-stone-300/80 bg-[#fbfaf7] p-4 text-zinc-900 shadow-lg">
          <p className="text-[10px] font-bold tracking-[0.16em] text-red-700 uppercase">
            Private Notes · Shared With Detective Lee
          </p>
          <h2 className="mt-1 text-[16px] font-bold tracking-tight text-zinc-900">
            Minseok&apos;s Circle — Routines &amp; Ties
          </h2>
          <p className="mt-1 text-[12px] leading-relaxed text-zinc-600">
            Everything I know off the top of my head about how we met, how close
            we actually are, who hangs around who, and where they&apos;ve been
            lately.
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center text-[13px] text-zinc-400">
            No matching profiles in this document.
          </div>
        ) : (
          filtered.map((friend, index) => (
            <article
              key={friend.id}
              className="rounded-xl border border-stone-300/80 bg-[#ffffff] p-4 text-zinc-900 shadow-md"
            >
              <div className="flex items-start justify-between gap-2 border-b border-zinc-200 pb-2.5">
                <div>
                  <h3 className="text-[15.5px] font-bold tracking-tight text-zinc-950">
                    {friend.name}
                  </h3>
                  <p className="text-[11.5px] font-medium text-zinc-500">
                    {friend.relation}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[10.5px] font-semibold text-zinc-400 tabular-nums">
                  {String(index + 1).padStart(2, '0')} /{' '}
                  {String(filtered.length).padStart(2, '0')}
                </span>
              </div>

              <dl className="mt-3 space-y-2.5 text-[12.5px] leading-relaxed">
                {friend.whereWeMet && (
                  <div>
                    <dt className="text-[10.5px] font-bold tracking-[0.08em] text-zinc-500 uppercase">
                      Where We Met
                    </dt>
                    <dd className="mt-0.5 text-zinc-800">{friend.whereWeMet}</dd>
                  </div>
                )}

                {friend.closeness && (
                  <div>
                    <dt className="text-[10.5px] font-bold tracking-[0.08em] text-zinc-500 uppercase">
                      How Close We Are
                    </dt>
                    <dd className="mt-0.5 text-zinc-800">{friend.closeness}</dd>
                  </div>
                )}

                {friend.recently && (
                  <div>
                    <dt className="text-[10.5px] font-bold tracking-[0.08em] text-zinc-500 uppercase">
                      What They&apos;ve Been Doing Lately
                    </dt>
                    <dd className="mt-0.5 text-zinc-800">{friend.recently}</dd>
                  </div>
                )}

                {friend.routine && (
                  <div>
                    <dt className="text-[10.5px] font-bold tracking-[0.08em] text-zinc-500 uppercase">
                      Routine &amp; Schedules
                    </dt>
                    <dd className="mt-0.5 text-zinc-800">{friend.routine}</dd>
                  </div>
                )}

                {friend.hangsOutWith && (
                  <div>
                    <dt className="text-[10.5px] font-bold tracking-[0.08em] text-zinc-500 uppercase">
                      Who They Hang Out With
                    </dt>
                    <dd className="mt-0.5 text-zinc-800">
                      {friend.hangsOutWith}
                    </dd>
                  </div>
                )}

                {friend.notes && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2">
                    <dt className="text-[10px] font-bold tracking-[0.08em] text-amber-800 uppercase">
                      Minseok&apos;s Note
                    </dt>
                    <dd className="mt-0.5 text-zinc-800">{friend.notes}</dd>
                  </div>
                )}
              </dl>
            </article>
          ))
        )}
      </div>
    </motion.div>
  );
};

export interface ImagePdfPage {
  id: string;
  label: string;
  fileName: string;
  imageUrl: string;
}

interface ImagePdfViewerModalProps {
  pages: ImagePdfPage[];
  initialPageId: string;
  subtitle?: string;
  isDownloaded?: boolean;
  onDownload?: () => void;
  onClose: () => void;
}

export const ImagePdfViewerModal: React.FC<ImagePdfViewerModalProps> = ({
  pages,
  initialPageId,
  subtitle = 'GGUH Labs · Verified PDF',
  isDownloaded = false,
  onDownload,
  onClose,
}) => {
  const [activePageId, setActivePageId] = useState(initialPageId);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const panRef = useRef(pan);
  panRef.current = pan;
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragOriginRef = useRef<{
    x: number;
    y: number;
    panX: number;
    panY: number;
  } | null>(null);
  const pinchOriginRef = useRef<{
    distance: number;
    zoom: number;
  } | null>(null);
  const lastTapRef = useRef<number>(0);

  useEffect(() => {
    setActivePageId(initialPageId);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [initialPageId]);

  const activePage = useMemo(
    () => pages.find((p) => p.id === activePageId) ?? pages[0],
    [pages, activePageId]
  );

  const clampPan = (nextX: number, nextY: number, targetZoom: number) => {
    if (targetZoom <= 1.01) return { x: 0, y: 0 };
    const rect = viewportRef.current?.getBoundingClientRect();
    const vw = rect?.width ?? 340;
    const vh = rect?.height ?? 500;
    const maxX = ((targetZoom - 1) * vw) / 2 + 24;
    const maxY = ((targetZoom - 1) * vh) / 2 + 80;
    return {
      x: Math.max(-maxX, Math.min(maxX, nextX)),
      y: Math.max(-maxY, Math.min(maxY, nextY)),
    };
  };

  const applyZoom = (nextZoomRaw: number) => {
    const nextZoom = Math.max(1, Math.min(4.5, Number(nextZoomRaw.toFixed(2))));
    setZoom(nextZoom);
    if (nextZoom <= 1.01) {
      setPan({ x: 0, y: 0 });
    } else {
      setPan((prev) => clampPan(prev.x, prev.y, nextZoom));
    }
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleSelectPage = (pageId: string) => {
    setActivePageId(pageId);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    applyZoom(zoomRef.current + delta);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        lastTapRef.current = 0;
        if (zoomRef.current > 1.15) {
          handleResetView();
        } else {
          applyZoom(2.4);
        }
        return;
      }
      lastTapRef.current = now;

      if (zoomRef.current > 1.01) {
        setIsDragging(true);
        dragOriginRef.current = {
          x: e.clientX,
          y: e.clientY,
          panX: panRef.current.x,
          panY: panRef.current.y,
        };
      }
    } else if (pointersRef.current.size === 2) {
      dragOriginRef.current = null;
      setIsDragging(false);
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchOriginRef.current = {
        distance: Math.max(10, dist),
        zoom: zoomRef.current,
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchOriginRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const ratio = dist / pinchOriginRef.current.distance;
      applyZoom(pinchOriginRef.current.zoom * ratio);
      return;
    }

    if (pointersRef.current.size === 1 && dragOriginRef.current) {
      const dx = e.clientX - dragOriginRef.current.x;
      const dy = e.clientY - dragOriginRef.current.y;
      setPan(
        clampPan(
          dragOriginRef.current.panX + dx,
          dragOriginRef.current.panY + dy,
          zoomRef.current
        )
      );
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchOriginRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      dragOriginRef.current = null;
      setIsDragging(false);
    }
  };

  const handleDownloadClick = () => {
    onDownload?.();
    setToastMessage('DNA report PDFs saved to Files');
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 z-[56] flex flex-col bg-[#161920] pt-[84px] pb-5 text-white"
    >
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            className="absolute top-[96px] left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-emerald-500/40 bg-zinc-900/95 px-4 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.8)] backdrop-blur-md"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
              <Check className="h-3.5 w-3.5" />
            </div>
            <span className="whitespace-nowrap text-[12.5px] font-semibold text-white">
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#11141a] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/20 text-red-400">
            <FileText className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-semibold text-white">
              {activePage.fileName}
            </p>
            <p className="truncate text-[10.5px] text-zinc-400">{subtitle}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {onDownload && (
            <button
              type="button"
              onClick={handleDownloadClick}
              aria-label="Download PDF"
              className={`flex h-8 items-center gap-1 rounded-lg px-2 text-[11.5px] font-semibold transition-colors ${
                isDownloaded
                  ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                  : 'bg-white/10 text-zinc-200 hover:bg-white/25 hover:text-white'
              }`}
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isDownloaded ? 'Saved' : 'Save'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close PDF"
            className="flex h-8 items-center gap-1 rounded-lg bg-white/10 px-2.5 text-[11.5px] font-semibold text-zinc-200 transition-colors hover:bg-white/20 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
            <span>Done</span>
          </button>
        </div>
      </div>

      {/* Page Selector Bar (if multiple pages) */}
      {pages.length > 1 && (
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#141820] px-3.5 py-1.5">
          <div className="flex items-center gap-1.5">
            {pages.map((page) => {
              const active = page.id === activePage.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handleSelectPage(page.id)}
                  className={`rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                    active
                      ? 'bg-red-500/25 text-red-200 ring-1 ring-red-400/40'
                      : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </div>
          <span className="text-[10.5px] text-zinc-400">
            {zoom > 1 ? 'Drag to pan · Double-tap reset' : 'Pinch or double-tap to zoom'}
          </span>
        </div>
      )}

      {/* Zoomable Document Canvas */}
      <div
        ref={viewportRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        className={`relative flex flex-1 items-center justify-center overflow-hidden bg-[#0e1116] p-3 select-none ${
          zoom > 1
            ? isDragging
              ? 'cursor-grabbing'
              : 'cursor-grab'
            : 'cursor-zoom-in'
        }`}
        style={{ touchAction: 'none' }}
      >
        <div
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 140ms ease-out',
          }}
          className="flex max-h-full w-full items-center justify-center"
        >
          <img
            src={resolveAssetUrl(activePage.imageUrl) ?? activePage.imageUrl}
            alt={activePage.fileName}
            draggable={false}
            className="max-h-[470px] w-full rounded-lg border border-white/15 bg-white object-contain shadow-[0_18px_45px_rgba(0,0,0,0.7)]"
          />
        </div>
      </div>

      {/* Bottom Zoom Controls */}
      <div className="flex items-center justify-center border-t border-white/10 bg-[#11141a] px-4 py-2">
        <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-2.5 py-1">
          <button
            type="button"
            onClick={() => applyZoom(zoom - 0.5)}
            disabled={zoom <= 1}
            aria-label="Zoom out"
            className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-200 transition-colors hover:bg-white/10 disabled:opacity-35"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-[48px] text-center font-mono text-[11.5px] font-semibold text-zinc-200 tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => applyZoom(zoom + 0.5)}
            disabled={zoom >= 4.5}
            aria-label="Zoom in"
            className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-200 transition-colors hover:bg-white/10 disabled:opacity-35"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <div className="mx-0.5 h-4 w-[1px] bg-white/15" />
          <button
            type="button"
            onClick={handleResetView}
            disabled={zoom <= 1 && pan.x === 0 && pan.y === 0}
            aria-label="Reset zoom"
            className="flex h-7 items-center gap-1 rounded-full px-2 text-[11px] font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-35"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Fit</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

