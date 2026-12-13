import React, { useEffect, useRef, useState } from 'react';

interface AnimatedTransitionClockProps {
  targetTime: string;
  currentPhoneTime: string;
  fallbackDeltaMinutes?: number;
  overnight?: boolean;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

const parseClockParts = (raw: string) => {
  const trimmed = raw.trim();
  const prefix = trimmed.startsWith('~') ? '~' : '';
  const match = trimmed.match(/(\d{1,2}):(\d{2})/);
  if (!match) {
    return { prefix, minutes: -1, hhmm: trimmed };
  }
  const hh = Number(match[1]);
  const mm = Number(match[2]);
  if (Number.isNaN(hh) || Number.isNaN(mm)) {
    return { prefix, minutes: -1, hhmm: trimmed };
  }
  const safeHh = ((hh % 24) + 24) % 24;
  const safeMm = ((mm % 60) + 60) % 60;
  return {
    prefix,
    minutes: safeHh * 60 + safeMm,
    hhmm: `${String(safeHh).padStart(2, '0')}:${String(safeMm).padStart(2, '0')}`,
  };
};

const formatMinutesHhmm = (totalMinutes: number) => {
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const hh = Math.floor(normalized / 60);
  const mm = normalized % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
};

export const AnimatedTransitionClock: React.FC<AnimatedTransitionClockProps> = ({
  targetTime,
  currentPhoneTime,
  fallbackDeltaMinutes = 30,
  overnight = false,
  delayMs = 220,
  durationMs = 1250,
  className = '',
}) => {
  const initialPlanRef = useRef<{
    prefix: string;
    startMinutes: number;
    deltaMinutes: number;
    targetMinutes: number;
    targetDisplay: string;
  } | null>(null);

  if (!initialPlanRef.current) {
    const targetParsed = parseClockParts(targetTime);
    const currentParsed = parseClockParts(currentPhoneTime);
    const safeTargetMin = targetParsed.minutes >= 0 ? targetParsed.minutes : 0;
    const safePhoneMin = currentParsed.minutes;

    let delta = Math.max(1, fallbackDeltaMinutes);
    if (safePhoneMin >= 0 && targetParsed.minutes >= 0) {
      const rawDiff = safeTargetMin - safePhoneMin;
      if (overnight && rawDiff < 0) {
        const wrapDiff = 1440 - safePhoneMin + safeTargetMin;
        if (wrapDiff > 0 && wrapDiff <= 840) {
          delta = wrapDiff;
        }
      } else if (rawDiff > 0 && rawDiff <= 840) {
        delta = rawDiff;
      }
    }

    const startMinutes = (safeTargetMin - delta + 1440) % 1440;
    initialPlanRef.current = {
      prefix: targetParsed.prefix,
      startMinutes,
      deltaMinutes: delta,
      targetMinutes: safeTargetMin,
      targetDisplay: targetTime.trim(),
    };
  }

  const plan = initialPlanRef.current;
  const [displayHhmm, setDisplayHhmm] = useState<string>(() =>
    formatMinutesHhmm(plan.startMinutes)
  );
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let startTs: number | null = null;

    const tick = (now: number) => {
      if (startTs === null) {
        startTs = now;
      }
      const elapsed = now - startTs;
      if (elapsed < delayMs) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const t = Math.min(1, (elapsed - delayMs) / Math.max(1, durationMs));
      const eased = 1 - Math.pow(1 - t, 3);
      const currentMinutes = Math.round(
        plan.startMinutes + plan.deltaMinutes * eased
      );

      if (t >= 1) {
        setDisplayHhmm(formatMinutesHhmm(plan.targetMinutes));
        setSettled(true);
        return;
      }

      setDisplayHhmm(formatMinutesHhmm(currentMinutes));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [delayMs, durationMs, plan]);

  const chars = (settled ? plan.targetDisplay : `${plan.prefix}${displayHhmm}`).split('');

  return (
    <p
      aria-label={plan.targetDisplay}
      className={`font-special-elite mt-3 inline-flex items-baseline justify-center text-[28px] leading-none tracking-[0.04em] text-white tabular-nums ${className}`}
    >
      {chars.map((char, idx) => {
        const isColon = char === ':';
        const isPrefix = char === '~';
        return (
          <span
            key={idx}
            className={`inline-flex justify-center ${
              isColon
                ? 'w-[0.36em] text-zinc-300'
                : isPrefix
                  ? 'mr-[0.06em] w-[0.62em] text-zinc-400'
                  : 'w-[0.64em]'
            }`}
          >
            {char}
          </span>
        );
      })}
    </p>
  );
};
