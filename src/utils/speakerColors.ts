interface CharacterColorTheme {
  labelClass: string;
  dialogueTextClass: string;
  cardClass: string;
  badgeClass: string;
  hexDark: string;
  hexLight: string;
}

const CHARACTER_THEMES: Record<string, CharacterColorTheme> = {
  sanghyeok: {
    labelClass: 'text-sky-400',
    dialogueTextClass: 'text-sky-50',
    cardClass: 'border-sky-400/35 border-l-2 border-l-sky-400 bg-[#0d1929]/90',
    badgeClass: 'border-sky-400/35 bg-sky-500/15 text-sky-300',
    hexDark: '#38bdf8',
    hexLight: '#0284c7',
  },
  wangho: {
    labelClass: 'text-amber-300',
    dialogueTextClass: 'text-amber-50',
    cardClass: 'border-amber-300/35 border-l-2 border-l-amber-300 bg-[#21190c]/90',
    badgeClass: 'border-amber-300/35 bg-amber-400/15 text-amber-200',
    hexDark: '#fcd34d',
    hexLight: '#b45309',
  },
  minseok: {
    labelClass: 'text-orange-400',
    dialogueTextClass: 'text-orange-50',
    cardClass: 'border-orange-400/35 border-l-2 border-l-orange-400 bg-[#22130c]/90',
    badgeClass: 'border-orange-400/35 bg-orange-500/15 text-orange-300',
    hexDark: '#fb923c',
    hexLight: '#ea580c',
  },
  suhwan: {
    labelClass: 'text-cyan-300',
    dialogueTextClass: 'text-cyan-50',
    cardClass: 'border-cyan-300/35 border-l-2 border-l-cyan-300 bg-[#0c1d24]/90',
    badgeClass: 'border-cyan-300/35 bg-cyan-400/15 text-cyan-200',
    hexDark: '#22d3ee',
    hexLight: '#0891b2',
  },
  jaehyuk: {
    labelClass: 'text-red-400',
    dialogueTextClass: 'text-red-50',
    cardClass: 'border-red-400/40 border-l-2 border-l-red-400 bg-[#240e12]/90',
    badgeClass: 'border-red-400/40 bg-red-500/15 text-red-300',
    hexDark: '#f87171',
    hexLight: '#dc2626',
  },
  unknownVoice: {
    labelClass: 'text-red-300',
    dialogueTextClass: 'text-red-100',
    cardClass: 'border-red-400/40 border-l-2 border-l-red-300 bg-[#240e12]/90',
    badgeClass: 'border-red-300/40 bg-red-500/15 text-red-200',
    hexDark: '#fca5a5',
    hexLight: '#b91c1c',
  },
  kyu: {
    labelClass: 'text-teal-300',
    dialogueTextClass: 'text-teal-50',
    cardClass: 'border-teal-300/35 border-l-2 border-l-teal-300 bg-[#0c1e1c]/90',
    badgeClass: 'border-teal-300/35 bg-teal-400/15 text-teal-200',
    hexDark: '#2dd4bf',
    hexLight: '#0d9488',
  },
  mingyu: {
    labelClass: 'text-emerald-300',
    dialogueTextClass: 'text-emerald-50',
    cardClass: 'border-emerald-300/35 border-l-2 border-l-emerald-300 bg-[#0c1f16]/90',
    badgeClass: 'border-emerald-300/35 bg-emerald-400/15 text-emerald-200',
    hexDark: '#34d399',
    hexLight: '#059669',
  },
  siwoo: {
    labelClass: 'text-pink-400',
    dialogueTextClass: 'text-pink-50',
    cardClass: 'border-pink-400/35 border-l-2 border-l-pink-400 bg-[#240f1b]/90',
    badgeClass: 'border-pink-400/35 bg-pink-500/15 text-pink-300',
    hexDark: '#f472b6',
    hexLight: '#db2777',
  },
  dohyeon: {
    labelClass: 'text-violet-300',
    dialogueTextClass: 'text-violet-50',
    cardClass: 'border-violet-300/35 border-l-2 border-l-violet-300 bg-[#181228]/90',
    badgeClass: 'border-violet-300/35 bg-violet-400/15 text-violet-200',
    hexDark: '#a78bfa',
    hexLight: '#7c3aed',
  },
  hyunjoon: {
    labelClass: 'text-indigo-300',
    dialogueTextClass: 'text-indigo-50',
    cardClass: 'border-indigo-300/35 border-l-2 border-l-indigo-300 bg-[#12152a]/90',
    badgeClass: 'border-indigo-300/35 bg-indigo-400/15 text-indigo-200',
    hexDark: '#818cf8',
    hexLight: '#4f46e5',
  },
  moon: {
    labelClass: 'text-fuchsia-300',
    dialogueTextClass: 'text-fuchsia-50',
    cardClass: 'border-fuchsia-300/35 border-l-2 border-l-fuchsia-300 bg-[#210f26]/90',
    badgeClass: 'border-fuchsia-300/35 bg-fuchsia-400/15 text-fuchsia-200',
    hexDark: '#e879f9',
    hexLight: '#c026d3',
  },
  jinseong: {
    labelClass: 'text-lime-300',
    dialogueTextClass: 'text-lime-50',
    cardClass: 'border-lime-300/35 border-l-2 border-l-lime-300 bg-[#15200e]/90',
    badgeClass: 'border-lime-300/35 bg-lime-400/15 text-lime-200',
    hexDark: '#a3e635',
    hexLight: '#65a30d',
  },
  kang: {
    labelClass: 'text-yellow-300',
    dialogueTextClass: 'text-yellow-50',
    cardClass: 'border-yellow-300/35 border-l-2 border-l-yellow-300 bg-[#201e0e]/90',
    badgeClass: 'border-yellow-300/35 bg-yellow-400/15 text-yellow-200',
    hexDark: '#fde047',
    hexLight: '#ca8a04',
  },
  eunhee: {
    labelClass: 'text-rose-400',
    dialogueTextClass: 'text-rose-50',
    cardClass: 'border-rose-400/35 border-l-2 border-l-rose-400 bg-[#241016]/90',
    badgeClass: 'border-rose-400/35 bg-rose-500/15 text-rose-300',
    hexDark: '#fb7185',
    hexLight: '#e11d48',
  },
  unknownWoman: {
    labelClass: 'text-rose-300',
    dialogueTextClass: 'text-rose-100',
    cardClass: 'border-rose-300/35 border-l-2 border-l-rose-300 bg-[#221118]/90',
    badgeClass: 'border-rose-300/35 bg-rose-400/15 text-rose-200',
    hexDark: '#fda4af',
    hexLight: '#be123c',
  },
  minhyung: {
    labelClass: 'text-green-400',
    dialogueTextClass: 'text-green-50',
    cardClass: 'border-green-400/35 border-l-2 border-l-green-400 bg-[#0e2014]/90',
    badgeClass: 'border-green-400/35 bg-green-500/15 text-green-300',
    hexDark: '#4ade80',
    hexLight: '#16a34a',
  },
  wooje: {
    labelClass: 'text-purple-400',
    dialogueTextClass: 'text-purple-50',
    cardClass: 'border-purple-400/35 border-l-2 border-l-purple-400 bg-[#1c1028]/90',
    badgeClass: 'border-purple-400/35 bg-purple-500/15 text-purple-300',
    hexDark: '#c084fc',
    hexLight: '#9333ea',
  },
  jihoon: {
    labelClass: 'text-blue-400',
    dialogueTextClass: 'text-blue-50',
    cardClass: 'border-blue-400/35 border-l-2 border-l-blue-400 bg-[#0f172b]/90',
    badgeClass: 'border-blue-400/35 bg-blue-500/15 text-blue-300',
    hexDark: '#60a5fa',
    hexLight: '#2563eb',
  },
  kwanghee: {
    labelClass: 'text-orange-200',
    dialogueTextClass: 'text-orange-50',
    cardClass: 'border-orange-200/35 border-l-2 border-l-orange-200 bg-[#201610]/90',
    badgeClass: 'border-orange-200/35 bg-orange-300/15 text-orange-100',
    hexDark: '#fed7aa',
    hexLight: '#c2410c',
  },
  kiin: {
    labelClass: 'text-teal-200',
    dialogueTextClass: 'text-teal-50',
    cardClass: 'border-teal-200/35 border-l-2 border-l-teal-200 bg-[#0f1d1d]/90',
    badgeClass: 'border-teal-200/35 bg-teal-300/15 text-teal-100',
    hexDark: '#99f6e4',
    hexLight: '#0f766e',
  },
  geumjae: {
    labelClass: 'text-amber-200',
    dialogueTextClass: 'text-amber-50',
    cardClass: 'border-amber-200/35 border-l-2 border-l-amber-200 bg-[#1f1b10]/90',
    badgeClass: 'border-amber-200/35 bg-amber-300/15 text-amber-100',
    hexDark: '#fde68a',
    hexLight: '#a16207',
  },
  police: {
    labelClass: 'text-blue-300',
    dialogueTextClass: 'text-blue-50',
    cardClass: 'border-blue-300/35 border-l-2 border-l-blue-300 bg-[#101828]/90',
    badgeClass: 'border-blue-300/35 bg-blue-400/15 text-blue-200',
    hexDark: '#93c5fd',
    hexLight: '#1d4ed8',
  },
};

const DEFAULT_THEME: CharacterColorTheme = {
  labelClass: 'text-slate-300',
  dialogueTextClass: 'text-slate-100',
  cardClass: 'border-slate-300/25 border-l-2 border-l-slate-300 bg-[#121622]/90',
  badgeClass: 'border-slate-300/30 bg-slate-400/15 text-slate-200',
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

export function getSpeakerBadgeClass(speaker?: string): string {
  return resolveCharacterTheme(speaker)?.badgeClass ?? DEFAULT_THEME.badgeClass;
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
