import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  Film,
  MapPin,
  Play,
  X,
} from 'lucide-react';
import { BlackScreenSubtitleBeat, NarrationMemoItem } from '../../types/phone';
import { resolveAssetUrl } from '../../utils/assets';
import {
  getSpeakerColorClass,
} from '../../utils/speakerColors';
import {
  AmbienceHandle,
  ForestAmbienceHandle,
  ForestStepMode,
  HospitalAmbienceHandle,
  startDec23CarTrafficAmbience,
  startDormBloodAmbience,
  startDormMoonAmbience,
  startForestWalkAmbience,
  startHospitalAmbience,
  startKyuRescueAmbience,
  startLibraryRideAmbience,
  startOutsideBuildingAmbience,
  startPrecinctAmbience,
  startSuburbanAmbience,
  startWanghoFlatAmbience,
  startWoojeHouseAmbience,
  startWoodsConfessionAmbience,
  startWoodsGrandmotherFireAmbience,
  startWoodsStandoffAmbience,
  startWoodsUnmaskAmbience,
  startWoodsWholeTruthAmbience,
} from '../../utils/sounds';

interface NarrationsAppProps {
  memos: NarrationMemoItem[];
  soundMuted?: boolean;
}

const BLURRED_SCENE_BACKDROP_FILENAMES = [
  'image_8546b89e.png',
  'Doorstepconfrontation_cc5c19a3.jpg',
  'HospitalHallway_4867ffdc.jpg',
  'moonsacusation_98d47330.jpg',
  'tecnologycenter_42bb148d.jpg',
  'onemorechance_91dbc1ae.jpg',
  'Chapter10eveningStreets_88bdc7e2.jpg',
  'Precintchap11_1bb5c10a.jpg',
  'ch7kyushouse_a35d76ac.jpg',
  'therelization_3de36d12.jpg',
  'whereareyou_ffb68388.jpg',
  'woodscallandplansplitridgepath_71bc2dd8.jpg',
  'image_65ce1bad.png',
];

export function isBlurredSceneBackdrop(image?: string): boolean {
  if (!image) return false;
  return BLURRED_SCENE_BACKDROP_FILENAMES.some((name) => image.includes(name));
}

