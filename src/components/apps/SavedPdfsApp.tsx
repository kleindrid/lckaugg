import React from 'react';
import { FileText, Download } from 'lucide-react';
import { MinseokFriendProfile } from '../../types/phone';

interface SavedPdfsAppProps {
  profiles: MinseokFriendProfile[];
  onOpenPdf: () => void;
  showDnaReportPdfs?: boolean;
  onOpenDnaPdf?: (pageId: 'wangho-dna-pdf-1' | 'wangho-dna-pdf-2') => void;
  showCh15TrialPdf?: boolean;
  onOpenCh15TrialPdf?: () => void;
}

export const SavedPdfsApp: React.FC<SavedPdfsAppProps> = ({
  profiles,
  onOpenPdf,
  showDnaReportPdfs = false,
  onOpenDnaPdf,
  showCh15TrialPdf = false,
  onOpenCh15TrialPdf,
}) => {
  return (
    <div className="flex h-full flex-col bg-[#0c1017] pt-[90px] pb-6 text-white">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#111722] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/20 text-red-400">
            <FileText className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold text-white tracking-tight">Saved PDFs</h1>
            <p className="text-[11px] text-zinc-400">Permanently stored on device</p>
          </div>
        </div>
      </div>

      {/* PDF List */}
      <div className="no-scrollbar flex-1 overflow-y-auto px-4 py-4 space-y-3">
        <button
          type="button"
          onClick={onOpenPdf}
          className="flex w-full items-center gap-3.5 rounded-2xl border border-white/12 bg-[#151b27] p-4 text-left transition-colors hover:bg-[#1a2232]"
        >
          <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-red-500/20 text-red-400 font-bold">
            <FileText className="h-5 w-5" />
            <span className="text-[9px] tracking-wider uppercase mt-0.5">PDF</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[14.5px] font-bold text-white truncate">
              Minseok_Friends_Dossier.pdf
            </p>
            <p className="text-[12px] text-zinc-400 truncate mt-0.5">
              {profiles.length} Friend Profiles · Shared via WhatsApp
            </p>
            <span className="inline-flex items-center gap-1 mt-1.5 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-300">
              <Download className="h-3 w-3" /> Saved to Device
            </span>
          </div>
        </button>

        {showDnaReportPdfs && onOpenDnaPdf && (
          <>
            <button
              type="button"
              onClick={() => onOpenDnaPdf('wangho-dna-pdf-1')}
              className="flex w-full items-center gap-3.5 rounded-2xl border border-white/12 bg-[#151b27] p-4 text-left transition-colors hover:bg-[#1a2232]"
            >
              <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-red-500/20 text-red-400 font-bold">
                <FileText className="h-5 w-5" />
                <span className="text-[9px] tracking-wider uppercase mt-0.5">PDF</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[14.5px] font-bold text-white truncate">
                  GGUH_DNA_Report_Page1.pdf
                </p>
                <p className="text-[12px] text-zinc-400 truncate mt-0.5">
                  Full Siblings Analysis · Tested Samples &amp; Loci
                </p>
                <span className="inline-flex items-center gap-1 mt-1.5 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                  <Download className="h-3 w-3" /> Shared by Han Wangho
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenDnaPdf('wangho-dna-pdf-2')}
              className="flex w-full items-center gap-3.5 rounded-2xl border border-white/12 bg-[#151b27] p-4 text-left transition-colors hover:bg-[#1a2232]"
            >
              <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-red-500/20 text-red-400 font-bold">
                <FileText className="h-5 w-5" />
                <span className="text-[9px] tracking-wider uppercase mt-0.5">PDF</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[14.5px] font-bold text-white truncate">
                  GGUH_DNA_Report_Page2.pdf
                </p>
                <p className="text-[12px] text-zinc-400 truncate mt-0.5">
                  Kinship Calculation (98.50%) · Conclusion
                </p>
                <span className="inline-flex items-center gap-1 mt-1.5 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                  <Download className="h-3 w-3" /> Shared by Han Wangho
                </span>
              </div>
            </button>
          </>
        )}

        {showCh15TrialPdf && onOpenCh15TrialPdf && (
          <button
            type="button"
            onClick={onOpenCh15TrialPdf}
            className="flex w-full items-center gap-3.5 rounded-2xl border border-white/12 bg-[#151b27] p-4 text-left transition-colors hover:bg-[#1a2232]"
          >
            <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-red-500/20 text-red-400 font-bold">
              <FileText className="h-5 w-5" />
              <span className="text-[9px] tracking-wider uppercase mt-0.5">PDF</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[14.5px] font-bold text-white truncate">
                Preliminary_Judicial_Summary_Park_Jaehyuk.pdf
              </p>
              <p className="text-[12px] text-zinc-400 truncate mt-0.5">
                Seoul Central District Court · Case No. 2026-CR-08942
              </p>
              <span className="inline-flex items-center gap-1 mt-1.5 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                <Download className="h-3 w-3" /> Court Record
              </span>
            </div>
          </button>
        )}
      </div>
    </div>
  );
};
