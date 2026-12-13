import { PushNotification } from '../types/phone';
import { resolveAssetUrl } from './assets';

type WindowWithWebkitAudio = Window & {
  webkitAudioContext?: typeof AudioContext;
};

let sharedCtx: AudioContext | null = null;
let ringtoneTimer: number | null = null;
let ringtoneStopTokens: Array<() => void> = [];

const getAudioContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  if (sharedCtx) return sharedCtx;
  try {
    const AudioCtx =
      window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
    return sharedCtx;
  } catch {
    return null;
  }
};

export const unlockAudio = (): void => {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
};

const ensureRunningContext = (): AudioContext | null => {
  const ctx = getAudioContext();
  if (!ctx) return null;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
};

interface ToneOptions {
  freq: number;
  endFreq?: number;
  startOffset?: number;
  duration?: number;
  gain?: number;
  type?: OscillatorType;
  attack?: number;
  onStopRegister?: (stopFn: () => void) => void;
}

const scheduleTone = (ctx: AudioContext, opts: ToneOptions): void => {
  const {
    freq,
    endFreq,
    startOffset = 0,
    duration = 0.28,
    gain = 0.14,
    type = 'sine',
    attack = 0.008,
    onStopRegister,
  } = opts;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq && endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, endFreq),
      now + duration * 0.75
    );
  }

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(gain, now + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);

  if (onStopRegister) {
    onStopRegister(() => {
      try {
        amp.gain.cancelScheduledValues(ctx.currentTime);
        amp.gain.setValueAtTime(0.0001, ctx.currentTime);
        osc.stop();
      } catch {
        // Ignore if oscillator already stopped
      }
    });
  }
};

export const playNotificationSound = (app: PushNotification['app']): void => {
  const ctx = ensureRunningContext();
  if (!ctx) return;

  try {
    switch (app) {
      case 'emergency': {
        // Authentic two-pulse EAS-inspired urgent dual-tone alert
        [0, 0.27].forEach((offset) => {
          scheduleTone(ctx, {
            freq: 853,
            startOffset: offset,
            duration: 0.18,
            gain: 0.085,
            type: 'sine',
            attack: 0.006,
          });
          scheduleTone(ctx, {
            freq: 960,
            startOffset: offset,
            duration: 0.18,
            gain: 0.085,
            type: 'sine',
            attack: 0.006,
          });
        });
        break;
      }

      case 'whatsapp': {
        // Crisp warm two-note marimba tri-tone pop (B5 -> E6)
        scheduleTone(ctx, {
          freq: 987.77,
          startOffset: 0,
          duration: 0.22,
          gain: 0.13,
          type: 'triangle',
        });
        scheduleTone(ctx, {
          freq: 1318.51,
          startOffset: 0.09,
          duration: 0.34,
          gain: 0.14,
          type: 'sine',
        });
        break;
      }

      case 'instagram': {
        // Bright modern social chime (G5 -> D6)
        scheduleTone(ctx, {
          freq: 783.99,
          startOffset: 0,
          duration: 0.19,
          gain: 0.11,
          type: 'sine',
        });
        scheduleTone(ctx, {
          freq: 1174.66,
          startOffset: 0.075,
          duration: 0.3,
          gain: 0.12,
          type: 'sine',
        });
        scheduleTone(ctx, {
          freq: 2349.32,
          startOffset: 0.075,
          duration: 0.2,
          gain: 0.03,
          type: 'sine',
        });
        break;
      }

      case 'spy': {
        // Covert encrypted double digital tick (C6 -> G5)
        scheduleTone(ctx, {
          freq: 1046.5,
          startOffset: 0,
          duration: 0.1,
          gain: 0.1,
          type: 'triangle',
          attack: 0.004,
        });
        scheduleTone(ctx, {
          freq: 783.99,
          startOffset: 0.09,
          duration: 0.15,
          gain: 0.11,
          type: 'sine',
          attack: 0.004,
        });
        break;
      }

      case 'mail': {
        // Warm rising glass chord chime (E5 - G#5 - B5)
        scheduleTone(ctx, {
          freq: 659.25,
          startOffset: 0,
          duration: 0.42,
          gain: 0.09,
          type: 'sine',
        });
        scheduleTone(ctx, {
          freq: 830.61,
          startOffset: 0.04,
          duration: 0.44,
          gain: 0.08,
          type: 'sine',
        });
        scheduleTone(ctx, {
          freq: 987.77,
          startOffset: 0.08,
          duration: 0.46,
          gain: 0.08,
          type: 'sine',
        });
        break;
      }

      case 'google': {
        // Clean newsroom two-tone chime (F#5 -> A5)
        scheduleTone(ctx, {
          freq: 739.99,
          startOffset: 0,
          duration: 0.2,
          gain: 0.11,
          type: 'sine',
        });
        scheduleTone(ctx, {
          freq: 880,
          startOffset: 0.095,
          duration: 0.34,
          gain: 0.12,
          type: 'sine',
        });
        break;
      }

      case 'phone': {
        // Soft missed-call glass ping (D5 -> A5)
        scheduleTone(ctx, {
          freq: 587.33,
          startOffset: 0,
          duration: 0.2,
          gain: 0.1,
          type: 'sine',
        });
        scheduleTone(ctx, {
          freq: 880,
          startOffset: 0.08,
          duration: 0.3,
          gain: 0.11,
          type: 'sine',
        });
        break;
      }
    }
  } catch {
    // Ignore playback errors in restricted environments
  }
};

export const playMessageReceiveSound = (): void => {
  const ctx = ensureRunningContext();
  if (!ctx) return;
  try {
    scheduleTone(ctx, {
      freq: 620,
      endFreq: 920,
      duration: 0.075,
      gain: 0.075,
      type: 'sine',
      attack: 0.004,
    });
  } catch {
    // Ignore
  }
};

