interface CharacterColorTheme {
  labelClass: string;
  hexDark: string;
  hexLight: string;
}

const CHARACTER_THEMES: Record<string, CharacterColorTheme> = {
  sanghyeok: {
    labelClass: 'text-sky-400',
    hexDark: '#38bdf8',
    hexLight: '#0284c7',
  },
  wangho: {
    labelClass: 'text-amber-300',
    hexDark: '#fcd34d',
    hexLight: '#b45309',
  },
  minseok: {
    labelClass: 'text-orange-400',
    hexDark: '#fb923c',
    hexLight: '#ea580c',
  },
  suhwan: {
    labelClass: 'text-cyan-300',
    hexDark: '#22d3ee',
    hexLight: '#0891b2',
  },
  jaehyuk: {
    labelClass: 'text-red-400',
    hexDark: '#f87171',
    hexLight: '#dc2626',
  },
  unknownVoice: {
    labelClass: 'text-red-300',
    hexDark: '#fca5a5',
    hexLight: '#b91c1c',
  },
  kyu: {
    labelClass: 'text-teal-300',
    hexDark: '#2dd4bf',
    hexLight: '#0d9488',
  },
  mingyu: {
    labelClass: 'text-emerald-300',
    hexDark: '#34d399',
    hexLight: '#059669',
  },
  siwoo: {
    labelClass: 'text-pink-400',
    hexDark: '#f472b6',
    hexLight: '#db2777',
  },
  dohyeon: {
    labelClass: 'text-violet-300',
    hexDark: '#a78bfa',
    hexLight: '#7c3aed',
  },
  hyunjoon: {
    labelClass: 'text-indigo-300',
    hexDark: '#818cf8',
    hexLight: '#4f46e5',
  },
  moon: {
    labelClass: 'text-fuchsia-300',
    hexDark: '#e879f9',
    hexLight: '#c026d3',
  },
  jinseong: {
    labelClass: 'text-lime-300',
    hexDark: '#a3e635',
    hexLight: '#65a30d',
  },
  kang: {
    labelClass: 'text-yellow-300',
    hexDark: '#fde047',
    hexLight: '#ca8a04',
  },
  eunhee: {
    labelClass: 'text-rose-400',
    hexDark: '#fb7185',
    hexLight: '#e11d48',
  },
  unknownWoman: {
    labelClass: 'text-rose-300',
    hexDark: '#fda4af',
    hexLight: '#be123c',
  },
  minhyung: {
    labelClass: 'text-green-400',
    hexDark: '#4ade80',
    hexLight: '#16a34a',
  },
  wooje: {
    labelClass: 'text-purple-400',
    hexDark: '#c084fc',
    hexLight: '#9333ea',
  },
  jihoon: {
    labelClass: 'text-blue-400',
    hexDark: '#60a5fa',
    hexLight: '#2563eb',
  },
  kwanghee: {
    labelClass: 'text-orange-200',
    hexDark: '#fed7aa',
    hexLight: '#c2410c',
  },
  kiin: {
    labelClass: 'text-teal-200',
    hexDark: '#99f6e4',
    hexLight: '#0f766e',
  },
  geumjae: {
    labelClass: 'text-amber-200',
    hexDark: '#fde68a',
    hexLight: '#a16207',
  },
  police: {
    labelClass: 'text-blue-300',
    hexDark: '#93c5fd',
    hexLight: '#1d4ed8',
  },
};

const DEFAULT_THEME: CharacterColorTheme = {
  labelClass: 'text-slate-300',
  hexDark: '#cbd5e1',
  hexLight: '#475569',
};

const GROUP_COLOR_FALLBACKS_DARK = [
  '#38bdf8',
  '#fcd34d',
  '#fb923c',
  '#22d3ee',
  '#34d399',
  '#f472b6',
  '#a78bfa',
  '#818cf8',
  '#e879f9',
  '#a3e635',
];

