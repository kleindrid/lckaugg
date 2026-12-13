import { Language } from '../types';
import { InitialDataTranslationMap } from './types';

export * from './types';

const koModules = import.meta.glob('./ko/**/*.ts', {
  eager: true,
}) as Record<string, { default?: InitialDataTranslationMap }>;

const ptModules = import.meta.glob('./pt/**/*.ts', {
  eager: true,
}) as Record<string, { default?: InitialDataTranslationMap }>;

function mergeModules(
  modules: Record<string, { default?: InitialDataTranslationMap }>
): InitialDataTranslationMap {
  const merged: InitialDataTranslationMap = {};
  for (const mod of Object.values(modules)) {
    if (!mod || !mod.default) continue;
    for (const [k, v] of Object.entries(mod.default)) {
      if (v) merged[k] = v;
    }
  }
  return merged;
}

const INITIAL_DATA_MAP: Record<Exclude<Language, 'en'>, InitialDataTranslationMap> = {
  ko: mergeModules(koModules),
  pt: mergeModules(ptModules),
};

export function getInitialDataTranslations(language: Language): InitialDataTranslationMap {
  if (language === 'en') return {};
  return INITIAL_DATA_MAP[language];
}

export function translateInitialDataText(text: string, language: Language): string {
  if (language === 'en' || !text) return text;
  return INITIAL_DATA_MAP[language][text] ?? text;
}