export const playMessageSendSound = (): void => {
  const ctx = ensureRunningContext();
  if (!ctx) return;
  try {
    scheduleTone(ctx, {
      freq: 520,
      endFreq: 760,
      duration: 0.055,
      gain: 0.045,
      type: 'sine',
      attack: 0.003,
    });
  } catch {
    // Ignore
  }
};

let cachedPageNoiseBuffer: AudioBuffer | null = null;

const getPageNoiseBuffer = (ctx: AudioContext): AudioBuffer => {
  if (
    cachedPageNoiseBuffer &&
    cachedPageNoiseBuffer.sampleRate === ctx.sampleRate
  ) {
    return cachedPageNoiseBuffer;
  }

  const seconds = 0.32;
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let prev = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    // Slight high-shelf crispness typical of textured paper fiber friction
    data[i] = white * 0.72 - prev * 0.28;
    prev = white;
  }

  cachedPageNoiseBuffer = buffer;
  return buffer;
};

export const playPageTurnSound = (direction: 'prev' | 'next' = 'next'): void => {
  const ctx = ensureRunningContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const buffer = getPageNoiseBuffer(ctx);

    // 1. Primary airy paper arc sweep
    const sweepSrc = ctx.createBufferSource();
    sweepSrc.buffer = buffer;

    const sweepFilter = ctx.createBiquadFilter();
    sweepFilter.type = 'bandpass';
    sweepFilter.Q.setValueAtTime(1.15, now);
    if (direction === 'next') {
      sweepFilter.frequency.setValueAtTime(1250, now);
      sweepFilter.frequency.exponentialRampToValueAtTime(2800, now + 0.14);
    } else {
      sweepFilter.frequency.setValueAtTime(2550, now);
      sweepFilter.frequency.exponentialRampToValueAtTime(1180, now + 0.14);
    }

    const sweepGain = ctx.createGain();
    sweepGain.gain.setValueAtTime(0.0001, now);
    sweepGain.gain.linearRampToValueAtTime(0.14, now + 0.032);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.185);

    sweepSrc.connect(sweepFilter);
    sweepFilter.connect(sweepGain);
    sweepGain.connect(ctx.destination);
    sweepSrc.start(now, Math.random() * 0.05, 0.21);

    // 2. Crisp paper-edge flutter & subtle page settle
    const edgeSrc = ctx.createBufferSource();
    edgeSrc.buffer = buffer;

    const edgeHp = ctx.createBiquadFilter();
    edgeHp.type = 'highpass';
    edgeHp.frequency.setValueAtTime(2600, now);

    const edgeBp = ctx.createBiquadFilter();
    edgeBp.type = 'bandpass';
    edgeBp.frequency.setValueAtTime(direction === 'next' ? 3700 : 3200, now);
    edgeBp.Q.setValueAtTime(1.5, now);

    const edgeGain = ctx.createGain();
    edgeGain.gain.setValueAtTime(0.0001, now);
    edgeGain.gain.linearRampToValueAtTime(0.055, now + 0.018);
    edgeGain.gain.exponentialRampToValueAtTime(0.012, now + 0.095);
    edgeGain.gain.linearRampToValueAtTime(0.042, now + 0.135);
    edgeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);

    edgeSrc.connect(edgeHp);
    edgeHp.connect(edgeBp);
    edgeBp.connect(edgeGain);
    edgeGain.connect(ctx.destination);
    edgeSrc.start(now, 0.02 + Math.random() * 0.05, 0.23);
  } catch {
    // Ignore playback errors in restricted environments
  }
};

export const stopIncomingRingtone = (): void => {
  if (ringtoneTimer !== null) {
    window.clearInterval(ringtoneTimer);
    ringtoneTimer = null;
  }
  ringtoneStopTokens.forEach((fn) => fn());
  ringtoneStopTokens = [];
};

const playRingtonePhrase = (): void => {
  const ctx = ensureRunningContext();
  if (!ctx) return;

  // Clear previously finished stop tokens
  ringtoneStopTokens = [];
  const register = (fn: () => void) => {
    ringtoneStopTokens.push(fn);
  };

  // Warm iPhone-inspired marimba arpeggio phrase
  const notes: Array<{ freq: number; offset: number; dur: number }> = [
    { freq: 659.25, offset: 0.0, dur: 0.2 }, // E5
    { freq: 830.61, offset: 0.14, dur: 0.2 }, // G#5
    { freq: 987.77, offset: 0.28, dur: 0.22 }, // B5
    { freq: 1318.51, offset: 0.42, dur: 0.34 }, // E6
    { freq: 987.77, offset: 0.64, dur: 0.2 }, // B5
    { freq: 1174.66, offset: 0.78, dur: 0.42 }, // D6
  ];

  notes.forEach((note) => {
    scheduleTone(ctx, {
      freq: note.freq,
      startOffset: note.offset,
      duration: note.dur,
      gain: 0.13,
      type: 'triangle',
      attack: 0.008,
      onStopRegister: register,
    });
    scheduleTone(ctx, {
      freq: note.freq * 2,
      startOffset: note.offset,
      duration: note.dur * 0.7,
      gain: 0.03,
      type: 'sine',
      attack: 0.008,
      onStopRegister: register,
    });
  });
};

export const startIncomingRingtone = (): (() => void) => {
  stopIncomingRingtone();
  playRingtonePhrase();
  ringtoneTimer = window.setInterval(() => {
    playRingtonePhrase();
  }, 2400);

  return () => {
    stopIncomingRingtone();
  };
};

export type ForestStepMode = 'walking' | 'creeping' | 'still';

export interface ForestAmbienceHandle {
  setStepMode: (mode: ForestStepMode) => void;
  stop: () => void;
}

let cachedPinkNoiseBuffer: AudioBuffer | null = null;

