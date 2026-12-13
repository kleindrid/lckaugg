import { Language, TranslationDictionary } from './types';
import { UI_PT } from './ui/pt';
import { UI_KO } from './ui/ko';
import { CHAPTER_TEXTS_PT } from './chapters/pt';
import { CHAPTER_TEXTS_KO } from './chapters/ko';
import { getInitialDataTranslations } from './initialData';

const originalTextMap = new WeakMap<Node, string>();
const originalPlaceholderMap = new WeakMap<Element, string>();
const originalAriaLabelMap = new WeakMap<Element, string>();
const originalTitleMap = new WeakMap<Element, string>();

const DICT_PT: TranslationDictionary = {
  ...UI_PT,
  ...CHAPTER_TEXTS_PT,
  ...getInitialDataTranslations('pt'),
};

const DICT_KO: TranslationDictionary = {
  ...UI_KO,
  ...CHAPTER_TEXTS_KO,
  ...getInitialDataTranslations('ko'),
};

const PT_PATTERNS: Array<[RegExp, string]> = [
  [/^Chapter\s+(\d+)$/i, 'Capítulo $1'],
  [/^Ch\.\s*(\d+)$/i, 'Cap. $1'],
  [/^Lee S\.\s*·\s*Ch\.\s*(\d+)$/i, 'Lee S. · Cap. $1'],
  [/^Minseok's Phone\s*·\s*Ch\.\s*(\d+)$/i, 'Celular de Minseok · Cap. $1'],
  [/^(\d+)\s+Items?$/i, '$1 Itens'],
  [/^(\d+)\s+messages?$/i, '$1 mensagens'],
  [/^(\d+)\s+unread$/i, '$1 não lidas'],
  [/^(\d+)\s+min\s+ago$/i, 'há $1 min'],
  [/^(\d+)\s+h\s+ago$/i, 'há $1 h'],
  [/^(\d+)\s+d\s+ago$/i, 'há $1 d'],
  [/^(\d+)\s+Likes?$/i, '$1 Curtidas'],
  [/^(\d+)\s+Comments?$/i, '$1 Comentários'],
  [/^(\d+)\s+Followers?$/i, '$1 Seguidores'],
  [/^(\d+)\s+Following$/i, '$1 Seguindo'],
  [/^(\d+)\s+Posts?$/i, '$1 Publicações'],
  [/^(\d+)\s+Residents?\s*&\s*Party Guest Profiles$/i, '$1 Perfis de Moradores e Convidados'],
  [/^(\d+)\s+Friend Profiles\s*·\s*Routines\s*&\s*Ties$/i, '$1 Perfis de Amigos · Rotinas e Vínculos'],
  [/^last seen today at (.+)$/i, 'visto por último hoje às $1'],
  [/^last seen yesterday at (.+)$/i, 'visto por último ontem às $1'],
  [/^last seen (.+)$/i, 'visto por último $1'],
  [/^Monday,\s*October\s*(\d+)$/i, 'Segunda-feira, $1 de Outubro'],
  [/^Tuesday,\s*October\s*(\d+)$/i, 'Terça-feira, $1 de Outubro'],
  [/^Wednesday,\s*October\s*(\d+)$/i, 'Quarta-feira, $1 de Outubro'],
  [/^Thursday,\s*October\s*(\d+)$/i, 'Quinta-feira, $1 de Outubro'],
  [/^Friday,\s*October\s*(\d+)$/i, 'Sexta-feira, $1 de Outubro'],
  [/^Saturday,\s*October\s*(\d+)$/i, 'Sábado, $1 de Outubro'],
  [/^Sunday,\s*October\s*(\d+)$/i, 'Domingo, $1 de Outubro'],
  [/^Sunday,\s*November\s*(\d+)$/i, 'Domingo, $1 de Novembro'],
  [/^Monday,\s*November\s*(\d+)$/i, 'Segunda-feira, $1 de Novembro'],
  [/^Tuesday,\s*November\s*(\d+)$/i, 'Terça-feira, $1 de Novembro'],
  [/^Wednesday,\s*November\s*(\d+)$/i, 'Quarta-feira, $1 de Novembro'],
  [/^Thursday,\s*November\s*(\d+)$/i, 'Quinta-feira, $1 de Novembro'],
  [/^Friday,\s*November\s*(\d+)$/i, 'Sexta-feira, $1 de Novembro'],
  [/^Saturday,\s*November\s*(\d+)$/i, 'Sábado, $1 de Novembro'],
  [/^Mon,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Seg, $1 Out · $2'],
  [/^Tue,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Ter, $1 Out · $2'],
  [/^Wed,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Qua, $1 Out · $2'],
  [/^Thu,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Qui, $1 Out · $2'],
  [/^Fri,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Sex, $1 Out · $2'],
  [/^Sat,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Sáb, $1 Out · $2'],
  [/^Sun,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Dom, $1 Out · $2'],
  [/^Sun,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, 'Dom, $1 Nov · $2'],
  [/^Mon,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, 'Seg, $1 Nov · $2'],
  [/^Tue,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, 'Ter, $1 Nov · $2'],
];

const KO_PATTERNS: Array<[RegExp, string]> = [
  [/^Chapter\s+(\d+)$/i, '챕터 $1'],
  [/^Ch\.\s*(\d+)$/i, '제$1장'],
  [/^Lee S\.\s*·\s*Ch\.\s*(\d+)$/i, '이상혁 · 챕터 $1'],
  [/^Minseok's Phone\s*·\s*Ch\.\s*(\d+)$/i, '민석의 휴대폰 · 챕터 $1'],
  [/^(\d+)\s+Items?$/i, '$1개 항목'],
  [/^(\d+)\s+messages?$/i, '메시지 $1개'],
  [/^(\d+)\s+unread$/i, '읽지 않음 $1개'],
  [/^(\d+)\s+min\s+ago$/i, '$1분 전'],
  [/^(\d+)\s+h\s+ago$/i, '$1시간 전'],
  [/^(\d+)\s+d\s+ago$/i, '$1일 전'],
  [/^(\d+)\s+Likes?$/i, '좋아요 $1'],
  [/^(\d+)\s+Comments?$/i, '댓글 $1'],
  [/^(\d+)\s+Followers?$/i, '팔로워 $1'],
  [/^(\d+)\s+Following$/i, '팔로잉 $1'],
  [/^(\d+)\s+Posts?$/i, '게시물 $1'],
  [/^(\d+)\s+Residents?\s*&\s*Party Guest Profiles$/i, '거주민 및 파티 참석자 프로필 $1개'],
  [/^(\d+)\s+Friend Profiles\s*·\s*Routines\s*&\s*Ties$/i, '친구 프로필 $1개 · 일과 및 관계'],
  [/^last seen today at (.+)$/i, '오늘 $1 마지막 접속'],
  [/^last seen yesterday at (.+)$/i, '어제 $1 마지막 접속'],
  [/^last seen (.+)$/i, '$1 마지막 접속'],
  [/^Monday,\s*October\s*(\d+)$/i, '10월 $1일 월요일'],
  [/^Tuesday,\s*October\s*(\d+)$/i, '10월 $1일 화요일'],
  [/^Wednesday,\s*October\s*(\d+)$/i, '10월 $1일 수요일'],
  [/^Thursday,\s*October\s*(\d+)$/i, '10월 $1일 목요일'],
  [/^Friday,\s*October\s*(\d+)$/i, '10월 $1일 금요일'],
  [/^Saturday,\s*October\s*(\d+)$/i, '10월 $1일 토요일'],
  [/^Sunday,\s*October\s*(\d+)$/i, '10월 $1일 일요일'],
  [/^Sunday,\s*November\s*(\d+)$/i, '11월 $1일 일요일'],
  [/^Monday,\s*November\s*(\d+)$/i, '11월 $1일 월요일'],
  [/^Tuesday,\s*November\s*(\d+)$/i, '11월 $1일 화요일'],
  [/^Wednesday,\s*November\s*(\d+)$/i, '11월 $1일 수요일'],
  [/^Thursday,\s*November\s*(\d+)$/i, '11월 $1일 목요일'],
  [/^Friday,\s*November\s*(\d+)$/i, '11월 $1일 금요일'],
  [/^Saturday,\s*November\s*(\d+)$/i, '11월 $1일 토요일'],
  [/^Mon,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (월) · $2'],
  [/^Tue,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (화) · $2'],
  [/^Wed,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (수) · $2'],
  [/^Thu,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (목) · $2'],
  [/^Fri,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (금) · $2'],
  [/^Sat,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (토) · $2'],
  [/^Sun,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (일) · $2'],
  [/^Sun,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, '11월 $1일 (일) · $2'],
  [/^Mon,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, '11월 $1일 (월) · $2'],
  [/^Tue,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, '11월 $1일 (화) · $2'],
];

export function translateString(raw: string, language: Language): string {
  if (language === 'en') return raw;
  const trimmed = raw.trim();
  if (!trimmed) return raw;

  const dict = language === 'pt' ? DICT_PT : DICT_KO;
  const exact = dict[trimmed];
  if (exact) {
    return raw.replace(trimmed, exact);
  }

  const patterns = language === 'pt' ? PT_PATTERNS : KO_PATTERNS;
  for (const [regex, replacement] of patterns) {
    if (regex.test(trimmed)) {
      return raw.replace(trimmed, trimmed.replace(regex, replacement));
    }
  }

  return raw;
}

function shouldSkipElement(el: Element | null): boolean {
  if (!el) return true;
  if (el.closest('[data-no-translate="true"]')) return true;
  const tag = el.tagName;
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return true;
  return false;
}

export function applyDomTranslations(root: HTMLElement, language: Language): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();

  while (node) {
    const parent = node.parentElement;
    if (!shouldSkipElement(parent)) {
      const current = node.nodeValue ?? '';
      if (!originalTextMap.has(node)) {
        if (current.trim().length > 0) {
          originalTextMap.set(node, current);
        }
      }

      const original = originalTextMap.get(node);
      if (original !== undefined) {
        if (language === 'en') {
          if (current !== original) {
            node.nodeValue = original;
          }
        } else {
          const translated = translateString(original, language);
          if (translated !== original && current !== translated) {
            node.nodeValue = translated;
          } else if (translated === original && current !== original) {
            // React updated the text content dynamically with a new string
            originalTextMap.set(node, current);
            const nextTranslated = translateString(current, language);
            if (nextTranslated !== current) {
              node.nodeValue = nextTranslated;
            }
          }
        }
      }
    }
    node = walker.nextNode();
  }

  // Translate common interactive attributes (placeholder, aria-label, title)
  const attrElements = root.querySelectorAll('[placeholder], [aria-label], [title]');
  attrElements.forEach((el) => {
    if (shouldSkipElement(el)) return;

    const ph = el.getAttribute('placeholder');
    if (ph !== null) {
      if (!originalPlaceholderMap.has(el)) originalPlaceholderMap.set(el, ph);
      const orig = originalPlaceholderMap.get(el)!;
      const next = language === 'en' ? orig : translateString(orig, language);
      if (ph !== next) el.setAttribute('placeholder', next);
    }

    const aria = el.getAttribute('aria-label');
    if (aria !== null) {
      if (!originalAriaLabelMap.has(el)) originalAriaLabelMap.set(el, aria);
      const orig = originalAriaLabelMap.get(el)!;
      const next = language === 'en' ? orig : translateString(orig, language);
      if (aria !== next) el.setAttribute('aria-label', next);
    }

    const title = el.getAttribute('title');
    if (title !== null) {
      if (!originalTitleMap.has(el)) originalTitleMap.set(el, title);
      const orig = originalTitleMap.get(el)!;
      const next = language === 'en' ? orig : translateString(orig, language);
      if (title !== next) el.setAttribute('title', next);
    }
  });
}
