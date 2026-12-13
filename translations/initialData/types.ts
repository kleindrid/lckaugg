/**
 * Override map for scripted chats, dialogues, calls, subtitles, and mail compose
 * texts that live inside src/data/initialData.ts.
 *
 * Key:   exact English source string from initialData.ts
 * Value: translated string in the target language
 */
export type InitialDataTranslationMap = Record<string, string>;

export interface InitialDataScriptRef {
  exportName: string;
  chapter: number;
  character: string;
  sourceLine: number;
}
