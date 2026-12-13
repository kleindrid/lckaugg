import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight, Info, Lock, Smartphone, X } from 'lucide-react';
import { ChapterInfo } from '../types/phone';
import { resolveAssetUrl } from '../utils/assets';

interface ChapterSelectScreenProps {
  chapters: ChapterInfo[];
  onSelectChapter: (chapterId: number) => void;
}

const ABOUT_PARAGRAPHS = [
  'Hello! This is Sidney!',
  'First of all, I’d like to thank you for taking a little time to experience this story. Before anything else, though, I want to be transparent about a few things regarding how this format was created.',
  'Those who know me know that I’m a Design graduate. Because of that, I took two semesters of Interface and learned the basics of coding in university, where I had the chance to build apps for projects and prototypes with classmates and with the help of my professor.',
  'However, I’m not a coding expert or a professional programmer—what I know how to do is the basics, along with what I picked up in university and from simple online tutorials. So I want to be clear that the code for this site was partially AI-assisted (transitions, special effects, folder organization, and specific triggers).',
  'As for the audio, some of it was made by me, and some comes from free audio on pixabay.com. All the images are either from Pinterest or drawn by me.',
  'I got the idea to make it in this format because a few weeks ago, a Twitter user created an app for making interactive AUs (@jeanverseis)—so check out her page to learn more and use it if you want to make something similar too. This project is heavily inspired by Jean’s project, so you’ll see some pretty similar elements. I didn’t use her platform because my story is long and would need lots of chapters and different ways of telling the story, but the app she created is really cool and great for shorter stories!!',
  'Lastly, this story is an adaptation of a YouTube web series called O Coelho Maldito ("The Cursed Rabbit") by Fernando Cardoso, released on August 18, 2007.',
];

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
        id="chapterPaperclipSteel"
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
      stroke="url(#chapterPaperclipSteel)"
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
      <linearGradient id="chapterBinderMetal" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#B8BEC4" />
        <stop offset="45%" stopColor="#F3F4F6" />
        <stop offset="100%" stopColor="#7C8289" />
      </linearGradient>
      <linearGradient id="chapterBinderBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#35363A" />
        <stop offset="42%" stopColor="#171719" />
        <stop offset="100%" stopColor="#0C0C0E" />
      </linearGradient>
    </defs>
    <path
      d="M58 21.5L22.5 16.5C15 15.2 9.5 19.5 9.5 26.8C9.5 34.1 15 38.4 22.5 37.1L58 32.1"
      stroke="rgba(0,0,0,0.3)"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M58 20.5L22.5 15.5C15 14.2 9.5 18.5 9.5 25.8C9.5 33.1 15 37.4 22.5 36.1L58 31.1"
      stroke="url(#chapterBinderMetal)"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M57 8.5L83.5 5C85.5 4.8 87 6.3 87 8.3V43.7C87 45.7 85.5 47.2 83.5 47L57 43.5C55.4 43.3 54.5 42.1 54.5 40.5V11.5C54.5 9.9 55.4 8.7 57 8.5Z"
      fill="url(#chapterBinderBody)"
    />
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

