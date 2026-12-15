import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronRight,
  FileText,
  FolderClosed,
  Lock,
  Search,
  Shield,
  X,
} from 'lucide-react';
import { CharacterDossier, MinseokFriendProfile } from '../../types/phone';
import { DossiersApp } from './DossiersApp';
import { resolveAssetUrl } from '../../utils/assets';

export interface FilesAppProps {
  dossiers: CharacterDossier[];
  dossiersUnlocked: boolean;
  chapterNumber: number;
  profiles: MinseokFriendProfile[];
  hasMinseokPdf: boolean;
  hasWanghoDnaPdfs: boolean;
  hasCh15TrialPdf?: boolean;
  initialSection?: 'root' | 'dossiers' | 'pdfs';
  onInspectDossier?: (dossierId: string) => void;
  onOpenMinseokPdf: () => void;
  onOpenDnaPdf: (pageId: 'wangho-dna-pdf-1' | 'wangho-dna-pdf-2') => void;
  onOpenCh15TrialPdf?: () => void;
}

type FilesCategoryFilter = 'all' | 'dossiers' | 'pdfs';

interface StoredPdfEntry {
  id:
    | 'precinct-dossiers'
    | 'minseok-friends-pdf'
    | 'wangho-dna-pdf-1'
    | 'wangho-dna-pdf-2'
    | 'ch15-jaehyuk-trial-pdf';
  title: string;
  subtitle: string;
  sender: string;
  badge: string;
  kind: 'dossier' | 'pdf';
}

