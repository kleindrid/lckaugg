import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { CharacterDossier, CharacterVitalStatus } from '../../types/phone';
import { resolveAssetUrl } from '../../utils/assets';

interface DossiersAppProps {
  dossiers: CharacterDossier[];
  chapterNumber: number;
  onInspectDossier?: (dossierId: string) => void;
  onBackToFiles?: () => void;
}

type StatusFilter = 'all' | 'alive' | 'dead' | 'other';

function getStatusLabel(status: CharacterVitalStatus): string {
  if (status === 'dead') return 'DECEASED';
  if (status === 'missing') return 'MISSING';
  if (status === 'detained') return 'DETAINED';
  return 'ALIVE';
}

function getStampStyleClass(status: CharacterVitalStatus): string {
  if (status === 'dead') {
    return 'border-[#8E1B1B]/80 text-[#8E1B1B] bg-[#8E1B1B]/[0.05]';
  }
  if (status === 'missing') {
    return 'border-[#8A4B08]/80 text-[#7C3A0B] bg-[#8A4B08]/[0.05]';
  }
  if (status === 'detained') {
    return 'border-[#9A3412]/80 text-[#8A2C0E] bg-[#9A3412]/[0.05]';
  }
  return 'border-[#1B4D2E]/75 text-[#1B4D2E] bg-[#1B4D2E]/[0.05]';
}

const SilverPaperclipSvg: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 34 84"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none drop-shadow-[0_2px_3px_rgba(0,0,0,0.42)] ${className}`}
  >
    <defs>
      <linearGradient
        id="paperclipSteel"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#F4F5F6" />
        <stop offset="38%" stopColor="#A6ACB2" />
        <stop offset="72%" stopColor="#E6E8EA" />
        <stop offset="100%" stopColor="#6D7278" />
      </linearGradient>
    </defs>
    <path
      d="M25.5 22.5V63.5C25.5 70.95 19.45 77 12 77C4.55 77 -1.5 70.95 -1.5 63.5V16.5C-1.5 9.87 3.87 4.5 10.5 4.5C17.13 4.5 22.5 9.87 22.5 16.5V56.5C22.5 61.19 18.69 65 14 65C9.31 65 5.5 61.19 5.5 56.5V21"
      transform="translate(5 2)"
      stroke="rgba(0,0,0,0.28)"
      strokeWidth="3.3"
      strokeLinecap="round"
    />
    <path
      d="M25.5 22.5V63.5C25.5 70.95 19.45 77 12 77C4.55 77 -1.5 70.95 -1.5 63.5V16.5C-1.5 9.87 3.87 4.5 10.5 4.5C17.13 4.5 22.5 9.87 22.5 16.5V56.5C22.5 61.19 18.69 65 14 65C9.31 65 5.5 61.19 5.5 56.5V21"
      transform="translate(4 1)"
      stroke="url(#paperclipSteel)"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

const BlackBinderClipSvg: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 92 54"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none drop-shadow-[0_3px_5px_rgba(0,0,0,0.45)] ${className}`}
  >
    <defs>
      <linearGradient id="binderMetal" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#B8BEC4" />
        <stop offset="45%" stopColor="#F3F4F6" />
        <stop offset="100%" stopColor="#7C8289" />
      </linearGradient>
      <linearGradient id="binderBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#35363A" />
        <stop offset="42%" stopColor="#171719" />
        <stop offset="100%" stopColor="#0C0C0E" />
      </linearGradient>
    </defs>
    {/* Wire lever handles */}
    <path
      d="M58 21.5L22.5 16.5C15 15.2 9.5 19.5 9.5 26.8C9.5 34.1 15 38.4 22.5 37.1L58 32.1"
      stroke="rgba(0,0,0,0.3)"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M58 20.5L22.5 15.5C15 14.2 9.5 18.5 9.5 25.8C9.5 33.1 15 37.4 22.5 36.1L58 31.1"
      stroke="url(#binderMetal)"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Clamp body */}
    <path
      d="M57 8.5L83.5 5C85.5 4.8 87 6.3 87 8.3V43.7C87 45.7 85.5 47.2 83.5 47L57 43.5C55.4 43.3 54.5 42.1 54.5 40.5V11.5C54.5 9.9 55.4 8.7 57 8.5Z"
      fill="url(#binderBody)"
    />
    {/* Chrome bevel edge */}
    <rect
      x="55"
      y="9.5"
      width="3.5"
      height="33"
      rx="1.5"
      fill="rgba(255,255,255,0.2)"
    />
    <rect
      x="82.5"
      y="5.8"
      width="2.5"
      height="40.4"
      rx="1.2"
      fill="rgba(255,255,255,0.16)"
    />
  </svg>
);