const GROUP_COLOR_FALLBACKS_LIGHT = [
  '#0284c7',
  '#b45309',
  '#ea580c',
  '#0891b2',
  '#059669',
  '#db2777',
  '#7c3aed',
  '#4f46e5',
  '#c026d3',
  '#65a30d',
];

function resolveCharacterTheme(speaker?: string): CharacterColorTheme | null {
  if (!speaker) return null;
  const s = speaker.trim().replace(/\.$/, '').toLowerCase();

  if (s.includes('sanghyeok')) return CHARACTER_THEMES.sanghyeok;
  if (s.includes('wangho')) return CHARACTER_THEMES.wangho;
  if (s.includes('minseok')) return CHARACTER_THEMES.minseok;
  if (s.includes('suhwan')) return CHARACTER_THEMES.suhwan;
  if (s.includes('unknown voice')) return CHARACTER_THEMES.unknownVoice;
  if (
    s.includes('jaehyuk') ||
    s.includes('jaehyuck') ||
    s.includes('bunny killer') ||
    s === 'killer'
  ) {
    return CHARACTER_THEMES.jaehyuk;
  }
  if (s === 'kyu' || s.includes('hyukkyu')) return CHARACTER_THEMES.kyu;
  if (s.includes('mingyu')) return CHARACTER_THEMES.mingyu;
  if (s.includes('siwoo')) return CHARACTER_THEMES.siwoo;
  if (s.includes('dohyeon')) return CHARACTER_THEMES.dohyeon;
  if (s.includes('hyunjoon') || s.includes('hyunjun')) return CHARACTER_THEMES.hyunjoon;
  if (s === 'moon') return CHARACTER_THEMES.moon;
  if (s.includes('jinseong')) return CHARACTER_THEMES.jinseong;
  if (s.includes('inspector kang') || s === 'kang') return CHARACTER_THEMES.kang;
  if (s.includes('eunhee')) return CHARACTER_THEMES.eunhee;
  if (s.includes('unknown woman')) return CHARACTER_THEMES.unknownWoman;
  if (s.includes('minhyung')) return CHARACTER_THEMES.minhyung;
  if (s.includes('wooje')) return CHARACTER_THEMES.wooje;
  if (s.includes('jihoon')) return CHARACTER_THEMES.jihoon;
  if (s.includes('kwanghee')) return CHARACTER_THEMES.kwanghee;
  if (s.includes('kiin')) return CHARACTER_THEMES.kiin;
  if (s.includes('geumjae')) return CHARACTER_THEMES.geumjae;
  if (s.includes('police') || s.includes('investigative')) return CHARACTER_THEMES.police;

  return null;
}

export function getSpeakerColorClass(speaker?: string): string {
  if (!speaker) return 'text-amber-300';
  const s = speaker.trim().replace(/\.$/, '').toLowerCase();

  if (s.includes('audio file')) return 'text-red-300';
  if (
    s.includes('audio cue') ||
    s.includes('line audio') ||
    s.includes('microphone muffled') ||
    s.includes('signal lost')
  ) {
    return 'text-zinc-400';
  }

  return resolveCharacterTheme(speaker)?.labelClass ?? DEFAULT_THEME.labelClass;
}

export function getDialogueTextColorClass(_speaker?: string): string {
  return 'text-white';
}

export function getDialogueCardBorderClass(_speaker?: string): string {
  return 'border-white/10 bg-[#14161e]';
}

export function getGroupSenderColor(senderName: string, isLight = false): string {
  const theme = resolveCharacterTheme(senderName);
  if (theme) {
    return isLight ? theme.hexLight : theme.hexDark;
  }

  const key = senderName.trim().toLowerCase();
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const palette = isLight ? GROUP_COLOR_FALLBACKS_LIGHT : GROUP_COLOR_FALLBACKS_DARK;
  return palette[hash % palette.length];
}