const getPinkNoiseBuffer = (ctx: AudioContext): AudioBuffer => {
  if (
    cachedPinkNoiseBuffer &&
    cachedPinkNoiseBuffer.sampleRate === ctx.sampleRate
  ) {
    return cachedPinkNoiseBuffer;
  }

  const seconds = 3;
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  // Paul Kellet's refined pink-noise filter for warm, organic natural noise
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }

  // Crossfade ends gently so looping has zero seam click
  const fadeSamples = Math.min(2048, Math.floor(length * 0.05));
  for (let i = 0; i < fadeSamples; i++) {
    const ratio = i / fadeSamples;
    data[i] = data[i] * ratio + data[length - fadeSamples + i] * (1 - ratio);
  }

  cachedPinkNoiseBuffer = buffer;
  return buffer;
};

export const startForestWalkAmbience = (
  initialMode: ForestStepMode = 'walking'
): ForestAmbienceHandle => {
  const ctx = ensureRunningContext();
  let stopped = false;
  let currentMode: ForestStepMode = initialMode;
  let stepTimeout: number | null = null;
  let dropTimeout: number | null = null;
  let isLeftFoot = true;

  if (!ctx) {
    return {
      setStepMode: () => {},
      stop: () => {},
    };
  }

  const master = ctx.createGain();
  const now = ctx.currentTime;
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(1.0, now + 1.1);
  master.connect(ctx.destination);

  const noiseBuffer = getPinkNoiseBuffer(ctx);

  // 1. Night wind blowing through forest pines (deep sigh + canopy rustle)
  const windLowSrc = ctx.createBufferSource();
  windLowSrc.buffer = noiseBuffer;
  windLowSrc.loop = true;

  const windLowFilter = ctx.createBiquadFilter();
  windLowFilter.type = 'bandpass';
  windLowFilter.frequency.setValueAtTime(290, now);
  windLowFilter.Q.setValueAtTime(1.3, now);

  const windLowGain = ctx.createGain();
  windLowGain.gain.setValueAtTime(0.042, now);

  const windLowLfo = ctx.createOscillator();
  windLowLfo.type = 'sine';
  windLowLfo.frequency.setValueAtTime(0.085, now);

  const windLowFreqMod = ctx.createGain();
  windLowFreqMod.gain.setValueAtTime(110, now);
  windLowLfo.connect(windLowFreqMod);
  windLowFreqMod.connect(windLowFilter.frequency);

  const windLowAmpMod = ctx.createGain();
  windLowAmpMod.gain.setValueAtTime(0.018, now);
  windLowLfo.connect(windLowAmpMod);
  windLowAmpMod.connect(windLowGain.gain);

  windLowSrc.connect(windLowFilter);
  windLowFilter.connect(windLowGain);
  windLowGain.connect(master);

  // Canopy leaf rustle layer
  const windCanopySrc = ctx.createBufferSource();
  windCanopySrc.buffer = noiseBuffer;
  windCanopySrc.loop = true;

  const windCanopyFilter = ctx.createBiquadFilter();
  windCanopyFilter.type = 'bandpass';
  windCanopyFilter.frequency.setValueAtTime(840, now);
  windCanopyFilter.Q.setValueAtTime(1.0, now);

  const windCanopyGain = ctx.createGain();
  windCanopyGain.gain.setValueAtTime(0.022, now);

  const windCanopyLfo = ctx.createOscillator();
  windCanopyLfo.type = 'sine';
  windCanopyLfo.frequency.setValueAtTime(0.13, now);

  const windCanopyFreqMod = ctx.createGain();
  windCanopyFreqMod.gain.setValueAtTime(210, now);
  windCanopyLfo.connect(windCanopyFreqMod);
  windCanopyFreqMod.connect(windCanopyFilter.frequency);

  const windCanopyAmpMod = ctx.createGain();
  windCanopyAmpMod.gain.setValueAtTime(0.012, now);
  windCanopyLfo.connect(windCanopyAmpMod);
  windCanopyAmpMod.connect(windCanopyGain.gain);

  windCanopySrc.connect(windCanopyFilter);
  windCanopyFilter.connect(windCanopyGain);
  windCanopyGain.connect(master);

  // 2. Light drizzle (gentle soft mist bed + delicate leaf micro-droplets)
  const drizzleSrc = ctx.createBufferSource();
  drizzleSrc.buffer = noiseBuffer;
  drizzleSrc.loop = true;

  const drizzleHp = ctx.createBiquadFilter();
  drizzleHp.type = 'highpass';
  drizzleHp.frequency.setValueAtTime(1450, now);

  const drizzleLp = ctx.createBiquadFilter();
  drizzleLp.type = 'lowpass';
  drizzleLp.frequency.setValueAtTime(5200, now);

  const drizzleGain = ctx.createGain();
  drizzleGain.gain.setValueAtTime(0.044, now);

  drizzleSrc.connect(drizzleHp);
  drizzleHp.connect(drizzleLp);
  drizzleLp.connect(drizzleGain);
  drizzleGain.connect(master);

  windLowSrc.start(now);
  windLowLfo.start(now);
  windCanopySrc.start(now + 0.4);
  windCanopyLfo.start(now);
  drizzleSrc.start(now + 0.8);

  const scheduleDrizzleDroplet = () => {
    if (stopped) return;
    const t = ctx.currentTime;

    // Tiny filtered droplet tap on damp pine needles/leaves
    const dropSrc = ctx.createBufferSource();
    dropSrc.buffer = noiseBuffer;

    const dropFilter = ctx.createBiquadFilter();
    dropFilter.type = 'bandpass';
    dropFilter.frequency.setValueAtTime(2100 + Math.random() * 2400, t);
    dropFilter.Q.setValueAtTime(4.5 + Math.random() * 3.5, t);

    const dropGain = ctx.createGain();
    const peak = 0.014 + Math.random() * 0.02;
    dropGain.gain.setValueAtTime(0.0001, t);
    dropGain.gain.linearRampToValueAtTime(peak, t + 0.004);
    dropGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);

    dropSrc.connect(dropFilter);
    dropFilter.connect(dropGain);
    dropGain.connect(master);

    const startOffset = Math.random() * 2.2;
    dropSrc.start(t, startOffset, 0.045);

    const nextDelay = 85 + Math.random() * 220;
    dropTimeout = window.setTimeout(scheduleDrizzleDroplet, nextDelay);
  };
  dropTimeout = window.setTimeout(scheduleDrizzleDroplet, 120);

  // 3. Footsteps on grass & damp leaves
  const triggerGrassFootstep = (mode: 'walking' | 'creeping') => {
    if (stopped) return;
    const t = ctx.currentTime;
    const isCreep = mode === 'creeping';
    const scale = (isCreep ? 0.62 : 1.0) * (isLeftFoot ? 1.0 : 0.92);
    isLeftFoot = !isLeftFoot;

    // A: Soft heel weight compression on damp turf
    const thumpOsc = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thumpOsc.type = 'sine';
    const baseFreq = (isLeftFoot ? 86 : 80) + Math.random() * 8;
    thumpOsc.frequency.setValueAtTime(baseFreq, t);
    thumpOsc.frequency.exponentialRampToValueAtTime(38, t + 0.08);

    thumpGain.gain.setValueAtTime(0.0001, t);
    thumpGain.gain.linearRampToValueAtTime(0.115 * scale, t + 0.012);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

    thumpOsc.connect(thumpGain);
    thumpGain.connect(master);
    thumpOsc.start(t);
    thumpOsc.stop(t + 0.11);

    // B: Grass blade brush (initial heel contact & parting grass)
    const brushSrc = ctx.createBufferSource();
    brushSrc.buffer = noiseBuffer;

    const brushFilter = ctx.createBiquadFilter();
    brushFilter.type = 'bandpass';
    brushFilter.frequency.setValueAtTime(
      (isCreep ? 900 : 1040) + Math.random() * 240,
      t
    );
    brushFilter.Q.setValueAtTime(1.4, t);

    const brushGain = ctx.createGain();
    const brushDur = isCreep ? 0.2 : 0.16;
    brushGain.gain.setValueAtTime(0.0001, t);
    brushGain.gain.linearRampToValueAtTime(0.22 * scale, t + 0.022);
    brushGain.gain.exponentialRampToValueAtTime(0.0001, t + brushDur);

    brushSrc.connect(brushFilter);
    brushFilter.connect(brushGain);
    brushGain.connect(master);
    brushSrc.start(t, Math.random() * 2.0, brushDur + 0.02);

    // C: Damp leaf / grass-blade crunch on weight transfer (+36ms)
    const crunchDelay = t + 0.036;
    const crunchSrc = ctx.createBufferSource();
    crunchSrc.buffer = noiseBuffer;

    const crunchFilter = ctx.createBiquadFilter();
    crunchFilter.type = 'bandpass';
    crunchFilter.frequency.setValueAtTime(2200 + Math.random() * 650, crunchDelay);
    crunchFilter.Q.setValueAtTime(2.0, crunchDelay);

    const crunchGain = ctx.createGain();
    const crunchDur = isCreep ? 0.15 : 0.12;
    crunchGain.gain.setValueAtTime(0.0001, crunchDelay);
    crunchGain.gain.linearRampToValueAtTime(0.16 * scale, crunchDelay + 0.016);
    crunchGain.gain.exponentialRampToValueAtTime(
      0.0001,
      crunchDelay + crunchDur
    );

    crunchSrc.connect(crunchFilter);
    crunchFilter.connect(crunchGain);
    crunchGain.connect(master);
    crunchSrc.start(crunchDelay, Math.random() * 2.0, crunchDur + 0.02);
  };

  const scheduleNextStep = (immediate = false) => {
    if (stopped || currentMode === 'still') return;
    const baseDelay = currentMode === 'walking' ? 680 : 1080;
    const jitter = (Math.random() - 0.5) * 110;
    const delay = immediate ? 260 : Math.max(420, baseDelay + jitter);

    stepTimeout = window.setTimeout(() => {
      if (stopped || currentMode === 'still') return;
      triggerGrassFootstep(currentMode);
      scheduleNextStep(false);
    }, delay);
  };

  if (currentMode !== 'still') {
    scheduleNextStep(true);
  }

  return {
    setStepMode: (nextMode: ForestStepMode) => {
      if (stopped || nextMode === currentMode) return;
      const wasStill = currentMode === 'still';
      currentMode = nextMode;
      if (nextMode === 'still') {
        if (stepTimeout !== null) {
          window.clearTimeout(stepTimeout);
          stepTimeout = null;
        }
      } else if (wasStill) {
        scheduleNextStep(true);
      }
    },
    stop: () => {
      if (stopped) return;
      stopped = true;
      if (stepTimeout !== null) {
        window.clearTimeout(stepTimeout);
        stepTimeout = null;
      }
      if (dropTimeout !== null) {
        window.clearTimeout(dropTimeout);
        dropTimeout = null;
      }
      try {
        const stopAt = ctx.currentTime + 0.45;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.0001, stopAt);

        window.setTimeout(() => {
          try {
            windLowSrc.stop();
            windLowLfo.stop();
            windCanopySrc.stop();
            windCanopyLfo.stop();
            drizzleSrc.stop();
            master.disconnect();
          } catch {
            // Ignore cleanup errors
          }
        }, 500);
      } catch {
        // Ignore
      }
    },
  };
};

