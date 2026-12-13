import { Language } from './types';

const storyPtModules = import.meta.glob('/src/translations/story/pt/**/*.txt', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const storyKoModules = import.meta.glob('/src/translations/story/ko/**/*.txt', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

function readStoredLanguage(): Language {
  try {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('gyeonggwan_language');
      if (saved === 'en' || saved === 'pt' || saved === 'ko') {
        return saved;
      }
    }
  } catch {
    // ignore storage errors
  }
  return 'en';
}

let activeStoryLanguage: Language = readStoredLanguage();

export function setActiveStoryLanguage(lang: Language): void {
  activeStoryLanguage = lang;
}

export function getActiveStoryLanguage(): Language {
  return activeStoryLanguage;
}

/**
 * Given an asset path like "/src/assets/chats/chapter1_chief_lieutenant.txt",
 * returns the translated raw file content from "/src/translations/story/<lang>/..."
 * if one exists, otherwise returns the original English content.
 */
export function resolveLocalizedAssetText(
  originalAssetPath: string,
  originalContent: string,
  language: Language = activeStoryLanguage
): string {
  if (language === 'en') return originalContent;

  const prefix = '/src/assets/';
  if (!originalAssetPath.startsWith(prefix)) return originalContent;

  const relativePath = originalAssetPath.slice(prefix.length);
  const translatedPath = `/src/translations/story/${language}/${relativePath}`;
  const modules = language === 'pt' ? storyPtModules : storyKoModules;

  return modules[translatedPath] ?? originalContent;
}