export const NarrationBackdropImage: React.FC<{ image?: string }> = ({
  image,
}) => {
  const resolved = resolveAssetUrl(image);
  const isTentPhoto = Boolean(
    image?.includes('_Those_YouTubers..._I_don_t_regret_them_20e0df41._')
  );
  const isBlurredBackdrop = isBlurredSceneBackdrop(image);
  return (
    <AnimatePresence mode="sync">
      {resolved && (
        <motion.div
          key={resolved}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
        >
          {isBlurredBackdrop ? (
            <div className="relative h-full w-full">
              <img
                src={resolved}
                alt=""
                className="h-full w-full scale-105 object-cover opacity-95 blur-[4px] brightness-[0.82] select-none"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/25" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.18)_25%,rgba(0,0,0,0.58)_95%)]" />
            </div>
          ) : (
            <div className="relative flex aspect-square w-full max-w-[440px] items-center justify-center">
              <img
                src={resolved}
                alt=""
                className={`h-full w-full object-contain select-none ${
                  isTentPhoto
                    ? 'opacity-[0.09] brightness-[0.3]'
                    : 'opacity-[0.38]'
                }`}
              />
              {isTentPhoto && (
                <div className="pointer-events-none absolute inset-0 bg-black/55" />
              )}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_36%,rgba(0,0,0,0.58)_68%,#000000_94%)]" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black to-transparent" />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const NarrationBeatMotion: React.FC<{
  beat: BlackScreenSubtitleBeat;
  hasBlurredBackdrop?: boolean;
  renderText?: (text: string) => React.ReactNode;
}> = ({ beat, hasBlurredBackdrop = true, renderText }) => {
  const isDialogue = beat.kind === 'dialogue';

  return (
    <motion.div
      key={beat.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`relative z-10 my-auto flex flex-col items-center ${
        hasBlurredBackdrop
          ? 'w-full max-w-[325px] rounded-2xl border border-white/10 bg-black/50 px-4 py-4 shadow-[0_12px_36px_rgba(0,0,0,0.5)] backdrop-blur-[2px]'
          : 'px-1'
      }`}
    >
      {isDialogue && beat.speaker ? (
        <span
          className={`font-special-elite mb-2.5 text-[12px] tracking-[0.16em] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] ${getSpeakerColorClass(
            beat.speaker
          )}`}
        >
          {beat.speaker}
        </span>
      ) : (
        <div className="mb-2.5 flex items-center gap-2 text-[9.5px] font-semibold tracking-[0.22em] text-zinc-400/85 uppercase">
          <span className="h-px w-4 bg-zinc-500/50" />
          <span>Narration</span>
          <span className="h-px w-4 bg-zinc-500/50" />
        </div>
      )}
      <p
        className={`max-w-[295px] text-[14.5px] leading-[1.7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.98)] ${
          isDialogue
            ? 'font-medium text-white'
            : hasBlurredBackdrop
            ? 'font-normal text-zinc-100 italic'
            : 'font-normal text-zinc-300 italic'
        }`}
      >
        {renderText ? renderText(beat.text) : beat.text}
      </p>
    </motion.div>
  );
};

export const NarrationsApp: React.FC<NarrationsAppProps> = ({
  memos,
  soundMuted = false,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replayIndex, setReplayIndex] = useState<number | null>(null);
  const forestAmbienceRef = useRef<ForestAmbienceHandle | null>(null);
  const hospitalAmbienceRef = useRef<HospitalAmbienceHandle | null>(null);
  const suburbanAmbienceRef = useRef<AmbienceHandle | null>(null);
  const dormMoonAmbienceRef = useRef<AmbienceHandle | null>(null);
  const precinctAmbienceRef = useRef<AmbienceHandle | null>(null);
  const dormBloodAmbienceRef = useRef<AmbienceHandle | null>(null);
  const kyuRescueAmbienceRef = useRef<AmbienceHandle | null>(null);
  const woojeHouseAmbienceRef = useRef<AmbienceHandle | null>(null);
  const wanghoFlatAmbienceRef = useRef<AmbienceHandle | null>(null);
  const libraryRideAmbienceRef = useRef<AmbienceHandle | null>(null);
  const outsideBuildingAmbienceRef = useRef<AmbienceHandle | null>(null);
  const woodsStandoffAmbienceRef = useRef<AmbienceHandle | null>(null);
  const woodsUnmaskAmbienceRef = useRef<AmbienceHandle | null>(null);
  const woodsConfessionAmbienceRef = useRef<AmbienceHandle | null>(null);
  const woodsGrandmotherFireAmbienceRef = useRef<AmbienceHandle | null>(null);
  const woodsWholeTruthAmbienceRef = useRef<AmbienceHandle | null>(null);
  const dec23CarTrafficAmbienceRef = useRef<AmbienceHandle | null>(null);

  const selected = memos.find((m) => m.id === selectedId) ?? null;

  useEffect(() => {
    const isForestReplay =
      replayIndex !== null &&
      (selected?.id === 'narration-ch13-woods-killer' ||
        selected?.id === 'narration-ch13-woods-split') &&
      !soundMuted;

    if (!isForestReplay || replayIndex === null) {
      forestAmbienceRef.current?.stop();
      forestAmbienceRef.current = null;
      return;
    }

    const stepMode: ForestStepMode =
      selected?.id === 'narration-ch13-woods-split'
        ? 'still'
        : replayIndex <= 1
        ? 'walking'
        : replayIndex <= 9
        ? 'creeping'
        : 'still';

    if (!forestAmbienceRef.current) {
      forestAmbienceRef.current = startForestWalkAmbience(stepMode);
    } else {
      forestAmbienceRef.current.setStepMode(stepMode);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isHospitalReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch7-hospital-observation' &&
      !soundMuted;

    if (!isHospitalReplay) {
      hospitalAmbienceRef.current?.stop();
      hospitalAmbienceRef.current = null;
      return;
    }

    if (!hospitalAmbienceRef.current) {
      hospitalAmbienceRef.current = startHospitalAmbience(0.28);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isSuburbanReplay =
      replayIndex !== null &&
      (selected?.id === 'narration-ch6-kyu-doorstep' ||
        selected?.id === 'narration-ch10-suhwan-arrest' ||
        selected?.id === 'narration-ch14-park-bench') &&
      !soundMuted;

    if (!isSuburbanReplay) {
      suburbanAmbienceRef.current?.stop();
      suburbanAmbienceRef.current = null;
      return;
    }

    if (!suburbanAmbienceRef.current) {
      suburbanAmbienceRef.current = startSuburbanAmbience(0.28);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isDormMoonReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch8-dorm-moon' &&
      !soundMuted;

    if (!isDormMoonReplay) {
      dormMoonAmbienceRef.current?.stop();
      dormMoonAmbienceRef.current = null;
      return;
    }

    if (!dormMoonAmbienceRef.current) {
      dormMoonAmbienceRef.current = startDormMoonAmbience(0.16);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isPrecinctReplay =
      replayIndex !== null &&
      (selected?.id === 'narration-ch11-precinct-eunhee' ||
        selected?.id === 'narration-ch11-after-eunhee') &&
      !soundMuted;

    if (!isPrecinctReplay) {
      precinctAmbienceRef.current?.stop();
      precinctAmbienceRef.current = null;
      return;
    }

    if (!precinctAmbienceRef.current) {
      precinctAmbienceRef.current = startPrecinctAmbience(0.3);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isDormBloodReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch9-dorm-bloody-scene' &&
      !soundMuted;

    if (!isDormBloodReplay) {
      dormBloodAmbienceRef.current?.stop();
      dormBloodAmbienceRef.current = null;
      return;
    }

    if (!dormBloodAmbienceRef.current) {
      dormBloodAmbienceRef.current = startDormBloodAmbience(0.15);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isKyuRescueReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch11-kyu-rescue' &&
      !soundMuted;

    if (!isKyuRescueReplay) {
      kyuRescueAmbienceRef.current?.stop();
      kyuRescueAmbienceRef.current = null;
      return;
    }

    if (!kyuRescueAmbienceRef.current) {
      kyuRescueAmbienceRef.current = startKyuRescueAmbience(0.12);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isWoojeHouseReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch12-wooje-house' &&
      !soundMuted;

    if (!isWoojeHouseReplay) {
      woojeHouseAmbienceRef.current?.stop();
      woojeHouseAmbienceRef.current = null;
      return;
    }

    if (!woojeHouseAmbienceRef.current) {
      woojeHouseAmbienceRef.current = startWoojeHouseAmbience(0.21);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isWanghoFlatReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch12-wangho-siwoo-flat' &&
      !soundMuted;

    if (!isWanghoFlatReplay) {
      wanghoFlatAmbienceRef.current?.stop();
      wanghoFlatAmbienceRef.current = null;
      return;
    }

    if (!wanghoFlatAmbienceRef.current) {
      wanghoFlatAmbienceRef.current = startWanghoFlatAmbience(0.18);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isLibraryRideReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch9-library-ride' &&
      !soundMuted;

    if (!isLibraryRideReplay) {
      libraryRideAmbienceRef.current?.stop();
      libraryRideAmbienceRef.current = null;
      return;
    }

    if (!libraryRideAmbienceRef.current) {
      libraryRideAmbienceRef.current = startLibraryRideAmbience(0.22);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isOutsideBuildingReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch9-minseok-return' &&
      !soundMuted;

    if (!isOutsideBuildingReplay) {
      outsideBuildingAmbienceRef.current?.stop();
      outsideBuildingAmbienceRef.current = null;
      return;
    }

    if (!outsideBuildingAmbienceRef.current) {
      outsideBuildingAmbienceRef.current = startOutsideBuildingAmbience(0.16);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isWoodsStandoffReplay =
      replayIndex !== null &&
      (selected?.id === 'narration-ch13-woods-standoff' ||
        selected?.id === 'narration-ch13-woods-backstory-part3') &&
      !soundMuted;

    if (!isWoodsStandoffReplay) {
      woodsStandoffAmbienceRef.current?.stop();
      woodsStandoffAmbienceRef.current = null;
      return;
    }

    if (!woodsStandoffAmbienceRef.current) {
      woodsStandoffAmbienceRef.current = startWoodsStandoffAmbience(0.14);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isWoodsUnmaskReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch13-woods-unmask' &&
      !soundMuted;

    if (!isWoodsUnmaskReplay) {
      woodsUnmaskAmbienceRef.current?.stop();
      woodsUnmaskAmbienceRef.current = null;
      return;
    }

    if (!woodsUnmaskAmbienceRef.current) {
      woodsUnmaskAmbienceRef.current = startWoodsUnmaskAmbience(0.21);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isWoodsConfessionReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch13-woods-confession' &&
      !soundMuted;

    if (!isWoodsConfessionReplay) {
      woodsConfessionAmbienceRef.current?.stop();
      woodsConfessionAmbienceRef.current = null;
      return;
    }

    if (!woodsConfessionAmbienceRef.current) {
      woodsConfessionAmbienceRef.current = startWoodsConfessionAmbience(0.16);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isWoodsGrandmotherFireReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch13-woods-backstory' &&
      !soundMuted;

    if (!isWoodsGrandmotherFireReplay) {
      woodsGrandmotherFireAmbienceRef.current?.stop();
      woodsGrandmotherFireAmbienceRef.current = null;
      return;
    }

    if (!woodsGrandmotherFireAmbienceRef.current) {
      woodsGrandmotherFireAmbienceRef.current =
        startWoodsGrandmotherFireAmbience(0.15);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isWoodsWholeTruthReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch13-woods-backstory-part2' &&
      !soundMuted;

    if (!isWoodsWholeTruthReplay) {
      woodsWholeTruthAmbienceRef.current?.stop();
      woodsWholeTruthAmbienceRef.current = null;
      return;
    }

    if (!woodsWholeTruthAmbienceRef.current) {
      woodsWholeTruthAmbienceRef.current = startWoodsWholeTruthAmbience(0.25);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    const isDec23CarReplay =
      replayIndex !== null &&
      selected?.id === 'narration-ch15-dec23-car' &&
      !soundMuted;

    if (!isDec23CarReplay) {
      dec23CarTrafficAmbienceRef.current?.stop();
      dec23CarTrafficAmbienceRef.current = null;
      return;
    }

    if (!dec23CarTrafficAmbienceRef.current) {
      dec23CarTrafficAmbienceRef.current = startDec23CarTrafficAmbience(0.28);
    }
  }, [replayIndex, selected?.id, soundMuted]);

  useEffect(() => {
    return () => {
      forestAmbienceRef.current?.stop();
      forestAmbienceRef.current = null;
      hospitalAmbienceRef.current?.stop();
      hospitalAmbienceRef.current = null;
      suburbanAmbienceRef.current?.stop();
      suburbanAmbienceRef.current = null;
      dormMoonAmbienceRef.current?.stop();
      dormMoonAmbienceRef.current = null;
      precinctAmbienceRef.current?.stop();
      precinctAmbienceRef.current = null;
      dormBloodAmbienceRef.current?.stop();
      dormBloodAmbienceRef.current = null;
      kyuRescueAmbienceRef.current?.stop();
      kyuRescueAmbienceRef.current = null;
      woojeHouseAmbienceRef.current?.stop();
      woojeHouseAmbienceRef.current = null;
      wanghoFlatAmbienceRef.current?.stop();
      wanghoFlatAmbienceRef.current = null;
      libraryRideAmbienceRef.current?.stop();
      libraryRideAmbienceRef.current = null;
      outsideBuildingAmbienceRef.current?.stop();
      outsideBuildingAmbienceRef.current = null;
      woodsStandoffAmbienceRef.current?.stop();
      woodsStandoffAmbienceRef.current = null;
      woodsUnmaskAmbienceRef.current?.stop();
      woodsUnmaskAmbienceRef.current = null;
      woodsConfessionAmbienceRef.current?.stop();
      woodsConfessionAmbienceRef.current = null;
      woodsGrandmotherFireAmbienceRef.current?.stop();
      woodsGrandmotherFireAmbienceRef.current = null;
      woodsWholeTruthAmbienceRef.current?.stop();
      woodsWholeTruthAmbienceRef.current = null;
      dec23CarTrafficAmbienceRef.current?.stop();
      dec23CarTrafficAmbienceRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (replayIndex === null || !selected) return;
    const seen = new Set<string>();
    selected.beats.forEach((b) => {
      const resolved = resolveAssetUrl(b.image);
      if (resolved && !seen.has(resolved)) {
        seen.add(resolved);
        const img = new Image();
        img.src = resolved;
      }
    });
  }, [replayIndex !== null, selected]);

  useEffect(() => {
    if (replayIndex === null || !selected) return;
    if (replayIndex >= selected.beats.length - 1) return;

    const timer = setTimeout(() => {
      setReplayIndex((prev) =>
        prev === null ? null : Math.min(prev + 1, selected.beats.length - 1)
      );
    }, 6200);

    return () => clearTimeout(timer);
  }, [replayIndex, selected]);

  if (selected && replayIndex !== null) {
    const beat = selected.beats[replayIndex];
    const hasBlurredBackdrop = isBlurredSceneBackdrop(beat?.image);
    return (
      <div
        onClick={() => {
          if (replayIndex < selected.beats.length - 1) {
            setReplayIndex((prev) => (prev === null ? 0 : prev + 1));
          } else {
            setReplayIndex(null);
          }
        }}
        className="relative flex h-full cursor-pointer flex-col justify-between overflow-hidden bg-black px-7 pt-[90px] pb-11 text-center text-white select-none"
      >
        <NarrationBackdropImage image={beat?.image} />

        <div
          className={`relative z-10 flex items-center justify-between text-[11px] ${
            hasBlurredBackdrop ? 'text-zinc-200/90' : 'text-zinc-500'
          }`}
        >
          <span
            className={`font-mono tracking-[0.16em] uppercase tabular-nums ${
              hasBlurredBackdrop
                ? 'rounded-md bg-black/40 px-2 py-0.5 backdrop-blur-xs'
                : ''
            }`}
          >
            Ch. {String(selected.chapter).padStart(2, '0')} · {replayIndex + 1} /{' '}
            {selected.beats.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={replayIndex === 0}
              onClick={(e) => {
                e.stopPropagation();
                setReplayIndex((prev) =>
                  prev === null ? 0 : Math.max(0, prev - 1)
                );
              }}
              className={`inline-flex items-center gap-0.5 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors disabled:pointer-events-none disabled:opacity-30 ${
                hasBlurredBackdrop
                  ? 'border-white/25 bg-black/45 text-zinc-100 backdrop-blur-sm hover:bg-black/65 hover:text-white'
                  : 'border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <ChevronLeft className="h-3 w-3" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setReplayIndex(null);
              }}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                hasBlurredBackdrop
                  ? 'border-white/25 bg-black/45 text-zinc-100 backdrop-blur-sm hover:bg-black/65 hover:text-white'
                  : 'border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <X className="h-3 w-3" />
              <span>Close</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {beat && (
            <NarrationBeatMotion
              beat={beat}
              hasBlurredBackdrop={hasBlurredBackdrop}
            />
          )}
        </AnimatePresence>

        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="flex max-w-[260px] flex-wrap items-center justify-center gap-1">
            {selected.beats.map((item, idx) => (
              <span
                key={item.id}
                className={`h-1 rounded-full transition-all ${
                  idx === replayIndex
                    ? hasBlurredBackdrop
                      ? 'w-4 bg-white/90'
                      : 'w-4 bg-white/80'
                    : idx < replayIndex
                    ? hasBlurredBackdrop
                      ? 'w-1 bg-white/45'
                      : 'w-1 bg-white/35'
                    : hasBlurredBackdrop
                    ? 'w-1 bg-white/20'
                    : 'w-1 bg-white/15'
                }`}
              />
            ))}
          </div>
          <span
            className={`text-[11px] tracking-[0.16em] uppercase ${
              hasBlurredBackdrop
                ? 'text-zinc-300/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]'
                : 'text-zinc-500'
            }`}
          >
            {replayIndex < selected.beats.length - 1
              ? 'Tap anywhere to continue'
              : 'Tap anywhere to exit'}
          </span>
        </div>
      </div>
    );
  }

  if (selected) {
    return (
      <div className="flex h-full flex-col bg-[#0b0d14] pt-[90px] pb-6 text-white">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#111420] px-3 py-2.5">
          <button
            type="button"
            onClick={() => {
              setSelectedId(null);
              setReplayIndex(null);
            }}
            className="flex min-h-[40px] items-center gap-1 rounded-lg px-2 text-[14px] font-medium text-indigo-400 hover:bg-white/5"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Narrations</span>
          </button>
          <button
            type="button"
            onClick={() => setReplayIndex(0)}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1.5 text-[12px] font-semibold text-indigo-300 transition-colors hover:bg-indigo-500/25 hover:text-white"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>Replay Scene</span>
          </button>
        </div>

        <div className="no-scrollbar flex-1 overflow-y-auto px-4 pt-4 pb-8">
          <div className="rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-[#161a2b] to-[#10131e] p-4">
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase">
              <span className="tracking-[0.14em] text-indigo-300">
                Chapter {String(selected.chapter).padStart(2, '0')}
              </span>
              <span className="text-zinc-400 tabular-nums">{selected.dateTime}</span>
            </div>
            <h1 className="mt-1.5 text-[18px] leading-snug font-bold text-white">
              {selected.title}
            </h1>
            <div className="mt-1.5 flex items-center gap-1.5 text-[12px] text-zinc-400">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
              <span>{selected.location}</span>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {selected.beats.map((beat, idx) => (
              <div
                key={beat.id}
                className={`rounded-xl border p-3.5 ${
                  beat.kind === 'dialogue'
                    ? 'border-white/12 bg-[#161824]'
                    : 'border-white/8 bg-[#12141e]'
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  {beat.kind === 'dialogue' && beat.speaker ? (
                    <span
                      className={`font-special-elite text-[11.5px] tracking-[0.14em] uppercase ${getSpeakerColorClass(
                        beat.speaker
                      )}`}
                    >
                      {beat.speaker}
                    </span>
                  ) : (
                    <span className="text-[10.5px] font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                      Narration
                    </span>
                  )}
                  <span className="font-mono text-[10px] text-zinc-500 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p
                  className={`text-[13.5px] leading-relaxed ${
                    beat.kind === 'narration'
                      ? 'text-zinc-200 italic'
                      : 'font-medium text-white'
                  }`}
                >
                  {beat.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-[#0b0d14] pt-[90px] pb-6 text-white">
      <div className="border-b border-white/10 px-4 pb-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-[26px] font-bold tracking-tight">Narrations</h1>
            <p className="text-[12px] text-zinc-400">
              Scene Memos · Sanghyeok&apos;s Observations
            </p>
          </div>
          <span className="rounded-full border border-indigo-400/25 bg-indigo-500/15 px-2.5 py-1 text-[11px] font-semibold text-indigo-300 tabular-nums">
            {memos.length} {memos.length === 1 ? 'Memo' : 'Memos'}
          </span>
        </div>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-4 pt-3.5 pb-6">
        {memos.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-white/10 bg-[#12141e] px-5 py-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-300">
              <Film className="h-6 w-6" />
            </div>
            <p className="mt-3 text-[15px] font-semibold text-white">
              No narration memos archived yet
            </p>
            <p className="mt-1.5 max-w-[240px] text-[12.5px] leading-relaxed text-zinc-400">
              Black-screen narration scenes experienced during the investigation
              are saved here automatically so you can review or replay them.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {memos.map((memo) => (
              <button
                key={memo.id}
                type="button"
                onClick={() => setSelectedId(memo.id)}
                className="flex w-full items-start gap-3 rounded-2xl border border-white/10 bg-[#131622] p-3.5 text-left transition-colors hover:border-indigo-400/35 hover:bg-[#181c2c] active:scale-[0.99]"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                  <BookOpenText className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold tracking-[0.12em] text-indigo-300 uppercase">
                      Ch. {String(memo.chapter).padStart(2, '0')}
                    </span>
                    <span className="text-zinc-400 tabular-nums">{memo.dateTime}</span>
                  </div>
                  <h2 className="mt-0.5 truncate text-[15px] font-semibold text-white">
                    {memo.title}
                  </h2>
                  <p className="mt-0.5 text-[11.5px] text-zinc-400">
                    {memo.location} · {memo.beats.length} scenes
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-zinc-300">
                    {memo.summary}
                  </p>
                </div>
                <ChevronRight className="mt-3 h-4 w-4 shrink-0 text-zinc-500" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