export interface AmbienceHandle {
  stop: () => void;
}

export type HospitalAmbienceHandle = AmbienceHandle;

const HOSPITAL_AMBIENCE_PATH =
  '/assets/media/freesound_community-hospital-busy-x-ray-room-tone-56441_c59a4c94.mp3';

const SUBURBAN_AMBIENCE_PATH =
  '/assets/media/Suburban_Neighborhood__Sound_Effect__02da62d0.mp3';

const DORM_BLOOD_AMBIENCE_PATH =
  '/assets/media/melodierealm-the-last-memory-453759_67c62886.mp3';

const WOOJE_HOUSE_AMBIENCE_PATH =
  '/assets/media/Time_makes_it_hard_to_handle_abfc912e.mp3';

const KYU_RESCUE_AMBIENCE_PATH =
  '/assets/media/keyframe_audio-paranormal-134601__1__14d271b4.mp3';

const WANGHO_FLAT_AMBIENCE_PATH =
  '/assets/media/Time_anomaly_e6877fbc.mp3';

const OUTSIDE_BUILDING_AMBIENCE_PATH =
  '/assets/media/freesound_community-road-noise-2-59478_ff239148.mp3';

const WOODS_STANDOFF_AMBIENCE_PATH =
  '/assets/media/simplesound-horror-trailer-443327-Standoff___The_Truth_ef2b03ff.mp3';