const PrecinctSealStampSvg: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <circle
      cx="18"
      cy="18"
      r="14.5"
      stroke="currentColor"
      strokeWidth="1.35"
    />
    <circle cx="18" cy="18" r="11.5" stroke="currentColor" strokeWidth="0.7" />
    <path
      d="M14.5 9.5V26.5M21.5 9.5V26.5M14.5 18H21.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="square"
    />
  </svg>
);

const ConfidentialStampBlock: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => (
  <div
    className={`flex flex-col items-center text-[#1F1B16]/85 select-none ${
      compact ? 'scale-[0.88] origin-bottom-right' : ''
    }`}
  >
    <PrecinctSealStampSvg className="mb-1.5 h-6 w-6 opacity-80" />
    <div className="rounded-[2px] border-[1.5px] border-[#1F1B16]/85 px-2.5 py-0.5">
      <span className="font-special-elite block text-[11px] leading-none tracking-[0.16em] uppercase">
        CONFIDENTIAL
      </span>
    </div>
    <span className="font-special-elite mt-1 block text-center text-[7.5px] leading-[1.25] tracking-[0.18em] uppercase opacity-80">
      Gyeong-gwan
      <br />
      Case Archive
    </span>
  </div>
);

const DossierWatermark: React.FC = () => {
  const src = resolveAssetUrl('/assets/media/TEMPLATE_JAI_b8241553.png');
  if (!src) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden rounded-[4px] select-none"
    >
      <img
        src={src}
        alt=""
        className="h-auto w-[108%] max-w-none object-contain opacity-[0.26] brightness-[0.55] contrast-[1.35] mix-blend-multiply select-none"
      />
    </div>
  );
};

