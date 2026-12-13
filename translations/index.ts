export { LanguageProvider, useLanguage } from './LanguageContext';
export { LanguageSwitcher } from './LanguageSwitcher';
export {
  getActiveStoryLanguage,
  resolveLocalizedAssetText,
  setActiveStoryLanguage,
} from './storyLoader';
export { translateString } from './translateDom';
export { LANGUAGE_OPTIONS } from './types';
export type {
  AboutTranslation,
  ChapterTranslation,
  Language,
  LanguageOption,
  TranslationDictionary,
} from './types';
export { UI_PT } from './ui/pt';
export { UI_KO } from './ui/ko';
export { CHAPTER_TEXTS_PT } from './chapters/pt';
export { CHAPTER_TEXTS_KO } from './chapters/ko';
export {
  getInitialDataTranslations,
  translateInitialDataText,
} from './initialData';
export type { InitialDataTranslationMap } from './initialData';