const WOODS_UNMASK_AMBIENCE_PATH =
  '/assets/media/denis-pavlov-music-sad-tragic-dramatic-music-slow-melancholic-194655-Unmasked_dfab590e.mp3';

const WOODS_CONFESSION_AMBIENCE_PATH =
  '/assets/media/denis-pavlov-music-abandoned-loss-memory-sad-tragic-grief-music-618376The_Confession_7886c949.mp3';

const WOODS_GRANDMOTHER_FIRE_AMBIENCE_PATH =
  '/assets/media/konstantinpazuzustudio-the-smiling-entity-horror-ambience-544322The_Grandmother_fire_9cc18c31.mp3';

const WOODS_WHOLE_TRUTH_AMBIENCE_PATH =
  '/assets/media/leberch-funeral-525019The_Whole_Truth_cef84c20.mp3';

const DEC23_CAR_TRAFFIC_AMBIENCE_PATH =
  '/assets/media/freesound_community-traffic-on-wet-road-49064_86383a2c.mp3';

interface LoopingAmbienceOptions {
  loopStartSec?: number;
  loopEndSec?: number;
  crossfadeMs?: number;
  fadeInMs?: number;
}

const startLoopingAmbienceTrack = (
  assetPath: string,
  targetVolume = 0.28,
  options: LoopingAmbienceOptions = {}
): AmbienceHandle => {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return { stop: () => {} };
  }

  const {
    loopStartSec = 0,
    loopEndSec,
    crossfadeMs = 1400,
    fadeInMs = 900,
  } = options;
  const hasCustomLoopWindow =
    typeof loopEndSec === 'number' && loopEndSec > loopStartSec;
  const src = resolveAssetUrl(assetPath) || assetPath;
  const clampedTarget = Math.max(0.05, Math.min(0.6, targetVolume));

  let stopped = false;
  let activeAudio: HTMLAudioElement | null = null;
  let watcherInterval: number | null = null;
  let unlockRetryHandler: (() => void) | null = null;
  const decks = new Set<HTMLAudioElement>();
  const deckFadeIntervals = new Map<HTMLAudioElement, number>();

  const clearDeckFade = (deck: HTMLAudioElement) => {
    const id = deckFadeIntervals.get(deck);
    if (id !== undefined) {
      window.clearInterval(id);
      deckFadeIntervals.delete(deck);
    }
  };

  const cleanupDeck = (deck: HTMLAudioElement) => {
    clearDeckFade(deck);
    decks.delete(deck);
    try {
      deck.pause();
      deck.currentTime = 0;
      deck.removeAttribute('src');
      deck.load();
    } catch {
      // Ignore cleanup errors
    }
  };

  const clearWatcher = () => {
    if (watcherInterval !== null) {
      window.clearInterval(watcherInterval);
      watcherInterval = null;
    }
  };

  const clearUnlockListener = () => {
    if (unlockRetryHandler) {
      window.removeEventListener('pointerdown', unlockRetryHandler);
      window.removeEventListener('keydown', unlockRetryHandler);
      unlockRetryHandler = null;
    }
  };

  const fadeDeckTo = (
    deck: HTMLAudioElement,
    goal: number,
    durationMs: number,
    onComplete?: () => void
  ) => {
    clearDeckFade(deck);
    const startVol = deck.volume;
    const startTime = performance.now();
    const id = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(1, elapsed / Math.max(1, durationMs));
      try {
        deck.volume = Math.max(
          0,
          Math.min(1, startVol + (goal - startVol) * progress)
        );
      } catch {
        // Ignore volume errors
      }
      if (progress >= 1) {
        clearDeckFade(deck);
        onComplete?.();
      }
    }, 30);
    deckFadeIntervals.set(deck, id);
  };

  const launchDeck = (startSec: number, entryFadeMs: number) => {
    if (stopped) return;

    const deck = new Audio(src);
    deck.loop = !hasCustomLoopWindow;
    deck.preload = 'auto';
    deck.volume = 0;
    decks.add(deck);

    let loopTriggered = false;
    let deckErrored = false;

    const triggerNextCycle = () => {
      if (stopped || loopTriggered || deck !== activeAudio || !hasCustomLoopWindow) {
        return;
      }
      loopTriggered = true;
      const outgoing = deck;
      fadeDeckTo(outgoing, 0, crossfadeMs, () => cleanupDeck(outgoing));
      launchDeck(loopStartSec, crossfadeMs);
    };

    const handleEnded = () => {
      deck.removeEventListener('ended', handleEnded);
      if (stopped) return;
      if (hasCustomLoopWindow && !loopTriggered && deck === activeAudio) {
        loopTriggered = true;
        cleanupDeck(deck);
        launchDeck(loopStartSec, Math.min(crossfadeMs, 900));
      }
    };

    const handleError = () => {
      deckErrored = true;
      deck.removeEventListener('error', handleError);
      cleanupDeck(deck);
      clearUnlockListener();
    };

    deck.addEventListener('ended', handleEnded);
    deck.addEventListener('error', handleError);

    const seekDeck = () => {
      if (startSec <= 0 || stopped || deckErrored) return;
      const applySeek = () => {
        try {
          if (Math.abs(deck.currentTime - startSec) > 0.05) {
            deck.currentTime = startSec;
          }
        } catch {
          // Ignore seek errors
        }
      };
      if (deck.readyState >= 1) {
        applySeek();
      } else {
        const onLoadedMetadata = () => {
          deck.removeEventListener('loadedmetadata', onLoadedMetadata);
          applySeek();
        };
        deck.addEventListener('loadedmetadata', onLoadedMetadata);
      }
    };

    const startPlayback = () => {
      if (stopped || deckErrored) {
        cleanupDeck(deck);
        return;
      }

      seekDeck();

      activeAudio = deck;
      deck
        .play()
        .then(() => {
          if (stopped || deckErrored) {
            cleanupDeck(deck);
            return;
          }
          clearUnlockListener();
          fadeDeckTo(deck, clampedTarget, entryFadeMs);
        })
        .catch(() => {
          if (stopped || unlockRetryHandler || deckErrored || deck.error) return;
          unlockRetryHandler = () => {
            clearUnlockListener();
            startPlayback();
          };
          window.addEventListener('pointerdown', unlockRetryHandler, {
            passive: true,
          });
          window.addEventListener('keydown', unlockRetryHandler, {
            passive: true,
          });
        });

      if (hasCustomLoopWindow && watcherInterval === null) {
        watcherInterval = window.setInterval(() => {
          if (stopped || !activeAudio || loopEndSec === undefined) return;
          const dur = activeAudio.duration;
          const effectiveEnd =
            dur && Number.isFinite(dur) && dur > loopStartSec + 1
              ? Math.min(loopEndSec, dur - 0.35)
              : loopEndSec;
          if (activeAudio.currentTime >= effectiveEnd) {
            triggerNextCycle();
          }
        }, 120);
      }
    };

    startPlayback();
  };

  launchDeck(hasCustomLoopWindow ? loopStartSec : 0, fadeInMs);

  return {
    stop: () => {
      if (stopped) return;
      stopped = true;
      activeAudio = null;
      clearWatcher();
      clearUnlockListener();
      Array.from(decks).forEach((deck) => {
        fadeDeckTo(deck, 0, 420, () => cleanupDeck(deck));
      });
    },
  };
};

