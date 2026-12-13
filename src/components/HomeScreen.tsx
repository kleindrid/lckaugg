import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  ChevronRight,
  Compass,
  HelpCircle,
  Minus,
  MoreHorizontal,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  AppId,
  JournalEntry,
  LanguageMode,
  MinseokGameId,
  PhoneOwner,
  WeatherCity,
} from '../types/phone';
import { AppIcon, GameAppIcon } from './AppIcons';
import {
  getAppLabel,
  getLocalizedMonthLabel,
  getLocalizedWeekday,
  pickLang,
} from '../i18n/translations';

export interface HomeChapter1Guide {
  completedCount: number;
  totalCount: number;
  nextTaskTitle: string;
  nextAppLabel: string;
  allDone: boolean;
  onGoToNextTask: () => void;
  onOpenTutorial: () => void;
}

interface HomeScreenProps {
  phoneOwner?: PhoneOwner;
  language: LanguageMode;
  weekdayLabel?: string;
  dayNumber?: number;
  monthLabel?: string;
  chapterNumber?: number;
  journalEntries?: JournalEntry[];
  weatherCity?: WeatherCity | null;
  tempUnit?: 'C' | 'F';
  unreadMailCount: number;
  unreadWhatsappCount: number;
  unreadInstagramCount?: number;
  unreadSpyCount?: number;
  dossiersUnlocked?: boolean;
  savedPdfDownloaded?: boolean;
  spyAppInstalled?: boolean;
  deletingSpyAppPhase?: 'jiggle' | 'removing' | null;
  chapter1Guide?: HomeChapter1Guide | null;
  onOpenApp: (app: AppId) => void;
  onOpenGame?: (gameTitle: string) => void;
  onOpenSearch: () => void;
}

const TOP_BESIDE_WIDGET_APP_IDS: AppId[] = ['photos', 'mail', 'notes', 'maps'];
const BOTTOM_ROW_APP_IDS: AppId[] = ['x', 'clock', 'journal', 'instagram'];
const MINSEOK_ROW_1_APP_IDS: AppId[] = ['photos', 'notes', 'maps', 'calendar'];
const MINSEOK_ROW_2_APP_IDS: AppId[] = ['weather', 'x', 'instagram', 'camera'];

const MINSEOK_GAMES: { id: MinseokGameId; label: string }[] = [
  { id: 'game-rift', label: 'Wild Rift' },
  { id: 'game-stardew', label: 'Stardew Valley' },
  { id: 'game-pokemon', label: 'Pokémon GO' },
  { id: 'game-hsr', label: 'Star Rail' },
];

