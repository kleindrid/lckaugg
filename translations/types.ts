export type Language = 'en' | 'pt' | 'ko';

export interface LanguageOption {
  code: Language;
  label: string;
  nativeName: string;
  shortLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', label: 'English', nativeName: 'English', shortLabel: 'EN' },
  { code: 'pt', label: 'Português', nativeName: 'Português', shortLabel: 'PT' },
  { code: 'ko', label: '한국어', nativeName: '한국어', shortLabel: 'KO' },
];

export interface ChapterTranslation {
  code: string;
  title: string;
  subtitle: string;
  summary?: string;
}

export interface AboutTranslation {
  creatorNote: string;
  title: string;
  closeLabel: string;
  closeButton: string;
  thankYou: string;
  paragraphs: string[];
}

export interface TranslationDictionary {
  [key: string]: string;
}