export const startHospitalAmbience = (
  targetVolume = 0.28
): AmbienceHandle => startLoopingAmbienceTrack(HOSPITAL_AMBIENCE_PATH, targetVolume);

export const startSuburbanAmbience = (
  targetVolume = 0.28
): AmbienceHandle => startLoopingAmbienceTrack(SUBURBAN_AMBIENCE_PATH, targetVolume);

export const startDormMoonAmbience = (
  targetVolume = 0.16
): AmbienceHandle => {
  const ctx = ensureRunningContext();
  if (!ctx) return { stop: () => {} };

  let stopped = false;
  const now = ctx.currentTime;
  const volScale = Math.max(0.4, Math.min(1.5, targetVolume / 0.16));
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(0.85 * volScale, now + 1.2);
  master.connect(ctx.destination);

  const noiseBuffer = getPinkNoiseBuffer(ctx);

  // Quiet dorm hallway room tone
  const roomSrc = ctx.createBufferSource();
  roomSrc.buffer = noiseBuffer;
  roomSrc.loop = true;

  const roomFilter = ctx.createBiquadFilter();
  roomFilter.type = 'bandpass';
  roomFilter.frequency.setValueAtTime(280, now);
  roomFilter.Q.setValueAtTime(1.1, now);

  const roomGain = ctx.createGain();
  roomGain.gain.setValueAtTime(0.036, now);

  roomSrc.connect(roomFilter);
  roomFilter.connect(roomGain);
  roomGain.connect(master);

  // Low tense suspense drone (C#2 / beat detuned)
  const droneA = ctx.createOscillator();
  droneA.type = 'sine';
  droneA.frequency.setValueAtTime(69.3, now);

  const droneB = ctx.createOscillator();
  droneB.type = 'triangle';
  droneB.frequency.setValueAtTime(69.85, now);

  const droneFilter = ctx.createBiquadFilter();
  droneFilter.type = 'lowpass';
  droneFilter.frequency.setValueAtTime(165, now);

  const droneGain = ctx.createGain();
  droneGain.gain.setValueAtTime(0.045, now);

  const droneLfo = ctx.createOscillator();
  droneLfo.type = 'sine';
  droneLfo.frequency.setValueAtTime(0.16, now);
  const droneMod = ctx.createGain();
  droneMod.gain.setValueAtTime(0.016, now);
  droneLfo.connect(droneMod);
  droneMod.connect(droneGain.gain);

  droneA.connect(droneFilter);
  droneB.connect(droneFilter);
  droneFilter.connect(droneGain);
  droneGain.connect(master);

  // Subtle tense high harmonic shimmer
  const highOsc = ctx.createOscillator();
  highOsc.type = 'sine';
  highOsc.frequency.setValueAtTime(554.37, now);
  const highGain = ctx.createGain();
  highGain.gain.setValueAtTime(0.004, now);
  const highLfo = ctx.createOscillator();
  highLfo.type = 'sine';
  highLfo.frequency.setValueAtTime(0.11, now);
  const highMod = ctx.createGain();
  highMod.gain.setValueAtTime(0.003, now);
  highLfo.connect(highMod);
  highMod.connect(highGain.gain);

  highOsc.connect(highGain);
  highGain.connect(master);

  roomSrc.start(now);
  droneA.start(now);
  droneB.start(now);
  droneLfo.start(now);
  highOsc.start(now);
  highLfo.start(now);

  return {
    stop: () => {
      if (stopped) return;
      stopped = true;
      try {
        const stopAt = ctx.currentTime + 0.45;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.0001, stopAt);
        window.setTimeout(() => {
          try {
            roomSrc.stop();
            droneA.stop();
            droneB.stop();
            droneLfo.stop();
            highOsc.stop();
            highLfo.stop();
            master.disconnect();
          } catch {
            // Ignore cleanup errors
          }
        }, 500);
      } catch {
        // Ignore
      }
    },
  };
};