const DOCK_APPS: AppId[] = ['phone', 'safari', 'whatsapp'];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  phoneOwner = 'sanghyeok',
  language,
  weekdayLabel = 'Thursday',
  dayNumber = 22,
  monthLabel = 'October 2026',
  chapterNumber = 1,
  journalEntries = [],
  unreadMailCount,
  unreadWhatsappCount,
  unreadInstagramCount = 0,
  unreadSpyCount = 0,
  dossiersUnlocked = false,
  savedPdfDownloaded = false,
  spyAppInstalled = false,
  deletingSpyAppPhase = null,
  chapter1Guide = null,
  onOpenApp,
  onOpenGame,
  onOpenSearch,
}) => {
  const [page, setPage] = useState<0 | 1>(0);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const blockNextClickRef = useRef(false);

  useEffect(() => {
    if (deletingSpyAppPhase && page !== 0) {
      setPage(0);
    }
  }, [deletingSpyAppPhase, page]);

  const isMinseokPhone = phoneOwner === 'minseok';
  const latestJournal = journalEntries[0];
  const earlierJournals = journalEntries.slice(1, 2);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
    blockNextClickRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (!isMinseokPhone && Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      blockNextClickRef.current = true;
      if (dx < 0 && page === 0) setPage(1);
      if (dx > 0 && page === 1) setPage(0);
    }
  };

  const safeOpenApp = (app: AppId) => {
    if (blockNextClickRef.current) {
      blockNextClickRef.current = false;
      return;
    }
    onOpenApp(app);
  };

  const localizedWeekday = getLocalizedWeekday(weekdayLabel, language);
  const localizedMonth = getLocalizedMonthLabel(monthLabel, language);

  const renderGridIcon = (appId: AppId) => {
    const label = getAppLabel(appId, language);
    const badge =
      appId === 'mail'
        ? unreadMailCount
        : appId === 'instagram'
        ? unreadInstagramCount
        : appId === 'spy'
        ? unreadSpyCount
        : 0;
    const isSpyDeleting = appId === 'spy' && Boolean(deletingSpyAppPhase);
    return (
      <motion.button
        key={appId}
        type="button"
        disabled={isSpyDeleting}
        animate={
          isSpyDeleting
            ? deletingSpyAppPhase === 'removing'
              ? { scale: 0, opacity: 0, filter: 'blur(4px)' }
              : { rotate: [-2.4, 2.4, -2.4, 2.4, 0] }
            : { scale: 1, opacity: 1, rotate: 0, filter: 'blur(0px)' }
        }
        transition={
          isSpyDeleting && deletingSpyAppPhase === 'jiggle'
            ? { repeat: Infinity, duration: 0.28, ease: 'easeInOut' }
            : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
        }
        onClick={() => safeOpenApp(appId)}
        className="group relative flex flex-col items-center transition-transform active:scale-90"
      >
        <div className="relative">
          <AppIcon
            id={appId}
            size={54}
            weekdayLabel={localizedWeekday}
            dayNumber={dayNumber}
          />
          {isSpyDeleting && deletingSpyAppPhase === 'jiggle' ? (
            <span className="absolute -top-1.5 -left-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white/25 bg-zinc-200/95 text-zinc-900 shadow-md">
              <Minus className="h-3 w-3 stroke-[3]" />
            </span>
          ) : (
            badge > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#ff3b30] px-1 text-[11px] font-bold text-white shadow">
                {badge}
              </span>
            )
          )}
        </div>
        <span
          className={`mt-1 w-full truncate text-center text-[11px] font-medium ${
            isMinseokPhone
              ? 'font-semibold text-slate-900 drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]'
              : 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
          }`}
        >
          {label}
        </span>
      </motion.button>
    );
  };

  if (isMinseokPhone) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex h-full flex-col justify-between pt-3 pb-2 select-none"
      >
        {/* Single-Page Light Aesthetic Home Screen (No giant calendar, no mail/journal/dossier/voice memos) */}
        <div className="flex flex-1 flex-col px-5 pt-2">
          <div className="grid grid-cols-4 gap-x-3">
            {MINSEOK_ROW_1_APP_IDS.map((id) => renderGridIcon(id))}
          </div>

          <div className="mt-6 grid grid-cols-4 gap-x-3">
            {MINSEOK_ROW_2_APP_IDS.map((id) => renderGridIcon(id))}
          </div>

          <div className="mt-6 grid grid-cols-4 gap-x-3">
            {MINSEOK_GAMES.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => onOpenGame?.(game.label)}
                className="group relative flex flex-col items-center transition-transform active:scale-90"
              >
                <GameAppIcon id={game.id} size={54} />
                <span className="mt-1 w-full truncate text-center text-[11px] font-semibold text-slate-900 drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]">
                  {game.label}
                </span>
              </button>
            ))}
          </div>

          <div className="flex-1" />
        </div>

        <div className="flex flex-col items-center gap-2.5 px-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex min-h-[30px] items-center gap-1.5 rounded-full border border-white/85 bg-white/75 px-3.5 py-1 text-[12px] font-medium text-slate-800 shadow-xs backdrop-blur-md transition-colors hover:bg-white/90 active:scale-95"
          >
            <Search className="h-3 w-3 text-slate-700" />
            <span>{pickLang(language, 'Search', 'Buscar')}</span>
          </button>

          <div className="flex w-full items-center justify-evenly rounded-[30px] border border-white/85 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-2xl">
            {DOCK_APPS.map((id) => {
              const badge = id === 'whatsapp' ? unreadWhatsappCount : 0;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onOpenApp(id)}
                  aria-label={`Open ${id}`}
                  className="relative transition-transform active:scale-90"
                >
                  <AppIcon id={id} size={56} />
                  {badge > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#ff3b30] px-1 text-[11px] font-bold text-white shadow">
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="h-[5px] w-[134px] rounded-full bg-slate-900/75" />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 flex h-full flex-col justify-between pt-2 pb-2 select-none"
    >
      {/* Swipeable 2-Page Home Screen Track */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStartRef.current = null;
        }}
        className="relative flex-1 touch-pan-y overflow-hidden"
      >
        <motion.div
          animate={{ x: page === 0 ? '0%' : '-50%' }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="flex h-full w-[200%]"
        >
          {/* PAGE 1: Calendar Widget + 4 Apps beside it + 1 Row of 4 Apps below + Breathing Space */}
          <div className="flex h-full w-1/2 shrink-0 flex-col px-5 pt-1">
            <div className="grid grid-cols-2 items-center gap-4">
              {/* Calendar Widget */}
              <button
                type="button"
                onClick={() => safeOpenApp('calendar')}
                className="flex aspect-square w-full flex-col items-start justify-between rounded-[24px] bg-[#1c1c1e]/90 p-4 text-left shadow-lg backdrop-blur-xl transition-transform active:scale-95"
              >
                <div>
                  <span className="mt-0.5 block text-[14px] font-semibold text-[#ff453a]">
                    {localizedWeekday}
                  </span>
                  <span className="mt-0.5 block text-[46px] leading-none font-light tracking-tight text-white tabular-nums">
                    {dayNumber}
                  </span>
                </div>
                <span className="text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                  {localizedMonth}
                </span>
              </button>

              {/* 4 App Slots Beside the Widget */}
              <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                {TOP_BESIDE_WIDGET_APP_IDS.map((id) => renderGridIcon(id))}
              </div>
            </div>

            {/* Single Row of 4 Apps Underneath */}
            <div className="mt-5 grid grid-cols-4 gap-x-3">
              {BOTTOM_ROW_APP_IDS.map((id) => renderGridIcon(id))}
            </div>

            {/* Starter Page Utility Row (+ Installed Spy App) */}
            <div className="mt-5 grid grid-cols-4 gap-x-3">
              {renderGridIcon('recorder')}
              {renderGridIcon('files')}
              {renderGridIcon('narrations')}
              {spyAppInstalled && renderGridIcon('spy')}
            </div>

            {/* Breathing room above Search + Dock (+ Chapter 1 Quick Guide) */}
            <div className="flex flex-1 flex-col justify-center py-2">
              {chapter1Guide && (
                <div className="rounded-[20px] border border-white/15 bg-black/55 p-3 shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Compass
                        className={`h-3.5 w-3.5 shrink-0 ${
                          chapter1Guide.allDone
                            ? 'text-emerald-400'
                            : 'text-sky-400'
                        }`}
                      />
                      <span className="text-[10.5px] font-bold tracking-wider text-white/85 uppercase tabular-nums">
                        {pickLang(language, 'Ch. 01 Guide', 'Guia Cap. 01')} ·{' '}
                        {chapter1Guide.completedCount}/{chapter1Guide.totalCount}
                      </span>
                    </div>
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={chapter1Guide.onOpenTutorial}
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10.5px] font-medium text-zinc-200 transition-colors hover:bg-white/20 hover:text-white"
                    >
                      <HelpCircle className="h-3 w-3 text-sky-300" />
                      <span>Tutorial</span>
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2.5">
                    <p className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-white">
                      {chapter1Guide.nextTaskTitle}
                    </p>
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={chapter1Guide.onGoToNextTask}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors active:scale-95 ${
                        chapter1Guide.allDone
                          ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                          : 'bg-sky-500 text-white hover:bg-sky-400'
                      }`}
                    >
                      <span>{chapter1Guide.nextAppLabel}</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* PAGE 2: Apple Journal Widget */}
          <div className="flex h-full w-1/2 shrink-0 flex-col justify-between gap-3 px-5 pt-1 pb-2">
            <button
              type="button"
              onClick={() => safeOpenApp('journal')}
              className="flex min-h-0 w-full flex-1 flex-col justify-between overflow-hidden rounded-[26px] border border-indigo-200/15 bg-[#1b1926]/95 p-3.5 text-left shadow-2xl backdrop-blur-2xl transition-transform active:scale-[0.985]"
            >
              <div className="flex min-h-0 flex-1 flex-col">
                {/* Widget Header */}
                <div className="flex items-center justify-between pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#5e5ce6]/25 text-[#a5a2ff]">
                      <BookOpen className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="text-[12.5px] font-bold tracking-tight text-white leading-tight">
                        {pickLang(language, 'Journal', 'Diário')}
                      </p>
                      <p className="text-[10.5px] text-[#9895aa]">
                        {pickLang(
                          language,
                          'All Entries · Sanghyeok',
                          'Todas as Entradas · Sanghyeok'
                        )}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-indigo-300/20 bg-[#5e5ce6]/20 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#c7c5ff] tabular-nums">
                    {pickLang(language, 'Ch.', 'Cap.')} {String(chapterNumber).padStart(2, '0')}
                  </span>
                </div>

                {/* Featured Latest Entry Card (Apple Journal white card) */}
                {latestJournal ? (
                  <div className="flex min-h-0 flex-1 flex-col justify-between rounded-[18px] bg-white p-3.5 text-[#111827] shadow-[0_4px_14px_rgba(0,0,0,0.22)]">
                    <div className="min-h-0">
                      <h2 className="line-clamp-2 text-[15px] leading-snug font-bold text-[#111827]">
                        {latestJournal.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-4 text-[12.5px] leading-[1.45] text-[#3a3a44]">
                        {latestJournal.body}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between border-t border-black/[0.06] pt-2">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#e9e8ff] text-[#5e5ce6]">
                          <Sparkles className="h-2.5 w-2.5" />
                        </span>
                        <span className="truncate text-[11px] font-medium text-[#7c7c8a]">
                          {latestJournal.date}
                        </span>
                      </div>
                      <MoreHorizontal className="h-3.5 w-3.5 shrink-0 text-[#9ca3af]" />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-1 items-center justify-center rounded-[18px] bg-white/[0.06] p-4">
                    <p className="text-[13px] text-[#9895aa]">
                      {pickLang(
                        language,
                        'No journal entries yet.',
                        'Nenhuma entrada no diário ainda.'
                      )}
                    </p>
                  </div>
                )}
              </div>

              {/* Previous Entry + Footer */}
              <div className="mt-2.5 shrink-0 space-y-2 pt-0.5">
                {earlierJournals.length > 0 && (
                  <div className="space-y-1">
                    {earlierJournals.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.06] px-3 py-1.5 text-[11px]"
                      >
                        <span className="truncate font-medium text-[#eceaf4]/85">
                          {entry.title}
                        </span>
                        <span className="shrink-0 text-[#9895aa]">{entry.date}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between px-0.5 text-[11.5px] font-semibold text-[#b4b1ff]">
                  <span>
                    {pickLang(language, 'All Entries', 'Todas as Entradas')} (
                    {journalEntries.length})
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Page Indicator Dots + Search Pill + Dock + Home Bar */}
      <div className="flex flex-col items-center gap-2.5 px-3">
        {/* Page Dots */}
        <div
          className="flex items-center gap-2 rounded-full bg-black/30 px-2.5 py-1 backdrop-blur-md"
          role="tablist"
          aria-label="Home Screen Pages"
        >
          <button
            type="button"
            role="tab"
            aria-selected={page === 0}
            aria-label="Home Page 1"
            onClick={() => setPage(0)}
            className={`h-1.5 rounded-full transition-all ${
              page === 0 ? 'w-4 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/65'
            }`}
          />
          <button
            type="button"
            role="tab"
            aria-selected={page === 1}
            aria-label="Journal Widget Page 2"
            onClick={() => setPage(1)}
            className={`h-1.5 rounded-full transition-all ${
              page === 1 ? 'w-4 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/65'
            }`}
          />
        </div>

        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex min-h-[30px] items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-3.5 py-1 text-[12px] font-medium text-white/95 backdrop-blur-md transition-colors hover:bg-black/50 active:scale-95"
        >
          <Search className="h-3 w-3 text-white/80" />
          <span>{pickLang(language, 'Search', 'Buscar')}</span>
        </button>

        {/* Dock */}
        <div className="flex w-full items-center justify-evenly rounded-[30px] border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-2xl">
          {DOCK_APPS.map((id) => {
            const badge = id === 'whatsapp' ? unreadWhatsappCount : 0;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onOpenApp(id)}
                aria-label={`Open ${id}`}
                className="relative transition-transform active:scale-90"
              >
                <AppIcon id={id} size={56} />
                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#ff3b30] px-1 text-[11px] font-bold text-white shadow">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Home Indicator */}
        <div className="h-[5px] w-[134px] rounded-full bg-white/90" />
      </div>
    </motion.div>
  );
};