const ConfidentialStampBlock: React.FC = () => (
  <div className="origin-bottom-right scale-[0.88] flex flex-col items-center text-[#1F1B16]/85 select-none">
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

const FolderWatermark: React.FC = () => {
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

export const ChapterSelectScreen: React.FC<ChapterSelectScreenProps> = ({
  chapters,
  onSelectChapter,
}) => {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    if (!aboutOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAboutOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [aboutOpen]);

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-x-hidden bg-[#4A4D52] px-4 py-8 text-[#1C1915]">
      {/* Matte archival desk lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_45%_30%,rgba(255,255,255,0.06),rgba(0,0,0,0.34))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent"
      />

      {/* Master Manila Folder Stack */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto my-auto flex w-full max-w-[445px] flex-col"
      >
        {/* Rear manila folder tab (top-left) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3.5 left-1.5 flex h-5 w-32 items-center rounded-t-[4px] bg-[#D1C09A] px-2.5 shadow-sm"
        >
          <span className="font-special-elite text-[8.5px] tracking-[0.14em] text-[#564B38] uppercase">
            GGPD · ARCHIVE
          </span>
        </div>

        {/* Rear manila folder tab (lower-right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-6px] bottom-14 h-24 w-4 rounded-r-[4px] bg-[#D2C19B] shadow-md"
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
          <div className="mt-8 mr-1 flex flex-col items-end gap-2 font-mono text-[7px] leading-none text-[#4A4740]/75 select-none">
            <span>20</span>
            <span className="mt-1">08</span>
            <span>10</span>
            <span>22</span>
            <span className="mt-1">11</span>
            <span>02</span>
            <span>08</span>
            <span>34</span>
            <span>L</span>
          </div>
        </div>

        {/* Front Manila Folder Cover */}
        <div className="relative z-10 flex flex-col rounded-[4px] border border-[#BCA982] bg-gradient-to-br from-[#E4D6B5] via-[#DFD0AE] to-[#D4C39C] shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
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
          <BlackBinderClipSvg className="absolute top-[38%] -right-3 z-30 h-11 w-16" />

          <FolderWatermark />

          {/* Manila Folder Header */}
          <div className="relative z-10 border-b border-[#1C1915]/15 px-4 pt-5 pb-3.5 pl-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-special-elite text-[10.5px] tracking-[0.14em] text-[#8E1B1B] uppercase">
                Interactive AU · Gyeong-gwan
              </span>
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="inline-flex items-center gap-1 rounded-[3px] border border-[#1C1915]/25 bg-[#F8F6F0]/75 px-2.5 py-1 text-[11px] font-semibold text-[#1C1915] transition-colors hover:bg-[#F8F6F0] active:scale-95"
              >
                <Info className="h-3 w-3 text-[#564B38]" />
                <span>About</span>
              </button>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-2">
              <h1 className="font-special-elite text-[20px] leading-snug tracking-tight text-[#171512]">
                The long shadow over Gyeong-Gwan
              </h1>
            </div>

            <p className="mt-1.5 text-[12px] leading-relaxed text-[#4F4534]">
              A decade-old kidnapping, a string of cold-blooded campus murders and a killer behind a mask, can you solve this?
            </p>
          </div>

          {/* Typed Chapter Manifest List inside Folder */}
          <div className="relative z-10 divide-y divide-[#1C1915]/12 pl-1.5">
            {chapters.map((chapter, idx) => (
              <motion.button
                key={chapter.id}
                type="button"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.2,
                  delay: Math.min(idx * 0.025, 0.3),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => {
                  if (chapter.unlocked) {
                    setLockedNotice(null);
                    onSelectChapter(chapter.id);
                  } else {
                    setLockedNotice(
                      `${chapter.code} (${chapter.title}) unlocks after completing the previous chapter or using Skip Chapter in the top bar.`
                    );
                  }
                }}
                className={`group flex min-h-[66px] w-full items-center gap-2.5 px-3.5 py-2.5 pr-4 text-left transition-colors ${
                  chapter.unlocked
                    ? 'hover:bg-[#1C1915]/[0.05] active:bg-[#1C1915]/[0.09]'
                    : 'opacity-65 hover:bg-[#1C1915]/[0.03]'
                }`}
              >
                <span className="w-5 shrink-0 font-mono text-[10.5px] text-[#6B5E48] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0 truncate">
                      <span className="font-special-elite text-[14.5px] text-[#1C1915]">
                        {chapter.code}
                      </span>
                      <span className="mx-1.5 text-[11px] text-[#6B5E48]">·</span>
                      <span className="font-special-elite text-[13.5px] text-[#3F382D]">
                        {chapter.title}
                      </span>
                    </div>

                    <span
                      className={`font-special-elite shrink-0 rounded-[2px] border px-1.5 py-0.5 text-[9.5px] leading-none tracking-[0.1em] uppercase ${
                        chapter.unlocked
                          ? 'border-[#7B2B23]/80 bg-[#7B2B23]/[0.06] text-[#7B2B23]'
                          : 'border-[#5C5242]/60 bg-[#5C5242]/[0.05] text-[#5C5242]'
                      }`}
                    >
                      {chapter.unlocked ? 'Unlocked' : 'Locked'}
                    </span>
                  </div>

                  <p className="mt-0.5 truncate text-[11.5px] text-[#4F4534] tabular-nums">
                    {chapter.subtitle}
                  </p>

                  {chapter.summary && (
                    <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-[#665944]">
                      {chapter.summary}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5 text-[#564B38]">
                  {chapter.unlocked ? (
                    <>
                      <Smartphone className="h-3.5 w-3.5 text-[#4F4534]" />
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-[#6B5E48]" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          {lockedNotice && (
            <div
              role="status"
              className="relative z-10 mx-4 my-2.5 rounded-[2px] border border-[#8E1B1B]/35 bg-[#F8F6F0] px-3 py-2 text-[12px] leading-snug text-[#1C1915]"
            >
              {lockedNotice}
            </div>
          )}

          {/* Bottom Folder Stamp Anchor */}
          <div className="relative z-10 flex items-end justify-end rounded-b-[4px] border-t border-[#1C1915]/12 bg-[#DAC9A3]/80 px-4 py-2.5 pl-5">
            <ConfidentialStampBlock />
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {aboutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setAboutOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[82dvh] w-full max-w-[420px] flex-col overflow-hidden rounded-[4px] border border-[#BCA982] bg-[#F8F6F0] text-[#1C1915] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#1C1915]/15 bg-[#F2EFE7] px-5 py-3.5">
                <div>
                  <p className="font-special-elite text-[10.5px] tracking-[0.14em] text-[#8E1B1B] uppercase">
                    Creator Note
                  </p>
                  <h2
                    id="about-modal-title"
                    className="font-special-elite mt-0.5 text-[17px] tracking-tight text-[#171512]"
                  >
                    About This Project
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setAboutOpen(false)}
                  aria-label="Close about dialog"
                  className="rounded-[3px] border border-[#1C1915]/15 bg-white/60 p-1.5 text-[#564B38] transition-colors hover:border-[#1C1915]/30 hover:text-[#1C1915]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="no-scrollbar flex-1 space-y-3.5 overflow-y-auto px-5 py-4 text-[13.5px] leading-relaxed text-[#2B2620]">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                <p className="font-special-elite pt-1 text-[#171512]">
                  Thank you,
                  <br />
                  Sidney.
                </p>
              </div>

              <div className="border-t border-[#1C1915]/15 bg-[#F2EFE7] px-5 py-3">
                <button
                  type="button"
                  onClick={() => setAboutOpen(false)}
                  className="w-full rounded-[3px] border border-[#1C1915]/25 bg-[#E4D6B5] py-2 text-[13px] font-semibold text-[#1C1915] transition-colors hover:bg-[#DAC9A3] active:scale-[0.99]"
                >
                  Close File
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
