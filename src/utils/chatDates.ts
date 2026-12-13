export interface ChapterDayInfo {
  dayKey: string;
  weekday: string;
  label: string;
}

export const CHAPTER_DAY_MAP: Record<number, ChapterDayInfo> = {
  1: { dayKey: '2026-10-22', weekday: 'Thursday', label: 'Thursday, Oct 22' },
  2: { dayKey: '2026-10-23', weekday: 'Friday', label: 'Friday, Oct 23' },
  3: { dayKey: '2026-10-24', weekday: 'Saturday', label: 'Saturday, Oct 24' },
  4: { dayKey: '2026-10-25', weekday: 'Sunday', label: 'Sunday, Oct 25' },
  5: { dayKey: '2026-10-25', weekday: 'Sunday', label: 'Sunday, Oct 25' },
  6: { dayKey: '2026-10-26', weekday: 'Monday', label: 'Monday, Oct 26' },
  7: { dayKey: '2026-10-27', weekday: 'Tuesday', label: 'Tuesday, Oct 27' },
  8: { dayKey: '2026-10-28', weekday: 'Wednesday', label: 'Wednesday, Oct 28' },
  9: { dayKey: '2026-10-29', weekday: 'Thursday', label: 'Thursday, Oct 29' },
  10: { dayKey: '2026-10-30', weekday: 'Friday', label: 'Friday, Oct 30' },
  11: { dayKey: '2026-10-31', weekday: 'Saturday', label: 'Saturday, Oct 31' },
  12: { dayKey: '2026-11-01', weekday: 'Sunday', label: 'Sunday, Nov 1' },
  13: { dayKey: '2026-11-02', weekday: 'Monday', label: 'Monday, Nov 2' },
  14: { dayKey: '2026-11-03', weekday: 'Tuesday', label: 'Tuesday, Nov 3' },
  15: { dayKey: '2026-11-28', weekday: 'Saturday', label: 'Saturday, Nov 28' },
  16: { dayKey: '2026-12-12', weekday: 'Saturday', label: 'Saturday, Dec 12' },
};

const STORY_DAYS_ORDERED: ChapterDayInfo[] = [
  { dayKey: '2026-10-22', weekday: 'Thursday', label: 'Thursday, Oct 22' },
  { dayKey: '2026-10-23', weekday: 'Friday', label: 'Friday, Oct 23' },
  { dayKey: '2026-10-24', weekday: 'Saturday', label: 'Saturday, Oct 24' },
  { dayKey: '2026-10-25', weekday: 'Sunday', label: 'Sunday, Oct 25' },
  { dayKey: '2026-10-26', weekday: 'Monday', label: 'Monday, Oct 26' },
  { dayKey: '2026-10-27', weekday: 'Tuesday', label: 'Tuesday, Oct 27' },
  { dayKey: '2026-10-28', weekday: 'Wednesday', label: 'Wednesday, Oct 28' },
  { dayKey: '2026-10-29', weekday: 'Thursday', label: 'Thursday, Oct 29' },
  { dayKey: '2026-10-30', weekday: 'Friday', label: 'Friday, Oct 30' },
  { dayKey: '2026-10-31', weekday: 'Saturday', label: 'Saturday, Oct 31' },
  { dayKey: '2026-11-01', weekday: 'Sunday', label: 'Sunday, Nov 1' },
  { dayKey: '2026-11-02', weekday: 'Monday', label: 'Monday, Nov 2' },
  { dayKey: '2026-11-03', weekday: 'Tuesday', label: 'Tuesday, Nov 3' },
  { dayKey: '2026-11-28', weekday: 'Saturday', label: 'Saturday, Nov 28' },
  { dayKey: '2026-12-12', weekday: 'Saturday', label: 'Saturday, Dec 12' },
];

const WEEKDAY_PREFIX_RE =
  /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i;

export function getChapterDayLabel(chapterId: number): string {
  return (CHAPTER_DAY_MAP[chapterId] ?? CHAPTER_DAY_MAP[1]).label;
}

export function resolveMessageDateLabel(
  msg: { time?: string; dateLabel?: string },
  currentChapter = 1
): string {
  const todayInfo = CHAPTER_DAY_MAP[currentChapter] ?? CHAPTER_DAY_MAP[1];

  const explicit = msg.dateLabel?.trim();
  if (explicit) {
    if (
      explicit.toLowerCase() === 'today' ||
      explicit.toLowerCase() === todayInfo.label.toLowerCase()
    ) {
      return 'Today';
    }
    return explicit;
  }

  const timeStr = (msg.time ?? '').trim();
  const weekdayMatch = timeStr.match(WEEKDAY_PREFIX_RE);
  if (weekdayMatch) {
    const targetWeekday = weekdayMatch[1].toLowerCase();
    const todayIndex = STORY_DAYS_ORDERED.findIndex(
      (d) => d.dayKey === todayInfo.dayKey
    );
    const searchEnd = todayIndex >= 0 ? todayIndex : STORY_DAYS_ORDERED.length - 1;
    for (let i = searchEnd; i >= 0; i -= 1) {
      if (STORY_DAYS_ORDERED[i].weekday.toLowerCase() === targetWeekday) {
        return STORY_DAYS_ORDERED[i].dayKey === todayInfo.dayKey
          ? 'Today'
          : STORY_DAYS_ORDERED[i].label;
      }
    }
  }

  return 'Today';
}