export const DossiersApp: React.FC<DossiersAppProps> = ({
  dossiers,
  chapterNumber,
  onInspectDossier,
  onBackToFiles,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const selected = useMemo(
    () => dossiers.find((d) => d.id === selectedId) ?? null,
    [dossiers, selectedId]
  );

  const filteredDossiers = useMemo(() => {
    if (statusFilter === 'all') return dossiers;
    if (statusFilter === 'alive') {
      return dossiers.filter((d) => d.status === 'alive');
    }
    if (statusFilter === 'dead') {
      return dossiers.filter((d) => d.status === 'dead');
    }
    return dossiers.filter(
      (d) => d.status === 'missing' || d.status === 'detained'
    );
  }, [dossiers, statusFilter]);

  const filterCounts = useMemo(
    () => ({
      all: dossiers.length,
      alive: dossiers.filter((d) => d.status === 'alive').length,
      dead: dossiers.filter((d) => d.status === 'dead').length,
      other: dossiers.filter(
        (d) => d.status === 'missing' || d.status === 'detained'
      ).length,
    }),
    [dossiers]
  );

  if (selected) {
    return (
      <div className="relative flex h-full flex-col overflow-hidden bg-[#4A4D52] pt-[88px] pb-4 text-[#1C1915]">
        {/* Matte archival desk lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_45%_30%,rgba(255,255,255,0.06),rgba(0,0,0,0.34))]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent"
        />

        {/* Open Manila Folder Frame */}
        <div className="relative mx-2.5 flex min-h-0 flex-1 flex-col">
          {/* Rear folder edge & lower-right tab */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1 top-1 bottom-0 rounded-[4px] bg-[#CBB992] shadow-lg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-5px] bottom-10 h-24 w-4 rounded-r-[4px] bg-[#D2C19C] shadow-md"
          />

          {/* Top-left rear tab */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 left-1.5 h-5 w-28 rounded-t-[4px] bg-[#D6C6A1] shadow-sm"
          />

          {/* Main Open Manila Backing */}
          <div className="relative flex min-h-0 flex-1 flex-col rounded-[4px] border border-[#BCA982] bg-gradient-to-br from-[#E3D4B2] via-[#DECFA9] to-[#D4C29B] p-2 pt-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.42)]">
            {/* Left folder spine crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/[0.08] via-black/[0.03] to-transparent"
            />

            {/* Peeking paper sheet under right edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-1 bottom-3 w-3 rotate-[0.5deg] rounded-r-[2px] border-r border-[#C9C4B8] bg-[#ECEAE2]"
            />

            {/* Hardware Clips */}
            <SilverPaperclipSvg className="absolute -top-4 left-7 z-30 h-14 w-6" />
            <BlackBinderClipSvg className="absolute top-[42%] -right-2.5 z-30 h-10 w-16" />

            {/* Crisp White Typed Report Sheet */}
            <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden rounded-[2px] border border-[#CEC7B4] bg-[#F8F6F0] shadow-[0_3px_12px_rgba(0,0,0,0.16)]">
              <DossierWatermark />

              {/* Top Document Action Bar */}
              <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[#1C1915]/15 bg-[#F2EFE7]/95 px-2.5 py-1.5 pl-4">
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-[3px] px-2 text-[13px] font-semibold text-[#1C1915] transition-colors hover:bg-[#1C1915]/[0.06] active:bg-[#1C1915]/[0.1]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Case Files</span>
                </button>
              </div>

              {/* Scrollable Typed Interrogation Sheet */}
              <div className="no-scrollbar relative z-10 flex-1 overflow-y-auto px-4 pt-4 pb-6">
                {/* Subject Header */}
                <div className="border-b border-[#1C1915]/20 pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-special-elite inline-block -rotate-1 rounded-[2px] border-[1.5px] px-2 py-0.5 text-[10px] leading-none tracking-[0.14em] uppercase ${getStampStyleClass(
                        selected.status
                      )}`}
                    >
                      {getStatusLabel(selected.status)}
                    </span>
                    <span className="text-[11px] font-medium tracking-[0.06em] text-[#6B5F4D] uppercase tabular-nums">
                      Case Record
                    </span>
                  </div>

                  <h1 className="font-special-elite mt-2 text-[20px] leading-snug text-[#171512]">
                    {selected.name}
                  </h1>
                  <p className="mt-0.5 text-[12.5px] font-medium text-[#3F382D]">
                    {selected.role}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[#5C5242] tabular-nums">
                    Age {selected.age} · {selected.residence} ·{' '}
                    {selected.attendedParty
                      ? 'Attended Party'
                      : 'Absent from Party'}
                  </p>
                </div>

                {/* Typed Report Sections */}
                <div className="mt-4 space-y-5">
                  <section>
                    <h2 className="font-special-elite text-[11.5px] tracking-[0.12em] text-[#1E3A8A] uppercase">
                      01. Stated Alibi
                    </h2>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#24201B]">
                      {selected.alibi || 'No official alibi recorded.'}
                    </p>
                  </section>

                  <section className="border-t border-[#1C1915]/15 pt-4">
                    <h2 className="font-special-elite text-[11.5px] tracking-[0.12em] text-[#4E4537] uppercase">
                      02. Precinct Questioning Summary
                    </h2>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#2B2620]">
                      {selected.interrogationSummary ||
                        'Pending questioning log.'}
                    </p>
                  </section>

                  <section className="border-t border-[#1C1915]/15 pt-4">
                    <h2 className="font-special-elite text-[11.5px] tracking-[0.12em] text-[#8A4B08] uppercase">
                      03. Detective Sanghyeok Notes
                    </h2>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#2B2620]">
                      {selected.detectiveNotes ||
                        'No private notes recorded yet.'}
                    </p>
                  </section>

                  {selected.updates.length > 0 && (
                    <section className="border-t border-[#1C1915]/20 pt-4">
                      <h2 className="font-special-elite text-[11.5px] tracking-[0.12em] text-[#8E1B1B] uppercase">
                        04. Active Updates &amp; Cross-Checks
                      </h2>
                      <div className="mt-2.5 divide-y divide-dashed divide-[#1C1915]/20">
                        {selected.updates.map((upd) => (
                          <div key={upd.id} className="py-3 first:pt-1 last:pb-1">
                            <div className="flex items-baseline justify-between gap-2 text-[11.5px]">
                              <span className="font-special-elite text-[#171512]">
                                {upd.title}
                              </span>
                              <span className="shrink-0 font-mono text-[10.5px] text-[#6B5F4D] tabular-nums">
                                {upd.time}
                              </span>
                            </div>
                            <p className="mt-1 text-[13px] leading-[1.6] text-[#352F27]">
                              {upd.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                {/* Archival Stamp Footer */}
                <div className="mt-7 flex items-end justify-between border-t border-[#1C1915]/15 pt-4">
                  <div className="text-[10px] leading-relaxed text-[#6B5F4D] tabular-nums">
                    <p className="font-special-elite tracking-[0.1em] uppercase">
                      GGPD Case File
                    </p>
                    <p>Logged Chapter {String(chapterNumber).padStart(2, '0')}</p>
                  </div>
                  <ConfidentialStampBlock compact />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#4A4D52] pt-[88px] pb-4 text-[#1C1915]">
      {/* Matte archival desk lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_45%_30%,rgba(255,255,255,0.06),rgba(0,0,0,0.34))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent"
      />

      {/* Master Manila Folder Stack */}
      <div className="relative mx-3 flex min-h-0 flex-1 flex-col">
        {/* Rear manila folder tab (top-left) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3.5 left-1.5 flex h-5 w-28 items-center rounded-t-[4px] bg-[#D1C09A] px-2.5 shadow-sm"
        >
          <span className="font-special-elite text-[8.5px] tracking-[0.14em] text-[#564B38] uppercase">
            GGPD · ARCHIVE
          </span>
        </div>

        {/* Rear manila folder tab (lower-right, matching photo) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-6px] bottom-12 h-24 w-4 rounded-r-[4px] bg-[#D2C19B] shadow-md"
        />

        {/* Peeking white typed paper sheets behind the right & top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1 -right-1.5 bottom-2 left-4 rotate-[0.8deg] rounded-[2px] border border-[#CCC8BE] bg-[#F5F4EE] shadow-md"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 -right-1 bottom-1 left-2 -rotate-[0.4deg] rounded-[2px] border border-[#D4D0C6] bg-[#EAE8E1] shadow-sm"
        >
          {/* Faint peeking typed characters along right margin like reference photo */}
          <div className="mt-8 mr-1 flex flex-col items-end gap-2 font-mono text-[7px] leading-none text-[#4A4740]/75 select-none">
            <span>IT</span>
            <span className="mt-1">19</span>
            <span>90</span>
            <span>15</span>
            <span className="mt-1">01</span>
            <span>78</span>
            <span>05</span>
            <span>02</span>
            <span>M</span>
          </div>
        </div>

        {/* Front Manila Folder Cover */}
        <div className="relative z-10 flex min-h-0 flex-1 flex-col rounded-[4px] border border-[#BCA982] bg-gradient-to-br from-[#E4D6B5] via-[#DFD0AE] to-[#D4C39C] shadow-[0_12px_28px_rgba(0,0,0,0.42)]">
          {/* Stepped top-right folder shoulder cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 right-3 h-3 w-36 rounded-t-[4px] border-t border-r border-l border-[#BCA982]/80 bg-[#E3D4B2]"
          />

          {/* Left spine crease shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3.5 rounded-l-[4px] bg-gradient-to-r from-black/[0.08] via-black/[0.03] to-transparent"
          />

          {/* Hardware Clips */}
          <SilverPaperclipSvg className="absolute -top-4 left-7 z-30 h-14 w-6" />
          <BlackBinderClipSvg className="absolute top-[41%] -right-2.5 z-30 h-11 w-16" />

          <DossierWatermark />

          {/* Manila Folder Header */}
          <div className="relative z-10 shrink-0 border-b border-[#1C1915]/15 px-4 pt-5 pb-2.5 pl-5">
            {onBackToFiles && (
              <button
                type="button"
                onClick={onBackToFiles}
                className="mb-2 inline-flex items-center gap-1 rounded-full border border-[#1C1915]/15 bg-[#1C1915]/[0.06] px-2.5 py-1 text-[11px] font-semibold text-[#3C3325] transition-colors hover:bg-[#1C1915]/[0.12]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Files</span>
              </button>
            )}
            <div className="flex items-baseline justify-between gap-2">
              <h1 className="font-special-elite text-[20px] leading-tight text-[#1C1915]">
                Case Files
              </h1>
              <span className="font-special-elite text-[11px] tracking-[0.12em] text-[#564B38] uppercase tabular-nums">
                {dossiers.length} {dossiers.length === 1 ? 'File' : 'Files'}
              </span>
            </div>
            <p className="mt-0.5 text-[11.5px] text-[#554A38]">
              Gyeong-gwan Precinct · Interrogation Dossiers
            </p>

            {/* Clean functional status filter tabs */}
            <div
              role="tablist"
              aria-label="Filter dossiers by status"
              className="mt-2.5 flex items-center gap-3 overflow-x-auto border-t border-[#1C1915]/10 pt-2 no-scrollbar"
            >
              {(
                [
                  { id: 'all', label: `All (${filterCounts.all})` },
                  { id: 'alive', label: `Alive (${filterCounts.alive})` },
                  { id: 'dead', label: `Deceased (${filterCounts.dead})` },
                  { id: 'other', label: `Flagged (${filterCounts.other})` },
                ] as { id: StatusFilter; label: string }[]
              ).map((tab) => {
                const isActive = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setStatusFilter(tab.id)}
                    className={`min-h-[34px] shrink-0 border-b-2 px-0.5 text-[11.5px] whitespace-nowrap transition-colors tabular-nums ${
                      isActive
                        ? 'border-[#1C1915] font-semibold text-[#1C1915]'
                        : 'border-transparent font-medium text-[#5A4F3C] hover:text-[#1C1915]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Typed Dossier Manifest List inside Folder */}
          <div className="no-scrollbar relative z-10 flex-1 divide-y divide-[#1C1915]/12 overflow-y-auto pl-1.5">
            {filteredDossiers.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                <FileText className="h-7 w-7 text-[#6E614B]" />
                <p className="font-special-elite mt-2.5 text-[14px] text-[#1C1915]">
                  No dossiers in this section
                </p>
                <p className="mt-1 text-[12px] text-[#5B503D]">
                  {dossiers.length === 0
                    ? 'Interrogation files unlock as the precinct investigation begins.'
                    : 'Select another filter above to inspect all case records.'}
                </p>
              </div>
            ) : (
              filteredDossiers.map((dossier, idx) => (
                <button
                  key={dossier.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(dossier.id);
                    onInspectDossier?.(dossier.id);
                  }}
                  className="flex min-h-[72px] w-full items-center gap-2.5 px-3.5 py-2.5 pr-4 text-left transition-colors hover:bg-[#1C1915]/[0.05] active:bg-[#1C1915]/[0.09]"
                >
                  <span className="font-mono w-5 shrink-0 text-[10.5px] text-[#6B5E48] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-special-elite truncate text-[14.5px] text-[#1C1915]">
                        {dossier.name}
                      </span>
                      <span
                        className={`font-special-elite shrink-0 rounded-[2px] border px-1.5 py-0.5 text-[9.5px] leading-none tracking-[0.1em] uppercase ${getStampStyleClass(
                          dossier.status
                        )}`}
                      >
                        {getStatusLabel(dossier.status)}
                      </span>
                    </div>

                    <p className="mt-0.5 truncate text-[11.5px] text-[#4F4534] tabular-nums">
                      {dossier.role} ·{' '}
                      {dossier.attendedParty ? 'At Party' : 'Did Not Attend'}
                      {dossier.updates.length > 0 && (
                        <span className="text-[#8E1B1B] font-semibold">
                          {' '}
                          · {dossier.updates.length}{' '}
                          {dossier.updates.length === 1 ? 'update' : 'updates'}
                        </span>
                      )}
                    </p>

                    <p className="mt-0.5 truncate text-[11.5px] text-[#665944]">
                      {dossier.interrogationSummary}
                    </p>
                  </div>

                  <ChevronRight className="h-4 w-4 shrink-0 text-[#6B5E48]" />
                </button>
              ))
            )}
          </div>

          {/* Bottom Folder Stamp Anchor (matching reference photo) */}
          <div className="relative z-10 flex shrink-0 items-end justify-between rounded-b-[4px] border-t border-[#1C1915]/12 bg-[#DAC9A3]/80 px-4 py-2.5 pl-5">
            <div className="text-[10px] leading-snug text-[#554A38] tabular-nums">
              <p className="font-special-elite text-[10.5px] tracking-[0.12em] text-[#2B251D] uppercase">
                Folder No. 08-{String(chapterNumber).padStart(2, '0')}
              </p>
              <p>Precinct Restricted Record</p>
            </div>
            <ConfidentialStampBlock compact />
          </div>
        </div>
      </div>
    </div>
  );
};