export const startPrecinctAmbience = (
  targetVolume = 0.3
): AmbienceHandle => {
  const ctx = ensureRunningContext();
  if (!ctx) return { stop: () => {} };

  let stopped = false;
  let tickTimer: number | null = null;
  let rustleTimer: number | null = null;
  const now = ctx.currentTime;
  const volScale = Math.max(0.4, Math.min(1.5, targetVolume / 0.3));

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(0.9 * volScale, now + 0.9);
  master.connect(ctx.destination);

  const noiseBuffer = getPinkNoiseBuffer(ctx);

  // Precinct HVAC & indoor room tone
  const hvacSrc = ctx.createBufferSource();
  hvacSrc.buffer = noiseBuffer;
  hvacSrc.loop = true;

  const hvacFilter = ctx.createBiquadFilter();
  hvacFilter.type = 'bandpass';
  hvacFilter.frequency.setValueAtTime(240, now);
  hvacFilter.Q.setValueAtTime(0.8, now);

  const hvacGain = ctx.createGain();
  hvacGain.gain.setValueAtTime(0.055, now);

  hvacSrc.connect(hvacFilter);
  hvacFilter.connect(hvacGain);
  hvacGain.connect(master);

  // Faint fluorescent ceiling hum
  const humOsc = ctx.createOscillator();
  humOsc.type = 'sine';
  humOsc.frequency.setValueAtTime(120, now);
  const humGain = ctx.createGain();
  humGain.gain.setValueAtTime(0.007, now);
  humOsc.connect(humGain);
  humGain.connect(master);

  hvacSrc.start(now);
  humOsc.start(now);

  // Quiet wall clock tick every 1s
  const scheduleTick = () => {
    if (stopped) return;
    const t = ctx.currentTime;
    const clickSrc = ctx.createBufferSource();
    clickSrc.buffer = noiseBuffer;
    const clickFilter = ctx.createBiquadFilter();
    clickFilter.type = 'bandpass';
    clickFilter.frequency.setValueAtTime(2600, t);
    clickFilter.Q.setValueAtTime(5.0, t);
    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.0001, t);
    clickGain.gain.linearRampToValueAtTime(0.02, t + 0.002);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);

    clickSrc.connect(clickFilter);
    clickFilter.connect(clickGain);
    clickGain.connect(master);
    clickSrc.start(t, Math.random() * 2.0, 0.03);

    tickTimer = window.setTimeout(scheduleTick, 1000);
  };
  tickTimer = window.setTimeout(scheduleTick, 550);

  // Distant muffled office keyboard/paper micro-sounds
  const scheduleOfficeMicro = () => {
    if (stopped) return;
    const t = ctx.currentTime;
    const burstSrc = ctx.createBufferSource();
    burstSrc.buffer = noiseBuffer;
    const burstFilter = ctx.createBiquadFilter();
    burstFilter.type = 'bandpass';
    burstFilter.frequency.setValueAtTime(1100 + Math.random() * 900, t);
    burstFilter.Q.setValueAtTime(2.5, t);
    const burstGain = ctx.createGain();
    burstGain.gain.setValueAtTime(0.0001, t);
    burstGain.gain.linearRampToValueAtTime(0.012 + Math.random() * 0.01, t + 0.015);
    burstGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

    burstSrc.connect(burstFilter);
    burstFilter.connect(burstGain);
    burstGain.connect(master);
    burstSrc.start(t, Math.random() * 2.0, 0.16);

    rustleTimer = window.setTimeout(scheduleOfficeMicro, 1300 + Math.random() * 2400);
  };
  rustleTimer = window.setTimeout(scheduleOfficeMicro, 900);

  return {
    stop: () => {
      if (stopped) return;
      stopped = true;
      if (tickTimer !== null) {
        window.clearTimeout(tickTimer);
        tickTimer = null;
      }
      if (rustleTimer !== null) {
        window.clearTimeout(rustleTimer);
        rustleTimer = null;
      }
      try {
        const stopAt = ctx.currentTime + 0.42;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.0001, stopAt);
        window.setTimeout(() => {
          try {
            hvacSrc.stop();
            humOsc.stop();
            master.disconnect();
          } catch {
            // Ignore cleanup errors
          }
        }, 480);
      } catch {
        // Ignore
      }
    },
  };
};

export const startDormBloodAmbience = (
  targetVolume = 0.15
): AmbienceHandle =>
  startLoopingAmbienceTrack(DORM_BLOOD_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 0.02,
    loopEndSec: 155.6,
    crossfadeMs: 1400,
    fadeInMs: 1000,
  });

export const startWoojeHouseAmbience = (
  targetVolume = 0.21
): AmbienceHandle =>
  startLoopingAmbienceTrack(WOOJE_HOUSE_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 1.55,
    loopEndSec: 191.2,
    crossfadeMs: 1400,
    fadeInMs: 1000,
  });

export const startKyuRescueAmbience = (
  targetVolume = 0.12
): AmbienceHandle =>
  startLoopingAmbienceTrack(KYU_RESCUE_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 0.05,
    loopEndSec: 141.6,
    crossfadeMs: 1400,
    fadeInMs: 900,
  });

