import { AppId, ChapterInfo, LanguageMode } from '../types/phone';

export const LANGUAGE_STORAGE_KEY = 'lckau9_language';

export function loadSavedLanguage(): LanguageMode {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function saveLanguage(lang: LanguageMode): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function pickLang<T>(lang: LanguageMode, en: T, pt: T): T {
  return lang === 'pt' ? pt : en;
}

const APP_LABELS_PT: Record<AppId, string> = {
  photos: 'Fotos',
  camera: 'Câmera',
  mail: 'E-mail',
  notes: 'Notas',
  maps: 'Mapas',
  x: 'X',
  clock: 'Relógio',
  journal: 'Diário',
  instagram: 'Instagram',
  phone: 'Telefone',
  safari: 'Safari',
  whatsapp: 'WhatsApp',
  dossiers: 'Dossiês',
  files: 'Arquivos',
  recorder: 'Gravador',
  narrations: 'Narrações',
  pdfs: 'PDFs',
  calendar: 'Calendário',
  weather: 'Clima',
  spy: 'Spy',
};

const APP_LABELS_EN: Record<AppId, string> = {
  photos: 'Photos',
  camera: 'Camera',
  mail: 'Mail',
  notes: 'Notes',
  maps: 'Maps',
  x: 'X',
  clock: 'Clock',
  journal: 'Journal',
  instagram: 'Instagram',
  phone: 'Phone',
  safari: 'Safari',
  whatsapp: 'WhatsApp',
  dossiers: 'Dossiers',
  files: 'Files',
  recorder: 'Voice Memos',
  narrations: 'Narrations',
  pdfs: 'Saved PDFs',
  calendar: 'Calendar',
  weather: 'Weather',
  spy: 'Spy',
};

export function getAppLabel(id: AppId, lang: LanguageMode): string {
  return lang === 'pt' ? APP_LABELS_PT[id] : APP_LABELS_EN[id];
}

const WEEKDAY_PT: Record<string, string> = {
  Monday: 'Segunda-feira',
  Tuesday: 'Terça-feira',
  Wednesday: 'Quarta-feira',
  Thursday: 'Quinta-feira',
  Friday: 'Sexta-feira',
  Saturday: 'Sábado',
  Sunday: 'Domingo',
};

export function getLocalizedWeekday(weekdayEn: string, lang: LanguageMode): string {
  if (lang === 'en') return weekdayEn;
  return WEEKDAY_PT[weekdayEn] ?? weekdayEn;
}

const MONTH_LABEL_PT: Record<string, string> = {
  'October 2026': 'Outubro de 2026',
  'November 2026': 'Novembro de 2026',
  'December 2026': 'Dezembro de 2026',
};

export function getLocalizedMonthLabel(monthEn: string, lang: LanguageMode): string {
  if (lang === 'en') return monthEn;
  return MONTH_LABEL_PT[monthEn] ?? monthEn;
}

const DATE_LABEL_PT: Record<string, string> = {
  'Thursday, October 22': 'Quinta-feira, 22 de outubro',
  'Friday, October 23': 'Sexta-feira, 23 de outubro',
  'Saturday, October 24': 'Sábado, 24 de outubro',
  'Sunday, October 25': 'Domingo, 25 de outubro',
  'Monday, October 26': 'Segunda-feira, 26 de outubro',
  'Tuesday, October 27': 'Terça-feira, 27 de outubro',
  'Wednesday, October 28': 'Quarta-feira, 28 de outubro',
  'Thursday, October 29': 'Quinta-feira, 29 de outubro',
  'Friday, October 30': 'Sexta-feira, 30 de outubro',
  'Saturday, October 31': 'Sábado, 31 de outubro',
  'Sunday, November 1': 'Domingo, 1º de novembro',
  'Monday, November 2': 'Segunda-feira, 2 de novembro',
  'Tuesday, November 3': 'Terça-feira, 3 de novembro',
  'Saturday, November 28': 'Sábado, 28 de novembro',
  'Saturday, December 12': 'Sábado, 12 de dezembro',
  'Wednesday, December 23': 'Quarta-feira, 23 de dezembro',
  'Days Later': 'Dias Depois',
};

export function getLocalizedDateLabel(dateEn: string, lang: LanguageMode): string {
  if (lang === 'en') return dateEn;
  return DATE_LABEL_PT[dateEn] ?? dateEn;
}

const CHAPTER_PT_MAP: Record<
  number,
  { code: string; title: string; subtitle: string; summary?: string }
> = {
  1: { code: 'Capítulo 01', title: 'Infiltrado', subtitle: 'Quinta-feira, 22 de outubro' },
  2: { code: 'Capítulo 02', title: 'Multidão', subtitle: 'Sexta-feira, 23 de outubro' },
  3: { code: 'Capítulo 03', title: 'Vítima', subtitle: 'Sábado, 24 de outubro' },
  4: { code: 'Capítulo 04', title: 'Pistas', subtitle: 'Domingo, 25 de outubro' },
  5: { code: 'Capítulo 05', title: 'Aliado?', subtitle: 'Domingo, 25 de outubro' },
  6: { code: 'Capítulo 06', title: 'Família', subtitle: 'Segunda-feira, 26 de outubro' },
  7: { code: 'Capítulo 07', title: 'Feridas', subtitle: 'Terça-feira, 27 de outubro' },
  8: { code: 'Capítulo 08', title: 'Suspeitos', subtitle: 'Quarta-feira, 28 de outubro' },
  9: { code: 'Capítulo 09', title: 'Sangue', subtitle: 'Quinta-feira, 29 de outubro' },
  10: { code: 'Capítulo 10', title: 'Detetive', subtitle: 'Sexta-feira, 30 de outubro' },
  11: { code: 'Capítulo 11', title: 'Morte', subtitle: 'Sábado, 31 de outubro' },
  12: { code: 'Capítulo 12', title: 'Respostas', subtitle: 'Domingo, 1º de novembro' },
  13: { code: 'Capítulo 13', title: 'Verdade', subtitle: 'Segunda-feira, 2 de novembro' },
  14: { code: 'Capítulo 14', title: 'Depois da tempestade', subtitle: 'Terça-feira, 3 de novembro' },
  15: { code: 'Epílogo', title: 'Epílogo', subtitle: 'Dias Depois' },
};

export function getLocalizedChapter(chapter: ChapterInfo, lang: LanguageMode): ChapterInfo {
  if (lang === 'en') return chapter;
  const pt = CHAPTER_PT_MAP[chapter.id];
  if (!pt) return chapter;
  return {
    ...chapter,
    code: pt.code,
    title: pt.title,
    subtitle: pt.subtitle,
    summary: pt.summary ?? chapter.summary,
  };
}

export const ABOUT_PARAGRAPHS_EN = [
  'Hello! This is Sidney!',
  'First of all, I’d like to thank you for taking a little time to experience this story. Before anything else, though, I want to be transparent about a few things regarding how this format was created.',
  'Those who know me know that I’m a Design graduate. Because of that, I took two semesters of Interface and learned the basics of coding in university, where I had the chance to build apps for projects and prototypes with classmates and with the help of my professor.',
  'However, I’m not a coding expert or a professional programmer—what I know how to do is the basics, along with what I picked up in university and from simple online tutorials. So I want to be clear that the code for this site was partially AI-assisted (transitions, special effects, folder organization, and specific triggers).',
  'As for the audio, some of it was made by me, and some comes from free audio on pixabay.com. All the images are either from Pinterest or drawn by me.',
  'I got the idea to make it in this format because a few weeks ago, a Twitter user created an app for making interactive AUs (@jeanverseis)—so check out her page to learn more and use it if you want to make something similar too. This project is heavily inspired by Jean’s project, so you’ll see some pretty similar elements. I didn’t use her platform because my story is long and would need lots of chapters and different ways of telling the story, but the app she created is really cool and great for shorter stories!!',
  'Lastly, this story is an adaptation of a YouTube web series called O Coelho Maldito ("The Cursed Rabbit") by Fernando Cardoso, released on August 18, 2007.',
];

export const ABOUT_PARAGRAPHS_PT = [
  'Oi! Aqui é a Sidney!',
  'Antes de tudo, quero agradecer por tirar um tempinho para viver essa história. Mas, antes de começar, quero ser transparente sobre algumas coisas em relação a como esse formato foi criado.',
  'Quem me conhece sabe que sou formada em Design. Por isso, cursei dois semestres de Interface e aprendi o básico de programação na faculdade, onde tive a oportunidade de criar aplicativos para projetos e protótipos com colegas e com a ajuda do meu professor.',
  'No entanto, não sou especialista em programação nem programadora profissional — o que sei fazer é o básico, junto com o que aprendi na faculdade e em tutoriais simples da internet. Então quero deixar claro que o código deste site teve auxílio parcial de IA (transições, efeitos especiais, organização de pastas e gatilhos específicos).',
  'Sobre os áudios, parte deles foi feita por mim e parte veio de áudios gratuitos do pixabay.com. Todas as imagens são do Pinterest ou desenhadas por mim.',
  'Tive a ideia de fazer nesse formato porque, há algumas semanas, uma usuária do Twitter criou um aplicativo para fazer AUs interativas (@jeanverseis) — então vale muito visitar a página dela para conhecer mais e usar caso você queira criar algo parecido também. Este projeto é fortemente inspirado no projeto da Jean, então você vai notar elementos bem parecidos. Só não usei a plataforma dela porque a minha história é longa e precisaria de muitos capítulos e formas diferentes de narrar, mas o app que ela criou é incrível e ótimo para histórias mais curtas!!',
  'Por fim, esta história é uma adaptação de uma websérie do YouTube chamada O Coelho Maldito, de Fernando Cardoso, lançada em 18 de agosto de 2007.',
];

export const CH1_TASK_GUIDES_PT: Record<
  string,
  {
    stepNum: number;
    title: string;
    appLabel: string;
    ctaLabel: string;
    description: string;
  }
> = {
  't-chief': {
    stepNum: 1,
    title: 'Responder ao Tenente-Chefe',
    appLabel: 'WhatsApp',
    ctaLabel: 'Abrir WhatsApp',
    description:
      'Seu chefe da delegacia acabou de mandar mensagem sobre o alerta. Abra o WhatsApp e responda.',
  },
  't-notes': {
    stepNum: 2,
    title: 'Conferir suas anotações',
    appLabel: 'Notas',
    ctaLabel: 'Abrir Notas',
    description: 'Revise as anotações de Sanghyeok sobre o caso.',
  },
  't-x': {
    stepNum: 3,
    title: 'Inspecionar perfis no X',
    appLabel: 'X',
    ctaLabel: 'Abrir X',
    description:
      'Veja as postagens recentes no X para conhecer melhor os moradores da cidade.',
  },
  't-safari': {
    stepNum: 4,
    title: 'Ler a reportagem da AllStar',
    appLabel: 'Safari',
    ctaLabel: 'Abrir Safari',
    description:
      'Abra o Safari para ler a reportagem sobre o caso arquivado da AllStar.',
  },
  't-arson': {
    stepNum: 5,
    title: 'Urgente: Incêndio no Parque Gyeong-gwan',
    appLabel: 'Safari · Notícias',
    ctaLabel: 'Ler Reportagem',
    description:
      'Um veículo incendiado acabou de ser encontrado perto do Parque Gyeong-gwan! Abra o Safari para ler a nova reportagem.',
  },
};

export const CH1_TUTORIAL_STEPS_PT = [
  {
    badge: 'Passo 1 de 3 · Navegação',
    title: 'Explore o celular de Sanghyeok',
    body: 'Toque em qualquer aplicativo para reunir pistas, deslize para o lado na Tela Inicial para ver o widget do Diário de Sanghyeok e toque em Início no topo quando quiser voltar.',
  },
  {
    badge: 'Passo 2 de 3 · Objetivos',
    title: 'Acompanhe Tarefas e Atalhos',
    body: 'Use o cartão Guia do Cap. 01 na Tela Inicial — ou deslize a barra de status no topo para abrir a Central de Controle — e acompanhar suas tarefas ativas.',
  },
  {
    badge: 'Passo 3 de 3 · Pistas ao Vivo',
    title: 'Siga Alertas e Notificações',
    body: 'Conferir WhatsApp, Notas, X e Safari desbloqueia notícias de última hora e avisos automáticos para guiar sua primeira investigação.',
  },
];