export const FilesApp: React.FC<FilesAppProps> = ({
  dossiers,
  dossiersUnlocked,
  chapterNumber,
  profiles,
  hasMinseokPdf,
  hasWanghoDnaPdfs,
  hasCh15TrialPdf = false,
  initialSection = 'root',
  onInspectDossier,
  onOpenMinseokPdf,
  onOpenDnaPdf,
  onOpenCh15TrialPdf,
}) => {
  const [activeFolder, setActiveFolder] = useState<'root' | 'dossiers'>(
    initialSection === 'dossiers' && dossiersUnlocked ? 'dossiers' : 'root'
  );
  const [categoryFilter, setCategoryFilter] = useState<FilesCategoryFilter>(
    initialSection === 'pdfs' ? 'pdfs' : 'all'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (initialSection === 'dossiers' && dossiersUnlocked) {
      setActiveFolder('dossiers');
    } else if (initialSection === 'pdfs') {
      setActiveFolder('root');
      setCategoryFilter('pdfs');
    } else if (initialSection === 'root') {
      setActiveFolder('root');
    }
  }, [initialSection, dossiersUnlocked]);

  const storedPdfs = useMemo<StoredPdfEntry[]>(() => {
    const items: StoredPdfEntry[] = [];
    if (dossiersUnlocked) {
      items.push({
        id: 'precinct-dossiers',
        title: 'Precinct_Interrogation_Dossiers.pdf',
        subtitle: `${dossiers.length} Resident & Party Guest Profiles`,
        sender: 'Chief Lieutenant · GGPD',
        badge: 'Dossier Archive',
        kind: 'dossier',
      });
    }
    if (hasMinseokPdf) {
      items.push({
        id: 'minseok-friends-pdf',
        title: 'Minseok_Friends_Dossier.pdf',
        subtitle: `${profiles.length} Friend Profiles · Routines & Ties`,
        sender: 'Sent by Minseok · WhatsApp',
        badge: 'PDF Document',
        kind: 'pdf',
      });
    }
    if (hasWanghoDnaPdfs) {
      items.push(
        {
          id: 'wangho-dna-pdf-1',
          title: 'GGUH_DNA_Report_Page1.pdf',
          subtitle: 'Full Siblings Analysis · Tested Samples & Loci',
          sender: 'Sent by Han Wangho · WhatsApp',
          badge: 'DNA Report · Pg 1',
          kind: 'pdf',
        },
        {
          id: 'wangho-dna-pdf-2',
          title: 'GGUH_DNA_Report_Page2.pdf',
          subtitle: 'Kinship Calculation (98.50%) · Lab Conclusion',
          sender: 'Sent by Han Wangho · WhatsApp',
          badge: 'DNA Report · Pg 2',
          kind: 'pdf',
        }
      );
    }
    if (hasCh15TrialPdf) {
      items.push({
        id: 'ch15-jaehyuk-trial-pdf',
        title: 'Preliminary_Judicial_Summary_Park_Jaehyuk.pdf',
        subtitle: 'Seoul Central District Court · Case No. 2026-CR-08942',
        sender: 'Shared with Suhwan · WhatsApp',
        badge: 'Court Record',
        kind: 'pdf',
      });
    }
    return items;
  }, [
    dossiersUnlocked,
    dossiers.length,
    hasMinseokPdf,
    profiles.length,
    hasWanghoDnaPdfs,
    hasCh15TrialPdf,
  ]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPdfs = useMemo(() => {
    return storedPdfs.filter((item) => {
      if (categoryFilter === 'dossiers' && item.kind !== 'dossier') return false;
      if (categoryFilter === 'pdfs' && item.kind !== 'pdf') return false;
      if (!normalizedQuery) return true;
      return `${item.title} ${item.subtitle} ${item.sender}`
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [storedPdfs, categoryFilter, normalizedQuery]);

  const matchingDossiers = useMemo(() => {
    if (!dossiersUnlocked || !normalizedQuery) return [];
    return dossiers.filter((d) =>
      `${d.name} ${d.role} ${d.residence}`.toLowerCase().includes(normalizedQuery)
    );
  }, [dossiersUnlocked, dossiers, normalizedQuery]);

  if (activeFolder === 'dossiers' && dossiersUnlocked) {
    return (
      <DossiersApp
        dossiers={dossiers}
        chapterNumber={chapterNumber}
        onInspectDossier={onInspectDossier}
        onBackToFiles={() => setActiveFolder('root')}
      />
    );
  }

  const handleOpenEntry = (id: StoredPdfEntry['id']) => {
    if (id === 'precinct-dossiers') {
      setActiveFolder('dossiers');
    } else if (id === 'minseok-friends-pdf') {
      onOpenMinseokPdf();
    } else if (id === 'ch15-jaehyuk-trial-pdf') {
      onOpenCh15TrialPdf?.();
    } else {
      onOpenDnaPdf(id);
    }
  };

  return (
    <div className="flex h-full flex-col bg-[#0c1017] pt-[90px] pb-6 text-white select-none">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#111722] px-4 pt-2 pb-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 p-1.5">
              <img
                src={resolveAssetUrl('/assets/media/pasta_41688744.png')}
                alt="Files"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-[17px] font-bold tracking-tight text-white">
                Files
              </h1>
              <p className="text-[11px] text-zinc-400">
                On My iPhone · Dossiers &amp; Sent PDFs
              </p>
            </div>
          </div>
          <span className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-[11px] font-semibold text-zinc-300 tabular-nums">
            {storedPdfs.length} {storedPdfs.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>

        {/* Search */}
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b0f16] px-3 py-2">
          <Search className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dossiers, PDFs, or names..."
            className="w-full bg-transparent text-[12.5px] text-white outline-none placeholder:text-zinc-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="text-zinc-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="mt-2.5 flex items-center gap-2">
          {(
            [
              { id: 'all', label: 'All Files' },
              { id: 'dossiers', label: 'Dossiers' },
              { id: 'pdfs', label: 'Sent PDFs' },
            ] as { id: FilesCategoryFilter; label: string }[]
          ).map((tab) => {
            const active = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`rounded-lg px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                  active
                    ? 'bg-amber-400/20 text-amber-200 border border-amber-400/35'
                    : 'bg-white/[0.04] text-zinc-400 border border-transparent hover:bg-white/[0.08] hover:text-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* File Browser Content */}
      <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {/* Folders Section */}
        {categoryFilter !== 'pdfs' && (
          <div>
            <p className="mb-2 px-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
              Folders
            </p>
            <button
              type="button"
              disabled={!dossiersUnlocked}
              onClick={() => {
                if (dossiersUnlocked) setActiveFolder('dossiers');
              }}
              className={`flex w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-colors ${
                dossiersUnlocked
                  ? 'border-amber-400/25 bg-[#161c28] hover:bg-[#1b2333] active:scale-[0.99]'
                  : 'cursor-not-allowed border-white/8 bg-[#121620]/70 opacity-65'
              }`}
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                  dossiersUnlocked
                    ? 'bg-amber-400/15 text-amber-300'
                    : 'bg-zinc-800 text-zinc-500'
                }`}
              >
                {dossiersUnlocked ? (
                  <FolderClosed className="h-6 w-6" />
                ) : (
                  <Lock className="h-5 w-5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-[14.5px] font-bold text-white">
                    Interrogation Dossiers
                  </p>
                  {dossiersUnlocked && (
                    <Shield className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                  )}
                </div>
                <p className="mt-0.5 truncate text-[12px] text-zinc-400">
                  {dossiersUnlocked
                    ? `${dossiers.length} Precinct Case Files · Gyeong-gwan PD`
                    : 'Locked · Delivered after precinct questioning'}
                </p>
              </div>
              {dossiersUnlocked && (
                <ChevronRight className="h-4.5 w-4.5 shrink-0 text-zinc-400" />
              )}
            </button>
          </div>
        )}

        {/* Matching Individual Dossiers when searching */}
        {matchingDossiers.length > 0 && categoryFilter !== 'pdfs' && (
          <div>
            <p className="mb-2 px-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
              Matching Dossier Files ({matchingDossiers.length})
            </p>
            <div className="space-y-2">
              {matchingDossiers.slice(0, 6).map((dossier) => (
                <button
                  key={dossier.id}
                  type="button"
                  onClick={() => {
                    onInspectDossier?.(dossier.id);
                    setActiveFolder('dossiers');
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#151b27] px-3.5 py-2.5 text-left transition-colors hover:bg-[#1a2232]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-white">
                      {dossier.name}
                    </p>
                    <p className="truncate text-[11.5px] text-zinc-400">
                      {dossier.role} · {dossier.residence}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sent PDFs & Case Documents List */}
        <div>
          <p className="mb-2 px-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
            {categoryFilter === 'dossiers'
              ? 'Dossier Archives'
              : 'Received PDFs & Files'}
          </p>

          {filteredPdfs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/12 bg-[#121722]/70 px-5 py-8 text-center">
              <FileText className="mx-auto h-7 w-7 text-zinc-500" />
              <p className="mt-2.5 text-[13.5px] font-semibold text-zinc-200">
                {normalizedQuery
                  ? 'No matching files found'
                  : 'No documents stored yet'}
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-zinc-400">
                {normalizedQuery
                  ? 'Try another file name or keyword.'
                  : 'Dossier archives and PDFs sent to your phone will automatically be stored here.'}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredPdfs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenEntry(item.id)}
                  className="flex w-full items-center gap-3.5 rounded-2xl border border-white/12 bg-[#151b27] p-3.5 text-left transition-colors hover:bg-[#1a2232] active:scale-[0.99]"
                >
                  <div
                    className={`flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-xl font-bold ${
                      item.kind === 'dossier'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    <FileText className="h-5 w-5" />
                    <span className="mt-0.5 text-[9px] tracking-wider uppercase">
                      PDF
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-bold text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate text-[12px] text-zinc-400">
                      {item.subtitle}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                          item.kind === 'dossier'
                            ? 'bg-amber-500/15 text-amber-200'
                            : 'bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {item.sender}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="h-4.5 w-4.5 shrink-0 text-zinc-500" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