export const startWanghoFlatAmbience = (
  targetVolume = 0.18
): AmbienceHandle =>
  startLoopingAmbienceTrack(WANGHO_FLAT_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 0.05,
    loopEndSec: 124.2,
    crossfadeMs: 1400,
    fadeInMs: 900,
  });

export const startLibraryRideAmbience = (
  targetVolume = 0.22
): AmbienceHandle => {
  const ctx = ensureRunningContext();
  if (!ctx) return { stop: () => {} };

  let stopped = false;
  let passTimer: number | null = null;
  const now = ctx.currentTime;
  const volScale = Math.max(0.4, Math.min(1.5, targetVolume / 0.22));

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(0.9 * volScale, now + 0.9);
  master.connect(ctx.destination);

  const noiseBuffer = getPinkNoiseBuffer(ctx);

  // Muffled car cabin road noise
  const cabinSrc = ctx.createBufferSource();
  cabinSrc.buffer = noiseBuffer;
  cabinSrc.loop = true;

  const cabinLp = ctx.createBiquadFilter();
  cabinLp.type = 'lowpass';
  cabinLp.frequency.setValueAtTime(210, now);

  const cabinGain = ctx.createGain();
  cabinGain.gain.setValueAtTime(0.085, now);

  cabinSrc.connect(cabinLp);
  cabinLp.connect(cabinGain);
  cabinGain.connect(master);

  // Gentle engine idle / cruising hum
  const engineOsc = ctx.createOscillator();
  engineOsc.type = 'triangle';
  engineOsc.frequency.setValueAtTime(62, now);
  const engineLp = ctx.createBiquadFilter();
  engineLp.type = 'lowpass';
  engineLp.frequency.setValueAtTime(140, now);
  const engineGain = ctx.createGain();
  engineGain.gain.setValueAtTime(0.018, now);

  engineOsc.connect(engineLp);
  engineLp.connect(engineGain);
  engineGain.connect(master);

  cabinSrc.start(now);
  engineOsc.start(now);

  // Distant passing city traffic whoosh
  const schedulePassingCar = () => {
    if (stopped) return;
    const t = ctx.currentTime;
    const whooshSrc = ctx.createBufferSource();
    whooshSrc.buffer = noiseBuffer;

    const whooshFilter = ctx.createBiquadFilter();
    whooshFilter.type = 'bandpass';
    whooshFilter.frequency.setValueAtTime(320, t);
    whooshFilter.frequency.exponentialRampToValueAtTime(760, t + 0.7);
    whooshFilter.frequency.exponentialRampToValueAtTime(240, t + 1.5);
    whooshFilter.Q.setValueAtTime(1.8, t);

    const whooshGain = ctx.createGain();
    whooshGain.gain.setValueAtTime(0.0001, t);
    whooshGain.gain.linearRampToValueAtTime(0.025, t + 0.65);
    whooshGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.55);

    whooshSrc.connect(whooshFilter);
    whooshFilter.connect(whooshGain);
    whooshGain.connect(master);
    whooshSrc.start(t, Math.random() * 1.2, 1.65);

    passTimer = window.setTimeout(schedulePassingCar, 3400 + Math.random() * 3800);
  };
  passTimer = window.setTimeout(schedulePassingCar, 1500);

  return {
    stop: () => {
      if (stopped) return;
      stopped = true;
      if (passTimer !== null) {
        window.clearTimeout(passTimer);
        passTimer = null;
      }
      try {
        const stopAt = ctx.currentTime + 0.42;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.0001, stopAt);
        window.setTimeout(() => {
          try {
            cabinSrc.stop();
            engineOsc.stop();
            master.disconnect();
          } catch {
            // Ignore cleanup errors
          }
        }, 480);
      } catch {
        // Ignore
      }
    },
  };
};

export const startOutsideBuildingAmbience = (
  targetVolume = 0.16
): AmbienceHandle =>
  startLoopingAmbienceTrack(OUTSIDE_BUILDING_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 0.5,
    loopEndSec: 136.5,
    crossfadeMs: 1400,
    fadeInMs: 900,
  });

export const startWoodsStandoffAmbience = (
  targetVolume = 0.14
): AmbienceHandle =>
  startLoopingAmbienceTrack(WOODS_STANDOFF_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 0.05,
    loopEndSec: 31.8,
    crossfadeMs: 1400,
    fadeInMs: 900,
  });

export const startWoodsUnmaskAmbience = (
  targetVolume = 0.21
): AmbienceHandle =>
  startLoopingAmbienceTrack(WOODS_UNMASK_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 1.7,
    loopEndSec: 299.5,
    crossfadeMs: 1400,
    fadeInMs: 1000,
  });

export const startWoodsConfessionAmbience = (
  targetVolume = 0.16
): AmbienceHandle =>
  startLoopingAmbienceTrack(WOODS_CONFESSION_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 0.95,
    loopEndSec: 211.0,
    crossfadeMs: 1400,
    fadeInMs: 1000,
  });

export const startWoodsGrandmotherFireAmbience = (
  targetVolume = 0.15
): AmbienceHandle =>
  startLoopingAmbienceTrack(WOODS_GRANDMOTHER_FIRE_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 0.05,
    loopEndSec: 140.4,
    crossfadeMs: 1400,
    fadeInMs: 900,
  });

export const startWoodsWholeTruthAmbience = (
  targetVolume = 0.25
): AmbienceHandle =>
  startLoopingAmbienceTrack(WOODS_WHOLE_TRUTH_AMBIENCE_PATH, targetVolume, {
    loopStartSec: 0.25,
    loopEndSec: 191.0,
    crossfadeMs: 1400,
    fadeInMs: 1000,
  });

export const startDec23CarTrafficAmbience = (
  targetVolume = 0.28
): AmbienceHandle =>
  startLoopingAmbienceTrack(DEC23_CAR_TRAFFIC_AMBIENCE_PATH, targetVolume, {
    fadeInMs: 900,
  });
