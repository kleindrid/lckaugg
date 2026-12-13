import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { LANGUAGE_OPTIONS, Language } from './types';

interface LanguageSwitcherProps {
  variant?: 'manila' | 'dark' | 'compact';
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const { language, setLanguage } = useLanguage();

  const handleSelect = (code: Language) => {
    setLanguage(code);
    if (variant === 'manila') {
      try {
        window.localStorage.setItem('gyeonggwan_language', code);
      } catch {
        // ignore
      }
      window.location.reload();
    }
  };

  if (variant === 'manila') {
    return (
      <div
        role="group"
        aria-label="Language selector"
        className={`inline-flex items-center gap-0.5 rounded-[3px] border border-[#1C1915]/25 bg-[#F8F6F0]/75 p-0.5 ${className}`}
      >
        <Globe className="mx-1 h-3 w-3 shrink-0 text-[#564B38]" />
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => handleSelect(opt.code)}
              title={opt.nativeName}
              aria-pressed={active}
              data-no-translate="true"
              className={`rounded-[2px] px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase transition-colors ${
                active
                  ? 'bg-[#8E1B1B] text-[#F8F6F0] shadow-xs'
                  : 'text-[#4F4534] hover:bg-[#1C1915]/10 hover:text-[#1C1915]'
              }`}
            >
              {opt.shortLabel}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        role="group"
        aria-label="Language selector"
        className={`inline-flex items-center gap-0.5 rounded-full border border-white/15 bg-black/50 p-0.5 backdrop-blur-md ${className}`}
      >
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => handleSelect(opt.code)}
              title={opt.nativeName}
              aria-pressed={active}
              data-no-translate="true"
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase transition-colors ${
                active
                  ? 'bg-indigo-500 text-white'
                  : 'text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {opt.shortLabel}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center gap-0.5 rounded-full border border-white/10 bg-white/5 p-0.5 ${className}`}
    >
      <Globe className="mx-1 h-3 w-3 shrink-0 text-zinc-400" />
      {LANGUAGE_OPTIONS.map((opt) => {
        const active = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => handleSelect(opt.code)}
            title={opt.nativeName}
            aria-pressed={active}
            data-no-translate="true"
            className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold tracking-wider uppercase transition-colors ${
              active
                ? 'bg-indigo-500 text-white shadow-sm'
                : 'text-zinc-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {opt.shortLabel}
          </button>
        );
      })}
    </div>
  );
};
