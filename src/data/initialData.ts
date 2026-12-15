import {
  AlarmItem,
  BlackScreenSubtitleBeat,
  CalendarEvent,
  CallLogItem,
  CallScriptLine,
  ChapterInfo,
  CharacterAccount,
  CharacterDossier,
  DirectMessageItem,
  DirectMessageThread,
  IgPost,
  IgStoryItem,
  JournalEntry,
  JournalScriptedIntro,
  MailItem,
  MailScriptedCompose,
  MinseokFriendProfile,
  NarrationMemoItem,
  NewsArticle,
  NoteItem,
  PhotoItem,
  ScriptedChatStep,
  SocialPost,
  VoiceRecordingItem,
  WeatherCity,
  WhatsAppChat,
  WhatsAppMessage,
} from '../types/phone';
import { resolveAssetUrl } from '../utils/assets';
import {
  loadChatsForChapter,
  loadComposeMailById,
  loadDossiersForState,
  loadEmailById,
  loadInitialMails,
  loadJournalAddendumById,
  loadJournalByChapterList,
  loadJournalEntryById,
  loadJournalScriptedIntro,
  loadMinseokFriendProfiles,
  loadNarrationMemo,
  loadNewsArticles,
  loadNotesForChapter,
  loadProfileAvatars,
  loadProfileIgPosts,
  loadProfileXPosts,
  loadRecordingScript,
} from './contentLoader';

const PROFILE_AVATARS = loadProfileAvatars();

// Uploaded social media icons (WhatsApp, X, Instagram only — never used on Case Files)
const RAW_SOCIAL_MEDIA_AVATARS: Record<string, string> = {
  ...PROFILE_AVATARS,
  dohyeon: '/assets/media/Dohyeon_54ba48bc.png',
  wangho: '/assets/media/Wangho_16f58163_16f58163.png',
  hyunjun: '/assets/media/Hyunjun_bbecb531.png',
  jihoon: '/assets/media/Jihoon_6aef5e78.png',
  kyu: '/assets/media/Hyukkyu_8961c897.png',
  hyukkyu: '/assets/media/Hyukkyu_8961c897.png',
  minhyung: '/assets/media/minhyung_faeccdee.png',
  minseok: '/assets/media/minseok_6f53edbb.png',
  moon: '/assets/media/Moon_16f68cdc.jpg',
  chaewon: '/assets/media/BAEKCHAEWON_c6256561.jpg',
  seoyun: '/assets/media/HANSEOYUN_cebf9276.jpg',
  soyeon: '/assets/media/KANGSOYEON_dbe80e14.jpg',
  yuna: '/assets/media/PARKMINA_f4f1bf14.jpg',
  mina: '/assets/media/SONGMINA_4283b085.jpg',
  wooje: '/assets/media/Wooje_82a7c0c1.jpeg',
  geumjae: '/assets/media/geumjae_dd9cc008.jpg',
  jaehyuk: '/assets/media/jaehyuk_547fff0f.jpg',
  jaehyuck: '/assets/media/jaehyuk_547fff0f.jpg',
  kiin: '/assets/media/kiin_ab2cd0d8.jpg',
  kwanghee: '/assets/media/kwanghee_efd3e62e.jpg',
  mingyu: '/assets/media/mingyu_8a294312.jpg',
  sanghyeok: '/assets/media/sanghyeok_d6878c10.jpg',
  siwoo: '/assets/media/siwoo_cb90276a.jpg',
  suhwan: '/assets/media/suhwan_4520cf29.jpg',
  eunji: '/assets/media/eunji_3e4b949a.jpg',
  jinseong: '/assets/media/image_6662ae42.png',
  twinskulls: '/assets/media/image_27a05910.png',
};

const SOCIAL_MEDIA_AVATARS: Record<string, string> = Object.fromEntries(
  Object.entries(RAW_SOCIAL_MEDIA_AVATARS).map(([k, v]) => [k, resolveAssetUrl(v) || v])
);

export const CHAPTERS: ChapterInfo[] = [
  {
    id: 1,
    code: 'Chapter 01',
    title: 'Undercover',
    subtitle: 'Thursday, October 22',
    unlocked: true,
  },
  {
    id: 2,
    code: 'Chapter 02',
    title: 'Crowd',
    subtitle: 'Friday, October 23',
    unlocked: true,
  },
  {
    id: 3,
    code: 'Chapter 03',
    title: 'Victim',
    subtitle: 'Saturday, October 24',
    unlocked: true,
  },
  {
    id: 4,
    code: 'Chapter 04',
    title: 'Clues',
    subtitle: 'Sunday, October 25',
    unlocked: true,
  },
  {
    id: 5,
    code: 'Chapter 05',
    title: 'Ally?',
    subtitle: 'Sunday, October 25',
    unlocked: true,
  },
  {
    id: 6,
    code: 'Chapter 06',
    title: 'Family',
    subtitle: 'Monday, October 26',
    unlocked: true,
  },
  {
    id: 7,
    code: 'Chapter 07',
    title: 'Wounds',
    subtitle: 'Tuesday, October 27',
    unlocked: true,
  },
  {
    id: 8,
    code: 'Chapter 08',
    title: 'Suspects',
    subtitle: 'Wednesday, October 28',
    unlocked: true,
  },
  {
    id: 9,
    code: 'Chapter 09',
    title: 'Blood',
    subtitle: 'Thursday, October 29',
    unlocked: true,
  },
  {
    id: 10,
    code: 'Chapter 10',
    title: 'Detective',
    subtitle: 'Friday, October 30',
    unlocked: true,
  },
  {
    id: 11,
    code: 'Chapter 11',
    title: 'Death',
    subtitle: 'Saturday, October 31',
    unlocked: true,
  },
  {
    id: 12,
    code: 'Chapter 12',
    title: 'Answers',
    subtitle: 'Sunday, November 1',
    unlocked: true,
  },
  {
    id: 13,
    code: 'Chapter 13',
    title: 'Truth',
    subtitle: 'Monday, November 2',
    unlocked: true,
  },
  {
    id: 14,
    code: 'Chapter 14',
    title: 'After the storm',
    subtitle: 'Tuesday, November 3',
    unlocked: true,
  },
  {
    id: 15,
    code: 'Epilogue',
    title: 'Epilogue',
    subtitle: 'Days Later',
    unlocked: true,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = loadNewsArticles();

const EXTRA_CHAT_AVATARS: Record<string, string> = {
  police: PROFILE_AVATARS.chief_lieutenant,
  tenente: PROFILE_AVATARS.chief_lieutenant,
  dorm304: PROFILE_AVATARS.dorm_304,
  republica: PROFILE_AVATARS.dorm_304,
};

export function getChatsForChapter(chapterId: number): WhatsAppChat[] {
  return loadChatsForChapter(chapterId, SOCIAL_MEDIA_AVATARS, EXTRA_CHAT_AVATARS);
}

export function getTriggeredChatForChapter(
  chapterId: number,
  chatId: string,
  triggerName: string
): WhatsAppChat | undefined {
  return loadChatsForChapter(
    chapterId,
    SOCIAL_MEDIA_AVATARS,
    EXTRA_CHAT_AVATARS,
    triggerName
  ).find((c) => c.id === chatId);
}

export const INITIAL_WHATSAPP_CHATS: WhatsAppChat[] = getChatsForChapter(1);

export function getNotesForChapter(
  chapterId: number,
  deadCharacterIds: string[] = [],
  activeTriggers: string[] = []
): NoteItem[] {
  return loadNotesForChapter(chapterId, deadCharacterIds, activeTriggers);
}

export function getDossiersForState(
  chapterId: number,
  deadCharacterIds: string[] = [],
  activeTriggers: string[] = [],
  missingCharacterIds: string[] = []
): CharacterDossier[] {
  return loadDossiersForState(
    chapterId,
    PROFILE_AVATARS,
    deadCharacterIds,
    activeTriggers,
    missingCharacterIds
  );
}

export const INITIAL_NOTES: NoteItem[] = getNotesForChapter(1);

export const LIVING_ROOM_RECORDING_SCRIPT: VoiceRecordingItem =
  loadRecordingScript('chapter3_living_room') ?? {
    id: 'chapter3_living_room',
    title: 'Dorm 304 — Living Room',
    date: 'Oct 24 · 20:52',
    durationSeconds: 45,
    lines: [
      {
        id: 'lr-1',
        speaker: 'Hyunjoon',
        atSeconds: 1,
        text: 'I’ve already told my mom. I’m dropping out of college and getting out of here.',
      },
      {
        id: 'lr-2',
        speaker: 'Moon',
        atSeconds: 5,
        text: "But... you won't be able to leave town while you're under investigation.",
      },
      {
        id: 'lr-3',
        speaker: 'Hyunjoon',
        atSeconds: 9,
        text: "I'm going to talk to them at the police station. I have nothing to do with this... (saddened) And I have nothing to do with these deaths. They can't force me to stay here.",
      },
      {
        id: 'lr-4',
        speaker: 'Moon',
        atSeconds: 15,
        text: 'You said you were afraid of (...), but to me, he seems so normal...',
      },
      {
        id: 'lr-5',
        speaker: 'Hyunjoon',
        atSeconds: 19,
        text: 'Has it ever crossed your mind that it could be him?',
      },
      {
        id: 'lr-6',
        speaker: 'Moon',
        atSeconds: 23,
        text: "I don't think he would do something like that.",
      },
      {
        id: 'lr-7',
        speaker: 'Hyunjoon',
        atSeconds: 27,
        text: 'Before we went to the party, he stalked (...) all the way down the street.',
      },
      {
        id: 'lr-8',
        speaker: 'Moon',
        atSeconds: 31,
        text: "But he wouldn't kill someone over that, right?",
      },
      {
        id: 'lr-9',
        speaker: 'Hyunjoon',
        atSeconds: 35,
        text: "Huh? What's going on? Why are you defending him?",
      },
      {
        id: 'lr-10',
        speaker: 'Moon',
        atSeconds: 39,
        text: "I'm not...",
      },
      {
        id: 'lr-11',
        speaker: 'Hyunjoon',
        atSeconds: 42,
        text: "I'm going to sleep...",
      },
    ],
  };

export const CH5_BISTRO_RECORDING_SCRIPT: VoiceRecordingItem =
  loadRecordingScript('chapter5_bistro') ?? {
    id: 'chapter5_bistro',
    title: 'Riverside Bistro — Corner Booth',
    date: 'Oct 25 · 21:15',
    durationSeconds: 106,
    lines: [],
  };

export const LOADED_GALLERY_PHOTOS: PhotoItem[] = [];

export const INITIAL_PHOTOS: PhotoItem[] = [];

export const INITIAL_MAILS: MailItem[] = loadInitialMails();

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'c1',
    day: 22,
    title: 'Dorm 304 Check-In (Cover)',
    time: '13:00',
    location: 'Seongnam-ro 304',
    color: '#3b82f6',
  },
  {
    id: 'c2',
    day: 22,
    title: 'Dorm Gate Locks',
    time: '22:00',
    location: 'Dorm 304 · Main Gate',
    color: '#ef4444',
  },
  {
    id: 'c3',
    day: 23,
    title: 'Observe morning dorm routines',
    time: '06:30',
    location: 'Dorm 304 Common Kitchen',
    color: '#10b981',
  },
];

const FALLBACK_JOURNAL_BY_CHAPTER: { chapter: number; entry: JournalEntry }[] = [
  {
    chapter: 7,
    entry: {
      id: 'j31',
      title: "Day 07 — The Survivor's Voice",
      body: "At 10:00 AM during class, Inspector Kang emailed asking if I was in class, then sent over Ryu Minseok's recorded precinct testimony. Minseok returned alive on foot early this morning after wandering lost in the woods since Sunday night. According to his statement, a violent fight erupted Sunday evening when Kyu came home and found Kwanghee with Jaehyuk—both Kyu and Jaehyuk fought with Kwanghee, Kyu kicked him out, Jihoon followed Jaehyuk outside, and Kyu never slept at home. Around 10 p.m., the masked Bunny Killer abducted Minseok from the house and dragged him to an abandoned building on the outskirts of town. Kwanghee showed up looking for him (likely lured by the Bunny Killer), only for the Bunny Killer—speaking with a raspy, possibly voice-changed voice—to taunt him about the burn scars caused by Kwanghee's family, saying Kwanghee would soon meet his father in hell and that Minseok would watch it all. Minseok freed one wrist, knocked the revolver loose, and threw it to Kwanghee, but Kwanghee yelled for him to run instead of shooting right away. As Minseok fled, three shots echoed behind him and only the Bunny Killer's silhouette remained standing. At the end of the tape, an investigative agent questioned Minseok suspiciously—pressing him on whether Kwanghee is truly dead, demanding the house's address (which Minseok only knew lies at the very edge of town past the road to the next city), and asking for physical details; Minseok said the bulky costume hid too much to be sure, though the killer is definitely taller than him and he thinks it's a guy—before the recording cut off abruptly.",
      date: 'Tuesday, Oct 27',
    },
  },
  {
    chapter: 6,
    entry: {
      id: 'j30',
      title: 'Day 06 — Precinct Breach',
      body: "Inspector Kang called from the station at 08:15 while Park Dohyeon was losing control in his office. Dohyeon has been using his father's police badge and credentials to probe local patrol routes on his own, and claimed another victim died last night before a woman interrupted demanding a restraining order against Han Wangho—right before the call dropped. Hyunjoon also warned me that Moon has been skipping university classes while police travel restrictions keep everyone inside Gyeong-gwan.",
      date: 'Monday, Oct 26',
    },
  },
  {
    chapter: 5,
    entry: {
      id: 'j29',
      title: 'Day 05 — Weighing the Offer',
      body: "The Chief Lieutenant is gone and every local channel at the station has gone dark. Whoever messaged me from that blocked number already knows Inspector Kang Minhyeok by name. I'm thinking about accepting this unknown number's proposal—only if we meet somewhere public and safe. If they truly answer to the inspector, they might be my only real ally left in Gyeong-gwan.",
      date: 'Sunday, Oct 25',
    },
  },
  {
    chapter: 4,
    entry: {
      id: 'j28',
      title: 'Day 04 — Blackout at Dawn',
      body: 'The Chief Lieutenant and his wife were assassinated in their home before dawn, and every electronic device—including Minhyung’s still-locked phone recovered at the crime scene and the camera he left inside the house that Dohyeon handed over alongside other recordings and a possible passcode—was smashed to pieces before anyone ever had access to the videos on his phone. My precinct lifeline is gone. Hyunjoon is ready to flee Dorm 304, but his testimony leaves clear leads: Siwoo followed Minhyung all night at the party, and classmate Ryu Minseok was always seen with him.',
      date: 'Sunday, Oct 25',
    },
  },
  {
    chapter: 3,
    entry: {
      id: 'j27',
      title: 'Day 03 — Behind Locked Doors',
      body: 'Police patrols are sweeping Gyeong-gwan after another attack. Moon is openly watching every move I make in the hallway, and Hyunjoon keeps his duffel bag packed by the door. Holding my cover steady until Chief Lieutenant clears the next step.',
      date: 'Saturday, Oct 24',
    },
  },
  {
    chapter: 2,
    entry: {
      id: 'j26',
      title: 'Day 02 — Morning Market Run',
      body: 'Walked down Main Street to Downtown Gyeong-gwan after last night’s vehicle arson. Hyunjoon asked me to keep the dorm gate bolted from the inside and stick to the main road. Precinct archive files and Dohyeon’s connections point closer to how the 2008 rabbit disguise vanished.',
      date: 'Friday, Oct 23',
    },
  },
  {
    chapter: 1,
    entry: {
      id: 'j25',
      title: 'Day 01 — 04:00 AM Check',
      body: 'Arrived in Gyeong-gwan and settled into Dorm 304 alongside Hyunjoon, Moon, and Lee Minhyung. Weeks after the September 20 AllStar murders and the missing 2008 rabbit costume, the whole city is still shaken by Kim K.’s reporting. Moon is already watching me too closely, and Hyunjoon looks ready to bolt.',
      date: 'Thursday, Oct 22',
    },
  },
];

const LOADED_JOURNAL_BY_CHAPTER = loadJournalByChapterList();
const JOURNAL_BY_CHAPTER: { chapter: number; entry: JournalEntry }[] =
  LOADED_JOURNAL_BY_CHAPTER.length > 0
    ? LOADED_JOURNAL_BY_CHAPTER.filter((item) => item.chapter <= 7)
    : FALLBACK_JOURNAL_BY_CHAPTER;

export function getJournalForChapter(chapterId: number): JournalEntry[] {
  const baseEntries = JOURNAL_BY_CHAPTER.filter(
    (item) => item.chapter <= chapterId
  ).map((item) => {
    if (item.chapter === 7 && chapterId >= 8) {
      return {
        ...item.entry,
        body: [
          item.entry.body,
          CH7_JOURNAL_AFTER_MINSEOK_DM_ADDENDUM,
          CH7_JOURNAL_AFTER_KANG_REPORT_ADDENDUM,
          CH7_JOURNAL_AFTER_WANGHO_URGENT_ADDENDUM,
          CH7_JOURNAL_AFTER_HOSPITAL_ADDENDUM,
          CH7_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM,
          CH7_JOURNAL_AFTER_KANG_NIGHT_ADDENDUM,
        ].join('\n\n'),
      };
    }
    if (item.chapter === 6 && chapterId >= 7) {
      return {
        ...item.entry,
        body: [
          item.entry.body,
          CH6_JOURNAL_AFTER_WANGHO_ADDENDUM,
          CH6_JOURNAL_AFTER_SAFARI_ADDENDUM,
          CH6_JOURNAL_AFTER_KANG_HYUNJUN_ADDENDUM,
          CH6_JOURNAL_AFTER_KYU_ADDENDUM,
          CH6_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM,
        ].join('\n\n'),
      };
    }
    return item.entry;
  });

  if (chapterId >= 9) {
    const fullCh8Body = [
      `${CH8_JOURNAL_SCRIPT.prefilledText}${CH8_JOURNAL_SCRIPT.typedText}`.trim(),
      CH8_JOURNAL_AFTER_MINSEOK_ADDENDUM,
      CH8_JOURNAL_AFTER_TWINSKULLS_ADDENDUM,
      CH8_JOURNAL_AFTER_MOON_ADDENDUM,
      CH8_JOURNAL_AFTER_KANG_KEYS_MAIL_ADDENDUM,
      CH8_JOURNAL_AFTER_WANGHO_FINAL_ADDENDUM,
    ]
      .filter(Boolean)
      .join('\n\n');

    const j8Entry: JournalEntry = {
      id: CH8_JOURNAL_SCRIPT.id,
      title: CH8_JOURNAL_SCRIPT.title,
      date: CH8_JOURNAL_SCRIPT.date,
      body: fullCh8Body,
    };

    if (chapterId >= 10) {
      const fullCh9Body = [
        CH9_JOURNAL_ENTRY.body,
        CH9_JOURNAL_AFTER_HYUNJUN_GUARDS_ADDENDUM,
        CH9_JOURNAL_AFTER_MINSEOK_DM_ADDENDUM,
        CH9_JOURNAL_AFTER_LIBRARY_RIDE_ADDENDUM,
        CH9_JOURNAL_AFTER_MINSEOK_RETURN_ADDENDUM,
        CH9_JOURNAL_AFTER_WANGHO_DNA_ADDENDUM,
        CH9_NIGHT_JOURNAL_UPDATE_TEXT,
      ]
        .filter(Boolean)
        .join('\n\n');

      const j9Entry: JournalEntry = {
        ...CH9_JOURNAL_ENTRY,
        body: fullCh9Body,
      };

      if (chapterId >= 11) {
        const fullCh10Body = [
          CH10_JOURNAL_ENTRY.body,
          CH10_JOURNAL_AFTER_WOOJE_DM_ADDENDUM,
          CH10_JOURNAL_AFTER_SUHWAN_ARREST_ADDENDUM,
          CH10_JOURNAL_AFTER_MINSEOK_SUHWAN_ADDENDUM,
          CH10_JOURNAL_AFTER_MINSEOK_PDF_ADDENDUM,
          CH10_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM,
          CH10_JOURNAL_AFTER_MINSEOK_SPY_ADDENDUM,
        ]
          .filter(Boolean)
          .join('\n\n');

        const j10Entry: JournalEntry = {
          ...CH10_JOURNAL_ENTRY,
          body: fullCh10Body,
        };

        if (chapterId >= 12) {
          const fullCh11Body = [
            CH11_JOURNAL_ENTRY.body,
            CH11_JOURNAL_AFTER_SUHWAN_X_ADDENDUM,
            CH11_JOURNAL_AFTER_EUNHEE_ADDENDUM,
            CH11_JOURNAL_AFTER_KANG_ANALYSIS_ADDENDUM,
            CH11_JOURNAL_AFTER_WANGHO_AFTERNOON_ADDENDUM,
            CH11_JOURNAL_AFTER_MINSEOK_INVESTIGATE_ADDENDUM,
            CH11_JOURNAL_AFTER_KANG_FATHER_MAIL_ADDENDUM,
            CH11_JOURNAL_AFTER_SPY_JIHOON_ADDENDUM,
            CH11_JOURNAL_AFTER_SPY_KYU_ADDENDUM,
            CH11_JOURNAL_AFTER_MINSEOK_KYU_ALERT_ADDENDUM,
            CH11_JOURNAL_AFTER_KYU_RESCUE_ADDENDUM,
            CH11_JOURNAL_AFTER_NIGHT_MINSEOK_ADDENDUM,
            CH11_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM,
          ]
            .filter(Boolean)
            .join('\n\n');

          const j11Entry: JournalEntry = {
            ...CH11_JOURNAL_ENTRY,
            body: fullCh11Body,
          };

          if (chapterId >= 13) {
            const fullCh12Body = [
              CH12_JOURNAL_ENTRY.body,
              CH12_JOURNAL_AFTER_SPY_SUHWAN_ADDENDUM,
              CH12_JOURNAL_AFTER_SPY_JIHOON_ADDENDUM,
              CH12_JOURNAL_AFTER_NOV1_NEWS_ADDENDUM,
              CH12_JOURNAL_AFTER_MINSEOK_CALL_ADDENDUM,
              CH12_JOURNAL_AFTER_WOOJE_HOUSE_ADDENDUM,
              CH12_JOURNAL_AFTER_KANG_JAEWON_MAIL_ADDENDUM,
              CH12_JOURNAL_AFTER_SPY_HYUNJUN_ADDENDUM,
              CH12_JOURNAL_AFTER_SPY_SUHWAN_EVENING_ADDENDUM,
              CH12_JOURNAL_AFTER_SPY_KYU_ADDENDUM,
              CH12_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM,
              CH12_JOURNAL_AFTER_SPY_SUHWAN_LATE_ADDENDUM,
              CH12_JOURNAL_AFTER_WANGHO_FLAT_ADDENDUM,
            ]
              .filter(Boolean)
              .join('\n\n');

            const j12Entry: JournalEntry = {
              ...CH12_JOURNAL_ENTRY,
              body: fullCh12Body,
            };

            return [
              j12Entry,
              j11Entry,
              j10Entry,
              j9Entry,
              j8Entry,
              ...baseEntries,
            ];
          }

          return [CH12_JOURNAL_ENTRY, j11Entry, j10Entry, j9Entry, j8Entry, ...baseEntries];
        }

        return [j10Entry, j9Entry, j8Entry, ...baseEntries];
      }

      return [j9Entry, j8Entry, ...baseEntries];
    }

    return [j8Entry, ...baseEntries];
  }

  return baseEntries;
}

export const INITIAL_JOURNAL: JournalEntry[] = getJournalForChapter(1);

export const CH5_JOURNAL_SCRIPT: JournalScriptedIntro =
  loadJournalScriptedIntro('j29') ?? {
    id: 'j29',
    title: 'Day 05 — Weighing the Offer',
    date: 'Sunday, Oct 25',
    prefilledText:
      'The Chief Lieutenant is gone and every local channel at the station has gone dark. Whoever messaged me from that blocked number already knows Inspector Kang Minhyeok by name. ',
    typedText:
      "I'm thinking about accepting this unknown number's proposal—only if we meet somewhere public and safe. If they truly answer to the inspector, they might be my only real ally left in Gyeong-gwan.",
  };

export const CH1_MINHYUNG_ALLSTAR_STORY: IgStoryItem = {
  id: 'ig-story-minhyung-ch1',
  accountId: 'minhyung',
  imageUrl: resolveAssetUrl('/assets/media/image_7f0ea882.png')!,
  caption:
    'It still hasn’t fully sunk in... I would do anything to hear that sound one more time. Justice for Allstar.',
  location: 'Seongnam Live Stage',
  time: '3h',
};

export const CH2_DOHYEON_DRINKS_STORY: IgStoryItem = {
  id: 'ig-story-dohyeon-ch2',
  accountId: 'dohyeon',
  imageUrl: resolveAssetUrl('/assets/media/image_a147cbcb.png')!,
  caption: '',
  time: '1h',
};

export const CH2_SIWOO_SOJU_STORY: IgStoryItem = {
  id: 'ig-story-siwoo-ch2',
  accountId: 'siwoo',
  imageUrl: resolveAssetUrl('/assets/media/image_886f37b9.png')!,
  caption: '',
  time: '2h',
};

export const CH2_MINHYUNG_CAMERA_STORY: IgStoryItem = {
  id: 'ig-story-minhyung-ch2',
  accountId: 'minhyung',
  imageUrl: resolveAssetUrl('/assets/media/image_fd2ddf4e.png')!,
  caption: '',
  time: '3h',
};

export const CH3_MINSEOK_4EVER_STORY: IgStoryItem = {
  id: 'ig-story-minseok-ch3',
  accountId: 'minseok',
  imageUrl: resolveAssetUrl('/assets/media/image_5b57a1d4.png')!,
  caption: '',
  time: '1h',
};

export const CH4_JAEHYUK_GRASS_STORY: IgStoryItem = {
  id: 'ig-story-jaehyuk-ch4',
  accountId: 'jaehyuk',
  imageUrl: resolveAssetUrl('/assets/media/image_a6652096.png')!,
  caption: '',
  time: '2h',
};

export const CH4_SIWOO_LIBRARY_STORY: IgStoryItem = {
  id: 'ig-story-siwoo-ch4',
  accountId: 'siwoo',
  imageUrl: resolveAssetUrl('/assets/media/image_a2444541.png')!,
  caption: '',
  time: '3h',
};

export const CH4_DOHYEON_CAT_STORY: IgStoryItem = {
  id: 'ig-story-dohyeon-ch4',
  accountId: 'dohyeon',
  imageUrl: resolveAssetUrl('/assets/media/image_a256f4e9.png')!,
  caption: '',
  time: '1h',
};

export const CH5_JIHOON_DINNER_STORY: IgStoryItem = {
  id: 'ig-story-jihoon-ch5',
  accountId: 'jihoon',
  imageUrl: resolveAssetUrl('/assets/media/image_9fab2999.png')!,
  caption: 'stop to get food.',
  taggedHandle: '@suhwan.p',
  taggedAccountId: 'suhwan',
  location: 'Seongnam Drive-Thru',
  time: '6m',
};

export const CH6_SIWOO_GAS_STORY: IgStoryItem = {
  id: 'ig-story-siwoo-mon2am',
  accountId: 'siwoo',
  imageUrl: resolveAssetUrl('/assets/media/image_f68fb420.png')!,
  caption: '04:00 AM.',
  taggedHandle: '@dohyeon.vip',
  taggedAccountId: 'dohyeon',
  location: 'Outskirts Self-Service Station',
  time: 'Mon · 04:00 AM',
};

export const CH7_WOOJE_JACKET_STORY: IgStoryItem = {
  id: 'ig-story-wooje-ch7',
  accountId: 'wooje',
  imageUrl: resolveAssetUrl('/assets/media/image_5e8dfc9c.png')!,
  caption: 'Dohyeon hyung gifted me!!!',
  time: '4h',
};

export const CH7_TWINSKULLS_CAMPFIRE_STORY: IgStoryItem = {
  id: 'ig-story-twinskulls-ch7',
  accountId: 'twinskulls',
  imageUrl: resolveAssetUrl('/assets/media/image_06277ca7.png')!,
  caption:
    'Today’s live stream is going 2be FIRE!!!!!!! If the Bunny shows up, were gonna catch him on live!!',
  location: 'Gyeong-gwan Woods',
  time: '19:00',
};

export const CH15_SUHWAN_CATS_STORY: IgStoryItem = {
  id: 'ig-story-suhwan-ch15',
  accountId: 'suhwan',
  imageUrl: resolveAssetUrl(
    '/assets/media/suhwanstorieswanghohyungcats_d3daa752.jpg'
  )!,
  caption: "wangho hyung's cats",
  taggedHandle: '@wangho.han',
  taggedAccountId: 'wangho',
  time: '1h',
};

export const CH15_WOOJE_BIKE_STORY: IgStoryItem = {
  id: 'ig-story-wooje-ch15',
  accountId: 'wooje',
  imageUrl: resolveAssetUrl(
    '/assets/media/woojestoriestaggingsuhwan_28b11d77.jpg'
  )!,
  caption: '',
  taggedHandle: '@suhwan.p',
  taggedAccountId: 'suhwan',
  location: '',
  time: '2h',
};

export const CH15_MINSEOK_PIZZA_STORY: IgStoryItem = {
  id: 'ig-story-minseok-ch15',
  accountId: 'minseok',
  imageUrl: resolveAssetUrl(
    '/assets/media/minseokstoryttaggingkyu_e67e2a9d.jpg'
  )!,
  caption: 'a post is not an invite!',
  taggedHandle: '@kyuhyukim',
  taggedAccountId: 'kyu',
  time: '3h',
};

export const CH15_MINGYU_PLUSH_STORY: IgStoryItem = {
  id: 'ig-story-mingyu-ch15',
  accountId: 'mingyu',
  imageUrl: resolveAssetUrl(
    '/assets/media/mingyustorytagginjihoon_ce2584c7.jpg'
  )!,
  caption: 'found his twin',
  taggedHandle: '@jihoonjjjj',
  taggedAccountId: 'jihoon',
  time: '4h',
};

export const CH15_SIWOO_FOOD_STORY: IgStoryItem = {
  id: 'ig-story-siwoo-ch15',
  accountId: 'siwoo',
  imageUrl: resolveAssetUrl('/assets/media/siwooinstastories_b6c129ec.jpg')!,
  caption: '',
  time: '5h',
};

export const CH15_DEC12_HYUNJUN_GRAD_STORY: IgStoryItem = {
  id: 'ig-story-hyunjun-ch15-dec12',
  accountId: 'hyunjun',
  imageUrl: resolveAssetUrl(
    '/assets/media/hyunjunstorieschap15dec12_88eb59f0.jpg'
  )!,
  caption: 'graduation day 🎓',
  location: 'Gyeong-gwan University',
  time: '14m',
};

export const CH15_DEC12_WANGHO_MEMORIAL_STORY: IgStoryItem = {
  id: 'ig-story-wangho-ch15-dec12',
  accountId: 'wangho',
  imageUrl: resolveAssetUrl(
    '/assets/media/wanghostoriesdec12youwillalwaysbeloved_a714551a.jpg'
  )!,
  caption: 'you will always be loved. 🤍',
  time: '25m',
};

export const CH5_INSPECTOR_CALL_SCRIPT: {
  id: string;
  name: string;
  subtitle: string;
  number: string;
  durationSeconds: number;
  lines: CallScriptLine[];
} = {
  id: 'ch5-morning-call',
  name: 'Inspector Kang Minhyeok',
  subtitle: 'New Police Chief · GGPD',
  number: '+82 10-4402-0199',
  durationSeconds: 74,
  lines: [
    {
      id: 'call-1',
      speaker: 'Inspector Kang',
      atSeconds: 1,
      kind: 'dialogue',
      text: "Sanghyeok, good—you picked up. Park Dohyeon is here at the station completely losing it, yelling that he has the right to investigate these murders too.",
    },
    {
      id: 'call-2',
      speaker: 'Inspector Kang',
      atSeconds: 7,
      kind: 'dialogue',
      text: "Stay on the line. I'm leaving this call open while I deal with him so you can hear what he's saying.",
    },
    {
      id: 'call-3',
      speaker: 'Park Dohyeon ',
      atSeconds: 13,
      kind: 'dialogue',
      text: "You can't shut me out of this investigation! I have every right to dig into what's happening in this town just like your precinct does!",
    },
    {
      id: 'call-4',
      speaker: 'Lee Sanghyeok (Internal)',
      atSeconds: 20,
      kind: 'thought',
      text: "Wait... He's has been using his father's police badge and credentials to probe local patrol routes, acting completely on his own.",
    },
    {
      id: 'call-5',
      speaker: 'Park Dohyeon ',
      atSeconds: 27,
      kind: 'dialogue',
      text: "While you're sitting behind a desk, someone else died last night. I don't know who the victim is yet, but another person is dead!",
    },
    {
      id: 'call-6',
      speaker: 'Inspector Kang',
      atSeconds: 34,
      kind: 'dialogue',
      text: "Hold on—how do you even know someone died last night if we haven't received a single report yet?!",
    },
    {
      id: 'call-7',
      speaker: 'Park Dohyeon',
      atSeconds: 40,
      kind: 'dialogue',
      text: "Because I've been investigating on my own! Stop wasting time and check the city before it's too late!",
    },
    {
      id: 'call-8',
      speaker: 'Inspector Kang',
      atSeconds: 47,
      kind: 'dialogue',
      text: "Enough. Take him out of my office and keep him out of restricted files—now.",
    },
    {
      id: 'call-9',
      speaker: 'Inspector Kang',
      atSeconds: 53,
      kind: 'dialogue',
      text: "Sanghyeok, you still there? On top of that—",
    },
    {
      id: 'call-10',
      speaker: 'Unknown Woman',
      atSeconds: 57,
      kind: 'dialogue',
      text: "Excuse me—Inspector! I need to file a restraining order against Han Wangho right now!",
    },
    {
      id: 'call-11',
      speaker: 'Inspector Kang',
      atSeconds: 62,
      kind: 'dialogue',
      text: "Ma'am, you can't just walk into my office—restraining orders aren't handled through me. Please speak with the clerk at the front desk.",
    },
    {
      id: 'call-12',
      speaker: 'Unknown Woman',
      atSeconds: 67,
      kind: 'dialogue',
      text: "No! I insist on speaking to someone in charge who will actually do something about him today—",
    },
    {
      id: 'call-13',
      speaker: 'Signal Lost',
      atSeconds: 71,
      kind: 'system',
      text: 'The line clicks sharply and cuts out mid-sentence.',
    },
  ],
};

export const CH6_JOURNAL_AFTER_WANGHO_ADDENDUM =
  loadJournalAddendumById('ch6_wangho') ??
  "Update (10:52): Checked Wangho's social feeds—nothing violent, only an obsession over proving someone in his neighborhood is his brother. Soon after, Wangho messaged saying a neighbor called the police to file a report on him; he insists Geumjae is his missing brother and suspects Geumjae's adoptive mother may be tied to the original killer.";

export const CH6_JOURNAL_AFTER_SAFARI_ADDENDUM =
  loadJournalAddendumById('ch6_safari') ??
  "Update (10:56): Searched online for the 2008 missing children records in South Korea. Archived bulletins describe a woman seen carrying a bundled toddler near the rail overpass two days after the attack. Wangho's suspicion about that resident can't be dismissed anymore.";

export const CH6_BABY_CASE_WANGHO_ADDENDUM =
  "- Geumjae Connection (Ch. 6 · 10:52): Han Wangho confirmed Geumjae's mother is the neighbor trying to file a restraining order against him at the precinct. Age aligns (Geumjae is 20), and Wangho suspects Geumjae's adoptive mother may have ties to the 2008 perpetrator.";

export const CH6_BABY_CASE_SAFARI_ADDENDUM =
  '- Safari Archive & Reports (Ch. 6 · 10:56): Cold Case #GG-0814 + GGPD Field Report log a witness seeing a woman carry a crying toddler in a wool blanket near the rail overpass 420m from the scent trail toward the late provincial bus platform.';

export const CH6_INSPECTOR_BROTHER_MAIL_SCRIPT: MailScriptedCompose =
  loadComposeMailById('ch6-mail-kang-brother') ?? {
    id: 'ch6-mail-kang-brother',
    to: 'kang.minhyeok@ggpd.gov.kr',
    subject: "Confidential: Secret Records on Wangho's Lost Brother",
    time: '14:30',
    body: '',
  };

export const CH6_MINSEOK_IG_DM_INTRO_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-intro-1',
    sender: 'me',
    time: '14:37',
    text: "Hi Minseok, sorry to message you out of nowhere. I'm Lee Sanghyeok. I was living in Dorm with Minhyung.",
  },
  {
    id: 'ms-intro-2',
    sender: 'me',
    time: '14:37',
    text: "I'm really sorry for your loss. We've been sorting through a few things left behind in his room, and there are some personal belongings of his I think he'd want someone close to him to have. Can we meet?",
  },
];

export const CH6_HYUNJUN_MINSEOK_ADDRESS_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch6-hj-addr-1',
    sender: 'me',
    time: '17:10',
    text: 'Hey Hyunjoon, ddo you happen to know where Minseok lives?',
  },
  {
    id: 'ch6-hj-addr-2',
    sender: 'them',
    time: '17:11',
    delayMs: 3200,
    text: 'he lives at that Seongnam side-street house just off Seongnam-ro, a few blocks past the corner bakery.',
  },
  {
    id: 'ch6-hj-addr-3',
    sender: 'them',
    time: '17:11',
    delayMs: 3000,
    text: 'He shares the house with Jung Jihoon and Kim Hyukkyu, the nurse. Why, did he message you back?',
  },
  {
    id: 'ch6-hj-addr-4',
    sender: 'me',
    time: '17:12',
    text: "Not yet, no. I still have some of Minhyung's things he left behind in our room, so I'm going to head over and drop them off for him.",
  },
  {
    id: 'ch6-hj-addr-5',
    sender: 'them',
    time: '17:13',
    delayMs: 2800,
    text: 'Be careful walking over there, just let me know once you head back.',
  },
];

export const CH6_JOURNAL_AFTER_KANG_HYUNJUN_ADDENDUM =
  loadJournalAddendumById('ch6_kang_hyunjun') ??
  "Update (17:13): Checked Geumjae's socials—nothing useful, not even a photo of him. Sent an encrypted email to Inspector Kang asking if there were any sealed files on Wangho's brother, then liked two of Minseok's Instagram posts and sent him a polite DM explaining I was Minhyung's dormmate and had some things he left behind. Kang replied that neither he nor his colleagues have anything beyond published records, noted the woman at the station wanted a restraining order because Wangho kept following her family asking for a DNA test, and stressed our priority is identifying the Bunny Killer. Two hours passed with still no reply from Minseok, so I asked Hyunjoon where he lives—Seongnam Side-Street House off Seongnam-ro, shared with Jung Jihoon and Kim Hyukkyu. Heading over now to take Minhyung's things to him.";

export const CH6_NOTE_AFTER_KANG_HYUNJUN_ADDENDUM =
  "- Ch. 6 Afternoon (17:13): Geumjae's X & Instagram have zero photos of him. Inspector Kang confirmed no sealed records exist on Wangho's brother beyond public files—except Jang Miyeon's unpublicized testimony that the original killer was infertile, carried deep anger and insecurity about it, and may have stolen the Han baby to raise as her own before she died. Kang noted Wangho has been following Geumjae's family demanding a DNA test and reiterated our top priority is identifying the Bunny Killer. Messaged Minseok politely on IG about Minhyung's belongings (no reply after 2 hours). Hyunjoon confirmed Minseok lives at Seongnam Side-Street House off Seongnam-ro with Jung Jihoon and Kim Hyukkyu; going over now to drop off Minhyung's things.";

export type { BlackScreenSubtitleBeat };

export const CH6_KYU_DOORSTEP_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch6-kyu-doorstep') ?? {
    id: 'narration-ch6-kyu-doorstep',
    chapter: 6,
    title: 'Doorstep Confrontation with Kyu',
    location: 'Seongnam Side-Street House',
    dateTime: 'Mon, Oct 26 · 17:40',
    summary:
      "Sanghyeok brings Minhyung's box to Minseok's address and meets Kim Hyukkyu at the door, learning Minseok vanished after a fight.",
    beats: [],
  };

export const CH6_KYU_DOORSTEP_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH6_KYU_DOORSTEP_NARRATION_MEMO.beats;

export const CH6_JOURNAL_AFTER_KYU_ADDENDUM =
  loadJournalAddendumById('ch6_kyu') ??
  'Update (17:45): Reached the Seongnam side-street house Hyunjoon gave me, only for Kim Hyukkyu (Kyu) to answer the door. He refused to take anything from a stranger at first until I explained I was Minhyung’s dormmate, posed no danger, and offered to meet elsewhere at another time. Kyu then admitted Minseok has been missing since yesterday, he suspects Minseok fled with Kwanghee after an intense fight between them, and says he has no idea where Minseok is or whether he’ll ever come back.';

export const CH6_WANGHO_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch6-wh-night-1',
    sender: 'me',
    time: '22:00',
    text: "Wangho, I wanted to update you honestly tonight. I couldn't find any more information about your missing brother, not online and not through my contacts at the precinct.",
  },
  {
    id: 'ch6-wh-night-2',
    sender: 'me',
    time: '22:00',
    text: "Even so, I promise I'll do everything I can to help convince Geumjae to take a DNA test, even if it's just to put everyone's mind at ease.",
  },
  {
    id: 'ch6-wh-night-3',
    sender: 'them',
    time: '22:01',
    delayMs: 3400,
    text: '...Thank you, Sanghyeok. Honestly, just hearing that from you takes some of the weight off.',
  },
  {
    id: 'ch6-wh-night-4',
    sender: 'them',
    time: '22:02',
    delayMs: 3800,
    text: "To be completely honest, I've felt completely lost these past few days. I don't even know how I'm supposed to act anymore. And it still surprises me how quickly you trusted me.",
  },
  {
    id: 'ch6-wh-night-5',
    sender: 'them',
    time: '22:03',
    delayMs: 3600,
    text: "It's been a really long time since I could talk this openly with someone around my own age without feeling judged or pressured.",
  },
  {
    id: 'ch6-wh-night-6',
    sender: 'me',
    time: '22:04',
    text: "You don't have to carry all of this by yourself.",
  },
  {
    id: 'ch6-wh-night-7',
    sender: 'them',
    time: '22:05',
    delayMs: 3500,
    text: '...Saying things like that so easily. You make it way too easy to rely on you.',
  },
  {
    id: 'ch6-wh-night-8',
    sender: 'them',
    time: '22:05',
    delayMs: 3200,
    text: "Honestly, whenever my phone lights up lately, I catch myself hoping it's you. I feel a lot calmer just knowing you're close by.",
  },
  {
    id: 'ch6-wh-night-9',
    sender: 'me',
    time: '22:06',
    text: "I'll make sure to keep checking in.",
  },
  {
    id: 'ch6-wh-night-10',
    sender: 'them',
    time: '22:07',
    delayMs: 3000,
    text: "Let me walk you back properly next time we meet.",
  },
  {
    id: 'ch6-wh-night-11',
    sender: 'me',
    time: '22:08',
    text: "Deal. I'm going to try to get some sleep now. There's still a lot left to investigate tomorrow. Good night, Wangho.",
  },
  {
    id: 'ch6-wh-night-12',
    sender: 'them',
    time: '22:08',
    delayMs: 2600,
    text: 'Good night, hyung. Sleep well.',
  },
];

export const CH6_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM =
  loadJournalAddendumById('ch6_wangho_night') ??
  "Update (22:08): Messaged Wangho back at 22:00 to tell him neither online records nor my police contacts turned up anything more about his brother, though I promised to do everything I can to persuade Geumjae into taking a DNA test just to give everyone peace of mind. Wangho opened up more than ever—admitting he feels lost, surprised I trusted him so fast, and grateful to finally speak freely with someone his own age without pressure or judgment. Turning in for the night now; there is still far too much left to uncover tomorrow.";

export const CH7_MINSEOK_STATEMENT_RECORDING: VoiceRecordingItem =
  loadRecordingScript('chapter7_minseok_statement') ?? {
    id: 'chapter7_minseok_statement',
    title: 'Ryu Minseok — Precinct Statement',
    date: 'Oct 27 · 09:42',
    durationSeconds: 243,
    lines: [],
  };

const EMAIL_RECORDINGS_MAP: Record<string, VoiceRecordingItem> = {
  chapter7_minseok_statement: CH7_MINSEOK_STATEMENT_RECORDING,
  chapter3_living_room: LIVING_ROOM_RECORDING_SCRIPT,
  chapter5_bistro: CH5_BISTRO_RECORDING_SCRIPT,
};

const resolveEmailRecording = (recordingId: string) =>
  EMAIL_RECORDINGS_MAP[recordingId];

export const CH4_NEW_OFFICER_MAIL: MailItem =
  loadEmailById('ch4-new-officer-mail', resolveEmailRecording) ?? {
    id: 'ch4-new-officer-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Case Handover: Gyeong-gwan Task Force Reassignment',
    preview: '',
    body: '',
    time: '14:16',
    unread: true,
  };

export const CH5_INSPECTOR_WANGHO_MAIL: MailItem =
  loadEmailById('ch5-wangho-mail', resolveEmailRecording) ?? {
    id: 'ch5-wangho-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Protected Contact: Han Wangho',
    preview: '',
    body: '',
    time: '16:40',
    unread: true,
  };

export const CH6_INSPECTOR_KANG_REPLY_MAIL: MailItem =
  loadEmailById('ch6-kang-reply-mail', resolveEmailRecording) ?? {
    id: 'ch6-kang-reply-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: "Re: Confidential: Secret Records on Wangho's Lost Brother",
    preview: '',
    body: '',
    time: '15:10',
    unread: true,
  };

export const CH7_KANG_CLASS_CHECK_MAIL: MailItem =
  loadEmailById('ch7-kang-class-check-mail', resolveEmailRecording) ?? {
    id: 'ch7-kang-class-check-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Urgent — Are you in class right now?',
    preview: 'Are you in class right now?',
    body: '',
    time: '10:00',
    unread: true,
    quickReplyLabel: 'Reply',
  };

export const CH7_KANG_MINSEOK_AUDIO_MAIL: MailItem =
  loadEmailById('ch7-kang-minseok-audio-mail', resolveEmailRecording) ?? {
    id: 'ch7-kang-minseok-audio-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: "Voice File: Ryu Minseok's Official Statement",
    preview: '',
    body: '',
    time: '10:02',
    unread: true,
    audioAttachment: CH7_MINSEOK_STATEMENT_RECORDING,
  };

export const CH7_KANG_NIGHT_SUMMONS_MAIL: MailItem =
  loadEmailById('ch7-kang-night-summons-mail', resolveEmailRecording) ?? {
    id: 'ch7-kang-night-summons-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'CONFIDENTIAL — Precinct Meet Tonight (Escort Inbound)',
    preview:
      "Meet me at the precinct tonight. An unmarked unit will escort you in—we pulled the McDonald's and nearby CCTV and caught suspect movement.",
    body: '',
    time: '19:56',
    unread: true,
  };

export const CH7_SANGHYEOK_CLASS_REPLY_SCRIPT: MailScriptedCompose =
  loadComposeMailById('ch7-mail-sanghyeok-class-reply') ?? {
    id: 'ch7-mail-sanghyeok-class-reply',
    to: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Re: Urgent — Are you in class right now?',
    time: '10:01',
    body: '',
  };

export const CH7_JOURNAL_ENTRY: JournalEntry =
  loadJournalEntryById('j31') ?? {
    id: 'j31',
    title: "Day 07 — The Survivor's Voice",
    body: "At 10:00 AM during class, Inspector Kang emailed asking if I was in class, then sent over Ryu Minseok's recorded precinct testimony. Minseok returned alive on foot early this morning after wandering lost in the woods since Sunday night. According to his statement, a violent fight erupted Sunday evening when Kyu came home and found Kwanghee with Jaehyuk—both Kyu and Jaehyuk fought with Kwanghee, Kyu kicked him out, Jihoon followed Jaehyuk outside, and Kyu never slept at home. Around 10 p.m., the masked Bunny Killer abducted Minseok from the house and dragged him to an abandoned building on the outskirts of town. Kwanghee showed up looking for him (likely lured by the Bunny Killer), only for the Bunny Killer—speaking with a raspy, possibly voice-changed voice—to taunt him about the burn scars caused by Kwanghee's family, saying Kwanghee would soon meet his father in hell and that Minseok would watch it all. Minseok freed one wrist, knocked the revolver loose, and threw it to Kwanghee, but Kwanghee yelled for him to run instead of shooting right away. As Minseok fled, three shots echoed behind him and only the Bunny Killer's silhouette remained standing. At the end of the tape, an investigative agent questioned Minseok suspiciously—pressing him on whether Kwanghee is truly dead, demanding the house's address (which Minseok only knew lies at the very edge of town past the road to the next city), and asking for physical details; Minseok said the bulky costume hid too much to be sure, though the killer is definitely taller than him and he thinks it's a guy—before the recording cut off abruptly.",
    date: 'Tuesday, Oct 27',
  };

export const CH7_MINSEOK_IG_DM_OPENING: DirectMessageItem[] = [
  {
    id: 'ms-ch7-open-1',
    sender: 'them',
    time: '16:00',
    text: "Hi Sanghyeok... I'm so sorry it took me until today to reply to you.",
  },
  {
    id: 'ms-ch7-open-2',
    sender: 'them',
    time: '16:00',
    text: "A lot of awful things happened.",
  },
  {
    id: 'ms-ch7-open-3',
    sender: 'them',
    time: '16:01',
    text: "I do still want to receive Minhyung's things, thank you for keeping them safe... I'm just hesitating right now because I'm scared to even stay inside my own house, especially now that the police started treating me and the other guys like suspects.",
  },
];

export const CH7_MINSEOK_IG_DM_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-ch7-1',
    sender: 'me',
    time: '16:02',
    text: "Hey Minseok, don't apologize at all. Take all the time you need. I wasn't super close to Minhyung since I only lived in the dorm with him for about a month, and even if he could be a little full of himself sometimes, he was genuinely a good, kind person. I know his things belong with people who actually cared about him.",
  },
  {
    id: 'ms-ch7-2',
    sender: 'them',
    time: '16:03',
    delayMs: 7200,
    text: "He really could be a showoff sometimes, yeah... thank you for saying that.",
  },
  {
    id: 'ms-ch7-3',
    sender: 'them',
    time: '16:03',
    delayMs: 7600,
    text: "I had to go down to the police station earlier today, and instead of just helping me, the officers actually started suspecting me.",
  },
  {
    id: 'ms-ch7-4',
    sender: 'me',
    time: '16:04',
    text: 'Wait... what do you mean? Why did you have to go to the precinct?',
  },
  {
    id: 'ms-ch7-5',
    sender: 'them',
    time: '16:05',
    delayMs: 7000,
    text: "I shouldn't even be talking about it, honestly... I hesitated all afternoon, but it's probably going to hit the news in a few hours anyway.",
  },
  {
    id: 'ms-ch7-6',
    sender: 'them',
    time: '16:05',
    delayMs: 8200,
    text: "I was kidnapped by the Bunny Killer, He took me out to some ruined house, and he murdered my friend right in front of me.",
  },
  {
    id: 'ms-ch7-7',
    sender: 'them',
    time: '16:06',
    delayMs: 9200,
    text: "I escaped and spent the whole night lost in the woods. I walked more than 20 km on foot thinking I was going to die out there in those trees before I finally stumbled onto the road and kept walking all the way back toward town.",
  },
  {
    id: 'ms-ch7-8',
    sender: 'them',
    time: '16:06',
    delayMs: 7600,
    text: "I was terrified of getting anywhere near the house or the city while the Bunny Killer might still be waiting there.",
  },
  {
    id: 'ms-ch7-9',
    sender: 'me',
    time: '16:07',
    text: "I'm so sorry you had to go through something that horrific. You survived an impossible night and made it back.",
  },
  {
    id: 'ms-ch7-10',
    sender: 'them',
    time: '16:08',
    delayMs: 7000,
    text: "Thank you... seriously, just hearing someone believe me without interrogating me helps more than you know.",
  },
  {
    id: 'ms-ch7-11',
    sender: 'them',
    time: '16:08',
    delayMs: 8600,
    text: "I just don't feel safe at home anymore. The Bunny Killer came right into our house... I mean, I know I'm the one who opened the door, I trusted way too easily. I'm really, really scared to stay in this city, and the worst part is we aren't even allowed to leave.",
  },
  {
    id: 'ms-ch7-12',
    sender: 'me',
    time: '16:09',
    text: "I'm here to help however I can. You can stay at the dorm if you don't want to be alone in that house tonight... though honestly, I don't think anywhere in town is truly safe right now. I don't want to lie to you and promise you'll be completely safe here, but wherever you feel even a little better, that's okay with me.",
  },
  {
    id: 'ms-ch7-13',
    sender: 'them',
    time: '16:10',
    delayMs: 6800,
    text: "Thanks, I'm going to think about it, see you later....",
  },
];

export const CH7_JOURNAL_AFTER_MINSEOK_DM_ADDENDUM =
  loadJournalAddendumById('ch7_minseok_dm') ??
  "Update (16:10): Checked Kyu's furious posts alongside Jihoon's unsettling remarks on X, plus Jihoon's Sunday night food-stop story with Suhwan and Siwoo's 4:00 AM Monday gas station story tagging Dohyeon on Instagram, then Minseok finally replied to my Instagram DM at 16:00. Shaken and afraid to return home with police suspecting him and the others, he confirmed he still wants Minhyung's belongings. Playing along as though I hadn't heard Kang's recording, I listened as Minseok opened up about the abduction, Kwanghee's disappearance, walking over 20 km injured through the woods, and fearing the Bunny Killer inside his own home. Offered to let him stay with me if it helps, without lying that anywhere in Gyeong-gwan is safe.";

export const CH7_KANG_REPORT_MAIL_SCRIPT: MailScriptedCompose =
  loadComposeMailById('ch7-mail-kang-report') ?? {
    id: 'ch7-mail-kang-report',
    to: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Follow-up: Minseok Statement, Social Media & Verification Requests',
    time: '16:12',
    body: '',
  };

export const CH7_JOURNAL_AFTER_KANG_REPORT_ADDENDUM =
  loadJournalAddendumById('ch7_kang_report') ??
  "Update (16:12): After talking with Minseok and returning to my thoughts, I emailed Inspector Kang to report what I found—Jihoon allegedly being at McDonald's with Suhwan on Sunday night, and Son Siwoo being out with Park Dohyeon at 4:00 AM Monday. I asked Kang to check whether Kyu was at the hospital even though Minseok said he had just returned from his shift, and to pull the McDonald's security camera footage to verify when Jihoon arrived and left.";

export const CH7_WANGHO_URGENT_OPENING: WhatsAppMessage[] = [
  {
    id: 'ch7-wh-urgent-1',
    sender: 'them',
    time: '16:14',
    text: "Sanghyeok, sorry for messaging out of nowhere—it's urgent.",
  },
  {
    id: 'ch7-wh-urgent-2',
    sender: 'them',
    time: '16:14',
    text: 'Geumjae just showed up here at my house. He said he agreed to take the DNA test, but it has to be kept completely hidden from his mother.',
  },
];

export const CH7_WANGHO_URGENT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch7-wh-urgent-step-1',
    sender: 'me',
    time: '16:15',
    text: 'Wait, seriously? Do you need any help with that...?',
  },
  {
    id: 'ch7-wh-urgent-step-2',
    sender: 'them',
    time: '16:15',
    delayMs: 3000,
    text: "I honestly don't even know...",
  },
  {
    id: 'ch7-wh-urgent-step-3',
    sender: 'them',
    time: '16:16',
    delayMs: 3600,
    text: "I'm terrified that woman is going to find out and come here to make a huge scene.",
  },
  {
    id: 'ch7-wh-urgent-step-4',
    sender: 'me',
    time: '16:16',
    text: "I'll come down to the hospital and wait there with you. Which clinic are you taking him to?",
  },
  {
    id: 'ch7-wh-urgent-step-5',
    sender: 'them',
    time: '16:17',
    delayMs: 3200,
    text: 'Thank you so much, Sanghyeok... seriously, just hearing that takes a huge weight off.',
  },
  {
    id: 'ch7-wh-urgent-step-6',
    sender: 'them',
    time: '16:17',
    delayMs: 3600,
    text: "I just don't know how long the lab paperwork and test are going to take, and I really don't want to waste your afternoon making you wait around.",
  },
  {
    id: 'ch7-wh-urgent-step-7',
    sender: 'me',
    time: '16:18',
    text: "You're not wasting my time at all—I want to help you however I can. At this point, getting to the bottom of this has become a personal priority for me too.",
  },
  {
    id: 'ch7-wh-urgent-step-8',
    sender: 'me',
    time: '16:18',
    text: "And if Geumjae's mother does show up, I can try talking to her quietly and defusing things before she causes any scene. Send me the wing—I'm already on my way.",
  },
  {
    id: 'ch7-wh-urgent-step-9',
    sender: 'them',
    time: '16:19',
    delayMs: 3000,
    text: "We're heading to the outpatient diagnostic wing at Gyeong-gwan General Hospital. Thank you again, Sanghyeok... see you soon.",
  },
];

export const CH7_JOURNAL_AFTER_WANGHO_URGENT_ADDENDUM =
  loadJournalAddendumById('ch7_wangho_urgent') ??
  "Update (16:19): Right after I emailed Inspector Kang, Wangho sent an urgent message—Geumjae unexpectedly showed up at his house and agreed to take the DNA test, on the condition that it stays completely secret from his mother. Wangho was anxious about her finding out and causing a scene, so I told him I'd meet him at the hospital and wait with him. Even though he thanked me and worried about wasting my time, I made sure he knew I want to help however I can—finding the truth behind 2008 has become personal to me too, and if the woman shows up, I can try talking her down quietly without making a scene.";

export const CH7_HOSPITAL_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch7-hospital-observation') ?? {
    id: 'narration-ch7-hospital-observation',
    chapter: 7,
    title: 'Hospital Hallway',
    location: 'Gyeong-gwan General Hospital',
    dateTime: 'Tue, Oct 27 · 19:00',
    summary:
      "Waiting outside Geumjae's blood draw room with Wangho, Sanghyeok spots known suspects.",
    beats: [],
  };

export const CH7_HOSPITAL_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH7_HOSPITAL_NARRATION_MEMO.beats;

export const CH7_HOSPITAL_POCKET_NOTE: NoteItem = {
  id: 'note-ch7-hospital-pocket',
  title: 'Pocket Note — General Hospital (19:05)',
  updatedAt: 'Oct 27 · 19:10',
  body: `**Day 7 Evening — Live Observations (Typed from Coat Pocket)**

- Location: Gyeong-gwan General Hospital (Outpatient Diagnostic / ER Transition)

- Time: 19:00

- Wooje (@wooje_z): Spotted near outpatient coffee machine, hood up, hunched behind brochure pillar acting like a lookout or tailing Wangho. Wearing an extremely expensive limited-edition designer sports jacket with specific sleeve embroidery. Left through the automatic glass doors right before draw finished.

- Son Siwoo (@sihaos): In ER pharmacy side queue—agitated, glancing over shoulder, tapping foot. Tried to fill a controlled medication using a crumpled prescription missing a required signature and messy cash (wrinkled bills + loose coins, strange for someone in his rich circle). Clerk refused; Siwoo argued aggressively, grabbed slip back before security arrived, bumped straight past me without looking back.`,
};

export const CH7_JOURNAL_AFTER_HOSPITAL_ADDENDUM =
  loadJournalAddendumById('ch7_hospital') ??
  "Update (19:10): Met Wangho outside the blood draw room at Gyeong-gwan General Hospital at 19:00 while Geumjae went inside for the DNA test. Keeping watch near the glass doors, I caught Wooje lurking behind an outpatient brochure pillar with his hood up in a limited-edition embroidered designer jacket—either tailing Wangho or acting as a lookout. Moving casually toward the water dispenser to avoid tipping him off, I also spotted Son Siwoo at the ER pharmacy desperately trying to push through an unsigned controlled-medication prescription with crumpled bills and loose change before bolting past me prior to security arriving. Stayed calm to reassure Wangho while logging both sightings into a pocket note as Wooje slipped out the automatic doors.";

export const CH7_WANGHO_NIGHT_OPENING: WhatsAppMessage[] = [
  {
    id: 'ch7-wh-night-1',
    sender: 'them',
    time: '19:45',
    text: 'Made it back safely, hyung. Just wanted to thank you again for coming down to the hospital and waiting there with me.',
  },
  {
    id: 'ch7-wh-night-2',
    sender: 'them',
    time: '19:45',
    text: "Geumjae got back home without his mother suspecting a thing. The only thing is they didn't tell us exactly when the test result is going to come out...",
  },
];

export const CH7_WANGHO_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch7-wh-night-step-1',
    sender: 'me',
    time: '19:46',
    text: "Don't worry too much about that. DNA tests and lab panels usually take a few days to come back anyway—try not to let it keep you on edge tonight.",
  },
  {
    id: 'ch7-wh-night-step-2',
    sender: 'them',
    time: '19:47',
    delayMs: 3200,
    text: 'You always know how to calm me down right when my head starts spinning...',
  },
  {
    id: 'ch7-wh-night-step-3',
    sender: 'them',
    time: '19:47',
    delayMs: 3600,
    text: 'Honestly, having you standing there next to me in that hallway made the whole night feel way less suffocating. Even with everything falling apart around us, being close to you feels strangely safe.',
  },
  {
    id: 'ch7-wh-night-step-4',
    sender: 'me',
    time: '19:48',
    text: "I'm glad I was there with you too, Wangho. Whenever you need someone watching your back, just call me.",
  },
  {
    id: 'ch7-wh-night-step-5',
    sender: 'them',
    time: '19:49',
    delayMs: 3400,
    text: "Careful saying things like that so easily... I'm really going to start looking forward to seeing you more than I probably should.",
  },
  {
    id: 'ch7-wh-night-step-6',
    sender: 'them',
    time: '19:49',
    delayMs: 3200,
    text: "Anyway, I should head out now—I'm going out to game with Wooje for a bit to clear my head. Let's talk tomorrow, okay?",
  },
  {
    id: 'ch7-wh-night-step-7',
    sender: 'me',
    time: '19:50',
    text: 'Alright. Have a good night, get home safe, and message me tomorrow.',
  },
  {
    id: 'ch7-wh-night-step-8',
    sender: 'them',
    time: '19:51',
    delayMs: 2800,
    text: 'Good night, Sanghyeok. Talk tomorrow.',
  },
];

export const CH7_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM =
  loadJournalAddendumById('ch7_wangho_night') ??
  "Update (19:51): Returned to Dorm 304 after the hospital. Wangho texted thanking me for coming and worried over not knowing when Geumjae's DNA results would come out; I told him lab matches can take a few days and urged him not to stress tonight. For a few moments that quiet closeness between us crept back in again before he said he was heading out to game with Wooje and we promised to talk tomorrow. Still—I can't shake what Wooje was actually doing lurking in that hospital hallway earlier, even if Wangho told me not to suspect him.";

export const CH7_JOURNAL_AFTER_KANG_NIGHT_ADDENDUM =
  loadJournalAddendumById('ch7_kang_night') ??
  "Update (19:56): Inspector Kang just sent a confidential email ordering me to meet him at precinct headquarters tonight—sending an unmarked unit to escort me quietly so nobody catches us together. They pulled the McDonald's security cameras along with CCTV from several nearby establishments and caught clear suspect movement. Heavy work ahead before dawn.";

export const CH8_JOURNAL_SCRIPT: JournalScriptedIntro =
  loadJournalScriptedIntro('j32') ?? {
    id: 'j32',
    title: 'Day 08 — Overnight CCTV Log',
    date: 'Wednesday, Oct 28',
    prefilledText:
      "Just walked out of the police precinct as the sun started rising. Spent the entire night with Inspector Kang going frame by frame through the surveillance footage pulled from McDonald's and the surrounding streets.\n\n[McDonald's & Public Streets Timeline — Sunday Night / Early Monday]\n• 22:30 – 23:58: Jihoon and Suhwan appear sitting at a table inside the diner. At 23:12, Jihoon takes the exact photo he posted on his Instagram story—proving it wasn't an old throwback, it was taken in real time.\n• 00:05: Traffic cameras pick both of them up walking along the main avenue, completely ignoring the curfew and the Bunny Killer warnings echoing over local radio.\n• 00:20: They cut past the 24-hour supermarket parking lot and head straight toward the gates of Gyeong-gwan University campus.\n• The Blind Spot: The campus has no internal CCTV on the cross paths. Jihoon and Suhwan vanish into the university's blind spots for more than four hours.\n• 04:45 – 05:00: The exact same supermarket and avenue cameras catch them making the reverse trip, walking back exhausted toward Suhwan's house. The McDonald's timestamp lines up with the story, yet that 00:20 to 04:45 gap inside a deserted, unlit campus during a curfew leaves a massive hole. What were two college students doing in there all night?\n\n[Gas Station Convenience Camera — Secondary Highway Exit]\nInspector Kang scrubbed ahead on a poorly angled camera mounted outside a gas station convenience store near the secondary highway exit:\n• 03:40 AM: Two figures pull in on a motorcycle with no visible license plate, both wearing heavy black hoodies with the hoods drawn tight.\n• The Visual Match: From their build, posture, and the distinct luxury designer sweatpants pattern—the exact same style I saw hours earlier at the hospital—Kang and I confirmed they are Park Dohyeon and Son Siwoo.\n• The Strange Contact: The bike pulls up beside a dark sedan with heavily tinted windows. Siwoo climbs off the back seat and hands a thin envelope or small package through to the driver.\n• 04:55 AM: Just before 05:00 AM, the motorcycle accelerates around the camera's blind spot and disappears onto the secondary highway. This matches what I already found on X (coded posts at 04:00 AM from the gas station), proves a third party in the dark sedan is involved, and connects directly to Siwoo's desperate attempt at the ER pharmacy to buy controlled prescription painkillers with loose change.\n\n",
    typedText:
      "Kang also pulled one final clip: at 21:45, Kyu shows up at the convenience store two blocks from the hospital where he works, buying a coffee and a bottle of water—the only street footage of Kyu anywhere. After reviewing every file frame by frame until dawn, the police team found no other faces from the dossiers on public cameras. Heading back to Dorm 304 now with two secrets I didn't tell Kang: Wooje was at the hospital wearing Dohyeon's jacket and watching Wangho and Geumjae, and Siwoo tried to buy controlled prescription medication without a valid signature.",
  };

export const CH8_MINSEOK_IG_DM_OPENING: DirectMessageItem[] = [
  {
    id: 'ms-ch8-open-1',
    sender: 'them',
    time: '08:15',
    text: "Hey Sanghyeok, sorry to bother you this morning... Could you bring Minhyung's belongings to college today?",
  },
  {
    id: 'ms-ch8-open-2',
    sender: 'them',
    time: '08:15',
    text: 'I still really want them, and honestly meeting somewhere busy on campus feels much safer right now than going back near my house.',
  },
];

export const CH8_MINSEOK_IG_DM_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-ch8-1',
    sender: 'me',
    time: '08:16',
    text: "Of course",
  },
  {
    id: 'ms-ch8-2',
    sender: 'them',
    time: '08:17',
    delayMs: 3200,
    text: "Thank you so much, Sanghyeok. Just text me when you're near the front gate so I can come meet you.",
  },
  {
    id: 'ms-ch8-3',
    sender: 'me',
    time: '08:18',
    text: "Will do. Stay somewhere crowded around campus until I get there, alright?",
  },
];

export const CH8_HYUNJUN_FALLBACK_OPENING: WhatsAppMessage[] = [
  {
    id: 'ch8-hj-open-1',
    sender: 'them',
    time: '12:00',
    text: 'Did you see?!',
  },
  {
    id: 'ch8-hj-open-2',
    sender: 'them',
    time: '12:00',
    text: 'https://gyeonggwan-herald.kr/news/twinskulls-campus-woods',
    articleAttachment: {
      articleId: 'twinskulls-influencers-murder',
      title:
        'TWINSKULLS INFLUENCERS BRUTALLY MURDERED INSIDE TENT DURING CAMPUS WOODS LIVESTREAM',
      source: 'gyeonggwan-herald.kr · Breaking News',
      url: 'https://gyeonggwan-herald.kr/news/twinskulls-campus-woods',
    },
  },
];

export const CH8_HYUNJUN_FALLBACK_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch8-hj-step-1',
    sender: 'me',
    time: '12:01',
    text: "I'm opening the link right now—what happened?",
  },
  {
    id: 'ch8-hj-step-2',
    sender: 'them',
    time: '12:01',
    delayMs: 2600,
    text: 'My god, look at this brutality...',
  },
  {
    id: 'ch8-hj-step-3',
    sender: 'them',
    time: '12:01',
    delayMs: 3200,
    text: "At least those guys won't be posting garbage anymore... but my god...",
  },
  {
    id: 'ch8-hj-step-4',
    sender: 'them',
    time: '12:02',
    delayMs: 3800,
    text: 'They were livestreaming inside a tent in the woods right behind campus and the Bunny Killer just appeared out of nowhere. He murdered both of them inside the tent off-camera, and the stream stayed live for a few minutes before the platform took it completely down.',
  },
  {
    id: 'ch8-hj-step-5',
    sender: 'them',
    time: '12:02',
    delayMs: 3800,
    text: "The police found their bodies this morning with precise stab wounds—both died right there on the spot. The Bunny Killer isn't even afraid to hide anymore... he's going to destroy this whole city, Sanghyeok.",
  },
  {
    id: 'ch8-hj-step-6',
    sender: 'me',
    time: '12:03',
    text: 'Hyunjoon, listen to me—breathe. Close the news feed and stay away from the windows. Do not go anywhere near the campus woods.',
  },
  {
    id: 'ch8-hj-step-7',
    sender: 'them',
    time: '12:03',
    delayMs: 2800,
    text: "How am I supposed to stay calm?! He literally attacked people right behind the university in the middle of a broadcast! No one here is safe anymore!",
  },
  {
    id: 'ch8-hj-step-8',
    sender: 'me',
    time: '12:04',
    text: "I'm already on my way back to Dorm 304—I'll be home in just a few minutes. Lock the door from the inside and try to calm down until I get there, alright?",
  },
  {
    id: 'ch8-hj-step-9',
    sender: 'them',
    time: '12:04',
    delayMs: 2600,
    text: "Okay... okay, please hurry. I bolted the door and I'm waiting for you.",
  },
];

export const CH8_JOURNAL_AFTER_MINSEOK_ADDENDUM =
  loadJournalAddendumById('ch8_minseok_dm') ??
  "Update (08:18): Minseok messaged me on Instagram asking if I could bring Minhyung's belongings to university campus today since he feels safer meeting there than at his house. Told him I can bring some of Minhyung's things over and warned him to stay in busy public areas until I arrive.";

export const CH8_JOURNAL_AFTER_TWINSKULLS_ADDENDUM =
  loadJournalAddendumById('ch8_twinskulls') ??
  "Update (12:04): At noon, Hyunjoon messaged me in a panic with a breaking news link—the TwinSkulls influencers were brutally murdered inside a tent in the woods right behind campus while livestreaming. The Bunny Killer appeared suddenly and killed them inside the tent off-camera, and the stream stayed live for a few minutes before the platform took it completely down. Police found their bodies with precise stab wounds this morning; both died on the scene. Hyunjoon is terrified the Bunny Killer isn't even hiding anymore and will destroy this city—told him I'm heading back to Dorm 304 in a few minutes and to lock the door and calm down.";

export const CH8_DORM_MOON_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch8-dorm-moon') ?? {
    id: 'narration-ch8-dorm-moon',
    chapter: 8,
    title: "Dorm 304 — Moon's Accusation",
    location: 'Dorm 304 · Living Room',
    dateTime: 'Wed, Oct 28 · 15:00',
    summary:
      'Returning to Dorm 304 exhausted at 15:00, Sanghyeok and Hyunjoon are confronted by Moon, who accuses them of being the Bunny Killer, reveals he went to the police about seeing the Bunny Killer through the window trying to get into the dorm last night, and announces he is moving out.',
    beats: [],
  };

export const CH8_DORM_MOON_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH8_DORM_MOON_NARRATION_MEMO.beats;

export const CH8_JOURNAL_AFTER_MOON_ADDENDUM =
  loadJournalAddendumById('ch8_dorm_moon') ??
  "Update (15:10): Got back to Dorm 304 exhausted and collapsed onto the living room sofa while Hyunjoon worked on his laptop—until Moon stormed through the front door around 3 PM in complete paranoia. He accused one of us of killing Minhyung and revealed he went to the police station to report looking through the window last night and seeing the Bunny Killer outside trying to get into the dorm before turning back once he spotted Moon inside. Moon insisted the Bunny Killer only uses Dorm 304 to change clothes, pointed straight at our skipped classes and late absences, and declared he already found a new place and is heading to the university to transfer out today. Hyunjoon broke down crying in panic; I kept my face cold and brushed Moon off as rattled, though what he told the precinct makes keeping my cover tight twice as urgent.";

export const CH8_KANG_KEYS_MAIL_SCRIPT: MailScriptedCompose =
  loadComposeMailById('ch8-mail-kang-dorm-keys') ?? {
    id: 'ch8-mail-kang-dorm-keys',
    to: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Urgent Question: Lee Minhyung Crime Scene & Dorm 304 Keys',
    time: '22:02',
    body: '',
  };

export const CH8_JOURNAL_AFTER_KANG_KEYS_MAIL_ADDENDUM =
  loadJournalAddendumById('ch8_kang_keys_mail') ??
  "Update (22:02): Woke up around 10 PM in my bedroom at Dorm 304 thinking back to what Moon said—claiming the Bunny Killer has been visiting our dorm. I emailed Inspector Kang right away to ask whether police recovered Minhyung's dorm keys at the site where his body was found. If the keys weren't there, the Bunny Killer could have stolen them straight off Minhyung to enter Dorm 304 freely.";

const CH8_WANGHO_FINAL_FALLBACK_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch8-wf-1',
    sender: 'me',
    time: '22:04',
    text: 'Hey, are you still awake? Can we talk for a minute?',
  },
  {
    id: 'ch8-wf-2',
    sender: 'them',
    time: '22:04',
    delayMs: 1800,
    text: 'Hey, yeah I am awake.',
  },
  {
    id: 'ch8-wf-3',
    sender: 'them',
    time: '22:04',
    delayMs: 2200,
    text: 'Actually, I really wanted to talk too. I needed someone to vent to.',
  },
  {
    id: 'ch8-wf-4',
    sender: 'me',
    time: '22:05',
    text: 'Did Geumjae’s DNA test results come back yet?',
  },
  {
    id: 'ch8-wf-5',
    sender: 'them',
    time: '22:05',
    delayMs: 2200,
    text: 'Not yet, still waiting on the lab.',
  },
  {
    id: 'ch8-wf-6',
    sender: 'them',
    time: '22:05',
    delayMs: 2800,
    text: 'But something happened to me earlier today.',
  },
  {
    id: 'ch8-wf-7',
    sender: 'them',
    time: '22:05',
    delayMs: 3200,
    text: 'I went out to the market to grab some groceries, and on my way walking back home... I got mugged by some guy.',
  },
  {
    id: 'ch8-wf-8',
    sender: 'them',
    time: '22:06',
    delayMs: 3400,
    text: 'I could tell he was a young guy from his voice and the way he carried himself, though I couldn’t see his face properly. Still, I swear I’ve seen those eyes before—I’m almost positive he’s someone from our college.',
  },
  {
    id: 'ch8-wf-9',
    sender: 'me',
    time: '22:06',
    text: 'What?! Oh my god, Wangho... are you okay? Did he hurt you?',
  },
  {
    id: 'ch8-wf-10',
    sender: 'them',
    time: '22:06',
    delayMs: 2600,
    text: 'Yeah, I’m okay, I didn’t get hurt.',
  },
  {
    id: 'ch8-wf-11',
    sender: 'them',
    time: '22:07',
    delayMs: 3000,
    text: 'He only took my watch and a few pieces of jewelry and accessories. He didn’t even want my phone or wallet—just the accessories.',
  },
  {
    id: 'ch8-wf-12',
    sender: 'them',
    time: '22:07',
    delayMs: 3200,
    text: 'Honestly I think he must’ve been desperate for quick money. He didn’t even have a real weapon, just a kitchen knife. It scared the hell out of me though.',
  },
  {
    id: 'ch8-wf-13',
    sender: 'them',
    time: '22:07',
    delayMs: 2400,
    text: 'Still, I’ve got my phone and all my documents on me, so I’m fine.',
  },
  {
    id: 'ch8-wf-14',
    sender: 'me',
    time: '22:08',
    text: 'Did you go to the police to report it?',
  },
  {
    id: 'ch8-wf-15',
    sender: 'them',
    time: '22:08',
    delayMs: 2600,
    text: 'No... I was scared to go, and it’s already late anyway. I don’t even know what to think right now.',
  },
  {
    id: 'ch8-wf-16',
    sender: 'me',
    time: '22:08',
    text: 'Even if he looked desperate for money, you should still report it to the police.',
  },
  {
    id: 'ch8-wf-17',
    sender: 'them',
    time: '22:09',
    delayMs: 3000,
    text: 'I really don’t want to deal with the police right now over just a watch and some accessories.',
  },
  {
    id: 'ch8-wf-18',
    sender: 'them',
    time: '22:09',
    delayMs: 3000,
    text: 'I just want a little peace while waiting for the DNA test results to come back... and honestly, I’m terrified of the Bunny Killer breaking into my house.',
  },
  {
    id: 'ch8-wf-19',
    sender: 'me',
    time: '22:10',
    text: 'I understand. I promise I’m going to do everything I can so things work out.',
  },
  {
    id: 'ch8-wf-20',
    sender: 'them',
    time: '22:10',
    delayMs: 2100,
    text: 'I really hope so, Sanghyeok.',
  },
  {
    id: 'ch8-wf-21',
    sender: 'me',
    time: '22:10',
    text: 'Are you really okay right now?',
  },
  {
    id: 'ch8-wf-22',
    sender: 'them',
    time: '22:11',
    delayMs: 2600,
    text: 'Yeah, I’m okay. Look—I’m safe at home.',
    imageUrl: resolveAssetUrl('/assets/media/image_feced896.png'),
  },
  {
    id: 'ch8-wf-23',
    sender: 'me',
    time: '22:11',
    text: 'Seeing you safe at home makes me feel a lot better.',
  },
  {
    id: 'ch8-wf-24',
    sender: 'them',
    time: '22:11',
    delayMs: 2400,
    text: 'Wait—did something happen on your end tonight? You sounded tense when you texted.',
  },
  {
    id: 'ch8-wf-25',
    sender: 'me',
    time: '22:12',
    text: 'It’s nothing specific, just stressed out with everything going on lately. Tomorrow’s another day—I’ll feel better once I get back to work and my routine.',
  },
  {
    id: 'ch8-wf-26',
    sender: 'them',
    time: '22:12',
    delayMs: 2400,
    text: 'Okay... get some rest tonight, alright? Good night, Sanghyeok.',
  },
  {
    id: 'ch8-wf-27',
    sender: 'me',
    time: '22:12',
    text: 'Good night, Wangho. Lock up tight and rest well.',
  },
];

export const CH8_WANGHO_FINAL_SCRIPT: ScriptedChatStep[] =
  getTriggeredChatForChapter(8, 'unknown', 'ch8_wangho_final')?.script ??
  CH8_WANGHO_FINAL_FALLBACK_SCRIPT;

export const CH8_JOURNAL_AFTER_WANGHO_FINAL_ADDENDUM =
  loadJournalAddendumById('ch8_wangho_final') ??
  "Update (22:12): Needing someone to talk to after sending that email, I messaged Wangho on WhatsApp. Geumjae's DNA results aren't out yet, and Wangho admitted he was mugged earlier today walking back from the market by a young guy with a kitchen knife who only took his watch and accessories—leaving his phone and ID, though Wangho swears he recognized those eyes from campus. He's too afraid of drawing police attention right now and just wants peace until the test returns, terrified the Bunny Killer might break into his house. I promised to do everything I can so things work out, got a quick photo from him confirming he's safe at home, blamed my own tension on campus stress, and wished him good night before turning in.";

export const CH9_KANG_KEYS_REPLY_MAIL: MailItem =
  loadEmailById('ch9-kang-keys-reply-mail', resolveEmailRecording) ?? {
    id: 'ch9-kang-keys-reply-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Re: Urgent Question: Lee Minhyung Crime Scene & Dorm 304 Keys',
    preview:
      "Only Minhyung's phone was found hidden inside an inner coat pocket—no dorm keys or other items are listed on the scene reports.",
    body: `Officer Lee Sanghyeok,\n\nI reviewed the crime scene property log and forensics inventory from Lee Minhyung's case first thing this morning.\n\nThe only item recovered on Minhyung's body was his cell phone—it was well hidden inside an inner pocket of his coat, almost as if he knew he was going to be attacked and tried to keep it concealed. There is no mention of dorm keys or any other objects anywhere in the reports.\n\nYou make a very good point. If his Dorm 304 keys weren't at the scene, the Bunny Killer could have taken them straight off him. Also, the police are already aware of Moon Hyeonjun's report from yesterday, and extra security measures have been set around the college dormitories starting this morning.\n\nStay alert and watch your back inside the dorm.\n\nInspector Kang Minhyeok\nSpecial Investigation Unit · Gyeong-gwan`,
    time: '08:35',
    unread: true,
  };

export const CH9_HYUNJUN_GUARDS_FALLBACK_OPENING: WhatsAppMessage[] = [
  {
    id: 'ch9-hj-guards-open-1',
    sender: 'them',
    time: '08:37',
    text: 'Did you see?',
  },
];

export const CH9_HYUNJUN_GUARDS_FALLBACK_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch9-hj-guards-1',
    sender: 'me',
    time: '08:37',
    text: 'What?',
  },
  {
    id: 'ch9-hj-guards-2',
    sender: 'them',
    time: '08:38',
    delayMs: 2800,
    text: "Apparently the police sent guards to watch over the college dorms. They're patrolling all the blocks, especially ours... these guys creep me out.",
  },
  {
    id: 'ch9-hj-guards-3',
    sender: 'me',
    time: '08:38',
    text: 'You should feel safer now.',
  },
  {
    id: 'ch9-hj-guards-4',
    sender: 'them',
    time: '08:39',
    delayMs: 2600,
    text: "Honestly, I feel like I'm being watched all day.",
  },
];

export const CH9_JOURNAL_ENTRY: JournalEntry =
  loadJournalEntryById('j33') ?? {
    id: 'j33',
    title: 'Day 09 — Dormitory Watch',
    date: 'Thursday, Oct 29',
    body: "Inspector Kang replied to my email this morning after checking the property log from Lee Minhyung's crime scene. The only item found on Minhyung's body was his cell phone, tucked deep inside an inner pocket of his coat—almost as if he knew he was going to be attacked. There was no mention of his Dorm 304 keys or any other belongings on the reports. Kang agreed my concern is valid and confirmed the police are already aware of Moon Hyeonjun's report from yesterday.",
  };

export const CH9_JOURNAL_AFTER_HYUNJUN_GUARDS_ADDENDUM =
  loadJournalAddendumById('ch9_hyunjun_guards') ??
  "Update (08:39): As soon as I closed Kang's email, Hyunjoon messaged me on WhatsApp asking if I saw the police guards stationed around the college dorms—especially patrolling our block. Told him he should feel safer now, though he admitted they creep him out and make him feel like he's being watched all day.";

export const CH9_MINSEOK_IG_DM_OPENING: DirectMessageThread['messages'] = [
  {
    id: 'ms-ch9-open-1',
    sender: 'them',
    time: '08:41',
    text: 'Hey Sanghyeok, sorry to bother you again... did you leave the dorm yet?',
  },
  {
    id: 'ms-ch9-open-2',
    sender: 'them',
    time: '08:41',
    text: "If you haven't left yet, could you bring some of Minhyung's clothes for me too?",
  },
];

export const CH9_MINSEOK_IG_DM_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-ch9-1',
    sender: 'me',
    time: '08:42',
    text: "I'm still at the dorm getting ready to head out. Why clothes—what happened?",
  },
  {
    id: 'ms-ch9-2',
    sender: 'them',
    time: '08:42',
    delayMs: 3000,
    text: "Minhyung's mom just called me. She said his family can't come pick up his things for now because the city is under quarantine.",
  },
  {
    id: 'ms-ch9-3',
    sender: 'them',
    time: '08:43',
    delayMs: 3600,
    text: "So the police are probably going to sweep in and seize everything before long... and I want to grab his best things before they take it all.",
  },
  {
    id: 'ms-ch9-4',
    sender: 'me',
    time: '08:43',
    text: "Got it... I'll see what I can pack and bring over to campus for you.",
  },
  {
    id: 'ms-ch9-5',
    sender: 'me',
    time: '08:44',
    text: 'Meet me at the Technology Center library, okay?',
  },
  {
    id: 'ms-ch9-6',
    sender: 'them',
    time: '08:44',
    delayMs: 2600,
    text: "Thank you so much, Sanghyeok. I'll head over to the Technology Center library and wait for you there.",
  },
];

export const CH9_JOURNAL_AFTER_MINSEOK_DM_ADDENDUM =
  loadJournalAddendumById('ch9_minseok_dm') ??
  "Update (08:44): Right after talking with Hyunjoon, Minseok DMed me on Instagram asking if I'd left Dorm 304 yet and if I could grab some of Minhyung's clothes too—claiming Minhyung's mom called to say his family can't collect his things during the quarantine and worried police will confiscate everything soon. Told him I'll see what I can bring to campus and set our meeting spot at the Technology Center library.";

export const CH9_LIBRARY_RIDE_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch9-library-ride') ?? {
    id: 'narration-ch9-library-ride',
    chapter: 9,
    title: 'Technology Center — The Unlocked Phone',
    location: "GGU Library & Minseok's Neighborhood",
    dateTime: 'Thu, Oct 29 · 12:00',
    summary:
      "At noon, Sanghyeok brings Minhyung's bag to the library, glimpses Jaehyuk leaving a terminal displaying a medical article, and drives Minseok home—where Minseok rushes into a minimarket and leaves his unlocked phone on the passenger seat.",
    beats: [],
  };

export const CH9_LIBRARY_RIDE_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH9_LIBRARY_RIDE_NARRATION_MEMO.beats;

export const CH9_JOURNAL_AFTER_LIBRARY_RIDE_ADDENDUM =
  loadJournalAddendumById('ch9_library_ride') ??
  "Update (12:24): Drove to campus at noon with Minhyung's belongings. Inside the central library, I spotted Jaehyuk hurrying away from a research terminal still displaying a medical article before Minseok called out to me. I handed over Minhyung's bag at the car and agreed to drive Minseok home. On the way, his flat composure struck a nerve—he brushed off Kwanghee's death, called himself dissociated on autopilot, and claimed he trusts me because he's the only survivor who saw the Bunny Killer face-to-face and knows Kwanghee is dead even without a body. When he ran into a corner minimarket near his place, he left his unlocked phone right on the passenger seat. With Kyu I already have leads, but on Jihoon—caught at McDonald's during the crime window—I have almost nothing. I picked up Minseok's phone and rolled up the windows.";

export const CH9_MINSEOK_RETURN_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch9-minseok-return') ?? {
    id: 'narration-ch9-minseok-return',
    chapter: 9,
    title: 'Outside His Building — One More Chance',
    location: "Outside Minseok's Building",
    dateTime: 'Thu, Oct 29 · 12:34',
    summary:
      "Sanghyeok puts Minseok's phone back seconds before he returns. Outside his building, Minseok drops his detached act—telling Sanghyeok he knows he is investigating, that he only wants revenge for the two people he lost, and giving him one more chance.",
    beats: [],
  };

export const CH9_MINSEOK_RETURN_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH9_MINSEOK_RETURN_NARRATION_MEMO.beats;

export const CH9_JOURNAL_AFTER_MINSEOK_RETURN_ADDENDUM =
  loadJournalAddendumById('ch9_minseok_return') ??
  "Update (12:34): I locked Minseok's phone and returned it to the passenger seat right before he got back from the minimarket. When we parked outside his building, he didn't move to leave—he looked straight at me and said he knows I'm investigating everything. He swore he's someone I can trust, that the Bunny Killer took away two people he loved deeply and scarred him mentally and physically, and that all he wants is revenge and an end to this nightmare. I couldn't risk blowing my cover, so I stayed silent. Before stepping out toward his house, his voice dropped lower than usual: 'I'll give you one more chance.'";

export const CH9_WANGHO_DNA_OPENING: WhatsAppMessage[] = [
  {
    id: 'wh-sh-1',
    sender: 'them',
    text: 'SANGHYEOK I NEED YOU IT JUST CAME OUT',
    time: '14:00',
  },
  {
    id: 'wh-sh-2',
    sender: 'them',
    text: "I'VE BEEN REFRESHING THE CLINIC PORTAL FOR TWO HOURS STRAIGHT",
    time: '14:00',
  },
  {
    id: 'wh-sh-3',
    sender: 'them',
    text: "IT CAME BACK POSITIVE OH MY GOD IT'S POSITIVE",
    time: '14:01',
  },
  {
    id: 'wh-sh-4',
    sender: 'them',
    text: "GEUMJAE IS REALLY MY BROTHER SANGHYEOK HE'S MY BROTHER",
    time: '14:01',
  },
  {
    id: 'wh-sh-5',
    sender: 'them',
    text: "I'm shaking so badly I don't know what to do right now what do I do????",
    time: '14:02',
  },
];

export const CH9_WANGHO_DNA_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'wh-sh-6',
    sender: 'me',
    text: 'Wangho, breathe. Stay calm right now.',
    time: '14:03',
  },
  {
    id: 'wh-sh-7',
    sender: 'me',
    text: "Don't do anything rash, and don't change your routine around him or anyone else.",
    time: '14:04',
  },
  {
    id: 'wh-sh-8',
    sender: 'them',
    text: "What do you mean don't do anything???? He's my damn brother, I need to have a real talk with him—I need to get him out of there",
    time: '14:05',
    delayMs: 3600,
  },
  {
    id: 'wh-sh-9',
    sender: 'me',
    text: 'Listen carefully to what I’m telling you. If Geumjae is your missing brother, his mother is a key piece in all of this.',
    time: '14:07',
  },
  {
    id: 'wh-sh-10',
    sender: 'me',
    text: "She's extremely suspicious. If he was kidnapped or bought illegally, that woman was involved in a serious crime.",
    time: '14:08',
  },
  {
    id: 'wh-sh-11',
    sender: 'me',
    text: 'Be very careful around her. Any hint that you know the truth could put both you and Geumjae in danger.',
    time: '14:09',
  },
  {
    id: 'wh-sh-12',
    sender: 'them',
    text: "I... I understand. I'll be careful, I'm sorry.",
    time: '14:11',
    delayMs: 2800,
  },
  {
    id: 'wh-sh-13',
    sender: 'them',
    text: 'Can you come over to my place right now? Please, I just want to be with you and show you a few things...',
    time: '14:12',
    delayMs: 3400,
  },
  {
    id: 'wh-sh-14',
    sender: 'me',
    text: "Are you sure that's a good idea right now, Wangho?",
    time: '14:14',
  },
  {
    id: 'wh-sh-15',
    sender: 'them',
    text: 'I am, it really helps having you close by right now.',
    time: '14:15',
    delayMs: 2800,
  },
  {
    id: 'wh-sh-16',
    sender: 'me',
    text: "Alright, I'll come over. But I can't stay long because of some things I need to take care of.",
    time: '14:17',
  },
  {
    id: 'wh-sh-17',
    sender: 'them',
    text: "No problem! Just having you come over is already huge. I'll make something while I wait for you, don't take too long!",
    time: '14:18',
    delayMs: 3200,
  },
];

export const CH9_JOURNAL_AFTER_WANGHO_DNA_ADDENDUM =
  loadJournalAddendumById('ch9_wangho_dna') ??
  "Update (14:18): Back at the dorm at 14:00, Wangho messaged me in complete shock—the DNA test came back positive. Geumjae is really his missing younger brother. I had to talk him down from confronting Geumjae or tipping off the woman raising him; if Geumjae was kidnapped or bought, she's directly tied to a major crime and could put both of them in danger if she realizes Wangho knows. Wangho asked me to come over to his place right away to calm down and show me a few things. I agreed to stop by briefly before heading back to my own investigation.";

export const CH9_NIGHT_JOURNAL_UPDATE_TEXT =
  loadJournalAddendumById('ch9_night') ??
  "Update (22:00 — Wangho's Residence): Han Wangho received the DNA test results. The lab report came back positive for a sibling match with Geumjae. I carried out a detailed visual inspection of the document (letterhead, formatting, signatures, and protocol data): at first glance, no formal irregularities or obvious signs of tampering were detected. The paperwork appears legitimate. Despite the documentary validation, I maintain strong analytical reservations. There is a dissonance in the timeline and broader context that triggers a manipulation alert. I chose not to voice my suspicions for now: the subject (Wangho) is in a state of extreme emotional vulnerability and euphoria. An immediate challenge without solid material evidence would destabilize him. I spent the afternoon at the subject's residence. He showed me personal files, childhood photos, and health records from his original family. During the review of the infant photographic material, I performed a preliminary phenotypic comparison. I found no anatomical correspondence or distinct facial markers between the child in the photos and Geumjae's current bone structure. However, the visual examination was superficial. I need to investigate this further.";

export const CH9_DORM_BODY_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch9-dorm-bloody-scene') ?? {
    id: 'narration-ch9-dorm-bloody-scene',
    chapter: 9,
    title: 'Dorm 304 — The Bloodstained Room',
    location: 'Dormitory Block 304',
    dateTime: 'Thu, Oct 29 · 22:00',
    summary:
      'Sanghyeok returns to Dorm 304 at night and finds the hallway empty, the door ajar, and a heavy pool of blood inside. He flees outside, encounters Hyunjoon who enters and accuses him, and then Jinseong who arrives and reveals they both skipped classes.',
    beats: [],
  };

export const CH9_DORM_BODY_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH9_DORM_BODY_NARRATION_MEMO.beats;

export const CH10_INTERROGATION_RECORDING: VoiceRecordingItem =
  loadRecordingScript('chapter10_interrogation') ?? {
    id: 'chapter10_interrogation',
    title: 'Central Precinct — Interview Room 02',
    date: 'Fri, Oct 30 · 03:42',
    durationSeconds: 140,
    lines: [
      {
        id: 'ch10-rec-1',
        speaker: 'Audio File · Interrogation Log',
        atSeconds: 0,
        text: '[AUDIO FILE — INTERROGATION LOG]\nDate/Time: Friday, 03:42 AM\nLocation: Central Precinct — Interview Room 02\nPresent: Inspector Kang, Investigative Agent, Choi Hyunjoon, Lee Sanghyeok, Park Jinseong',
      },
    ],
  };

export const CH10_WANGHO_UNANSWERED_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ch10-wh-1',
    sender: 'me',
    time: '09:45',
    text: 'Wangho, how are you holding up?',
  },
  {
    id: 'ch10-wh-2',
    sender: 'me',
    time: '09:46',
    text: 'Let me know when you see this.',
  },
];

export const CH10_MINSEOK_IG_DM_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-sh-1',
    sender: 'me',
    time: '10:12',
    text: 'Hey, Minseok.',
  },
  {
    id: 'ms-sh-2',
    sender: 'me',
    time: '10:12',
    text: 'Have you heard about what happened?',
  },
  {
    id: 'ms-sh-3',
    sender: 'them',
    time: '10:14',
    delayMs: 2400,
    text: 'heard about what? wait, did you see my latest post?',
  },
  {
    id: 'ms-sh-4',
    sender: 'me',
    time: '10:15',
    text: 'Yeah, I saw it. Why?',
  },
  {
    id: 'ms-sh-5',
    sender: 'them',
    time: '10:16',
    delayMs: 2300,
    text: "didn't you relate to the caption? 😜",
  },
  {
    id: 'ms-sh-6',
    sender: 'me',
    time: '10:18',
    text: 'Why are you saying that?',
  },
  {
    id: 'ms-sh-7',
    sender: 'me',
    time: '10:18',
    text: 'What is your intention with that photo?',
  },
  {
    id: 'ms-sh-8',
    sender: 'them',
    time: '10:20',
    delayMs: 2200,
    text: '🗣️',
  },
  {
    id: 'ms-sh-9',
    sender: 'them',
    time: '10:21',
    delayMs: 2800,
    text: "that first time you handed me Minhyung's things, you dropped your wallet on the floor...",
  },
  {
    id: 'ms-sh-10',
    sender: 'them',
    time: '10:21',
    delayMs: 2000,
    text: 'i saw your badge inside.',
  },
  {
    id: 'ms-sh-11',
    sender: 'them',
    time: '10:22',
    delayMs: 2600,
    text: "after that i started paying way more attention, though honestly i'd already been stalking you for weeks",
  },
  {
    id: 'ms-sh-12',
    sender: 'me',
    time: '10:24',
    text: 'Oh my God... What do you mean? Why were you stalking me?',
  },
  {
    id: 'ms-sh-13',
    sender: 'them',
    time: '10:26',
    delayMs: 2800,
    text: "well, at first it was just because i thought you were really interesting and you'd just moved into my friends' dorm",
  },
  {
    id: 'ms-sh-14',
    sender: 'them',
    time: '10:27',
    delayMs: 2000,
    text: "but none of that even matters anymore lol",
  },
  {
    id: 'ms-sh-15',
    sender: 'them',
    time: '10:28',
    delayMs: 2700,
    text: 'after all, i ended up finding out something WAY more valuable... your real identity.',
  },
  {
    id: 'ms-sh-16',
    sender: 'me',
    time: '10:29',
    text: 'What do you want with that?',
  },
  {
    id: 'ms-sh-17',
    sender: 'them',
    time: '10:30',
    delayMs: 2200,
    text: 'nothing crazy, i just want to help',
  },
  {
    id: 'ms-sh-18',
    sender: 'them',
    time: '10:30',
    delayMs: 2200,
    text: "i know you're not the killer and you're smart",
  },
  {
    id: 'ms-sh-19',
    sender: 'them',
    time: '10:31',
    delayMs: 1800,
    text: 'i want revenge',
  },
  {
    id: 'ms-sh-20',
    sender: 'me',
    time: '10:33',
    text: 'Minseok, now is not the time for that. Moon Hyeonjun was a victim.',
  },
  {
    id: 'ms-sh-21',
    sender: 'them',
    time: '10:34',
    delayMs: 1800,
    text: "what?",
  },
  {
    id: 'ms-sh-22',
    sender: 'them',
    time: '10:34',
    delayMs: 1800,
    text: "stop playing w me?",
  },
  {
    id: 'ms-sh-23',
    sender: 'them',
    time: '10:35',
    delayMs: 2100,
    text: 'THAT BASTARD IS KILLING EVERYONE AND NOBODY IS DOING ANYTHING',
  },
  {
    id: 'ms-sh-24',
    sender: 'them',
    time: '10:35',
    delayMs: 1600,
    text: 'i cant beleive it omg',
  },
  {
    id: 'ms-sh-25',
    sender: 'them',
    time: '10:36',
    delayMs: 2300,
    text: 'i need to find this killer i want to kill him with my own hands',
  },
  {
    id: 'ms-sh-26',
    sender: 'them',
    time: '10:36',
    delayMs: 2200,
    text: 'pls help me you have access to things you know how to investigate',
  },
  {
    id: 'ms-sh-27',
    sender: 'me',
    time: '10:37',
    text: 'Minseok, calm down. Breathe.',
  },
  {
    id: 'ms-sh-28',
    sender: 'me',
    time: '10:38',
    text: "You're not going to kill anyone and you're not going to do anything reckless.",
  },
  {
    id: 'ms-sh-29',
    sender: 'me',
    time: '10:40',
    text: 'I guess I have no other option rather than letting you in...',
  },
  {
    id: 'ms-sh-30',
    sender: 'me',
    time: '10:41',
    text: 'But you will need to tell me things about your friends and you MUST cooperate.',
  },
  {
    id: 'ms-sh-31',
    sender: 'them',
    time: '10:42',
    delayMs: 2200,
    text: "you already checked my phone didn't you?",
  },
  {
    id: 'ms-sh-32',
    sender: 'them',
    time: '10:42',
    delayMs: 1800,
    text: 'what else do you need',
  },
  {
    id: 'ms-sh-33',
    sender: 'me',
    time: '10:43',
    text: 'A lot of things.',
  },
];

export const CH10_JOURNAL_ENTRY: JournalEntry =
  loadJournalEntryById('j34') ?? {
    id: 'j34',
    title: 'Day 10 — Unmasked',
    date: 'Friday, Oct 30',
    body: "Left Central Precinct after the 03:42 AM interrogation in Interview Room 02. Moon gave a statement accusing me before vanishing from Dorm 304, Hyunjoon claimed I hide a box in my room only for the searching officer to find nothing, and Jinseong pointed out that both Hyunjoon and I skipped class—while Hyunjoon insisted he was interning at the lab until late. At 09:45, I messaged Wangho to ask how he was holding up, then went to tell Minseok what happened on Instagram—only to see his latest post captioned 'Did you like my photos, detective?' In DMs, he admitted he saw my police badge when I dropped my wallet the first time I brought Minhyung's things and that he had been stalking me for weeks. When I told him Moon was a victim too, he broke down demanding revenge; I talked him down and reluctantly agreed to let him help on the condition that he tells me everything about his friends and cooperates. Still with no reply from Wangho, I checked X—only to see him having a surprisingly calm morning with Geumjae while panic spreads across campus.",
  };

export const CH10_WOOJE_IG_DM_OPENING: DirectMessageThread['messages'] = [
  {
    id: 'wj-sh-1',
    sender: 'them',
    text: 'hey',
    time: '18:00',
  },
];

export const CH10_WOOJE_IG_DM_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'wj-sh-2',
    sender: 'me',
    time: '18:01',
    text: 'Hey, are you okay?',
  },
  {
    id: 'wj-sh-3',
    sender: 'them',
    time: '18:02',
    delayMs: 2200,
    text: 'kind of i guess',
  },
  {
    id: 'wj-sh-4',
    sender: 'me',
    time: '18:03',
    text: 'Do you need something?',
  },
  {
    id: 'wj-sh-5',
    sender: 'them',
    time: '18:04',
    delayMs: 2400,
    text: "are you wangho's new boyfriend?",
  },
  {
    id: 'wj-sh-6',
    sender: 'me',
    time: '18:05',
    text: "Hm? We just met. Why?",
  },
  {
    id: 'wj-sh-7',
    sender: 'them',
    time: '18:06',
    delayMs: 2200,
    text: 'do you know where he is?',
  },
  {
    id: 'wj-sh-8',
    sender: 'me',
    time: '18:07',
    text: 'No, why?',
  },
  {
    id: 'wj-sh-9',
    sender: 'me',
    time: '18:07',
    text: 'Do you know something?',
  },
  {
    id: 'wj-sh-10',
    sender: 'me',
    time: '18:08',
    text: "Didn't he tell you where he went?",
  },
  {
    id: 'wj-sh-11',
    sender: 'them',
    time: '18:09',
    delayMs: 1800,
    text: 'nah',
  },
  {
    id: 'wj-sh-12',
    sender: 'them',
    time: '18:10',
    delayMs: 2500,
    text: "but if he's not with you he's probably with dohyeon",
  },
  {
    id: 'wj-sh-13',
    sender: 'them',
    time: '18:11',
    delayMs: 2600,
    text: "funny how my friend suhwan isn't answering me either",
  },
  {
    id: 'wj-sh-14',
    sender: 'them',
    time: '18:11',
    delayMs: 2000,
    text: 'official day of everybody disappearing',
  },
  {
    id: 'wj-sh-15',
    sender: 'me',
    time: '18:13',
    text: 'That really sucks.',
  },
  {
    id: 'wj-sh-16',
    sender: 'me',
    time: '18:14',
    text: 'Can I help you with anything?',
  },
  {
    id: 'wj-sh-17',
    sender: 'them',
    time: '18:15',
    delayMs: 2200,
    text: 'only if you find out where he is',
  },
  {
    id: 'wj-sh-18',
    sender: 'them',
    time: '18:15',
    delayMs: 1800,
    text: 'let me know then',
  },
];

export const CH10_JOURNAL_AFTER_WOOJE_DM_ADDENDUM =
  loadJournalAddendumById('ch10_wooje_dm') ??
  "18:00 Update: Woke up from a heavy sleep to an Instagram DM from Wooje asking if I know where Wangho went. He hasn't heard from him either—guessing he might be with Dohyeon—and added that his friend Suhwan isn't answering his phone either.";

export const CH10_SUHWAN_ARREST_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch10-suhwan-arrest') ?? {
    id: 'narration-ch10-suhwan-arrest',
    chapter: 10,
    title: "Evening Streets — Outside Suhwan's House",
    location: 'Gyeong-gwan Residential Street',
    dateTime: 'Fri, Oct 30 · 18:22',
    summary:
      "Sanghyeok heads out into the evening streets to check Wangho's favorite spots. Walking past Suhwan's house, he silently watches from the shadows as police push Suhwan into the front patrol car while a second cruiser idles just behind and his grandmother and Jaehyuk try to reason with officers out front.",
    beats: [],
  };

export const CH10_SUHWAN_ARREST_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH10_SUHWAN_ARREST_NARRATION_MEMO.beats;

export const CH10_JOURNAL_AFTER_SUHWAN_ARREST_ADDENDUM =
  loadJournalAddendumById('ch10_suhwan_arrest') ??
  "18:35 Update: Checked the spots Wangho usually goes around town—no sign of him anywhere. Walking back through the residential lane past Suhwan's house, I saw two patrol cars outside with flashing lights. Suhwan's grandmother and Jaehyuk were pleading with two officers out front while the third officer pushed Suhwan into the back of the lead cruiser, with the second car waiting just meters behind. I stayed back in the shadows and didn't intervene—just logged every detail mentally.";

export const CH10_MINSEOK_SUHWAN_ARREST_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-sh-ch10-1',
    sender: 'me',
    time: '18:25',
    text: 'Minseok.',
  },
  {
    id: 'ms-sh-ch10-2',
    sender: 'me',
    time: '18:25',
    text: 'I just saw Suhwan get arrested.',
  },
  {
    id: 'ms-sh-ch10-3',
    sender: 'them',
    time: '18:26',
    delayMs: 1800,
    text: 'WHAT?????',
  },
  {
    id: 'ms-sh-ch10-4',
    sender: 'them',
    time: '18:26',
    delayMs: 2100,
    text: 'what do you mean ??? arrested for what???',
  },
  {
    id: 'ms-sh-ch10-5',
    sender: 'me',
    time: '18:27',
    text: "I was walking down Suhwan's street looking for Wangho and ran straight into two patrol cars outside his house.",
  },
  {
    id: 'ms-sh-ch10-6',
    sender: 'me',
    time: '18:28',
    text: "They put him in the back seat of the front cruiser and drove off with the second cruiser trailing right behind.",
  },
  {
    id: 'ms-sh-ch10-7',
    sender: 'them',
    time: '18:29',
    delayMs: 2200,
    text: "oh my god bro i can't believe this",
  },
  {
    id: 'ms-sh-ch10-8',
    sender: 'them',
    time: '18:29',
    delayMs: 2000,
    text: 'was his grandma there??? she must be losing it',
  },
  {
    id: 'ms-sh-ch10-9',
    sender: 'me',
    time: '18:30',
    text: "She was. His grandmother and Jaehyuk were desperate by the gate trying to talk to the officers, but it didn't do any good.",
  },
  {
    id: 'ms-sh-ch10-10',
    sender: 'them',
    time: '18:31',
    delayMs: 2400,
    text: 'these bastard cops are taking everyone in except whoever actually belongs in handcuffs',
  },
  {
    id: 'ms-sh-ch10-11',
    sender: 'them',
    time: '18:32',
    delayMs: 2100,
    text: 'did you not try saying anything to them??',
  },
  {
    id: 'ms-sh-ch10-12',
    sender: 'me',
    time: '18:33',
    text: "No. I stayed in the shadows watching. If I stepped out there it would've blown my cover and complicated the investigation.",
  },
  {
    id: 'ms-sh-ch10-13',
    sender: 'them',
    time: '18:34',
    delayMs: 2400,
    text: 'Wooje just texted me a minute ago saying Suhwan vanished... we need to find out where they took him bro',
  },
  {
    id: 'ms-sh-ch10-14',
    sender: 'me',
    time: '18:35',
    text: "Stay calm and don't spread this in the group chat yet.",
  },
  {
    id: 'ms-sh-ch10-15',
    sender: 'me',
    time: '18:36',
    text: "I'll try to pull the reason for his arrest through the precinct. Let me know if Wangho or Jaehyuk says anything to you.",
  },
  {
    id: 'ms-sh-ch10-16',
    sender: 'them',
    time: '18:37',
    delayMs: 2000,
    text: 'okay okay... please let me know whatever you find out',
  },
  {
    id: 'ms-sh-ch10-ig-17',
    sender: 'them',
    time: '18:38',
    delayMs: 2300,
    text: 'wait—earlier you said you needed to know things about my friends',
  },
  {
    id: 'ms-sh-ch10-ig-18',
    sender: 'them',
    time: '18:38',
    delayMs: 1800,
    text: 'what do you need to know about them?',
  },
  {
    id: 'ms-sh-ch10-ig-19',
    sender: 'me',
    time: '18:39',
    text: 'Everything.',
  },
  {
    id: 'ms-sh-ch10-ig-20',
    sender: 'them',
    time: '18:40',
    delayMs: 2200,
    text: 'okay this is going to sound crazy',
  },
  {
    id: 'ms-sh-ch10-ig-21',
    sender: 'them',
    time: '18:40',
    delayMs: 1900,
    text: 'but do you want access to my phone?',
  },
  {
    id: 'ms-sh-ch10-ig-22',
    sender: 'me',
    time: '18:41',
    text: 'Huh? Up to you.',
  },
  {
    id: 'ms-sh-ch10-ig-23',
    sender: 'them',
    time: '18:42',
    delayMs: 2200,
    text: 'here is my WhatsApp—tap it and I will send everything to you there:',
    whatsappContact: {
      name: 'Minseok',
      number: '+82 10-6821-4900',
      chatId: 'minseok',
      subtitle: 'Tap to switch to WhatsApp',
    },
  },
];

export const MINSEOK_FRIEND_PROFILES: MinseokFriendProfile[] =
  loadMinseokFriendProfiles();

export const CH10_MINSEOK_WA_PDF_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-sh-ch10-wa-open',
    sender: 'me',
    time: '18:43',
    text: 'Hey, saved your number.',
  },
  {
    id: 'ms-sh-ch10-17',
    sender: 'them',
    time: '18:44',
    delayMs: 2300,
    text: 'Sending you the document I wrote up.',
    pdfAttachment: {
      id: 'minseok-friends-pdf',
      title: 'Minseok_Friends_Dossier.pdf',
      subtitle: `${MINSEOK_FRIEND_PROFILES.length} Friend Profiles · Tap to read PDF`,
    },
  },
  {
    id: 'ms-sh-ch10-18',
    sender: 'them',
    time: '18:45',
    delayMs: 1900,
    text: 'there is everything you asked me for about everyone.',
  },
  {
    id: 'ms-sh-ch10-19',
    sender: 'them',
    time: '18:46',
    delayMs: 2200,
    text: 'routines, college schedules, who hangs out with who, and the details you wanted to know.',
  },
  {
    id: 'ms-sh-ch10-20',
    sender: 'me',
    time: '18:48',
    text: "Whoa, you're fast.",
  },
  {
    id: 'ms-sh-ch10-21',
    sender: 'them',
    time: '18:49',
    delayMs: 1900,
    text: 'yeah, you underestimated me detective 😜',
  },
  {
    id: 'ms-sh-ch10-22',
    sender: 'me',
    time: '18:50',
    text: 'lol',
  },
  {
    id: 'ms-sh-ch10-23',
    sender: 'me',
    time: '18:51',
    text: "Don't get ahead of yourself. You still have a long way to go.",
  },
  {
    id: 'ms-sh-ch10-24',
    sender: 'them',
    time: '18:52',
    delayMs: 2100,
    text: 'at least now you have to take me seriously 😤',
  },
  {
    id: 'ms-sh-ch10-25',
    sender: 'them',
    time: '18:52',
    delayMs: 1800,
    text: 'go read the file already and tell me what you think',
  },
];

export const CH10_JOURNAL_AFTER_MINSEOK_SUHWAN_ADDENDUM =
  loadJournalAddendumById('ch10_minseok_suhwan') ??
  "18:42 Update: Messaged Minseok on Instagram to let him know Suhwan was arrested right in front of his grandmother and Jaehyuk. Minseok said Wooje had just texted him saying Suhwan had vanished. When he asked what I needed to know about his friends and offered access to his phone, he dropped his WhatsApp number so he could send everything directly.";

export const CH10_JOURNAL_AFTER_MINSEOK_PDF_ADDENDUM =
  loadJournalAddendumById('ch10_minseok_pdf') ??
  "18:52 Update: Moved over to WhatsApp with Minseok. Within minutes he sent over a compiled PDF covering Jihoon, Kyu, Hyunjoon, Wooje, Dohyeon, Suhwan, and Jaehyuk—laying out how they met, how close they actually are, their routines, schedules, and who hangs out with who.";

export const CH10_WANGHO_NIGHT_OPENING: WhatsAppMessage[] = [
  {
    id: 'wh-sh-night-1',
    sender: 'them',
    text: "Hi Sanghyeok!! Sorry for taking so long to reply, I just checked my phone now tonight",
    time: 'Friday, 20:14',
  },
  {
    id: 'wh-sh-night-2',
    sender: 'them',
    text: "Is everything okay over there?",
    time: 'Friday, 20:14',
  },
];

export const CH10_WANGHO_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'wh-sh-night-3',
    sender: 'me',
    text: "Wangho, another person died.",
    time: 'Friday, 20:15',
  },
  {
    id: 'wh-sh-night-4',
    sender: 'them',
    text: "WHAT?! How again??",
    time: 'Friday, 20:16',
    delayMs: 1800,
  },
  {
    id: 'wh-sh-night-5',
    sender: 'them',
    text: "Are you okay?? Were you there?? For God's sake tell me you're okay",
    time: 'Friday, 20:16',
    delayMs: 2200,
  },
  {
    id: 'wh-sh-night-6',
    sender: 'me',
    text: "I'm okay, don't worry. I only arrived after it had already happened.",
    time: 'Friday, 20:17',
  },
  {
    id: 'wh-sh-night-7',
    sender: 'me',
    text: "Where were you all day? I was trying to find you.",
    time: 'Friday, 20:18',
  },
  {
    id: 'wh-sh-night-8',
    sender: 'them',
    text: "I went out for a walk with Geumjae today",
    time: 'Friday, 20:19',
    delayMs: 2000,
  },
  {
    id: 'wh-sh-night-9',
    sender: 'them',
    text: "His parents went to Seoul for work, so I took the chance to spend some time with him and get to know him better",
    time: 'Friday, 20:20',
    delayMs: 2500,
  },
  {
    id: 'wh-sh-night-10',
    sender: 'them',
    text: "And check this out... Geumjae said that on his birth certificate it says he was born in July 2006",
    time: 'Friday, 20:21',
    delayMs: 2400,
  },
  {
    id: 'wh-sh-night-11',
    sender: 'them',
    text: "But I remember my brother was born in December 2005. That's only a few months difference, someone could have easily changed that",
    time: 'Friday, 20:22',
    delayMs: 2600,
  },
  {
    id: 'wh-sh-night-12',
    sender: 'them',
    text: "By the person who took him after the original killer died",
    time: 'Friday, 20:22',
    delayMs: 1900,
  },
  {
    id: 'wh-sh-night-13',
    sender: 'them',
    text: "But even Geumjae doesn't have clear info about where he came from. He said his mom only told him he was adopted from the shelter in late 2009, he knows nothing about his biological parents",
    time: 'Friday, 20:24',
    delayMs: 2800,
  },
  {
    id: 'wh-sh-night-14',
    sender: 'me',
    text: "That's super suspicious. The kid's mom not knowing anything like that...",
    time: 'Friday, 20:25',
  },
  {
    id: 'wh-sh-night-15',
    sender: 'me',
    text: "Or maybe she does know, she just didn't want to say, right.",
    time: 'Friday, 20:26',
  },
  {
    id: 'wh-sh-night-16',
    sender: 'me',
    text: "I'll ask the police to open a special investigation case on her.",
    time: 'Friday, 20:27',
  },
  {
    id: 'wh-sh-night-17',
    sender: 'them',
    text: "Wait... Now that you mentioned it, I remembered something",
    time: 'Friday, 20:28',
    delayMs: 2300,
  },
  {
    id: 'wh-sh-night-18',
    sender: 'them',
    text: "On the first day they moved in, when I went to welcome the new neighbors, she told me she had a son who was around my age",
    time: 'Friday, 20:29',
    delayMs: 2700,
  },
  {
    id: 'wh-sh-night-19',
    sender: 'them',
    text: "But she said he died at the beach back in 2002",
    time: 'Friday, 20:30',
    delayMs: 2100,
  },
  {
    id: 'wh-sh-night-20',
    sender: 'them',
    text: "And she said she knew the original killer, that she worked at her house around the same time, but moved away from the city way before 2008",
    time: 'Friday, 20:31',
    delayMs: 2800,
  },
  {
    id: 'wh-sh-night-21',
    sender: 'me',
    text: "My God? What do you mean?",
    time: 'Friday, 20:32',
  },
  {
    id: 'wh-sh-night-22',
    sender: 'me',
    text: "You didn't tell me this???",
    time: 'Friday, 20:32',
  },
  {
    id: 'wh-sh-night-23',
    sender: 'me',
    text: "That's super suspicious, Wangho. What if that son didn't die? He could be the killer.",
    time: 'Friday, 20:33',
  },
  {
    id: 'wh-sh-night-24',
    sender: 'them',
    text: "Ah, I thought it wasn't important... She said her son died",
    time: 'Friday, 20:34',
    delayMs: 2300,
  },
  {
    id: 'wh-sh-night-25',
    sender: 'them',
    text: "Did she really say that?",
    time: 'Friday, 20:35',
    delayMs: 1800,
  },
  {
    id: 'wh-sh-night-26',
    sender: 'them',
    text: "Sanghyeok, believe me",
    time: 'Friday, 20:35',
    delayMs: 1700,
  },
  {
    id: 'wh-sh-night-27',
    sender: 'me',
    text: "I'm not doubting you, sweetie. I just want to understand this story better, this is important.",
    time: 'Friday, 20:36',
  },
  {
    id: 'wh-sh-night-28',
    sender: 'them',
    text: "Sweetie? 😳",
    time: 'Friday, 20:37',
    delayMs: 1800,
  },
  {
    id: 'wh-sh-night-29',
    sender: 'them',
    text: "You're smart... I'm sorry, I should have told you",
    time: 'Friday, 20:38',
    delayMs: 2200,
  },
  {
    id: 'wh-sh-night-30',
    sender: 'me',
    text: "It's okay. I have to go to the police station anyway, I'll see what I can find about this.",
    time: 'Friday, 20:39',
  },
  {
    id: 'wh-sh-night-31',
    sender: 'them',
    text: "Take care...",
    time: 'Friday, 20:40',
    delayMs: 1900,
  },
  {
    id: 'wh-sh-night-32',
    sender: 'me',
    text: "You too. Please, don't disappear again.",
    time: 'Friday, 20:41',
  },
  {
    id: 'wh-sh-night-33',
    sender: 'them',
    text: "I won't... <3",
    time: 'Friday, 20:42',
    delayMs: 1900,
  },
];

export const CH10_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM =
  loadJournalAddendumById('ch10_wangho_night') ??
  "20:42 Update: After going through Minseok's files back at the dorm, Wangho finally checked his phone at 20:14. He spent the day walking with Geumjae while his parents were in Seoul for work and learned Geumjae's birth certificate lists July 2006 (only months off from Wangho's brother in December 2005) and that his mom told him he was adopted from a shelter in late 2009 with no info on his biological parents. Even more alarming, Wangho remembered Geumjae's mother told him on move-in day that she knew the original killer—having worked at her house around that time before moving away well before 2008—and claimed she had a son Wangho's age who died at the beach in 2002. If that son didn't actually die, he could be our killer. Heading to the police station to dig into her past and open a formal case.";

export const CH10_MINSEOK_SPY_OPENING: WhatsAppMessage[] = [
  {
    id: 'ms-sh-ch10-26',
    sender: 'them',
    text: "hey sanghyeok, did you read the file?",
    time: 'Friday, 21:00',
  },
];

export const CH10_MINSEOK_SPY_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-sh-ch10-27',
    sender: 'me',
    text: "Not yet. I'm going to look through it carefully now.",
    time: 'Friday, 21:02',
  },
  {
    id: 'ms-sh-ch10-28',
    sender: 'them',
    text: "Spy",
    time: 'Friday, 21:03',
    delayMs: 2200,
    media: {
      type: 'app',
      name: 'Spy',
      subtitle: 'WhatsApp Clone / Remote Sync',
    },
  },
  {
    id: 'ms-sh-ch10-29',
    sender: 'me',
    text: "What is this?",
    time: 'Friday, 21:04',
  },
  {
    id: 'ms-sh-ch10-30',
    sender: 'them',
    text: "it's an app to clone whatsapp",
    time: 'Friday, 21:05',
    delayMs: 1900,
  },
  {
    id: 'ms-sh-ch10-31',
    sender: 'them',
    text: "i'm giving you my cloned whatsapp in case u wanna read my messages and see who i'm talking to",
    time: 'Friday, 21:05',
    delayMs: 2700,
  },
  {
    id: 'ms-sh-ch10-32',
    sender: 'me',
    text: "Minseok, have you lost your mind? There's no need for that.",
    time: 'Friday, 21:06',
  },
  {
    id: 'ms-sh-ch10-33',
    sender: 'them',
    text: "but i want to help!",
    time: 'Friday, 21:07',
    delayMs: 1800,
  },
  {
    id: 'ms-sh-ch10-34',
    sender: 'me',
    text: "Do you suspect your own friends?",
    time: 'Friday, 21:08',
  },
  {
    id: 'ms-sh-ch10-35',
    sender: 'them',
    text: "not necessarily... but maybe u'll find some evidence, even if it's tiny",
    time: 'Friday, 21:09',
    delayMs: 2500,
  },
  {
    id: 'ms-sh-ch10-36',
    sender: 'me',
    text: "Fine.",
    time: 'Friday, 21:10',
  },
  {
    id: 'ms-sh-ch10-37',
    sender: 'them',
    text: "i knew u'd want it lol",
    time: 'Friday, 21:11',
    delayMs: 1900,
  },
  {
    id: 'ms-sh-ch10-38',
    sender: 'them',
    text: "after all u took my phone and saw everything right, u're really slick",
    time: 'Friday, 21:11',
    delayMs: 2300,
  },
  {
    id: 'ms-sh-ch10-39',
    sender: 'me',
    text: "I didn't see everything. Just the chats.",
    time: 'Friday, 21:12',
  },
  {
    id: 'ms-sh-ch10-40',
    sender: 'them',
    text: "hahaha yeah right! u don't have to act all morally upright when i already know u're a stalker",
    time: 'Friday, 21:14',
    delayMs: 2600,
  },
  {
    id: 'ms-sh-ch10-41',
    sender: 'me',
    text: "I'm not a stalker, I'm working. You're the stalker.",
    time: 'Friday, 21:15',
  },
  {
    id: 'ms-sh-ch10-42',
    sender: 'them',
    text: "maybe 😜",
    time: 'Friday, 21:16',
    delayMs: 1800,
  },
];

export const CH10_JOURNAL_AFTER_MINSEOK_SPY_ADDENDUM =
  loadJournalAddendumById('ch10_minseok_spy') ??
  "21:16 Update: Minseok messaged again at 21:00 asking if I had read his file and ended up sending me 'Spy'—a cloned remote-sync app mirroring his own WhatsApp chats—so I can check his conversations whenever I want. He even teased that he knows I looked through his phone earlier, calling me slick and a stalker while offering full access to help dig up any leads among his friends.";

export const CH11_MINSEOK_WOOJE_OPENING: WhatsAppMessage[] = [
  {
    id: 'ms-wj-ch10-1',
    sender: 'them',
    text: 'minseok are u there??',
    time: 'Saturday, 10:54',
  },
  {
    id: 'ms-wj-ch10-2',
    sender: 'them',
    text: 'jaehyuk told me what happened to suhwan',
    time: 'Saturday, 10:54',
  },
];

export const CH11_MINSEOK_WOOJE_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-wj-ch10-3',
    sender: 'me',
    text: 'Just tell me, what happened??',
    time: 'Saturday, 10:55',
    delayMs: 1400,
  },
  {
    id: 'ms-wj-ch10-4',
    sender: 'them',
    text: 'he said suhwan was arrested because someone reported he was committing muggings in the street at night',
    time: 'Saturday, 10:56',
    delayMs: 2200,
  },
  {
    id: 'ms-wj-ch10-5',
    sender: 'them',
    text: 'except the police transport was ambushed—there was one officer in the front cruiser with suhwan and two others in the back cruiser a few meters behind, and all three officers were killed',
    time: 'Saturday, 10:57',
    delayMs: 2100,
  },
  {
    id: 'ms-wj-ch10-6',
    sender: 'them',
    text: 'now suhwan is missing',
    time: 'Saturday, 10:57',
    delayMs: 1500,
  },
  {
    id: 'ms-wj-ch10-7',
    sender: 'them',
    text: 'the police think he somehow killed all three officers and ran off',
    time: 'Saturday, 10:58',
    delayMs: 1900,
  },
  {
    id: 'ms-wj-ch10-8',
    sender: 'them',
    text: 'but suhwan would never do that, right??',
    time: 'Saturday, 10:59',
    delayMs: 1800,
  },
  {
    id: 'ms-wj-ch10-9',
    sender: 'me',
    text: "of course not, Wooje. Of course it wasn't him.",
    time: 'Saturday, 11:00',
    delayMs: 1700,
  },
  {
    id: 'ms-wj-ch10-10',
    sender: 'me',
    text: 'he was handcuffed in the front car, how was he supposed to shoot three armed officers across two cruisers?! that makes zero sense.',
    time: 'Saturday, 11:01',
    delayMs: 2200,
  },
  {
    id: 'ms-wj-ch10-11',
    sender: 'them',
    text: "yeah... i know he wouldn't do something like that",
    time: 'Saturday, 11:02',
    delayMs: 1800,
  },
  {
    id: 'ms-wj-ch10-12',
    sender: 'them',
    text: 'everything is so weird... my chest feels so heavy right now',
    time: 'Saturday, 11:03',
    delayMs: 2000,
  },
  {
    id: 'ms-wj-ch10-13',
    sender: 'me',
    text: 'no, everything is going to be okay.',
    time: 'Saturday, 11:04',
    delayMs: 1600,
  },
  {
    id: 'ms-wj-ch10-14',
    sender: 'me',
    text: "ah shit I can't believe suhwan is missing my god I can't deal with another missing person..",
    time: 'Saturday, 11:05',
    delayMs: 2300,
  },
  {
    id: 'ms-wj-ch10-15',
    sender: 'them',
    text: 'do you think... he died?',
    time: 'Saturday, 11:06',
    delayMs: 1800,
  },
  {
    id: 'ms-wj-ch10-16',
    sender: 'me',
    text: "no, he didn't die, let's not think about that.",
    time: 'Saturday, 11:07',
    delayMs: 1900,
  },
];

export const CH11_JOURNAL_ENTRY: JournalEntry =
  loadJournalEntryById('j35') ?? {
    id: 'j35',
    title: 'Day 11 — Spy Feed: Suhwan Missing',
    date: 'Saturday, Oct 31',
    body: "At 10:54 AM, Minseok's cloned WhatsApp lit up on the Spy app. Wooje messaged Minseok in panic saying Jaehyuk told him Suhwan was arrested last night for alleged street muggings—only for the two-cruiser police transport to be ambushed, leaving three officers dead (one in the front cruiser with Suhwan and two others in the back cruiser a few meters behind) and Suhwan missing. Police suspect Suhwan killed all three officers and fled, but Minseok pointed out he was handcuffed inside the front car. Wait—I watched Suhwan get arrested outside his house at 18:22 yesterday, and now he's gone just like Kwanghee. Did the Bunny Killer intercept the police transport?",
  };

export const CH11_JOURNAL_AFTER_SUHWAN_X_ADDENDUM =
  loadJournalAddendumById('ch11_suhwan_x') ??
  "11:09 Update: After reading Wooje and Minseok's messages about Suhwan vanishing, something clicked and I checked Suhwan's X profile. Scrolling back 330 days, I found a post where Suhwan wrote that he was registered way later because his grandma supposedly 'lost' his birth certificate—and Jihoon joked asking how anyone loses a whole birth certificate. Geumjae's birth certificate was altered from December 2005 to July 2006. Now Suhwan turns out to have been registered late too. I screenshotted the post immediately. Could Suhwan be connected to the 2008 missing children?!";

export const CH11_PRECINCT_EUNHEE_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch11-precinct-eunhee') ?? {
    id: 'narration-ch11-precinct-eunhee',
    chapter: 11,
    title: "Central Precinct — Shin Eunhee's Request",
    location: 'Central Precinct',
    dateTime: 'Sat, Oct 31 · 11:35',
    summary:
      "Sitting at his precinct desk piecing together Geumjae's altered birth dates, late adoption, Shin Eunhee's 2002 beach tragedy, and Suhwan's late birth registration and disappearance, Sanghyeok hears Shin Eunhee in the lobby demanding a restraining order against Wangho and calmly intervenes with Inspector Kang to bring her in for questioning.",
    beats: [],
  };

export const CH11_PRECINCT_EUNHEE_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH11_PRECINCT_EUNHEE_NARRATION_MEMO.beats;

export const CH11_EUNHEE_INTERROGATION_RECORDING: VoiceRecordingItem =
  loadRecordingScript('chapter11_eunhee_interrogation') ?? {
    id: 'chapter11_eunhee_interrogation',
    title: 'Central Precinct — Shin Eunhee Statement',
    date: 'Sat, Oct 31 · 11:44',
    durationSeconds: 118,
    lines: [],
  };

export const CH11_JOURNAL_AFTER_EUNHEE_ADDENDUM =
  loadJournalAddendumById('ch11_eunhee') ??
  "11:46 Update: Back at the precinct connecting the birth certificate discrepancies and Suhwan's disappearance, I overheard Geumjae's adoptive mother—Shin Eunhee—in the main hall demanding to keep her restraining order against Wangho. I stepped out and quietly suggested Inspector Kang review her file with me before letting her walk away. During questioning, she insisted Geumjae's late 2009 adoption was completely legal and claimed her biological son's body was never found at the beach in 2002—saying she'd rather believe he drowned than think someone evil took him. She felt zero empathy for Wangho and still wanted the order upheld even if DNA proves Geumjae is his brother. The moment Kang told her Geumjae is an adult and she has no legal authority to block him from seeing Wangho, Eunhee snapped, threw out the order, and threatened to pack up and leave town immediately.";

export const CH11_AFTER_EUNHEE_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch11-after-eunhee') ?? {
    id: 'narration-ch11-after-eunhee',
    chapter: 11,
    title: 'Central Precinct — Behind the Two-Way Mirror',
    location: 'Central Precinct',
    dateTime: 'Sat, Oct 31 · 11:48',
    summary:
      "After Shin Eunhee storms out of the precinct, Sanghyeok steps out from behind the two-way mirror to share his theory about Eunhee's past, her missing 2002 son, and why letting her pack and leave town under surveillance—after learning she moved back a week before the garage fire—may expose who she is hiding.",
    beats: [],
  };

export const CH11_AFTER_EUNHEE_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH11_AFTER_EUNHEE_NARRATION_MEMO.beats;

export const CH11_JOURNAL_AFTER_KANG_ANALYSIS_ADDENDUM =
  loadJournalAddendumById('ch11_kang_analysis') ??
  "11:48 Update: After Eunhee stormed out, I stepped out from behind the two-way mirror and laid out the timeline for Inspector Kang—what if she didn't just lose a child in 2002, what if she took Wangho's brother too, and her biological son is alive and behind the killings? Kang decided to let her leave under unmarked police surveillance so she lowers her guard and makes a mistake. Worse, housing registry records show Eunhee was the very last resident to move back onto that block—just one week before the band garage arson started the murders again. When I asked about her missing son's birth certificate, Kang said she claimed she destroyed all his documents years ago. Before turning back to his desk, Kang looked at me and remarked how easy it is for anyone to lie about their real age on paper—just like me.";

export const CH11_WANGHO_AFTERNOON_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'wh-sh-ch11-1',
    sender: 'me',
    text: 'Wangho, I need to talk to you.',
    time: 'Saturday, 16:15',
  },
  {
    id: 'wh-sh-ch11-2',
    sender: 'them',
    text: 'My God sanghyeok',
    time: 'Saturday, 16:15',
    delayMs: 320,
  },
  {
    id: 'wh-sh-ch11-3',
    sender: 'them',
    text: "Geumjae just texted me saying they're leaving town...",
    time: 'Saturday, 16:16',
    delayMs: 1850,
  },
  {
    id: 'wh-sh-ch11-4',
    sender: 'them',
    text: 'His mom freaked out out of nowhere and told him to pack his bags right now',
    time: 'Saturday, 16:16',
    delayMs: 2100,
  },
  {
    id: 'wh-sh-ch11-5',
    sender: 'them',
    text: "I'm panicking, if they leave I'll never be able to talk to him again",
    time: 'Saturday, 16:17',
    delayMs: 2050,
  },
  {
    id: 'wh-sh-ch11-6',
    sender: 'me',
    text: "Everything is going to be okay, don't panic.",
    time: 'Saturday, 16:18',
  },
  {
    id: 'wh-sh-ch11-7',
    sender: 'me',
    text: "The police already know she's trying to leave, and an unmarked car is going to follow her every move.",
    time: 'Saturday, 16:19',
  },
  {
    id: 'wh-sh-ch11-8',
    sender: 'them',
    text: 'Wait... The police are after her?? What do you mean?',
    time: 'Saturday, 16:20',
    delayMs: 2100,
  },
  {
    id: 'wh-sh-ch11-9',
    sender: 'me',
    text: 'She was at the police station a little while ago. The focus has now shifted to this story about her biological son.',
    time: 'Saturday, 16:21',
  },
  {
    id: 'wh-sh-ch11-10',
    sender: 'me',
    text: 'You told me she said this son was around your age, right?',
    time: 'Saturday, 16:22',
  },
  {
    id: 'wh-sh-ch11-11',
    sender: 'me',
    text: "She didn't say exactly what year he was born, but that raises serious suspicions.",
    time: 'Saturday, 16:23',
  },
  {
    id: 'wh-sh-ch11-12',
    sender: 'them',
    text: 'Suspicions of what?? Do u think that son is alive?',
    time: 'Saturday, 16:24',
    delayMs: 2000,
  },
  {
    id: 'wh-sh-ch11-13',
    sender: 'me',
    text: "If he didn't actually die back, the age range matches some suspects on our suspects list.",
    time: 'Saturday, 16:25',
  },
  {
    id: 'wh-sh-ch11-14',
    sender: 'me',
    text: 'Dohyeon, Hyunjoon, Junho, Jaehyuk, the reporter Kiin, Siwoo, Jinseong, Jiu... and me.',
    time: 'Saturday, 16:26',
  },
  {
    id: 'wh-sh-ch11-15',
    sender: 'me',
    text: 'Any of them could fit into this. Of course, anyone could be lying about their age on paper, but I think we can work with this hypothesis for now.',
    time: 'Saturday, 16:27',
  },
  {
    id: 'wh-sh-ch11-16',
    sender: 'them',
    text: 'So one of our acquaintances could be her son? Gosh,',
    time: 'Saturday, 16:28',
    delayMs: 2200,
  },
  {
    id: 'wh-sh-ch11-17',
    sender: 'me',
    text: "That's what we're investigating. That's why I need you to stay calm and not try to confront Eunhee or Geumjae right now, okay?",
    time: 'Saturday, 16:29',
  },
  {
    id: 'wh-sh-ch11-18',
    sender: 'me',
    text: "Let the police do the field work. Promise me you'll take care of yourself.",
    time: 'Saturday, 16:30',
  },
  {
    id: 'wh-sh-ch11-19',
    sender: 'them',
    text: 'Okay, I promise... I just wish you could come here right now...',
    time: 'Saturday, 16:31',
    delayMs: 2100,
  },
  {
    id: 'wh-sh-ch11-21',
    sender: 'me',
    text: "I really wish I could be there with you too. But we'll see each other very soon, okay? It won't take long.",
    time: 'Saturday, 16:32',
  },
  {
    id: 'wh-sh-ch11-27',
    sender: 'me',
    text: 'Wangho, can you send me the file for the DNA test? Please?',
    time: 'Saturday, 16:33',
  },
  {
    id: 'wh-sh-ch11-28',
    sender: 'me',
    text: "You got it online, didn't you?",
    time: 'Saturday, 16:33',
  },
  {
    id: 'wh-sh-ch11-29',
    sender: 'them',
    text: 'Yes, I received an email from the clinic',
    time: 'Saturday, 16:34',
    delayMs: 1850,
  },
  {
    id: 'wh-sh-ch11-30',
    sender: 'them',
    text: '',
    time: 'Saturday, 16:35',
    delayMs: 1650,
    pdfAttachment: {
      id: 'wangho-dna-pdf-1',
      title: 'GGUH_DNA_Report_Page1.pdf',
      subtitle: 'Full Siblings DNA Analysis · Page 1 · Tap to view & zoom',
    },
  },
  {
    id: 'wh-sh-ch11-31',
    sender: 'them',
    text: '',
    time: 'Saturday, 16:35',
    delayMs: 1450,
    pdfAttachment: {
      id: 'wangho-dna-pdf-2',
      title: 'GGUH_DNA_Report_Page2.pdf',
      subtitle: 'Full Siblings DNA Analysis · Page 2 · Tap to view & zoom',
    },
  },
  {
    id: 'wh-sh-ch11-22',
    sender: 'me',
    text: 'Thank you.',
    time: 'Saturday, 16:36',
    delayMs: 1900,
  },
  {
    id: 'wh-sh-ch11-23',
    sender: 'them',
    text: 'I feel so stressed with this whole nightmare hanging over our heads',
    time: 'Saturday, 16:37',
    delayMs: 2200,
  },
  {
    id: 'wh-sh-ch11-24',
    sender: 'me',
    text: "I promise you that as soon as I solve this, we'll go somewhere you like.",
    time: 'Saturday, 16:38',
  },
  {
    id: 'wh-sh-ch11-25',
    sender: 'me',
    text: "Lock the door well and don't open it for anyone until I get there. Let me know if anything happens.",
    time: 'Saturday, 16:39',
  },
  {
    id: 'wh-sh-ch11-26',
    sender: 'them',
    text: "I will lock it. Let me know when u're on your way... take care.",
    time: 'Saturday, 16:40',
    delayMs: 1950,
  },
];

export const WANGHO_DNA_PDF_PAGES = [
  {
    id: 'wangho-dna-pdf-1',
    label: 'Page 1',
    fileName: 'GGUH_DNA_Report_Page1.pdf',
    imageUrl:
      resolveAssetUrl('/assets/media/Prancheta_1-100_bba633b9.jpg') ??
      '/assets/media/Prancheta_1-100_bba633b9.jpg',
  },
  {
    id: 'wangho-dna-pdf-2',
    label: 'Page 2',
    fileName: 'GGUH_DNA_Report_Page2.pdf',
    imageUrl:
      resolveAssetUrl('/assets/media/Prancheta_2-100_53c691e6.jpg') ??
      '/assets/media/Prancheta_2-100_53c691e6.jpg',
  },
];

export const CH11_JOURNAL_AFTER_WANGHO_AFTERNOON_ADDENDUM =
  loadJournalAddendumById('ch11_wangho_afternoon') ??
  "16:40 Update: At 16:15, right as I reached out to Wangho, he messaged at the exact same instant in a panic—Geumjae had just texted him that Shin Eunhee snapped and ordered him to pack his bags to leave town. I calmed Wangho down and explained that Eunhee came by the precinct earlier and that an unmarked police cruiser is already set to tail her every move. When I laid out our suspicion that her biological son from 2002 might still be alive—fitting the 26–29 age range on our dossiers (Dohyeon, Hyunjoon, Junho, Sohee, Jaehyuk, Kiin, Minah, Siwoo, Haeun, Jinseong, Jiu, and Kwanghee), though anyone can falsify an age on paper—Wangho realized how close to home this hits. Made him promise not to confront Eunhee or Geumjae, keep his doors locked until I get there, and promised that once this nightmare ends we will finally go out somewhere quiet together. Before ending the chat, I asked him to send over the clinic's online DNA test file, and he forwarded both pages of the GGUH Labs full-siblings DNA analysis report.";

export const CH11_MINSEOK_INVESTIGATE_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch11-1',
    sender: 'me',
    text: 'Minseok, you there? I need your help with something only you can pull off, this is your shot.',
    time: 'Saturday, 18:23',
  },
  {
    id: 'sh-ms-ch11-2',
    sender: 'them',
    text: "yeah, i'm here. what do you need?",
    time: 'Saturday, 18:23',
    delayMs: 1200,
  },
  {
    id: 'sh-ms-ch11-3',
    sender: 'me',
    text: 'Jihoon.',
    time: 'Saturday, 18:24',
  },
  {
    id: 'sh-ms-ch11-5',
    sender: 'me',
    text: "Hit him up casually. Ask Jihoon if he knows what Suhwan was getting into or where he's hiding.",
    time: 'Saturday, 18:25',
  },
  {
    id: 'sh-ms-ch11-6',
    sender: 'me',
    text: "And while he's open, slip Siwoo into the chat. Make it sound like casual concern. Mention you heard Siwoo was seen at the hospital and ask if he's sick or on meds.",
    time: 'Saturday, 18:26',
  },
  {
    id: 'sh-ms-ch11-7',
    sender: 'them',
    text: "siwoo at the hospital? meds? alright, i'll probe jihoon and see what he says.",
    time: 'Saturday, 18:27',
    delayMs: 2100,
  },
  {
    id: 'sh-ms-ch11-8',
    sender: 'me',
    text: "Good. Don't press too hard, just play the concerned friend and let him drop the details on his own. I know I can count on you for this.",
    time: 'Saturday, 18:28',
  },
];

export const CH11_JOURNAL_AFTER_MINSEOK_INVESTIGATE_ADDENDUM =
  loadJournalAddendumById('ch11_minseok_investigate') ??
  "18:28 Update: After calming Wangho down earlier, I decided to put Minseok's offer to work and enter full investigative mode. I messaged Minseok at 18:23 instructing him to casually reach out to Jihoon—first to feel out what Suhwan had been mixed up in or where he might be hiding, and then to slip in a question about Siwoo supposedly being spotted at the hospital and whether he is sick or on heavy medication. Minseok agreed to probe Jihoon right away while I monitor the conversation through Spy.";

export const CH11_KANG_FATHER_MAIL_SCRIPT: MailScriptedCompose =
  loadComposeMailById('ch11-mail-kang-father') ?? {
    id: 'ch11-mail-kang-father',
    to: 'kang.minhyeok@ggpd.gov.kr',
    subject: "Urgent: Approach Geumjae's Father About Their Biological Son",
    time: '18:29',
    body: `Inspector Kang,\n\nSince Shin Eunhee claimed she destroyed all of her biological son's documents and is already packing up to leave town, we need another angle right away.\n\nCould you approach Geumjae's father separately—away from Eunhee—and push him hard to get information about their biological son?\n\nWe need to know the boy's real birth year, whether any photos or medical and birth records survived without Eunhee knowing, what actually happened at the beach in 2002, and if his father ever noticed Eunhee hiding anything or contacting someone behind his back.\n\nPlease press him on this before she pulls the whole family out of Gyeong-gwan. Getting solid information about their biological son right now is crucial.\n\nLee Sanghyeok`,
  };

export const CH11_JOURNAL_AFTER_KANG_FATHER_MAIL_ADDENDUM =
  loadJournalAddendumById('ch11_kang_father_mail') ??
  "18:29 Update: Right after putting Minseok onto Jihoon, I realized we cannot let Shin Eunhee slip out of town while claiming all her missing son's documents were destroyed. I emailed Inspector Kang urging him to approach Geumjae's father separately and push him hard for information about their biological son—his real birth year, any hidden records or photos, and what really happened in 2002—because getting answers on that boy right now is crucial.";

export const CH11_MINSEOK_JIHOON_OPENING: WhatsAppMessage[] = [
  {
    id: 'ms-jh-ch11-1',
    sender: 'me',
    text: 'hey jihoon, where are you at today? hope everything is alright with you',
    time: 'Saturday, 18:30',
    read: true,
  },
];

export const CH11_MINSEOK_JIHOON_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-jh-ch11-2',
    sender: 'me',
    text: "i'm trying to process everything that's going on with suhwan... it's honestly driving me crazy. do you have any idea what he was getting into or where he is right now?",
    time: 'Saturday, 18:30',
    delayMs: 950,
  },
  {
    id: 'ms-jh-ch11-3',
    sender: 'them',
    text: 'dude, i actually managed to get in touch with suhwan just a little bit ago',
    time: 'Saturday, 18:32',
    delayMs: 2100,
  },
  {
    id: 'ms-jh-ch11-4',
    sender: 'them',
    text: 'mingyu and i are literally on our way to meet up with him right now',
    time: 'Saturday, 18:32',
    delayMs: 1750,
  },
  {
    id: 'ms-jh-ch11-5',
    sender: 'me',
    text: 'oh my god seriously??? where are you guys meeting him?? is he safe?',
    time: 'Saturday, 18:33',
    delayMs: 1650,
  },
  {
    id: 'ms-jh-ch11-6',
    sender: 'them',
    text: "i'm not gonna tell you where it is, man. just stay put at home and keep quiet with wooje",
    time: 'Saturday, 18:34',
    delayMs: 2050,
  },
  {
    id: 'ms-jh-ch11-7',
    sender: 'them',
    text: "there's already way too many people dragged into this mess and things are gonna go terribly wrong if everyone shows up together",
    time: 'Saturday, 18:34',
    delayMs: 2200,
  },
  {
    id: 'ms-jh-ch11-8',
    sender: 'me',
    text: 'alright, i get it... but is he actually okay at least? is he injured or anything?',
    time: 'Saturday, 18:35',
    delayMs: 1700,
  },
  {
    id: 'ms-jh-ch11-9',
    sender: 'them',
    text: "i think so, he sounded fine enough. we're bringing some food and supplies over to him right now",
    time: 'Saturday, 18:36',
    delayMs: 2000,
  },
  {
    id: 'ms-jh-ch11-10',
    sender: 'me',
    text: "ah, that's a relief... by the way, does mingyu know if siwoo is sick or taking any heavy medication? cause i could swear someone saw him acting weird at the hospital the other day",
    time: 'Saturday, 18:37',
    delayMs: 2100,
  },
  {
    id: 'ms-jh-ch11-11',
    sender: 'them',
    text: "siwoo at the hospital?? man i have no clue, i haven't heard a single thing about that??",
    time: 'Saturday, 18:38',
    delayMs: 1950,
  },
  {
    id: 'ms-jh-ch11-12',
    sender: 'them',
    text: "look i'm heading out right now to meet suhwan, i'll text you back later once we finish up",
    time: 'Saturday, 18:39',
    delayMs: 1900,
  },
];

export const CH11_JOURNAL_AFTER_SPY_JIHOON_ADDENDUM =
  loadJournalAddendumById('ch11_spy_jihoon') ??
  "18:39 Update: Monitoring Minseok's cloned WhatsApp live via Spy paid off. At 18:30, Minseok messaged Jihoon asking about Suhwan—and Jihoon admitted he had just spoken with Suhwan and is currently on his way with Mingyu to meet him and bring food and supplies. Jihoon refused to share the location and warned Minseok to stay put with Wooje. When Minseok slipped in the question about Siwoo acting strange at the hospital or taking heavy medication, Jihoon claimed he had no clue and had never heard anything about that before heading out to meet Suhwan.";

export const CH11_MINSEOK_KYU_OPENING: WhatsAppMessage[] = [
  {
    id: 'ky-ms-ch11-1',
    sender: 'them',
    text: "minseok, seriously.. i'm really worried about you",
    time: 'Saturday, 18:40',
  },
  {
    id: 'ky-ms-ch11-2',
    sender: 'them',
    text: 'jihoon just vanished too, not answering anything. where the hell did you two disappear to? where are you?',
    time: 'Saturday, 18:40',
  },
];

export const CH11_MINSEOK_KYU_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ky-ms-ch11-3',
    sender: 'me',
    text: "calm down, kyu, don't worry like that. jihoon and i know how to handle ourselves",
    time: 'Saturday, 18:41',
    delayMs: 1450,
  },
  {
    id: 'ky-ms-ch11-4',
    sender: 'them',
    text: "how am i supposed to not worry??? there's a damn guy lurking around my house right now",
    time: 'Saturday, 18:41',
    delayMs: 1950,
  },
  {
    id: 'ky-ms-ch11-5',
    sender: 'me',
    text: 'what??? what do you mean lurking? who is it, kyu?',
    time: 'Saturday, 18:42',
    delayMs: 1500,
  },
  {
    id: 'ky-ms-ch11-6',
    sender: 'them',
    text: "i think it's that dohyeon guy...",
    time: 'Saturday, 18:42',
    delayMs: 1750,
  },
  {
    id: 'ky-ms-ch11-7',
    sender: 'me',
    text: "oh god. i'm heading over there right now, lock everything",
    time: 'Saturday, 18:43',
    delayMs: 1550,
  },
  {
    id: 'ky-ms-ch11-8',
    sender: 'them',
    text: "NO! you don't need to come minseok, it's way too dangerous",
    time: 'Saturday, 18:43',
    delayMs: 1850,
  },
  {
    id: 'ky-ms-ch11-9',
    sender: 'me',
    text: "now is not the time for anyone to be alone, kyu. it's worse if you stay isolated there",
    time: 'Saturday, 18:44',
    delayMs: 1800,
  },
  {
    id: 'ky-ms-ch11-10',
    sender: 'them',
    text: "i just don't want you getting hurt because of me",
    time: 'Saturday, 18:44',
    delayMs: 1750,
  },
  {
    id: 'ky-ms-ch11-11',
    sender: 'me',
    text: "nobody's getting hurt. there'll be two of us",
    time: 'Saturday, 18:45',
    delayMs: 1550,
  },
  {
    id: 'ky-ms-ch11-12',
    sender: 'them',
    text: "minseok you don't even know if the guy has a gun, shit",
    time: 'Saturday, 18:45',
    delayMs: 1950,
  },
  {
    id: 'ky-ms-ch11-13',
    sender: 'me',
    text: "yeah, and he doesn't know if I HAVE a gun either",
    time: 'Saturday, 18:46',
    delayMs: 1750,
  },
  {
    id: 'ky-ms-ch11-14',
    sender: 'them',
    text: '????',
    time: 'Saturday, 18:46',
    delayMs: 1150,
  },
  {
    id: 'ky-ms-ch11-15',
    sender: 'them',
    text: 'what do you mean minseok??????????',
    time: 'Saturday, 18:46',
    delayMs: 1550,
  },
];

export const CH11_JOURNAL_AFTER_SPY_KYU_ADDENDUM =
  loadJournalAddendumById('ch11_spy_kyu') ??
  "18:46 Update: At 18:40, right after Jihoon stopped replying, Kyu messaged Minseok on Spy in a panic—saying Jihoon vanished too and that Dohyeon is lurking outside Kyu's house right now. Minseok immediately said he was heading over, insisting nobody should be left alone. When Kyu warned that Dohyeon might have a gun, Minseok fired back: 'yeah, and he doesn't know if I HAVE a gun either.' Wait—Minseok has a gun?!";

export const CH11_MINSEOK_KYU_ALERT_OPENING: WhatsAppMessage[] = [
  {
    id: 'ms-sh-ch11-kyu-1',
    sender: 'them',
    text: "sanghyeok, did you see the messages? dohyeon is outside kyu's house right now.",
    time: 'Saturday, 18:47',
  },
];

export const CH11_MINSEOK_KYU_ALERT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-sh-ch11-kyu-2',
    sender: 'me',
    text: 'I saw it. Minseok, listen to me very carefully right now.',
    time: 'Saturday, 18:47',
  },
  {
    id: 'ms-sh-ch11-kyu-3',
    sender: 'me',
    text: 'Do NOT attempt to play the hero. If Dohyeon is really the killer, you heading there blind is exactly what he wants.',
    time: 'Saturday, 18:48',
  },
  {
    id: 'ms-sh-ch11-kyu-4',
    sender: 'them',
    text: "i'm already on my way, kyu is terrified and isolated, i'm not leaving him alone with that guy outside, im not letting another person I love die",
    time: 'Saturday, 18:48',
    delayMs: 2100,
  },
  {
    id: 'ms-sh-ch11-kyu-5',
    sender: 'me',
    text: "I know you're worried, but you need to keep a clear head. If you go, stick together with Kyu inside. Lock every entrance and don't engage him under any circumstances.",
    time: 'Saturday, 18:49',
  },
  {
    id: 'ms-sh-ch11-kyu-6',
    sender: 'me',
    text: "I'm currently trying to track down Jihoon and Mingyu. If I pivot to Kyu's place now, we risk losing the lead on Suhwan completely.",
    time: 'Saturday, 18:49',
  },
  {
    id: 'ms-sh-ch11-kyu-7',
    sender: 'them',
    text: 'forget suhwan for a second! he’s fine with jihoon, if the Bunny Killer breaks in, kyu is dead. what do you want me to do?',
    time: 'Saturday, 18:50',
    delayMs: 2050,
  },
  {
    id: 'ms-sh-ch11-kyu-8',
    sender: 'me',
    text: 'Call the cops.',
    time: 'Saturday, 18:50',
  },
  {
    id: 'ms-sh-ch11-kyu-9',
    sender: 'them',
    text: 'aahhh hyung, the cops are useless! they let hyeonjun DIE in HIS HOUSE while there were GUARDS there, I DONT TRUST THEM',
    time: 'Saturday, 18:50',
    delayMs: 2000,
  },
  {
    id: 'ms-sh-ch11-kyu-10',
    sender: 'me',
    text: 'Going in yourself without authority is suicide. By the way, what was that line to Kyu? Do you actually have a gun on you, Minseok?',
    time: 'Saturday, 18:51',
  },
  {
    id: 'ms-sh-ch11-kyu-11',
    sender: 'them',
    text: "i'm not telling you that.",
    time: 'Saturday, 18:51',
    delayMs: 1450,
  },
  {
    id: 'ms-sh-ch11-kyu-12',
    sender: 'me',
    text: "How do you expect me to trust you or let you handle this if you're keeping secrets and walking straight into a trap?",
    time: 'Saturday, 18:52',
  },
  {
    id: 'ms-sh-ch11-kyu-13',
    sender: 'them',
    text: "fine! i don't have one, okay?? but nobody needs to know that. bluffing is better than sitting around waiting to get slaughtered.",
    time: 'Saturday, 18:52',
    delayMs: 2150,
  },
  {
    id: 'ms-sh-ch11-kyu-14',
    sender: 'me',
    text: "You go cover Kyu. I'll continue searching this sector for Jihoon. The moment you get inside, update me. And don't do anything stupid.",
    time: 'Saturday, 18:53',
  },
  {
    id: 'ms-sh-ch11-kyu-15',
    sender: 'them',
    text: "just find jihoon quickly. if anything goes wrong here, I'm calling you first.",
    time: 'Saturday, 18:53',
    delayMs: 1850,
  },
];

export const CH11_JOURNAL_AFTER_MINSEOK_KYU_ALERT_ADDENDUM =
  loadJournalAddendumById('ch11_minseok_kyu_alert') ??
  "18:53 Update: At 18:47, Minseok messaged me on WhatsApp in a panic asking if I saw Kyu's texts about Dohyeon lurking outside. I warned him not to play the hero or walk into a trap, told him to stick with Kyu inside with everything locked, and urged him to call the police—but Minseok snapped that he doesn't trust the cops after they let Hyeonjun die in his dorm even with guards posted. When I pressed him on whether he actually had a gun, he admitted he was bluffing to keep Dohyeon scared. Since I'm still tracking Jihoon and Mingyu's trail to Suhwan, we split up: Minseok is covering Kyu and promised to update me as soon as he gets inside—or call me first if anything goes wrong.";

export const CH11_KYU_RESCUE_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch11-kyu-rescue') ?? {
    id: 'narration-ch11-kyu-rescue',
    chapter: 11,
    title: "Kyu's House — The Ambush & The Woods",
    location: "Kyu's House · Edge of the Woods",
    dateTime: 'Sat, Oct 31 · 19:30',
    summary:
      "After searching fruitlessly for Suhwan's route, Sanghyeok receives a muted pocket call from Minseok inside Kyu's bathroom as the Bunny Killer breaks down the door—only for Dohyeon to intervene before chasing the killer out the upper-floor window into the woods.",
    beats: [],
  };

export const CH11_KYU_RESCUE_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH11_KYU_RESCUE_NARRATION_MEMO.beats;

export const CH11_JOURNAL_AFTER_KYU_RESCUE_ADDENDUM =
  loadJournalAddendumById('ch11_kyu_rescue') ??
  "19:43 Update: After driving the route between Suhwan's house and the municipal jail with no trace of Jihoon or Mingyu, Minseok's incoming pocket call dragged me straight into an emergency at Kyu's house. Over the line, I heard the Bunny Killer smash down the locked bathroom door where Minseok and Kyu were hiding—before a heavy blow hit the floor and Dohyeon's voice told them to run downstairs and call the police. I screeched up outside just in time to see the Bunny Killer leap from the upper window into the woods with Dohyeon sprinting right after him. Kyu and Minseok broke into a furious argument on the sidewalk before I forced Minseok to stay with Kyu and take him straight to the police station rather than running blind into the dark woods after a killer and someone we don't even know is truly on our side.";

export const CH11_MINSEOK_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch11-16',
    sender: 'me',
    text: 'Minseok, are you at the police station with Kyu?',
    time: 'Saturday, 23:14',
  },
  {
    id: 'sh-ms-ch11-17',
    sender: 'them',
    text: "yes, we're here. did you find anything? did you find dohyeon?",
    time: 'Saturday, 23:15',
    delayMs: 1850,
  },
  {
    id: 'sh-ms-ch11-18',
    sender: 'me',
    hesitationDraft: 'We found a body...',
    text: "We didn't find the Bunny Killer.",
    time: 'Saturday, 23:17',
  },
  {
    id: 'sh-ms-ch11-23',
    sender: 'me',
    text: 'Im on my way to the station',
    time: 'Saturday, 23:20',
  },
];

export const CH11_JOURNAL_AFTER_NIGHT_MINSEOK_ADDENDUM =
  loadJournalAddendumById('ch11_night_minseok') ??
  "23:20 Update: Hours of searching the woods turned up no sign of the Bunny Killer, though we found a body near the entrance of the trees. Knowing it would only push Minseok deeper into panic, I deleted that part before sending it and only told him we didn't find the Bunny Killer and that I was on my way to the station.";

export const CH11_WANGHO_NIGHT_OPENING: WhatsAppMessage[] = [
  {
    id: 'wh-sh-ch11-night-1',
    sender: 'them',
    text: 'Sanghyeok, are you okay? How are you holding up?',
    time: 'Saturday, 23:25',
  },
];

export const CH11_WANGHO_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'wh-sh-ch11-night-2',
    sender: 'me',
    text: "I'm fine. I'm already back home.",
    time: 'Saturday, 23:27',
  },
  {
    id: 'wh-sh-ch11-night-3',
    sender: 'them',
    text: 'I have this awful gut feeling tonight... and I saw the neighbors really packing up their stuff',
    time: 'Saturday, 23:28',
    delayMs: 1950,
  },
  {
    id: 'wh-sh-ch11-night-4',
    sender: 'them',
    text: 'Geumjae texted me earlier saying he was gonna try to stay and get a spot in the college dorms, but his mom is using all these murders as an excuse to get them out of town',
    time: 'Saturday, 23:29',
    delayMs: 2450,
  },
  {
    id: 'wh-sh-ch11-night-5',
    sender: 'them',
    text: "And honestly he can't even argue back... the university isn't even functioning properly right now anyway, so he has zero leverage to fight it",
    time: 'Saturday, 23:30',
    delayMs: 2250,
  },
  {
    id: 'wh-sh-ch11-night-6',
    sender: 'me',
    text: "Even if he moves to another city, it won't be the end. You'll still be able to talk and see each other from time to time.",
    time: 'Saturday, 23:32',
  },
  {
    id: 'wh-sh-ch11-night-7',
    sender: 'them',
    text: 'I know... I just wanted to spend more time with him. I wanted to bring him over to move in with me eventually. This house is ours',
    time: 'Saturday, 23:33',
    delayMs: 2200,
  },
  {
    id: 'wh-sh-ch11-night-8',
    sender: 'me',
    text: "Go to sleep, Wangho. Don't stay up keeping your mind filled with these thoughts.",
    time: 'Saturday, 23:35',
  },
  {
    id: 'wh-sh-ch11-night-9',
    sender: 'them',
    text: "I can't sleep... I feel this overwhelming anguish right now, like something truly terrible is happening",
    time: 'Saturday, 23:36',
    delayMs: 2150,
  },
  {
    id: 'wh-sh-ch11-night-10',
    sender: 'me',
    text: '....',
    time: 'Saturday, 23:38',
  },
  {
    id: 'wh-sh-ch11-night-11',
    sender: 'me',
    text: 'You need to hold onto hope.',
    time: 'Saturday, 23:39',
  },
];

export const CH11_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM =
  loadJournalAddendumById('ch11_wangho_night') ??
  "23:39 Update: Once I got back home, Wangho texted at 23:25 asking how I was holding up. He said he had a terrible gut feeling—he watched Shin Eunhee and Geumjae actually packing their belongings, and Geumjae told him she is using the killings as an excuse to pull him out of town before he can even try for a dorm spot. I told him to get some sleep and hold onto hope, even as the weight of tonight refuses to settle.";

export const CH12_JOURNAL_ENTRY: JournalEntry =
  loadJournalEntryById('j36') ?? {
    id: 'j36',
    title: 'Day 12 — 04:00 AM Transmission',
    date: 'Sunday, Nov 1',
    body: "04:00 AM — Sunday, November 1. Another sleepless hour before dawn. Suddenly, the Spy clone mirroring Minseok's WhatsApp lit up with an unexpected message from Park Suhwan—the very first time he has reached out since vanishing after the police transport ambush.",
  };

export const CH12_MINSEOK_SUHWAN_OPENING: WhatsAppMessage[] = [
  {
    id: 'sw-ms-ch12-1',
    sender: 'them',
    text: 'Hyung',
    time: 'Sunday, 04:00',
  },
  {
    id: 'sw-ms-ch12-2',
    sender: 'them',
    text: 'Minseok, are you awake?',
    time: 'Sunday, 04:00',
  },
];

export const CH12_MINSEOK_SUHWAN_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sw-ms-ch12-3',
    sender: 'me',
    text: 'SUHWAN',
    time: 'Sunday, 04:01',
    delayMs: 1100,
  },
  {
    id: 'sw-ms-ch12-4',
    sender: 'me',
    text: "oh my god where are you",
    time: 'Sunday, 04:01',
    delayMs: 1200,
  },
  {
    id: 'sw-ms-ch12-5',
    sender: 'me',
    text: 'yes, im awake, a lot of shit happened',
    time: 'Sunday, 04:01',
    delayMs: 1150,
  },
  {
    id: 'sw-ms-ch12-6',
    sender: 'them',
    text: 'Explain it to me later, I need to tell you something first. I think the killer is Mingyu.',
    time: 'Sunday, 04:02',
    delayMs: 2100,
  },
  {
    id: 'sw-ms-ch12-7',
    sender: 'me',
    text: 'what??? Mingyu??? Suhwan, what are you talking about???',
    time: 'Sunday, 04:02',
    delayMs: 1650,
  },
  {
    id: 'sw-ms-ch12-8',
    sender: 'them',
    text: 'Listen. There was one officer in the front cruiser with me, and two others following in a second cruiser a few meters behind us. Our front car broke down in the middle of the road, so both cruisers stopped.',
    time: 'Sunday, 04:03',
    delayMs: 2500,
  },
  {
    id: 'sw-ms-ch12-9',
    sender: 'them',
    text: "The officer with me stepped out to check the engine and call for back-up with the other two officers behind us. While she was distracted, I managed to reach my phone in my pocket. I tried calling Jihoon first, but he wasn't picking up.",
    time: 'Sunday, 04:04',
    delayMs: 2350,
  },
  {
    id: 'sw-ms-ch12-10',
    sender: 'them',
    text: "So I called Mingyu. I told him exactly where I was and sent him my location. I didn't even think it would work, but I was desperate and tried anyway.",
    time: 'Sunday, 04:05',
    delayMs: 2450,
  },
  {
    id: 'sw-ms-ch12-11',
    sender: 'them',
    text: "After waiting for a while, someone appeared out of the dark. I couldn't see who it was, all I saw was him approaching the back cruiser a few meters behind us...",
    time: 'Sunday, 04:06',
    delayMs: 2550,
  },
  {
    id: 'sw-ms-ch12-12',
    sender: 'them',
    text: 'And then I heard the gunshots. It was the killer, he shot the two officers in the back cruiser first, then walked forward and shot the officer at my cruiser right in front of me.',
    time: 'Sunday, 04:07',
    delayMs: 2400,
  },
  {
    id: 'sw-ms-ch12-13',
    sender: 'them',
    text: "I went into complete panic, but he didn't touch me. He just took the rear police car and disappeared.",
    time: 'Sunday, 04:08',
    delayMs: 1950,
  },
  {
    id: 'sw-ms-ch12-14',
    sender: 'them',
    text: 'I was stuck there for a long time, locked inside the front cruiser. And then... Mingyu showed up.',
    time: 'Sunday, 04:09',
    delayMs: 2100,
  },
  {
    id: 'sw-ms-ch12-15',
    sender: 'them',
    text: 'He got me out of the car and brought me to an abandoned cabin far out, which is where I am right now.',
    time: 'Sunday, 04:10',
    delayMs: 2250,
  },
  {
    id: 'sw-ms-ch12-16',
    sender: 'them',
    text: 'Minseok, I ONLY sent my location to Mingyu',
    time: 'Sunday, 04:11',
    delayMs: 1850,
  },
  {
    id: 'sw-ms-ch12-17',
    sender: 'me',
    text: 'everything is messed up, they killed kwanghee, and nobody has even found the body yet....',
    time: 'Sunday, 04:12',
    delayMs: 2050,
  },
  {
    id: 'sw-ms-ch12-18',
    sender: 'them',
    text: "yesterday he called jihoon, jihoon told me to go home, i said i couldn't, my grandma and my brother think i'm a criminal, i didn't know where to go.",
    time: 'Sunday, 04:13',
    delayMs: 2450,
  },
  {
    id: 'sw-ms-ch12-19',
    sender: 'me',
    text: "suhwan, you can't stay there, call the police, you won't go to prison, they'd just judge you, maybe community service",
    time: 'Sunday, 04:14',
    delayMs: 2150,
  },
  {
    id: 'sw-ms-ch12-20',
    sender: 'them',
    text: "I can't, Minseok. I robbed 3 people, attracted an homicide, and I even think I killed a guy.",
    time: 'Sunday, 04:15',
    delayMs: 2150,
  },
  {
    id: 'sw-ms-ch12-21',
    sender: 'me',
    text: 'what??? SUHWAN WHAT IS GOING ON',
    time: 'Sunday, 04:16',
    delayMs: 1450,
  },
  {
    id: 'sw-ms-ch12-22',
    sender: 'me',
    text: 'suhwan where are jihoon and mingyu right now?',
    time: 'Sunday, 04:16',
    delayMs: 1550,
  },
  {
    id: 'sw-ms-ch12-23',
    sender: 'them',
    text: "I don't know, they left here a long time ago. Before it got dark.",
    time: 'Sunday, 04:17',
    delayMs: 1900,
  },
  {
    id: 'sw-ms-ch12-24',
    sender: 'me',
    text: 'SO YOU MEAN jihoon is with the killer?',
    time: 'Sunday, 04:18',
    delayMs: 1650,
  },
  {
    id: 'sw-ms-ch12-25',
    sender: 'them',
    text: 'Probably.',
    time: 'Sunday, 04:19',
    delayMs: 1350,
  },
  {
    id: 'sw-ms-ch12-26',
    sender: 'them',
    text: 'you need to find him and mingyu.',
    time: 'Sunday, 04:19',
    delayMs: 1450,
  },
  {
    id: 'sw-ms-ch12-27',
    sender: 'them',
    text: 'but he had every opportunity to kill me and didnt..',
    time: 'Sunday, 04:19',
    delayMs: 1650,
  },
  {
    id: 'sw-ms-ch12-28',
    sender: 'them',
    text: 'so I dont think he’s a total psychopat, if its him, he must be killing with a reason.',
    time: 'Sunday, 04:19',
    delayMs: 2050,
  },
    {
    id: 'sw-ms-ch12-29',
    sender: 'them',
    text: 'i need to save phone battery gdbye',
    time: 'Sunday, 04:20',
    delayMs: 1200,
  },
];

export const CH12_JOURNAL_AFTER_SPY_SUHWAN_ADDENDUM =
  loadJournalAddendumById('ch12_spy_suhwan') ??
  "04:19 Update: Reading Suhwan's Spy messages changed the entire board. He told Minseok he was riding in the front police cruiser with one officer while two others trailed in a second cruiser a few meters behind; when the front cruiser broke down, he tried calling Jihoon first and then called Mingyu, sending ONLY Mingyu his exact GPS pin. Soon after, the Bunny Killer arrived on foot without a car of his own, fatally shot the two officers in the back cruiser a few meters behind, and then walked up and shot Suhwan's officer right in front of him before leaving Suhwan unharmed. He then took the rear police car and vanished into the dark. Mingyu showed up later and took Suhwan to a remote abandoned cabin. Worse still, Suhwan confessed he robbed three people, thinks he killed someone, and says Jihoon and Mingyu left the cabin together before nightfall—meaning Jihoon may be walking right alongside the Bunny Killer.";

export const CH12_MINSEOK_JIHOON_OPENING: WhatsAppMessage[] = [
  {
    id: 'jh-ms-ch12-1',
    sender: 'me',
    text: 'Jihoon, are you with Mingyu right now?',
    time: 'Sunday, 04:22',
    read: true,
  },
];

export const CH12_MINSEOK_JIHOON_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'jh-ms-ch12-2',
    sender: 'them',
    text: "No, I'm at Wooje's house. Actually I'm half asleep, I'm really tired.",
    time: 'Sunday, 04:24',
    delayMs: 1750,
  },
  {
    id: 'jh-ms-ch12-3',
    sender: 'them',
    text: 'I went home earlier, nobody was there, and I got scared so I came over here.',
    time: 'Sunday, 04:24',
    delayMs: 1750,
  },
  {
    id: 'jh-ms-ch12-4',
    sender: 'me',
    text: 'the Bunny Killer broke in our house yesterday, he was going to kill me and Kyu, Dohyeon appeared out of noweher and fought him, they both jumped out the window into the woods..',
    time: 'Sunday, 04:25',
    delayMs: 2250,
  },
  {
    id: 'jh-ms-ch12-5',
    sender: 'me',
    text: 'and Suhwan just texted me saying he thinks Mingyu is the killer. please stay far away from Mingyu.',
    time: 'Sunday, 04:26',
    delayMs: 1950,
  },
  {
    id: 'jh-ms-ch12-6',
    sender: 'them',
    text: 'Huh? Why? What does Mingyu have to do with any of this?',
    time: 'Sunday, 04:27',
    delayMs: 1650,
  },
  {
    id: 'jh-ms-ch12-7',
    sender: 'me',
    text: 'just stay away from him, okay? do you know where he is right now?',
    time: 'Sunday, 04:28',
    delayMs: 1750,
  },
  {
    id: 'jh-ms-ch12-8',
    sender: 'them',
    text: "He's probably at Jaehyuk's house. He's in a really bad state right now, way worse than before.",
    time: 'Sunday, 04:29',
    delayMs: 2150,
  },
  {
    id: 'jh-ms-ch12-9',
    sender: 'them',
    text: "Mingyu's actually scared he might hurt himself... and now with everything happening to Suhwan, he's really, really messed up.",
    time: 'Sunday, 04:30',
    delayMs: 2250,
  },
  {
    id: 'jh-ms-ch12-10',
    sender: 'me',
    text: 'just stay here with wooje, im coming over soon.',
    time: 'Sunday, 04:31',
    delayMs: 1650,
  },
];

export const CH12_JOURNAL_AFTER_SPY_JIHOON_ADDENDUM =
  loadJournalAddendumById('ch12_spy_jihoon') ??
  "04:31 Update: Moments after Suhwan's warning, Minseok messaged Jihoon at 04:22. Jihoon answered from Wooje's house—saying he came home to an empty place earlier and got scared—and seemed stunned by the accusation against Mingyu. Pressed on where Mingyu went, Jihoon admitted Mingyu is probably at Jaehyuk's house, spiraling badly and terrified he might hurt himself after everything happening to Suhwan. Minseok told Jihoon to stay with Wooje and said he is on his way over.";

export const CH12_JOURNAL_AFTER_NOV1_NEWS_ADDENDUM =
  loadJournalAddendumById('ch12_nov1_news') ??
  "07:30 Update: Breaking news tore across Gyeong-gwan this morning as the city remains trapped in chaos after October 31st. Police confirmed they found the bodies of both Park Dohyeon and Park Jinseong in the woods. Dohyeon's cause of death appeared to be blunt-force trauma from falling from height onto unstable terrain, while Jinseong died from a direct fatal wound. Because the victims and methods of killing no longer follow any strict pattern, investigators openly doubt the killer is acting alone—and the entire city remains on continuous high alert.";

export const CH12_MINSEOK_CALL_SCRIPT: {
  id: string;
  name: string;
  subtitle: string;
  number: string;
  durationSeconds: number;
  lines: CallScriptLine[];
} = {
  id: 'ch12-minseok-call',
  name: 'Minseok',
  subtitle: 'Mobile · Sunday 10:00',
  number: '+82 10-6821-4900',
  durationSeconds: 76,
  lines: [
    {
      id: 'ch12-call-1',
      speaker: 'Sanghyeok',
      atSeconds: 1,
      kind: 'dialogue',
      text: 'Hello?',
    },
    {
      id: 'ch12-call-2',
      speaker: 'Minseok',
      atSeconds: 3,
      kind: 'dialogue',
      text: "Sanghyeok. We're at Wooje's house.",
    },
    {
      id: 'ch12-call-3',
      speaker: 'Sanghyeok',
      atSeconds: 6,
      kind: 'dialogue',
      text: 'Are you all there? What about Kyu?',
    },
    {
      id: 'ch12-call-4',
      speaker: 'Minseok',
      atSeconds: 9,
      kind: 'dialogue',
      text: "Kyu went to work. Wouldn't listen to me. Said his patients need him, that he wasn't just going to walk away from everything like that. He's in total denial, it's like it hasn't even sunk in yet.",
    },
    {
      id: 'ch12-call-5',
      speaker: 'Sanghyeok',
      atSeconds: 16,
      kind: 'dialogue',
      text: "And who's there with you right now?",
    },
    {
      id: 'ch12-call-6',
      speaker: 'Minseok',
      atSeconds: 19,
      kind: 'dialogue',
      text: "It's me, Wooje, Wangho, and Jihoon.",
    },
    {
      id: 'ch12-call-7',
      speaker: 'Sanghyeok',
      atSeconds: 22,
      kind: 'dialogue',
      text: 'How are they doing?',
    },
    {
      id: 'ch12-call-8',
      speaker: 'Minseok',
      atSeconds: 25,
      kind: 'dialogue',
      text: "Really bad, Sanghyeok. Terrible. Wangho is completely broken over the news about Dohyeon... They were super close, he can barely speak. Everyone's in shock, the vibe in here is heavy as hell.",
    },
    {
      id: 'ch12-call-9',
      speaker: 'Sanghyeok',
      atSeconds: 32,
      kind: 'dialogue',
      text: 'I can imagine. And how are you?',
    },
    {
      id: 'ch12-call-10',
      speaker: 'Minseok',
      atSeconds: 35,
      kind: 'dialogue',
      text: "I'm pissed, Sanghyeok. I'm really angry. I heard the news this morning and it's just not sitting right. Dammit, two people died! Dohyeon and Jinseong. What the hell is going on in this town?! We speak up, ask for help, try to protect ourselves, and things just keep getting worse—nobody's doing anything right.",
    },
    {
      id: 'ch12-call-11',
      speaker: 'Sanghyeok',
      atSeconds: 44,
      kind: 'dialogue',
      text: "I know. I'm trying to keep my head straight, but it's hard.",
    },
    {
      id: 'ch12-call-12',
      speaker: 'Minseok',
      atSeconds: 48,
      kind: 'dialogue',
      text: "Yeah, well. And Suhwan still sent that text earlier this morning saying he thinks Mingyu's involved in this... Everything's spiraling out of control.",
    },
    {
      id: 'ch12-call-13',
      speaker: 'Sanghyeok',
      atSeconds: 54,
      kind: 'dialogue',
      text: 'Minseok, can I come over there?',
    },
    {
      id: 'ch12-call-14',
      speaker: 'Minseok',
      atSeconds: 57,
      kind: 'dialogue',
      text: '...Come over here? Why?',
    },
    {
      id: 'ch12-call-15',
      speaker: 'Sanghyeok',
      atSeconds: 60,
      kind: 'dialogue',
      text: 'I… just need to see him.',
    },
    {
      id: 'ch12-call-16',
      speaker: 'Minseok',
      atSeconds: 63,
      kind: 'dialogue',
      text: 'Hm... sure, I guess. Just let me know when you get here.',
    },
    {
      id: 'ch12-call-17',
      speaker: 'Sanghyeok',
      atSeconds: 66,
      kind: 'dialogue',
      text: 'Okay. Heading out now.',
    },
    {
      id: 'ch12-call-18',
      speaker: 'Sanghyeok',
      atSeconds: 69,
      kind: 'dialogue',
      text: '...Hey, Minseok... Sorry.',
    },
    {
      id: 'ch12-call-19',
      speaker: 'Sanghyeok',
      atSeconds: 72,
      kind: 'dialogue',
      text: "I should've done more, things are getting out of hand.",
    },
    {
      id: 'ch12-call-20',
      speaker: 'Minseok',
      atSeconds: 74,
      kind: 'dialogue',
      text: "It's not your fault.",
    },
  ],
};

export const CH12_JOURNAL_AFTER_MINSEOK_CALL_ADDENDUM =
  loadJournalAddendumById('ch12_minseok_call') ??
  "10:00 Update: After seeing the fury boiling over on X following Dohyeon and Jinseong's deaths, Minseok called me around 10:00 AM. He is holed up at Wooje's house with Wooje, Wangho, and Jihoon—while Kyu refused to leave work and went to the hospital in total denial. Minseok said Wangho is completely shattered over Dohyeon and can barely speak, and admitted he is furious over everything unraveling—including Suhwan's text accusing Mingyu. I asked if I could come over to Wooje's house; I needed to see Wangho in person. I'm heading out now.";

export const CH12_WOOJE_HOUSE_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch12-wooje-house') ?? {
    id: 'narration-ch12-wooje-house',
    chapter: 12,
    title: "Wooje's House — The Bouquet & The Realization",
    location: "Wooje's House",
    dateTime: 'Sun, Nov 1 · 10:15',
    summary:
      "After Minseok's call, Sanghyeok brings a small bouquet to Wooje's house, finds Jihoon numb and Wooje sedated, consoles a heartbroken Wangho—and freezes when Wangho's desperate question exposes a motive behind one isolated murder.",
    beats: [],
  };

export const CH12_WOOJE_HOUSE_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH12_WOOJE_HOUSE_NARRATION_MEMO.beats;

export const CH12_JOURNAL_AFTER_WOOJE_HOUSE_ADDENDUM =
  loadJournalAddendumById('ch12_wooje_house') ??
  "10:25 Update: I arrived at Wooje's house with a small bouquet for Wangho. Inside, Jihoon lay staring blankly at the ceiling while Wooje slept under a sedative. In the bedroom, Wangho broke down crying and lashed out at me for hiding the truth yesterday—asking why the Bunny Killer hadn't come after him or me yet if finishing the job was the goal. That question hit like a jolt: across every erratic killing—the band fire, the woman in the car, Hyeonjun exposing the hideout—there was one isolated murder with an unmistakable motive. I ordered Wangho to lock down inside with Minseok, Jihoon, and Wooje without splitting up, gave him the flowers, held him one last time, and walked back out to follow the lead.";

export const CH12_KANG_JAEWON_MAIL: MailItem =
  loadEmailById('ch12-kang-jaewon-mail', resolveEmailRecording) ?? {
    id: 'ch12-kang-jaewon-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: "Re: Urgent: Approach Geumjae's Father About Their Biological Son",
    preview:
      "I spoke with Shin Jaewon separately as you asked—forwarding his email below. Come down to the precinct right away so we can check the documents together.",
    body: `Officer Lee Sanghyeok,

I approached Shin Jaewon separately away from Shin Eunhee just as you asked. He just responded with the formal submission below and attached the records he kept aside over the years.

Come down to the precinct right away so we can check the hospital birth records, baby footprints, and childhood photographs together in person before Eunhee pulls the family out of town.

Inspector Kang Minhyeok
Special Investigation Division · Gyeong-gwan

---------- Forwarded Message ----------
From: Shin Jaewon <jaewon.shin@naver.com>
Subject: Documents Submission - Shin Jaewon

To Inspector Kang
Special Investigation Division

I saw that you have new information regarding my case. I am writing to formally provide the requested records concerning my biological son, Shin Seungmin (formerly registered under my family name prior to his disappearance).

Twenty-two years ago, while our household employed a live-in housekeeper—the woman later identified in connection with the Gyeong-gwan case—my son vanished during a family trip to the coast. What truly happened at the beach that day is something that has haunted me ever since: I made a mistake of briefly stepping away from the shoreline while I was supposed to be watching him near the promenade. Within minutes, Seungmin were gone. Because the tide was rising rapidly and a sudden storm swept the coast that afternoon, local authorities immediately assumed he had wandered into the water and drowned, while believing the housekeeper had simply fled in panic to avoid criminal negligence charges.

From 2002 to 2008, the official investigation treated his disappearance purely as an accidental drowning, focusing entirely on coastal searches and maritime recovery rather than a kidnapping. Despite my repeated pleas to investigate the housekeeper's background and trace her movements, the local police closed the active search after the first year due to a lack of physical evidence. I spent those six years hiring private investigators and following dead-end leads on my own, while my wife, Shin Eunhee, suffered a severe psychological breakdown. She endured immense grief and trauma over his disappearance for those six long years, until we eventually made the decision in 2009 to adopt another child in order to help rebuild our family and give her a reason to move forward.

To cope with the initial loss, her mind settled on the belief that our son had drowned that day. Watching her fragile state, I made the painful decision not to contradict her version of events or press the matter where she could hear it. However, I never believed my son was dead, and I have privately hoped and searched for any trace of him ever since.

I am fully committed to continuing this investigation and uncovering the full truth of what happened to him after that day. Attached to this correspondence, I am submitting his original hospital birth records, baby footprints, and childhood photographs to assist with your official identity verification. Please handle this matter with the utmost discretion regarding my wife's health, as learning the truth under these circumstances would completely shatter her.

Sincerely,
Shin Jaewon`,
    time: '16:05',
    unread: true,
  };

export const CH12_JOURNAL_AFTER_KANG_JAEWON_MAIL_ADDENDUM =
  loadJournalAddendumById('ch12_kang_jaewon_mail') ??
  "16:05 Update: Inspector Kang replied after reaching out to Geumjae's father, Shin Jaewon, separately—forwarding Jaewon's formal submission detailing how their biological son, Shin Seungmin, vanished at the coast twenty-two years ago while the housekeeper was employed by their family, along with hospital birth records, baby footprints, and childhood photographs. Kang asked me to come down to the precinct immediately so we can examine the documents together in person.";

export const CH12_MINSEOK_HYUNJUN_OPENING: WhatsAppMessage[] = [
  {
    id: 'hj-ms-ch11-1',
    sender: 'them',
    text: 'Minseok, listen to me. I know who the killer is.',
    time: 'Sunday, 17:00',
  },
];

export const CH12_MINSEOK_HYUNJUN_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'hj-ms-ch11-2',
    sender: 'me',
    text: 'oh my god what do you mean???',
    time: 'Sunday, 17:01',
    delayMs: 1450,
  },
  {
    id: 'hj-ms-ch11-3',
    sender: 'them',
    text: "It's Sanghyeok. I know it. I've been following him for days. I was at the sharehouse, he showed up, disappeared, and then I was heading to Jaehyuk's house and he was just standing right there at the front door.",
    time: 'Sunday, 17:02',
    delayMs: 2600,
  },
  {
    id: 'hj-ms-ch11-4',
    sender: 'me',
    text: 'what do you mean Hyunjoon???',
    time: 'Sunday, 17:03',
    delayMs: 1550,
  },
  {
    id: 'hj-ms-ch11-5',
    sender: 'them',
    text: "Listen. He looked extremely terrified, I'm almost certain he was inside Jaehyuk's house. But as soon as he saw me, he bolted. I chased him all the way to the university, but then he got into his car and sped off.",
    time: 'Sunday, 17:04',
    delayMs: 2550,
  },
  {
    id: 'hj-ms-ch11-6',
    sender: 'me',
    text: 'but oh my god, Suhwan texted me saying he thinks the killer is Mingyu',
    time: 'Sunday, 17:05',
    delayMs: 1950,
  },
  {
    id: 'hj-ms-ch11-7',
    sender: 'them',
    text: "It's not him. I'm 100% sure!",
    time: 'Sunday, 17:05',
    delayMs: 1450,
  },
  {
    id: 'hj-ms-ch11-8',
    sender: 'me',
    text: "holy shit calm down, I don't get what he was doing there. have you told the police yet?",
    time: 'Sunday, 17:06',
    delayMs: 2050,
  },
  {
    id: 'hj-ms-ch11-9',
    sender: 'them',
    text: "They don't believe me and I have no way to prove it.",
    time: 'Sunday, 17:07',
    delayMs: 1750,
  },
  {
    id: 'hj-ms-ch11-10',
    sender: 'me',
    text: "this makes no sense, it's not him, I'm sure of it. Hyunjoon, there's so much you don't know yet",
    time: 'Sunday, 17:08',
    delayMs: 2150,
  },
  {
    id: 'hj-ms-ch11-11',
    sender: 'them',
    text: "Fuck this, I'm done playing the idiot. I'm leaving this town today, and damn anyone who tries to stop me.",
    time: 'Sunday, 17:09',
    delayMs: 2300,
  },
  {
    id: 'hj-ms-ch11-12',
    sender: 'them',
    text: 'I swear to god, Minseok.',
    time: 'Sunday, 17:10',
    delayMs: 1450,
  },
  {
    id: 'hj-ms-ch11-13',
    sender: 'them',
    imageUrl: resolveAssetUrl('/assets/media/image_39eb99e2.png'),
    text: '',
    time: 'Sunday, 17:10',
    delayMs: 1550,
  },
  {
    id: 'hj-ms-ch11-14',
    sender: 'me',
    text: "hyunjoon please, just go back home right now, don't do anything stupid out there",
    time: 'Sunday, 17:10',
    delayMs: 1750,
  },
  {
    id: 'hj-ms-ch11-15',
    sender: 'them',
    text: "I'M HOME",
    time: 'Sunday, 17:11',
    delayMs: 1400,
  },
  {
    id: 'hj-ms-ch11-16',
    sender: 'them',
    imageUrl: resolveAssetUrl('/assets/media/image_e821440e.png'),
    text: "Sanghyeok's room is a total mess—it's a ton of papers with all our information and photos everywhere. That guy is a stalker, 100% the killer.",
    time: 'Sunday, 17:12',
    delayMs: 2650,
  },
  {
    id: 'hj-ms-ch11-17',
    sender: 'me',
    text: 'hyunjoon get out of there RIGHT NOW',
    time: 'Sunday, 17:13',
    delayMs: 1550,
  },
  {
    id: 'hj-ms-ch11-18',
    sender: 'them',
    text: "Wait, he's back. I'm going to hide and follow him.",
    time: 'Sunday, 17:14',
    delayMs: 1950,
  },
  {
    id: 'hj-ms-ch11-19',
    sender: 'me',
    text: "hyunjoon stop, you're being crazy!! get out of there!!",
    time: 'Sunday, 17:15',
    delayMs: 1850,
  },
];

export const CH12_JOURNAL_AFTER_SPY_HYUNJUN_ADDENDUM =
  loadJournalAddendumById('ch12_spy_hyunjun') ??
  "17:15 Update: At 17:00, Spy intercepted a frantic exchange between Hyunjoon and Minseok. Hyunjoon has been tailing me for days—he spotted me at the sharehouse and caught me outside Jaehyuk's front door before chasing me back to campus. Convinced I'm the killer, he sent a dusk photo from the parking lot swearing he meant it—and when Minseok urged him to go home, Hyunjoon snapped \"I'M HOME\" and sent a photo from inside my Dorm 304 room showing scattered case files, information sheets, and photos all over the floor. Calling me a stalker and 100% the killer, he suddenly texted that I was back and said he was going to hide and follow me—leaving Minseok calling him crazy while Hyunjoon stopped responding completely.";

export const CH12_MINSEOK_SUHWAN_EVENING_OPENING: WhatsAppMessage[] = [
  {
    id: 'sh-ms-ch11-m1',
    sender: 'them',
    text: 'Minseok, I finally have signal again. Jaehyuk came to pick me up a portable battery.',
    time: 'Sunday, 19:00',
  },
];

export const CH12_MINSEOK_SUHWAN_EVENING_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-sh-ch11-m2',
    sender: 'me',
    text: 'Suhwan?! Thank God. Where are you? Are you okay?',
    time: 'Sunday, 19:01',
    delayMs: 1550,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m3',
    sender: 'them',
    text: "I'm alive. Jaehyuk picked me up so we could leave town, and then Hyunjoon showed up panicking, saying Sanghyeok is the killer.",
    time: 'Sunday, 19:02',
    delayMs: 2450,
  },
  {
    id: 'ms-sh-ch11-m4',
    sender: 'me',
    text: 'for gods sake hyunjoon is going crazy.',
    time: 'Sunday, 19:03',
    delayMs: 1450,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m5',
    sender: 'them',
    text: 'Hyunjoon was spiralling, giving a whole speech about why he suspects him. I told him the killer is Mingyu;',
    time: 'Sunday, 19:04',
    delayMs: 2250,
  },
  {
    id: 'sh-ms-ch11-m6',
    sender: 'them',
    text: "Anyway, I'm not running away. I'm taking the initiative and going after Mingyu myself to end this once and for all.",
    time: 'Sunday, 19:05',
    delayMs: 2350,
  },
  {
    id: 'ms-sh-ch11-m7',
    sender: 'me',
    text: 'Suhwan, stop. What are you talking about? Go after Mingyu?! Are you out of your mind?',
    time: 'Sunday, 19:06',
    delayMs: 1950,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m8',
    sender: 'them',
    text: 'He has to pay for what he did. Hyungs are telling me not to go and to leave the city right now because everyone here is crazy.',
    time: 'Sunday, 19:07',
    delayMs: 2400,
  },
  {
    id: 'sh-ms-ch11-m9',
    sender: 'them',
    text: "I'm heading to Siwoo's place right now to see if Mingyu is there. If he is, we're going to talk.",
    time: 'Sunday, 19:08',
    delayMs: 2150,
  },
  {
    id: 'ms-sh-ch11-m10',
    sender: 'me',
    text: "For God's sake, won't any of you stay still?! You're all driving me crazy. Just get out of the city already. If you have a chance to leave, leave!!!!!",
    time: 'Sunday, 19:09',
    delayMs: 2450,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m11',
    sender: 'them',
    text: "I'm not leaving until justice is done. I already ruined my own life, I have nowhere to go.",
    time: 'Sunday, 19:10',
    delayMs: 2100,
  },
  {
    id: 'ms-sh-ch11-m12',
    sender: 'me',
    text: "What?! Suhwan, are you even hearing yourself?! You didn't ruin your life because you mugged three women on the street, that's not how things work!",
    time: 'Sunday, 19:11',
    delayMs: 2350,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m13',
    sender: 'them',
    text: 'It was me.',
    time: 'Sunday, 19:12',
    delayMs: 1450,
  },
  {
    id: 'sh-ms-ch11-m14',
    sender: 'them',
    text: 'I was the one who killed Jinseong.',
    time: 'Sunday, 19:12',
    delayMs: 1650,
  },
  {
    id: 'ms-sh-ch11-m15',
    sender: 'me',
    text: 'What...?',
    time: 'Sunday, 19:13',
    delayMs: 1350,
    read: true,
  },
  {
    id: 'ms-sh-ch11-m16',
    sender: 'me',
    text: 'Why? Suhwan????',
    time: 'Sunday, 19:13',
    delayMs: 1350,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m17',
    sender: 'them',
    text: "He came right at me, he was out of his mind, I don't know—he still had the knife from the mugging a few days back.",
    time: 'Sunday, 19:14',
    delayMs: 2350,
  },
  {
    id: 'ms-sh-ch11-m18',
    sender: 'me',
    text: 'OMG ARE YOU CRAZY?! WHY DID YOU DO THAT?!',
    time: 'Sunday, 19:15',
    delayMs: 1750,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m19',
    sender: 'them',
    text: "He was going to attack me! He was charging at me, I didn't know if he had something else too, I just defended myself!",
    time: 'Sunday, 19:16',
    delayMs: 2350,
  },
  {
    id: 'sh-ms-ch11-m20',
    sender: 'them',
    text: "Please Minseok, I'm not a monster, I just made bad choices.",
    time: 'Sunday, 19:17',
    delayMs: 1850,
  },
  {
    id: 'ms-sh-ch11-m21',
    sender: 'me',
    text: "I don't know if I wanna talk to you anymore..",
    time: 'Sunday, 19:17',
    delayMs: 1750,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m22',
    sender: 'them',
    text: "Minseok, please don't say that. You're the only one I can actually be honest with right now.",
    time: 'Sunday, 19:18',
    delayMs: 2150,
  },
  {
    id: 'sh-ms-ch11-m23',
    sender: 'them',
    text: "I didn't mean for it to happen. Everything's spiralling out of control and I just want to fix what I can before it's too late.",
    time: 'Sunday, 19:18',
    delayMs: 2350,
  },
  {
    id: 'ms-sh-ch11-m24',
    sender: 'me',
    text: 'Just be safe.',
    time: 'Sunday, 19:19',
    delayMs: 1450,
    read: false,
  },
  {
    id: 'sh-ms-ch11-m25',
    sender: 'them',
    text: "I will. I'll text you once I get there.",
    time: 'Sunday, 19:20',
    delayMs: 1650,
  },
];

export const CH12_JOURNAL_AFTER_SPY_SUHWAN_EVENING_ADDENDUM =
  loadJournalAddendumById('ch12_spy_suhwan_evening') ??
  "19:20 Update: At 19:00, Suhwan got signal again after Jaehyuk brought him a portable battery and texted Minseok. He said Hyunjoon had just run into them panicking that I'm the killer, while Suhwan insisted it is Mingyu and declared he is heading straight to Siwoo's place to confront him instead of leaving town. Worse still—Suhwan confessed to Minseok that he was the one who killed Jinseong, claiming Jinseong charged at him with a knife and he acted in self-defense. Shaken, Minseok told him to just be safe before Suhwan promised to text once he arrives.";

export const CH12_MINSEOK_KYU_OPENING: WhatsAppMessage[] = [
  {
    id: 'ky-ms-ch12-1',
    sender: 'me',
    text: 'kyu, are you already home??',
    time: 'Sunday, 19:21',
    read: false,
  },
];

export const CH12_MINSEOK_KYU_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ky-ms-ch12-2',
    sender: 'me',
    text: "if you're already home, please come straight to wooje's house right now",
    time: 'Sunday, 19:21',
    delayMs: 1350,
    read: false,
  },
  {
    id: 'ky-ms-ch12-3',
    sender: 'me',
    text: "everything is going crazy right now, please don't stay there alone",
    time: 'Sunday, 19:28',
    delayMs: 1650,
    read: false,
  },
  {
    id: 'ky-ms-ch12-4',
    sender: 'me',
    text: 'kyu?? are you seeing this?',
    time: 'Sunday, 19:40',
    delayMs: 1850,
    read: false,
  },
  {
    id: 'ky-ms-ch12-5',
    sender: 'me',
    text: 'answer me please, did you leave the hospital yet?',
    time: 'Sunday, 19:52',
    delayMs: 2050,
    read: false,
  },
  {
    id: 'ky-ms-ch12-6',
    sender: 'me',
    text: "kyu please don't ignore me, i'm really scared right now",
    time: 'Sunday, 20:08',
    delayMs: 2100,
    read: false,
  },
  {
    id: 'ky-ms-ch12-7',
    sender: 'me',
    text: 'KYU',
    time: 'Sunday, 20:33',
    delayMs: 1500,
    read: false,
  },
  {
    id: 'ky-ms-ch12-8',
    sender: 'me',
    text: "why aren't you picking up or replying?? please just tell me you're okay and come to wooje's",
    time: 'Sunday, 20:45',
    delayMs: 2250,
    read: false,
  },
  {
    id: 'ky-ms-ch12-9',
    sender: 'me',
    text: 'kyu please answer me...',
    time: 'Sunday, 21:22',
    delayMs: 2050,
    read: false,
  },
];

export const CH12_JOURNAL_AFTER_SPY_KYU_ADDENDUM =
  loadJournalAddendumById('ch12_spy_kyu') ??
  "21:22 Update: Right after Suhwan's terrifying confession, Minseok began flooding Kyu's WhatsApp—asking if he had already made it home and begging him to come straight over to Wooje's house. Over the next two hours, Minseok sent increasingly desperate messages pleading for any sign that he was safe, but Kyu never read or answered a single one.";

export const CH12_WANGHO_NIGHT_OPENING: WhatsAppMessage[] = [
  {
    id: 'wh-sh-ch11-m0a',
    sender: 'them',
    text: "Sanghyeok, where are you? Why are you taking so long? Tell me you're alive.",
    time: 'Sunday, 21:28',
    read: true,
  },
];

export const CH12_WANGHO_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-wh-ch11-m0b',
    sender: 'me',
    text: "I'm alive, Wangho. Sorry, things got complicated out here.",
    time: 'Sunday, 21:29',
  },
  {
    id: 'wh-sh-ch11-m1',
    sender: 'them',
    text: "Sanghyeok, please. I can't take this anymore. Do you at least know why Dohyeon was at Kyu's house? It won't leave my head. What was he doing there?",
    time: 'Sunday, 21:30',
    delayMs: 2100,
    read: true,
  },
  {
    id: 'sh-wh-ch11-m2',
    sender: 'me',
    text: "I don't know for sure, Wangho. But if there's one person who might have an idea, it's Siwoo.",
    time: 'Sunday, 21:32',
  },
  {
    id: 'wh-sh-ch11-m3',
    sender: 'them',
    text: 'What do you mean? Why Siwoo?',
    time: 'Sunday, 21:33',
    delayMs: 1650,
    read: true,
  },
  {
    id: 'sh-wh-ch11-m4',
    sender: 'me',
    text: "If you look back, they were acting strange and whispering for days. I think Kwanghee owed them something, money probably. I saw some footage... I suspect they thought Kwanghee was hiding at Kyu's place to avoid paying.",
    time: 'Sunday, 21:35',
  },
  {
    id: 'sh-wh-ch11-m5',
    sender: 'me',
    text: 'It’s just a theory, nothing certain. But I think they were after Kwanghee. Maybe Dohyeon went there to collect, and when he saw the Bunny Killer, he foolishly tried to play the hero.',
    time: 'Sunday, 21:36',
  },
  {
    id: 'wh-sh-ch11-m6',
    sender: 'them',
    text: 'God... I need to talk to Siwoo. I need to know.',
    time: 'Sunday, 21:37',
    delayMs: 1950,
    read: true,
  },
  {
    id: 'sh-wh-ch11-m7',
    sender: 'me',
    text: "Be extremely careful, he's a suspect..",
    time: 'Sunday, 21:38',
  },
  {
    id: 'wh-sh-ch11-m8',
    sender: 'them',
    text: 'I will call you in a bit ok? I want to help.',
    time: 'Sunday, 21:39',
    delayMs: 1800,
    read: true,
  },
  {
    id: 'sh-wh-ch11-m9',
    sender: 'them',
    text: 'Just trust me.',
    time: 'Sunday, 21:39',
    delayMs: 1450,
    read: true,
  },
  {
    id: 'sh-wh-ch11-m10',
    sender: 'me',
    text: 'Hm? Where you going?',
    time: 'Sunday, 21:40',
  },
  {
    id: 'wh-sh-ch11-m11',
    sender: 'them',
    text: 'Live location · 15 hours',
    time: 'Sunday, 21:40',
    delayMs: 2200,
    read: true,
    media: {
      type: 'live-location',
      senderName: 'Wangho',
      locationLabel: "Seongnam Residential District · Wooje's House",
      durationLabel: 'Sharing live location · 15 hours',
      statusLabel: 'Live until Monday, 12:40',
      expiresAtLabel: '12:40',
    },
  },
  {
    id: 'sh-wh-ch11-m12',
    sender: 'me',
    text: 'Wangho?? Stay at home.',
    time: 'Sunday, 21:40',
  },
];

export const CH12_JOURNAL_AFTER_WANGHO_NIGHT_ADDENDUM =
  loadJournalAddendumById('ch12_wangho_night') ??
  "21:40 Update: At 21:28, Wangho messaged me in a panic asking where I was and begging to know if I was alive. When he asked why Dohyeon had gone to Kyu's house, I told him Siwoo might know—explaining my suspicion that Kwanghee owed them money and Dohyeon went there trying to collect before stumbling into the Bunny Killer. Wangho said he needed to talk to Siwoo and asked me to trust him before calling soon. I warned him to be extremely careful since Siwoo is a suspect and agreed to wait, and Wangho shared his live location with me for 15 hours.";

export const CH12_MINSEOK_SUHWAN_LATE_OPENING: WhatsAppMessage[] = [
  {
    id: 'sh-ms-ch11-m26',
    sender: 'them',
    text: "minseok, we went to Siwoo's place. Mingyu wasn't there, and Siwoo wouldn't say where he was—actually, he didn't say anything at all, just told us to get out and even threatened to call the cops if we didn't leave.",
    time: 'Sunday, 22:00',
  },
];

export const CH12_MINSEOK_SUHWAN_LATE_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch11-m27',
    sender: 'them',
    text: "i'm so angry, Minseok seriously, so angry.",
    time: 'Sunday, 22:00',
    delayMs: 1650,
  },
  {
    id: 'ms-sh-ch11-m28',
    sender: 'me',
    text: 'where are you guys now?',
    time: 'Sunday, 22:01',
    delayMs: 1550,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m29',
    sender: 'them',
    text: "we went back to the counter, and Jaehyuk dropped Hyunjoon off at our place. Now I don't know how much longer I'm staying here.",
    time: 'Sunday, 22:02',
    delayMs: 2450,
  },
  {
    id: 'ms-sh-ch11-m30',
    sender: 'me',
    text: 'dude, the second your brother gets there, LEAVE, enough is enough',
    time: 'Sunday, 22:03',
    delayMs: 1950,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m31',
    sender: 'them',
    text: "i feel like something's missing.",
    time: 'Sunday, 22:04',
    delayMs: 1650,
  },
  {
    id: 'ms-sh-ch11-m32',
    sender: 'me',
    text: "i'm already pissed because Wangho left the house too. It's just me, Jihoon, and Wooje here.",
    time: 'Sunday, 22:05',
    delayMs: 2250,
    read: true,
  },
  {
    id: 'ms-sh-ch11-m33',
    sender: 'me',
    text: "i don't know where Kyu is, he isn't answering. I think the Bunny Killer got him too.",
    time: 'Sunday, 22:05',
    delayMs: 2150,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m34',
    sender: 'them',
    text: "yeah, and Mingyu's disappeared.",
    time: 'Sunday, 22:06',
    delayMs: 1750,
  },
  {
    id: 'ms-sh-ch11-m35',
    sender: 'me',
    text: "for God's sake, I feel like I can't do anything.",
    time: 'Sunday, 22:07',
    delayMs: 1850,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m36',
    sender: 'them',
    text: "yeah, me neither. And I'm tired of walking.",
    time: 'Sunday, 22:08',
    delayMs: 1900,
  },
];

export const CH12_JOURNAL_AFTER_SPY_SUHWAN_LATE_ADDENDUM =
  loadJournalAddendumById('ch12_spy_suhwan_late') ??
  "22:08 Update: At 22:00, Suhwan messaged Minseok again saying they went to Siwoo's place—Mingyu wasn't there, and Siwoo refused to say a word, kicking them out and threatening to call the cops. Suhwan said Jaehyuk dropped Hyunjoon back at our place while he returned near the counter, and Minseok snapped back that Wangho had already left Wooje's house—leaving just him, Jihoon, and Wooje—while Kyu still wasn't answering at all.";

export const CH12_WANGHO_CALL_SCRIPT: {
  id: string;
  name: string;
  subtitle: string;
  number: string;
  durationSeconds: number;
  lines: CallScriptLine[];
} = {
  id: 'ch12-wangho-call',
  name: 'Wangho',
  subtitle: 'Mobile · Sunday 22:10',
  number: '+82 10-0000-0404',
  durationSeconds: 32,
  lines: [
    {
      id: 'ch12-wh-call-1',
      speaker: 'Sanghyeok',
      atSeconds: 1,
      kind: 'dialogue',
      text: 'Wangho? Where are you?',
    },
    {
      id: 'ch12-wh-call-2',
      speaker: 'Line Audio',
      atSeconds: 4,
      kind: 'system',
      text: 'Silence on the other end. Wangho does not answer right away.',
    },
    {
      id: 'ch12-wh-call-3',
      speaker: 'Sanghyeok',
      atSeconds: 8,
      kind: 'dialogue',
      text: 'Wangho, talk to me! Where are you?',
    },
    {
      id: 'ch12-wh-call-4',
      speaker: 'Wangho',
      atSeconds: 12,
      kind: 'dialogue',
      text: "(low, muffled voice) I'm calling secretly...",
    },
    {
      id: 'ch12-wh-call-5',
      speaker: 'Sanghyeok',
      atSeconds: 16,
      kind: 'dialogue',
      text: 'What the hell is going on? What did you go do?',
    },
    {
      id: 'ch12-wh-call-6',
      speaker: 'Lee Sanghyeok',
      atSeconds: 20,
      kind: 'thought',
      text: "Opening Wangho's live location tracker... The pin sits directly on Dorm 500 where Son Siwoo lives.",
    },
    {
      id: 'ch12-wh-call-7',
      speaker: 'Sanghyeok',
      atSeconds: 25,
      kind: 'dialogue',
      text: 'Wangho, get out of there! Now! Get out of that building!',
    },
    {
      id: 'ch12-wh-call-8',
      speaker: 'Microphone Muffled',
      atSeconds: 29,
      kind: 'system',
      text: 'Sharp fabric scrape — the mic goes muffled as Wangho mutes the call and slips the phone into his pocket outside a flat door.',
    },
  ],
};

export const CH12_WANGHO_FLAT_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch12-wangho-siwoo-flat') ?? {
    id: 'narration-ch12-wangho-siwoo-flat',
    chapter: 12,
    title: "Dorm 500 — Siwoo's Door & The Broken Line",
    location: "Dorm 500 · Siwoo's Apartment",
    dateTime: 'Sun, Nov 1 · 22:10',
    summary:
      "Wangho bluffs his way into Siwoo's apartment to bait him into talking about Dohyeon, whispers nervously to Sanghyeok while Siwoo goes into Jinseong's bedroom, and is cut off by a heavy impact and a boot crushing the phone into silence.",
    beats: [],
  };

export const CH12_WANGHO_FLAT_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH12_WANGHO_FLAT_NARRATION_MEMO.beats;

export const CH12_JOURNAL_AFTER_WANGHO_FLAT_ADDENDUM =
  loadJournalAddendumById('ch12_wangho_flat') ??
  "22:14 Update: At 22:10, Wangho called me secretly. When I checked his shared live location, my stomach dropped—he had gone straight to Dorm 500 where Son Siwoo lives. Before I could make him leave, he muted the line in his pocket and talked his way inside Siwoo's apartment, trying to bait him into revealing what he and Dohyeon were moving by waving cash around. Suspicious, Siwoo went into Jinseong's room to fetch something. Wangho unmuted the call trembling in the living room, admitting he couldn't just sit back and watch me do everything alone. I whispered for him to get out immediately—then a heavy bang slammed across the line, followed by the deafening crunch of a boot stomping over his phone, a sharp crack, and dead silence. His live location signal went dark.";

export const CH13_MINSEOK_OPENING_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch13-m1',
    sender: 'me',
    text: "Minseok, for God's sake, you let Wangho leave?! minseok???",
    time: 'Monday, 00:15',
  },
  {
    id: 'ms-sh-ch13-m2',
    sender: 'them',
    text: "i tried, i swear i tried, he WOULDN'T LISTEN and just stormed right out the door",
    time: 'Monday, 00:16',
    delayMs: 1400,
    read: true,
  },
  {
    id: 'ms-sh-ch13-m3',
    sender: 'them',
    text: 'i stayed with the others because they were even more freaked out than me',
    time: 'Monday, 00:16',
    delayMs: 1600,
    read: true,
  },
  {
    id: 'ms-sh-ch13-m4',
    sender: 'them',
    text: "also kyu disappeared and isn't answering me",
    time: 'Monday, 00:17',
    delayMs: 1400,
    read: true,
  },
  {
    id: 'sh-ms-ch13-m5',
    sender: 'me',
    text: "I just got to Siwoo's place and neither Wangho nor Siwoo is here",
    time: 'Monday, 00:18',
  },
  {
    id: 'sh-ms-ch13-m6',
    sender: 'me',
    text: "I'm reading Suhwan's messages right now. keep going, make him talk",
    time: 'Monday, 00:19',
  },
  {
    id: 'ms-sh-ch13-m7',
    sender: 'them',
    text: 'why???',
    time: 'Monday, 00:19',
    delayMs: 1100,
    read: true,
  },
  {
    id: 'sh-ms-ch13-m8',
    sender: 'me',
    text: 'Just keep him talking',
    time: 'Monday, 00:20',
  },
];

export const CH13_MINSEOK_SUHWAN_OPENING: WhatsAppMessage[] = [
  {
    id: 'sh-ms-ch11-m37',
    sender: 'them',
    text: 'minseok, mingyu just came to see me at the shed.',
    time: 'Monday, 00:22',
  },
];

export const CH13_MINSEOK_SUHWAN_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch11-m38',
    sender: 'them',
    text: "he swore he didn't kill anyone. he said the killer is siwoo.",
    time: 'Monday, 00:22',
    delayMs: 1700,
  },
  {
    id: 'ms-sh-ch11-m39',
    sender: 'me',
    text: 'what?? are u fucking serious?',
    time: 'Monday, 00:23',
    delayMs: 1650,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m40',
    sender: 'them',
    text: 'listen',
    time: 'Monday, 00:23',
    delayMs: 1300,
  },
  {
    id: 'sh-ms-ch11-m41',
    sender: 'them',
    text: '🎤 Voice message (0:42)',
    time: 'Monday, 00:24',
    delayMs: 2200,
    media: {
      type: 'voice-message',
      durationLabel: '0:42',
      durationSeconds: 42,
      transcription:
        '"It\'s Siwoo. It has always been Siwoo, man. Ever since these murders started he got completely unhinged. I walked into his room a few days ago and he literally had a gun in his hands. I asked... him... what was that... he got super defensive, said it was none of my business... I asked where he got it—he said— it was from a friend—I asked what friend and he told me to get the fuck out of his room before he lost his temper. I swear to God! Today… there was a guy screaming at our door at morning, he said he wanted to see Siwoo but he was nowhere… I was at Jaehyuk’s house earlier today… you can ask his grandma, thought she kicked me…. After that I went to the supermarket to get things for Suhwan…"',
      avatarUrl: SOCIAL_MEDIA_AVATARS.suhwan,
    },
  },
  {
    id: 'sh-ms-ch11-m42',
    sender: 'them',
    text: "now i don't know what to think anymore minseok... it actually makes sense. siwoo has been acting so weird lately.",
    time: 'Monday, 00:24',
    delayMs: 2600,
  },
  {
    id: 'ms-sh-ch11-m43',
    sender: 'me',
    text: 'share your live location with me right now.',
    time: 'Monday, 00:25',
    delayMs: 1850,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m44',
    sender: 'them',
    text: "what? why? that's gonna drain my phone battery minseok",
    time: 'Monday, 00:25',
    delayMs: 1800,
  },
  {
    id: 'ms-sh-ch11-m45',
    sender: 'me',
    text: "i don't care, share it right now. i'm getting suspicious of you too, suhwan",
    time: 'Monday, 00:26',
    delayMs: 2100,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m46',
    sender: 'them',
    text: 'omg what is this??? suspicious of ME? after everything i told you?',
    time: 'Monday, 00:26',
    delayMs: 1900,
  },
  {
    id: 'ms-sh-ch11-m47',
    sender: 'me',
    text: 'just share it, stop making excuses',
    time: 'Monday, 00:27',
    delayMs: 1700,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m48',
    sender: 'them',
    text: 'Live location · 8 hours',
    time: 'Monday, 00:27',
    delayMs: 2200,
    media: {
      type: 'live-location',
      senderName: 'Suhwan',
      locationLabel: 'Deep Eastern Forest · ~3.8 km inside woods',
      durationLabel: 'Sharing live location · 8 hours',
      statusLabel: 'Live until Monday, 08:27',
      expiresAtLabel: '08:27',
      avatarUrl: SOCIAL_MEDIA_AVATARS.suhwan,
      mapTheme: 'forest',
      mapPinId: 'suhwan-shed',
    },
  },
  {
    id: 'ms-sh-ch11-m49',
    sender: 'me',
    text: 'wtf you guys are way too deep in the woods. stop walking right now',
    time: 'Monday, 00:28',
    delayMs: 2100,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m50',
    sender: 'them',
    text: 'what? why?',
    time: 'Monday, 00:28',
    delayMs: 1400,
  },
  {
    id: 'ms-sh-ch11-m51',
    sender: 'me',
    text: "because we don't know where siwoo is and he already killed a ton of people in those woods",
    time: 'Monday, 00:29',
    delayMs: 2200,
    read: true,
  },
  {
    id: 'ms-sh-ch11-m52',
    sender: 'me',
    text: 'stay somewhere hidden until morning and then you guys figure out getting jaehyuk or whatever',
    time: 'Monday, 00:29',
    delayMs: 2250,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m53',
    sender: 'them',
    text: "no, i'm not leaving jaehyuk alone with him",
    time: 'Monday, 00:30',
    delayMs: 1850,
  },
  {
    id: 'ms-sh-ch11-m54',
    sender: 'me',
    text: 'jaehyuk will come get you guys',
    time: 'Monday, 00:30',
    delayMs: 1650,
    read: true,
  },
  {
    id: 'sh-ms-ch11-m55',
    sender: 'them',
    text: 'how is that safer than the two of us going to him so we can leave?',
    time: 'Monday, 00:31',
    delayMs: 1950,
  },
  {
    id: 'ms-sh-ch11-m56',
    sender: 'me',
    text: 'because jaehyuk has a car. you two are unarmed and exhausted, just stay there',
    time: 'Monday, 00:31',
    delayMs: 2150,
    read: true,
  },
];

export const CH13_MINSEOK_NIGHT_OPENING: WhatsAppMessage[] = [
  {
    id: 'ms-sh-ch12-m1',
    sender: 'them',
    text: 'where are you??',
    time: 'Monday, 00:28',
  },
];

export const CH13_MINSEOK_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch12-m2',
    sender: 'me',
    text: '📷 Image attached',
    imageUrl: resolveAssetUrl('/assets/media/image_02a9b2a2.png'),
    time: 'Monday, 00:29',
    delayMs: 1600,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m3',
    sender: 'them',
    text: 'what is this hyung??',
    time: 'Monday, 00:29',
    delayMs: 1700,
  },
  {
    id: 'sh-ms-ch12-m4',
    sender: 'me',
    text: "I'm following tire tracks. If the Bunny Killer has Wangho, he must be transporting him in a car.",
    time: 'Monday, 00:30',
    delayMs: 1900,
    read: true,
  },
  {
    id: 'sh-ms-ch12-m5',
    sender: 'me',
    text: 'I walked down the straight path along the woods by the campus. At a certain point, the mud started showing fresh tire marks, like a car pulled off the road to go straight into the forest.',
    time: 'Monday, 00:31',
    delayMs: 2200,
    read: true,
  },
  {
    id: 'sh-ms-ch12-m6',
    sender: 'me',
    text: 'Knowing the Bunny Killer is always in these woods, he probably knows exactly where a car can drive through.',
    time: 'Monday, 00:31',
    delayMs: 1850,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m7',
    sender: 'them',
    text: 'wow hyung....',
    time: 'Monday, 00:32',
    delayMs: 1500,
  },
  {
    id: 'ms-sh-ch12-m8',
    sender: 'them',
    text: "you're soooooo cool!!",
    time: 'Monday, 00:32',
    delayMs: 1750,
  },
  {
    id: 'sh-ms-ch12-m9',
    sender: 'me',
    text: '🔍',
    time: 'Monday, 00:32',
    delayMs: 1200,
    read: true,
  },
  {
    id: 'sh-ms-ch12-m10',
    sender: 'me',
    text: 'Ok Minseokie go to dorm 304. I left the spare keys on the kitchen, it has a cat keychain, when you got there, if the guards are there, lay low, let them see you if they need to, they are very useless and wont do you harm, if they werent, dont be scared of the cameras. They know you are with me.',
    time: 'Monday, 00:33',
    delayMs: 1650,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m11',
    sender: 'them',
    text: 'why??',
    time: 'Monday, 00:33',
    delayMs: 1450,
  },
  {
    id: 'sh-ms-ch12-m12',
    sender: 'me',
    text: "Once you get there I'll explain.",
    time: 'Monday, 00:34',
    delayMs: 1650,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m13',
    sender: 'them',
    text: 'what about wooje and jihoon?',
    time: 'Monday, 00:34',
    delayMs: 1600,
  },
  {
    id: 'sh-ms-ch12-m14',
    sender: 'me',
    text: "Tell them to wait there. Share your live location with them too. We're all going to know where everyone is.",
    time: 'Monday, 00:35',
    delayMs: 2100,
    read: true,
  },
];

export const CH13_MINSEOK_DORM_OPENING: WhatsAppMessage[] = [
  {
    id: 'ms-sh-ch12-m15',
    sender: 'them',
    text: "ok i'm here",
    time: 'Monday, 01:10',
    read: true,
  },
  {
    id: 'ms-sh-ch12-m16',
    sender: 'them',
    text: 'omg hyunjoon hyung organized your room?',
    time: 'Monday, 01:10',
    read: true,
  },
];

export const CH13_MINSEOK_DORM_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch12-m17',
    sender: 'me',
    text: "Yeah, sometimes he's nice to me... despite thinking I'm the killer.",
    time: 'Monday, 01:15',
    delayMs: 1750,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m18',
    sender: 'them',
    text: 'ok hyung what do you need me to pick up?',
    time: 'Monday, 01:16',
    delayMs: 1650,
  },
  {
    id: 'sh-ms-ch12-m19',
    sender: 'me',
    text: "Lift the mattress and take what's underneath.",
    time: 'Monday, 01:16',
    delayMs: 1700,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m20',
    sender: 'them',
    text: 'A GUN????',
    time: 'Monday, 01:17',
    delayMs: 2200,
  },
  {
    id: 'sh-ms-ch12-m21',
    sender: 'me',
    text: 'Yes.',
    time: 'Monday, 01:17',
    delayMs: 1200,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m22',
    sender: 'them',
    text: "you're seriously giving me a gun???",
    time: 'Monday, 01:18',
    delayMs: 1750,
  },
  {
    id: 'sh-ms-ch12-m23',
    sender: 'me',
    text: "It's strictly to protect yourself. You are NOT to shoot ANYONE unless someone directly comes at you or the others.",
    time: 'Monday, 01:19',
    delayMs: 2150,
    read: true,
  },
  {
    id: 'sh-ms-ch12-m24',
    sender: 'me',
    text: 'Can I trust you Minseok?? Huh?? Huh??',
    time: 'Monday, 01:19',
    delayMs: 1650,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m25',
    sender: 'them',
    text: "yes, i won't disappoint you i promise",
    time: 'Monday, 01:20',
    delayMs: 1750,
  },
  {
    id: 'sh-ms-ch12-m26',
    sender: 'me',
    text: 'I really hope so because I am TRUSTING YOU A LOT right now.',
    time: 'Monday, 01:21',
    delayMs: 1850,
    read: true,
  },
  {
    id: 'sh-ms-ch12-m27',
    sender: 'me',
    text: 'If you get reckless with it EVERYTHING goes wrong.',
    time: 'Monday, 01:21',
    delayMs: 1750,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m28',
    sender: 'them',
    text: "but hyung why are you letting me use this, isn't this like illegal haha",
    time: 'Monday, 01:22',
    delayMs: 1950,
  },
  {
    id: 'sh-ms-ch12-m29',
    sender: 'me',
    text: 'It is, but I need your help.',
    time: 'Monday, 01:23',
    delayMs: 1650,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m30',
    sender: 'them',
    text: "you're acting like you're not scared at all... how are you doing this hyung?",
    time: 'Monday, 01:24',
    delayMs: 1750,
  },
  {
    id: 'sh-ms-ch12-m31',
    sender: 'me',
    text: "I'm literally almost throwing up right now and sweating cold.",
    time: 'Monday, 01:25',
    delayMs: 1800,
    read: true,
  },
  {
    id: 'sh-ms-ch12-m32',
    sender: 'me',
    text: "But I have to do this. I've waited too long to go after him in person.",
    time: 'Monday, 01:25',
    delayMs: 1900,
    read: true,
  },
  {
    id: 'sh-ms-ch12-m33',
    sender: 'me',
    text: "I'm going to put an end to this even if I die with him.",
    time: 'Monday, 01:26',
    delayMs: 2000,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m34',
    sender: 'them',
    text: "don't say that.",
    time: 'Monday, 01:26',
    delayMs: 1500,
  },
  {
    id: 'sh-ms-ch12-m35',
    sender: 'me',
    text: 'Just grab it and get out of there without being seen. Can you do that?',
    time: 'Monday, 01:27',
    delayMs: 1850,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m36',
    sender: 'them',
    text: 'yeah i can',
    time: 'Monday, 01:28',
    delayMs: 1450,
  },
  {
    id: 'sh-ms-ch12-m37',
    sender: 'me',
    text: '📍 Live location shared (8 hours)',
    time: 'Monday, 01:29',
    delayMs: 1700,
    read: true,
    media: {
      type: 'live-location',
      senderName: 'Sanghyeok',
      locationLabel: 'Woods Trail · ~3.1 km off campus road',
      durationLabel: 'Sharing live location · 8 hours',
      statusLabel: 'Live until Monday, 08:59',
      expiresAtLabel: '08:59',
      avatarUrl: SOCIAL_MEDIA_AVATARS.sanghyeok,
      mapTheme: 'forest',
      mapPinId: 'sanghyeok-trail',
    },
  },
  {
    id: 'sh-ms-ch12-m38',
    sender: 'me',
    text: 'Follow this route.',
    time: 'Monday, 01:30',
    delayMs: 1400,
    read: true,
  },
  {
    id: 'ms-sh-ch12-m39',
    sender: 'them',
    text: "omg that's like 3km",
    time: 'Monday, 01:30',
    delayMs: 1650,
  },
  {
    id: 'sh-ms-ch12-m40',
    sender: 'me',
    text: 'I trust you.',
    time: 'Monday, 01:32',
    delayMs: 1450,
    read: true,
  },
  {
    id: 'sh-ms-ch12-m41',
    sender: 'me',
    text: 'Let’s end this.',
    time: 'Monday, 01:34',
    delayMs: 1550,
    read: true,
  },
];

export const CH13_WOODS_KILLER_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch13-woods-killer') ?? {
    id: 'narration-ch13-woods-killer',
    chapter: 13,
    title: 'The Woods — End of the Tire Tracks',
    location: 'Campus Woods · Deep Clearing (~3.1 km)',
    dateTime: 'Mon, Nov 2 · 01:36',
    summary:
      'Sanghyeok follows the muddy tire tracks to an empty car parked in the middle of nowhere, hears movement nearby, kills his flashlight to track deep boot prints by faint moonlight, and finds Wangho lying on the forest floor across from the Bunny Killer—seeing the Bunny Killer with his own eyes for the first time.',
    beats: [],
  };

export const CH13_WOODS_KILLER_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH13_WOODS_KILLER_NARRATION_MEMO.beats;

export const CH13_MINSEOK_SUHWAN_WOODS_OPENING: WhatsAppMessage[] = [
  {
    id: 'sh-ms-ch13-w1',
    sender: 'them',
    text: "minseok i'm hearing voices far off in the woods",
    time: 'Monday, 01:41',
  },
];

export const CH13_MINSEOK_SUHWAN_WOODS_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch13-w2',
    sender: 'them',
    text: 'it sounds like two people are fighting',
    time: 'Monday, 01:41',
    delayMs: 1650,
  },
  {
    id: 'ms-sh-ch13-w3',
    sender: 'me',
    text: 'omg the killer is right there',
    time: 'Monday, 01:41',
    delayMs: 1700,
    read: true,
  },
  {
    id: 'sh-ms-ch13-w4',
    sender: 'them',
    text: 'WHAT????',
    time: 'Monday, 01:42',
    delayMs: 1300,
  },
  {
    id: 'ms-sh-ch13-w5',
    sender: 'me',
    text: "stay super quiet, don't make a single sound",
    time: 'Monday, 01:42',
    delayMs: 1850,
    read: true,
  },
  {
    id: 'sh-ms-ch13-w6',
    sender: 'them',
    text: "i'll try oh my god",
    time: 'Monday, 01:43',
    delayMs: 1600,
  },
  {
    id: 'ms-sh-ch13-w7',
    sender: 'me',
    text: "i'm on my way to you guys right now, i have a gun",
    time: 'Monday, 01:43',
    delayMs: 1950,
    read: true,
  },
  {
    id: 'sh-ms-ch13-w8',
    sender: 'them',
    text: 'WTFFFF',
    time: 'Monday, 01:44',
    delayMs: 1400,
  },
];

export const CH13_WOODS_STANDOFF_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch13-woods-standoff') ?? {
    id: 'narration-ch13-woods-standoff',
    chapter: 13,
    title: 'The Clearing — Standoff & The Truth',
    location: 'Campus Woods · Moonlit Clearing',
    dateTime: 'Mon, Nov 2 · 01:46',
    summary:
      'Sanghyeok confronts the Bunny Killer in the forest clearing, talks him down from shooting Wangho, reveals that Shin Eunhee—not the original Rabbit Killer—is his biological mother and Geumjae is not his brother, before Mingyu bursts out of the trees shouting Siwoo’s name.',
    beats: [],
  };

export const CH13_WOODS_STANDOFF_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH13_WOODS_STANDOFF_NARRATION_MEMO.beats;

export const CH13_MINSEOK_SUHWAN_CROWD_OPENING: WhatsAppMessage[] = [
  {
    id: 'sh-ms-ch13-k1',
    sender: 'them',
    text: 'minseok, they found the killer.',
    time: 'Monday, 01:53',
  },
];

export const CH13_MINSEOK_SUHWAN_CROWD_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-sh-ch13-k2',
    sender: 'me',
    text: 'WHAT???',
    time: 'Monday, 01:53',
    delayMs: 1450,
    read: true,
  },
  {
    id: 'sh-ms-ch13-k3',
    sender: 'them',
    text: "there's a whole crowd gathering around him right now near the woods, everyone's out here",
    time: 'Monday, 01:54',
    delayMs: 2100,
  },
  {
    id: 'ms-sh-ch13-k4',
    sender: 'me',
    text: "I'M RUNNING THERE RIGHT NOW",
    time: 'Monday, 01:54',
    delayMs: 1650,
    read: true,
  },
];

export const CH13_WOODS_UNMASK_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch13-woods-unmask') ?? {
    id: 'narration-ch13-woods-unmask',
    chapter: 13,
    title: 'The Clearing — Unmasked',
    location: 'Campus Woods · Moonlit Clearing',
    dateTime: 'Mon, Nov 2 · 01:55',
    summary:
      "Mingyu keeps shouting as Wangho slips over to Sanghyeok's side, Suhwan stands pale and frozen, and Siwoo bursts into the clearing furious that he was tied up and his car was stolen—until the masked killer pulls off the mask, revealing Jaehyuk dropping his gun in tears as Suhwan breaks down beside him.",
    beats: [],
  };

export const CH13_WOODS_UNMASK_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH13_WOODS_UNMASK_NARRATION_MEMO.beats;

export const CH13_MINSEOK_JIHOON_PANIC_OPENING: WhatsAppMessage[] = [
  {
    id: 'jh-ms-ch13-1',
    sender: 'them',
    text: 'minseok',
    time: 'Monday, 01:59',
  },
  {
    id: 'jh-ms-ch13-2',
    sender: 'them',
    text: 'Minseok where are you??',
    time: 'Monday, 01:59',
  },
];

export const CH13_MINSEOK_JIHOON_PANIC_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'jh-ms-ch13-3',
    sender: 'them',
    text: 'MINSEOK PICK UP YOUR PHONE',
    time: 'Monday, 01:59',
    delayMs: 750,
  },
  {
    id: 'jh-ms-ch13-4',
    sender: 'them',
    text: 'why did everyone just disappear???',
    time: 'Monday, 01:59',
    delayMs: 850,
  },
  {
    id: 'jh-ms-ch13-5',
    sender: 'them',
    text: 'why is nobody answering me AAAAA',
    time: 'Monday, 02:00',
    delayMs: 900,
  },
  {
    id: 'jh-ms-ch13-6',
    sender: 'them',
    text: "i texted Kyu, i called you, i texted Suhwan, nobody's replying",
    time: 'Monday, 02:00',
    delayMs: 950,
  },
  {
    id: 'jh-ms-ch13-7',
    sender: 'them',
    text: 'hello?????',
    time: 'Monday, 02:00',
    delayMs: 800,
  },
  {
    id: 'jh-ms-ch13-8',
    sender: 'them',
    text: 'IT FEELS LIKE ONLY ME AND WOOJE EXIST IN THE WHOLE WORLD RIGHT NOW',
    time: 'Monday, 02:00',
    delayMs: 1000,
  },
  {
    id: 'jh-ms-ch13-9',
    sender: 'them',
    text: 'YOU ALL JUST VANISHED',
    time: 'Monday, 02:01',
    delayMs: 900,
  },
  {
    id: 'jh-ms-ch13-10',
    sender: 'them',
    text: "JUST TELL ME YOU'RE ALIVE!!",
    time: 'Monday, 02:01',
    delayMs: 850,
  },
  {
    id: 'jh-ms-ch13-11',
    sender: 'them',
    text: 'PLEASE ANSWER ME',
    time: 'Monday, 02:01',
    delayMs: 850,
  },
  {
    id: 'jh-ms-ch13-12',
    sender: 'them',
    text: 'DAMN IT ALL TO HELL',
    time: 'Monday, 02:01',
    delayMs: 900,
  },
];

export const CH13_WOODS_CONFESSION_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch13-woods-confession') ?? {
    id: 'narration-ch13-woods-confession',
    chapter: 13,
    title: 'The Clearing — The Confession & The Brothers',
    location: 'Campus Woods · Moonlit Clearing',
    dateTime: 'Mon, Nov 2 · 02:02',
    summary:
      "Tears stream down Jaehyuk's face as Suhwan and Siwoo struggle to process what happened; Jaehyuk confirms it was always him before Sanghyeok reveals that Jaehyuk switched the DNA tests and that Suhwan is actually Wangho's stolen brother—forcing Jaehyuk to confess everything his grandmother made him promise.",
    beats: [],
  };

export const CH13_WOODS_CONFESSION_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH13_WOODS_CONFESSION_NARRATION_MEMO.beats;

export const CH13_WOODS_BACKSTORY_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch13-woods-backstory') ?? {
    id: 'narration-ch13-woods-backstory',
    chapter: 13,
    title: 'The Clearing — The Grandmother & The Fire',
    location: 'Campus Woods · Moonlit Clearing',
    dateTime: 'Mon, Nov 2 · 02:08',
    summary:
      "Jaehyuk breaks down confessing how his grandmother's obsession, forced antidepressants, nightmares, and the diary drove him to steal the station keys from Dohyeon, set fire to the band's garage, and silence the woman who saw him—while Wangho realizes Suhwan is truly his lost brother Yunho.",
    beats: [],
  };

export const CH13_WOODS_BACKSTORY_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH13_WOODS_BACKSTORY_NARRATION_MEMO.beats;

export const CH13_WOODS_BACKSTORY_PART2_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch13-woods-backstory-part2') ?? {
    id: 'narration-ch13-woods-backstory-part2',
    chapter: 13,
    title: 'The Clearing — The Whole Truth (Part II)',
    location: 'Campus Woods · Moonlit Clearing',
    dateTime: 'Mon, Nov 2 · 02:15',
    summary:
      "Jaehyuk confesses every murder and mistake—from Minhyung and the Chief Lieutenant's home to Kwanghee's shed, the YouTubers, Hyeonjun, the patrol officers, Jinseong, and Dohyeon—before a ringing phone in his pocket shatters the silence: his grandmother is calling.",
    beats: [],
  };

export const CH13_WOODS_BACKSTORY_PART2_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH13_WOODS_BACKSTORY_PART2_NARRATION_MEMO.beats;

export const CH13_WOODS_BACKSTORY_PART3_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch13-woods-backstory-part3') ?? {
    id: 'narration-ch13-woods-backstory-part3',
    chapter: 13,
    title: 'The Clearing — The Call & The Plan',
    location: 'Campus Woods · Moonlit Clearing',
    dateTime: 'Mon, Nov 2 · 02:22',
    summary:
      "Forced to answer his grandmother's call under Sanghyeok's watch, Jaehyuk reveals Kyu is held at an abandoned brick kiln wired with explosives—triggering Minseok's gunpoint confrontation before Siwoo leaves for the authorities and Wangho insists on walking into the trap beside Jaehyuk to buy time to rescue Kyu.",
    beats: [],
  };

export const CH13_WOODS_BACKSTORY_PART3_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH13_WOODS_BACKSTORY_PART3_NARRATION_MEMO.beats;

export const CH13_MINSEOK_JIHOON_EXPLAIN_OPENING: WhatsAppMessage[] = [
  {
    id: 'ms-jh-ch13-exp-1',
    sender: 'me',
    text: 'jihoon',
    time: 'Monday, 02:30',
    read: true,
  },
  {
    id: 'ms-jh-ch13-exp-2',
    sender: 'me',
    text: 'sorry',
    time: 'Monday, 02:30',
    read: true,
  },
  {
    id: 'ms-jh-ch13-exp-3',
    sender: 'me',
    text: "i'm okay, Siwoo and Wangho hyung are with me",
    time: 'Monday, 02:30',
    read: true,
  },
];

export const CH13_MINSEOK_JIHOON_EXPLAIN_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'ms-jh-ch13-exp-4',
    sender: 'me',
    text: 'Suhwan and Mingyu are too',
    time: 'Monday, 02:30',
    delayMs: 950,
    read: true,
  },
  {
    id: 'ms-jh-ch13-exp-5',
    sender: 'me',
    text: "we're going to get Kyu",
    time: 'Monday, 02:30',
    delayMs: 1100,
    read: true,
  },
  {
    id: 'ms-jh-ch13-exp-6',
    sender: 'them',
    text: 'get Kyu from where, minseok??',
    time: 'Monday, 02:31',
    delayMs: 1650,
  },
  {
    id: 'ms-jh-ch13-exp-7',
    sender: 'them',
    text: "ffs give me a serious answer",
    time: 'Monday, 02:31',
    delayMs: 1350,
  },
  {
    id: 'ms-jh-ch13-exp-8',
    sender: 'me',
    text: "the killer took him, but we're going to get him",
    time: 'Monday, 02:31',
    delayMs: 1650,
    read: true,
  },
  {
    id: 'ms-jh-ch13-exp-9',
    sender: 'them',
    text: 'WHAT DO YOU MEAN?',
    time: 'Monday, 02:31',
    delayMs: 1200,
  },
  {
    id: 'ms-jh-ch13-exp-10',
    sender: 'me',
    text: "don't panic, please, it's okay.",
    time: 'Monday, 02:31',
    delayMs: 1500,
    read: true,
  },
  {
    id: 'ms-jh-ch13-exp-11',
    sender: 'them',
    text: "it's not, is it?",
    time: 'Monday, 02:32',
    delayMs: 1400,
  },
  {
    id: 'ms-jh-ch13-exp-12',
    sender: 'me',
    text: 'nobody here is hurt.',
    time: 'Monday, 02:32',
    delayMs: 1450,
    read: true,
  },
  {
    id: 'ms-jh-ch13-exp-13',
    sender: 'them',
    text: "and where's Jaehyuk???",
    time: 'Monday, 02:32',
    delayMs: 1700,
  },
  {
    id: 'ms-jh-ch13-exp-14',
    sender: 'me',
    text: '…',
    time: 'Monday, 02:32',
    delayMs: 1850,
    read: true,
  },
  {
    id: 'ms-jh-ch13-exp-15',
    sender: 'them',
    text: 'minseok???? what happened to him??',
    time: 'Monday, 02:32',
    delayMs: 1550,
  },
  {
    id: 'ms-jh-ch13-exp-16',
    sender: 'me',
    text: 'its him.',
    time: 'Monday, 02:32',
    delayMs: 2000,
    read: true,
  },
];

export const CH13_WOODS_SPLIT_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch13-woods-split') ?? {
    id: 'narration-ch13-woods-split',
    chapter: 13,
    title: 'The Woods — The Split & The Ridge Path',
    location: 'Campus Woods · Dark Trail',
    dateTime: 'Mon, Nov 2 · 02:33',
    summary:
      'After losing sight of Jaehyuk in the trees, Suhwan breaks down before Wangho gently calms him and guides him back toward the main road—leaving Sanghyeok to steady a weeping Minseok and chart the ridge path north toward the old brick factory.',
    beats: [],
  };

export const CH13_WOODS_SPLIT_SUBTITLES: BlackScreenSubtitleBeat[] =
  CH13_WOODS_SPLIT_NARRATION_MEMO.beats;

export const CH14_MINSEOK_HOSPITAL_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch13-hosp-1',
    sender: 'me',
    text: 'Minseok, how are things over at the hospital? How is Kyu doing?',
    time: 'Tuesday, 13:00',
    read: true,
  },
  {
    id: 'ms-sh-ch13-hosp-2',
    sender: 'them',
    text: "he's physically okay, hyung... The doctors said nothing was severe.",
    time: 'Tuesday, 13:01',
    delayMs: 1700,
  },
  {
    id: 'ms-sh-ch13-hosp-3',
    sender: 'them',
    text: "he's talking quite a bit already, but you can tell how traumatized he is by everything that happened.",
    time: 'Tuesday, 13:01',
    delayMs: 2100,
  },
  {
    id: 'ms-sh-ch13-hosp-4',
    sender: 'them',
    text: 'and well... angry, too.',
    time: 'Tuesday, 13:02',
    delayMs: 1450,
  },
  {
    id: 'sh-ms-ch13-hosp-5',
    sender: 'me',
    text: 'Angry? About what happened at the kiln?',
    time: 'Tuesday, 13:02',
    read: true,
  },
  {
    id: 'ms-sh-ch13-hosp-6',
    sender: 'them',
    text: 'no... at me.',
    time: 'Tuesday, 13:03',
    delayMs: 1350,
  },
  {
    id: 'ms-sh-ch13-hosp-7',
    sender: 'them',
    text: 'i told him now about Kwanghee... he was furious when he found out I kept his death a secret all this time.',
    time: 'Tuesday, 13:03',
    delayMs: 2250,
  },
  {
    id: 'sh-ms-ch13-hosp-8',
    sender: 'me',
    text: 'You just wanted to protect him while he was weak, Minseok. Give him some time to process it.',
    time: 'Tuesday, 13:04',
    read: true,
  },
  {
    id: 'ms-sh-ch13-hosp-9',
    sender: 'them',
    text: 'i know... but it hurts hearing him mad at me.',
    time: 'Tuesday, 13:04',
    delayMs: 1650,
  },
  {
    id: 'ms-sh-ch13-hosp-10',
    sender: 'them',
    text: 'now that the dust settled and everything finally calmed down... reality is really setting in.',
    time: 'Tuesday, 13:05',
    delayMs: 2050,
  },
  {
    id: 'ms-sh-ch13-hosp-11',
    sender: 'them',
    text: "and i don't know... i feel terrible. i don't want to stay here, but i can't leave him alone.",
    time: 'Tuesday, 13:05',
    delayMs: 2000,
  },
  {
    id: 'sh-ms-ch13-hosp-12',
    sender: 'me',
    text: "Where's Jihoon?",
    time: 'Tuesday, 13:06',
    read: true,
  },
  {
    id: 'ms-sh-ch13-hosp-13',
    sender: 'them',
    text: "he's on his way. he was with Wangho hyung and Suhwan.",
    time: 'Tuesday, 13:06',
    delayMs: 1650,
  },
  {
    id: 'sh-ms-ch13-hosp-14',
    sender: 'me',
    text: 'I see. Once he gets there and takes over, where do you want to go?',
    time: 'Tuesday, 13:07',
    read: true,
  },
  {
    id: 'ms-sh-ch13-hosp-15',
    sender: 'them',
    text: "i don't know... i don't want to be alone, but i don't want to stay at the hospital either.",
    time: 'Tuesday, 13:07',
    delayMs: 1950,
  },
  {
    id: 'sh-ms-ch13-hosp-16',
    sender: 'me',
    text: 'Do you want me to take you somewhere? We can head out.',
    time: 'Tuesday, 13:08',
    read: true,
  },
  {
    id: 'ms-sh-ch13-hosp-17',
    sender: 'them',
    text: "i don't know where to go...",
    time: 'Tuesday, 13:08',
    delayMs: 1550,
  },
  {
    id: 'sh-ms-ch13-hosp-18',
    sender: 'me',
    text: 'Do you want to go to the dorm to pack things up, or would you rather leave that to their family?',
    time: 'Tuesday, 13:09',
    read: true,
  },
  {
    id: 'ms-sh-ch13-hosp-19',
    sender: 'them',
    text: "i can't even think about touching their stuff right now...",
    time: 'Tuesday, 13:09',
    delayMs: 1850,
  },
  {
    id: 'ms-sh-ch13-hosp-20',
    sender: 'them',
    text: "if i open that door and see everything left just the way they were... i think i'll completely break down.",
    time: 'Tuesday, 13:10',
    delayMs: 2200,
  },
  {
    id: 'sh-ms-ch13-hosp-21',
    sender: 'me',
    text: "That's alright. You don't have to go to the dorm if you can't handle it.",
    time: 'Tuesday, 13:10',
    read: true,
  },
  {
    id: 'sh-ms-ch13-hosp-22',
    sender: 'me',
    text: 'We can go somewhere quiet, just so you can get a breath of fresh air away from all this.',
    time: 'Tuesday, 13:11',
    read: true,
  },
  {
    id: 'ms-sh-ch13-hosp-23',
    sender: 'them',
    text: 'thank you, hyung... really. feels like everything lost its meaning now.',
    time: 'Tuesday, 13:11',
    delayMs: 1950,
  },
  {
    id: 'ms-sh-ch13-hosp-24',
    sender: 'them',
    text: 'we won, the case is over... but it feels like i lost half of myself along the way.',
    time: 'Tuesday, 13:12',
    delayMs: 2150,
  },
  {
    id: 'sh-ms-ch13-hosp-25',
    sender: 'me',
    text: "I know it hurts immensely, Minseok. You don't have to be strong all the time.",
    time: 'Tuesday, 13:12',
    read: true,
  },
  {
    id: 'sh-ms-ch13-hosp-26',
    sender: 'me',
    text: "As soon as Jihoon arrives, I'll come pick you up. You won't be alone.",
    time: 'Tuesday, 13:13',
    read: true,
  },
];

export const CH14_PARK_BACKGROUND_IMAGE =
  resolveAssetUrl('/assets/media/image_8546b89e.png') ??
  '/assets/media/image_8546b89e.png';

export const CH14_PARK_SUBTITLES: BlackScreenSubtitleBeat[] = [
  {
    id: 'ch14-park-1',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: 'After Jihoon arrived at the hospital to sit with Kyu, Sanghyeok picked Minseok up from the entrance, driving out of Gyeong-gwan and crossing into the neighboring town to find somewhere quiet.',
  },
  {
    id: 'ch14-park-2',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: 'They stopped by a small corner café along the edge of a peaceful public park, where Sanghyeok picked up two warm coffees and something to eat before they walked over to a secluded wooden bench beneath tall, half-bare trees.',
  },
  {
    id: 'ch14-park-3',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: 'The air was cold, but carrying none of the heavy metallic scent of the woods or the sterile smell of the ward. Minseok sat with the warm cup wrapped in both hands, staring down at the dark liquid without taking a sip.',
  },
  {
    id: 'ch14-park-4',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: '"Eat a little, even if it\'s just a bite."',
  },
  {
    id: 'ch14-park-5',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: "Minseok let out a quiet, hollow laugh that didn't quite reach his eyes, slowly taking a small bite before setting the food down beside him.",
  },
  {
    id: 'ch14-park-6',
    kind: 'dialogue',
    speaker: 'Ryu Minseok',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: '"I don\'t even know what normal feels like anymore, hyung. Before all of this, I used to worry about stupid things..."',
  },
  {
    id: 'ch14-park-7',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: '"You\'re still here. You\'re allowed to want a quiet life again, Minseok."',
  },
  {
    id: 'ch14-park-8',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: "Something inside Minseok's chest finally gave way. His shoulders shook as the first hot tear spilled over, followed quickly by another until he pressed his free hand over his eyes, breathing raggedly.",
  },
  {
    id: 'ch14-park-9',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: "Sanghyeok shifted closer on the bench, placing a steady, reassuring hand on Minseok's shoulder while Minseok let out every sob he had been holding back since the woods.",
  },
  {
    id: 'ch14-park-10',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: "For a long while, the only sounds between them were Minseok's shaky breaths, the rustle of leaves overhead, and the distant hum of a town’s usual weekday.",
  },
  {
    id: 'ch14-park-11',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: 'As the crying slowly eased into quiet sniffles, Minseok wiped his face with his sleeve, his voice raw and thin but steadier than it had been all morning.',
  },
  {
    id: 'ch14-park-12',
    kind: 'dialogue',
    speaker: 'Ryu Minseok',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: '"Thanks for bringing me here, hyung."',
  },
  {
    id: 'ch14-park-13',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: 'Minseok kept his gaze fixed on the quiet park path ahead, holding his coffee cup tightly to feel the last lingering bit of warmth against his cold palms.',
  },
  {
    id: 'ch14-park-14',
    kind: 'dialogue',
    speaker: 'Ryu Minseok',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: '"And... thank you for trusting me, from the very beginning."',
  },
  {
    id: 'ch14-park-15',
    kind: 'dialogue',
    speaker: 'Ryu Minseok',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: '"You didn\'t have to include me in any of this, but you let me help... you let me help save Kyu. If you hadn\'t trusted me back then, I don\'t know if I would\'ve been able to live with myself today."',
  },
  {
    id: 'ch14-park-16',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: "Sanghyeok looked over at him, hugging him tightly. Minseok froze for a fraction of a second, caught off guard by the warmth, before wrapping his arms around Sanghyeok's back and clinging to him with whatever strength he had left.",
  },
  {
    id: 'ch14-park-17',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: "He gave Minseok's shoulder a firm, reassuring squeeze.",
  },
  {
    id: 'ch14-park-18',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: '"From here on out, we\'re friends. And whenever you need someone to lean on, I\'ll be here."',
  },
  {
    id: 'ch14-park-19',
    kind: 'narration',
    image: CH14_PARK_BACKGROUND_IMAGE,
    text: "A small, genuine smile finally broke through Minseok's pale, tear-stained face, and for the first time in weeks, the crushing weight on his chest began to lift.",
  },
];

export const CH14_PARK_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch14-park-bench') ?? {
    id: 'narration-ch14-park-bench',
    chapter: 14,
    title: 'Somewhere Quiet',
    location: 'Neighboring Town · Public Park Bench',
    dateTime: 'Tue, Nov 3 · 13:45',
    summary:
      'Sanghyeok drives Minseok out of Gyeong-gwan to a quiet park bench with warm coffee, where Minseok finally breaks down, thanks him for trusting him, and hears a promise of friendship.',
    beats: CH14_PARK_SUBTITLES,
  };

export const CH14_SUHWAN_OPENING: WhatsAppMessage[] = [
  {
    id: 'suh-sh-ch14-open-1',
    sender: 'them',
    text: 'Um, hi... is this Detective Lee Sanghyeok?',
    time: 'Tuesday, 18:00',
  },
];

export const CH14_SUHWAN_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-suh-ch14-1',
    sender: 'me',
    text: 'Yes, this is Sanghyeok. Who is this?',
    time: 'Tuesday, 18:00',
    read: true,
  },
  {
    id: 'suh-sh-ch14-2',
    sender: 'them',
    text: "It's me, Suhwan.",
    time: 'Tuesday, 18:01',
    delayMs: 1450,
  },
  {
    id: 'suh-sh-ch14-3',
    sender: 'them',
    text: "Hey... sorry to bother you, I know you're busy with everything right now.",
    time: 'Tuesday, 18:01',
    delayMs: 1650,
  },
  {
    id: 'suh-sh-ch14-4',
    sender: 'them',
    text: "I just... do you know what's going to happen to Jaehyuk?",
    time: 'Tuesday, 18:02',
    delayMs: 1950,
  },
  {
    id: 'sh-suh-ch14-5',
    sender: 'me',
    text: "Hey, Suhwan. You're not bothering me at all. Right now he's under heavy guard at the hospital while they treat his wounds.",
    time: 'Tuesday, 18:02',
    read: true,
  },
  {
    id: 'sh-suh-ch14-6',
    sender: 'me',
    text: "Once he's stable enough to be moved, he'll be transferred into custody for formal prosecution and trial.",
    time: 'Tuesday, 18:03',
    read: true,
  },
  {
    id: 'suh-sh-ch14-7',
    sender: 'them',
    text: 'Trial... right. Of course.',
    time: 'Tuesday, 18:03',
    delayMs: 1500,
  },
  {
    id: 'suh-sh-ch14-8',
    sender: 'them',
    text: "I'm sorry, I don't mean to keep dumping this on you. I just feel so anxious I can barely breathe.",
    time: 'Tuesday, 18:04',
    delayMs: 2000,
  },
  {
    id: 'suh-sh-ch14-9',
    sender: 'them',
    text: "I don't know what I'm supposed to do, or even what I'm supposed to feel. Everything feels completely upside down.",
    time: 'Tuesday, 18:04',
    delayMs: 2150,
  },
  {
    id: 'sh-suh-ch14-10',
    sender: 'me',
    text: "You don't have to figure out what to feel right this second, Suhwan. You just went through something massive.",
    time: 'Tuesday, 18:05',
    read: true,
  },
  {
    id: 'sh-suh-ch14-11',
    sender: 'me',
    text: 'Take things one hour at a time. You have people looking out for you now.',
    time: 'Tuesday, 18:05',
    read: true,
  },
  {
    id: 'suh-sh-ch14-12',
    sender: 'them',
    text: "And... Wangho. I don't even know what to do with that information.",
    time: 'Tuesday, 18:06',
    delayMs: 1850,
  },
  {
    id: 'suh-sh-ch14-13',
    sender: 'them',
    text: "I don't even know him. How are we supposed to just be siblings out of nowhere?",
    time: 'Tuesday, 18:06',
    delayMs: 1950,
  },
  {
    id: 'sh-suh-ch14-14',
    sender: 'me',
    text: "You can talk to him if you're willing to talk, but you don't owe anyone instant familiarity.",
    time: 'Tuesday, 18:07',
    read: true,
  },
  {
    id: 'suh-sh-ch14-15',
    sender: 'them',
    text: "It's just... a lot. My whole life was a lie, and now there's a brother I never knew existed.",
    time: 'Tuesday, 18:07',
    delayMs: 2050,
  },
  {
    id: 'suh-sh-ch14-16',
    sender: 'them',
    text: "I'm scared of messing it up or saying the wrong thing.",
    time: 'Tuesday, 18:08',
    delayMs: 1800,
  },
  {
    id: 'sh-suh-ch14-17',
    sender: 'me',
    text: "You won't mess anything up just by being honest about how overwhelmed you are. Nobody expects you to have it all figured out today.",
    time: 'Tuesday, 18:08',
    read: true,
  },
  {
    id: 'sh-suh-ch14-18',
    sender: 'me',
    text: 'He is just as scared as you, but he missed you for such a long time, I think you should at least give it a chance.',
    time: 'Tuesday, 18:09',
    read: true,
  },
  {
    id: 'suh-sh-ch14-19',
    sender: 'them',
    text: 'you know i’ve never met my mom.',
    time: 'Tuesday, 18:09',
    delayMs: 1650,
  },
  {
    id: 'suh-sh-ch14-20',
    sender: 'them',
    text: 'grandma always told me she died from a sickness when I was just a baby. neither she nor Jaehyuk ever mentioned the real story.',
    time: 'Tuesday, 18:10',
    delayMs: 2250,
  },
  {
    id: 'suh-sh-ch14-21',
    sender: 'them',
    text: 'Not a single word about who she really was, or where I actually came from.',
    time: 'Tuesday, 18:10',
    delayMs: 2000,
  },
  {
    id: 'suh-sh-ch14-22',
    sender: 'them',
    text: "I feel like I don't even know who I am anymore. Everything I believed about my own life was built on a lie.",
    time: 'Tuesday, 18:11',
    delayMs: 2150,
  },
  {
    id: 'sh-suh-ch14-23',
    sender: 'me',
    text: 'It makes total sense that you feel lost right now, Suhwan. They stole your past from you.',
    time: 'Tuesday, 18:11',
    read: true,
  },
  {
    id: 'sh-suh-ch14-24',
    sender: 'me',
    text: "The story they gave you wasn't yours, but the person you are today, your heart and your kindness, that's you",
    time: 'Tuesday, 18:12',
    read: true,
  },
];

export const CH14_HYUNJUN_OPENING: WhatsAppMessage[] = [
  {
    id: 'hj-sh-ch14-open-1',
    sender: 'them',
    text: 'Hey Sanghyeok',
    time: 'Tuesday, 18:20',
  },
  {
    id: 'hj-sh-ch14-open-2',
    sender: 'them',
    text: 'I should call you hyung right?',
    time: 'Tuesday, 18:20',
  },
  {
    id: 'hj-sh-ch14-open-3',
    sender: 'them',
    text: 'Was it necessary to lie about your age? kkkk',
    time: 'Tuesday, 18:20',
  },
  {
    id: 'hj-sh-ch14-open-4',
    sender: 'them',
    text: 'Anyway, sorry for everything',
    time: 'Tuesday, 18:20',
  },
];

export const CH14_HYUNJUN_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-hj-ch14-1',
    sender: 'me',
    text: "Hi Hyunjoon, don't worry about that.",
    time: 'Tuesday, 18:20',
    read: true,
  },
  {
    id: 'hj-sh-ch14-2',
    sender: 'them',
    text: "I shouldn't have accused you like that, I'm really sorry",
    time: 'Tuesday, 18:21',
    delayMs: 1650,
  },
  {
    id: 'hj-sh-ch14-3',
    sender: 'them',
    text: "Ever since you got here you've been nice to me and I went crazy on you, I'm really sorry",
    time: 'Tuesday, 18:21',
    delayMs: 2150,
  },
  {
    id: 'sh-hj-ch14-4',
    sender: 'me',
    text: 'No problem, it was a really stressful week',
    time: 'Tuesday, 18:21',
    read: true,
  },
  {
    id: 'sh-hj-ch14-5',
    sender: 'me',
    text: "I was suspicious of you too when you accused me, so I guess we're even",
    time: 'Tuesday, 18:22',
    read: true,
  },
  {
    id: 'sh-hj-ch14-6',
    sender: 'me',
    text: 'But all of that is over now',
    time: 'Tuesday, 18:22',
    read: true,
  },
  {
    id: 'hj-sh-ch14-7',
    sender: 'them',
    text: 'Are you going to leave town?',
    time: 'Tuesday, 18:22',
    delayMs: 1600,
  },
  {
    id: 'sh-hj-ch14-8',
    sender: 'me',
    text: 'Yes, my job is done',
    time: 'Tuesday, 18:22',
    read: true,
  },
  {
    id: 'hj-sh-ch14-9',
    sender: 'them',
    text: 'Ah',
    time: 'Tuesday, 18:23',
    delayMs: 1150,
  },
  {
    id: 'hj-sh-ch14-10',
    sender: 'them',
    text: "Do you know what's going to happen to our dorm?",
    time: 'Tuesday, 18:23',
    delayMs: 1750,
  },
  {
    id: 'sh-hj-ch14-11',
    sender: 'me',
    text: "I heard they're going to shut it down.",
    time: 'Tuesday, 18:23',
    read: true,
  },
  {
    id: 'hj-sh-ch14-12',
    sender: 'them',
    text: "Yeah, I graduate next month, I think I'm going to leave town too",
    time: 'Tuesday, 18:24',
    delayMs: 1950,
  },
  {
    id: 'hj-sh-ch14-13',
    sender: 'them',
    text: "It's too heavy to stay around here hyung",
    time: 'Tuesday, 18:24',
    delayMs: 1650,
  },
  {
    id: 'sh-hj-ch14-14',
    sender: 'me',
    text: 'True, you should start over somewhere else',
    time: 'Tuesday, 18:24',
    read: true,
  },
  {
    id: 'hj-sh-ch14-15',
    sender: 'them',
    text: 'I feel empty, how do you feel?',
    time: 'Tuesday, 18:24',
    delayMs: 1650,
  },
  {
    id: 'sh-hj-ch14-16',
    sender: 'me',
    text: "Can't really say, you guys were nice to me, but I was on a mission",
    time: 'Tuesday, 18:25',
    read: true,
  },
  {
    id: 'hj-sh-ch14-17',
    sender: 'me',
    text: "I can't imagine what you guys must be going through",
    time: 'Tuesday, 18:25',
    delayMs: 1750,
  },
  {
    id: 'hj-sh-ch14-18',
    sender: 'me',
    text: "But you and Minseok can have each other's back now",
    time: 'Tuesday, 18:25',
    delayMs: 1850,
  },
  {
    id: 'hj-sh-ch14-19',
    sender: 'them',
    text: "Yeah, we're going to need it.",
    time: 'Tuesday, 18:25',
    delayMs: 1450,
  },
  {
    id: 'hj-sh-ch14-20',
    sender: 'them',
    text: 'They were really close, the three of them',
    time: 'Tuesday, 18:26',
    delayMs: 1700,
  },
  {
    id: 'hj-sh-ch14-21',
    sender: 'them',
    text: "I came along later, it wasn't the same thing, but it was fun.",
    time: 'Tuesday, 18:26',
    delayMs: 1950,
  },
  {
    id: 'hj-sh-ch14-22',
    sender: 'them',
    text: "I'm gonna miss everyone so much.",
    time: 'Tuesday, 18:26',
    delayMs: 1600,
  },
  {
    id: 'hj-sh-ch14-23',
    sender: 'them',
    text: "And Jaehyuk, I still can't believe it.",
    time: 'Tuesday, 18:26',
    delayMs: 1700,
  },
  {
    id: 'hj-sh-ch14-24',
    sender: 'them',
    text: 'I always used to talk to him…',
    time: 'Tuesday, 18:27',
    delayMs: 1650,
  },
  {
    id: 'sh-hj-ch14-25',
    sender: 'me',
    text: 'I hope you guys manage to find peace.',
    time: 'Tuesday, 18:27',
    read: true,
  },
  {
    id: 'hj-sh-ch14-26',
    sender: 'them',
    text: "Thanks hyung, I'm gonna need it",
    time: 'Tuesday, 18:27',
    delayMs: 1550,
  },
  {
    id: 'hj-sh-ch14-27',
    sender: 'them',
    text: 'And sorry again.',
    time: 'Tuesday, 18:27',
    delayMs: 1300,
  },
  {
    id: 'hj-sh-ch14-28',
    sender: 'them',
    text: 'You were nice to me from the start.',
    time: 'Tuesday, 18:28',
    delayMs: 1650,
  },
  {
    id: 'sh-hj-ch14-29',
    sender: 'me',
    text: 'You deserve it',
    time: 'Tuesday, 18:28',
    read: true,
  },
  {
    id: 'sh-hj-ch14-29b',
    sender: 'me',
    text: "Im happy you're well.",
    time: 'Tuesday, 18:28',
    read: true,
  },
  {
    id: 'sh-hj-ch14-30',
    sender: 'me',
    text: 'Good luck on your next journey Hyunjoon 🙂',
    time: 'Tuesday, 18:28',
    read: true,
  },
  {
    id: 'hj-sh-ch14-31',
    sender: 'them',
    text: 'Thanks, you too hyung.',
    time: 'Tuesday, 18:28',
    delayMs: 1500,
  },
];

export const CH14_KANG_THANKING_MAIL: MailItem =
  loadEmailById('ch14-kang-thanking-mail', resolveEmailRecording) ?? {
    id: 'ch14-kang-thanking-mail',
    from: 'Inspector Kang Minhyeok · GGPD',
    email: 'kang.minhyeok@ggpd.gov.kr',
    subject: 'Thank You, Officer Lee Sanghyeok — Case Closure & Final Handover',
    preview:
      'Before you leave Gyeong-gwan tonight, I wanted to thank you properly on behalf of our entire unit for everything you did to bring this case to an end.',
    body: `Officer Lee Sanghyeok,\n\nBefore you board the train back to Seoul tonight, I wanted to send a proper thank-you on behalf of the Special Investigation Unit and everyone here at Central Precinct.\n\nLooking back over every report from the past week, none of this would have ended the way it did without you. From the moment you first reached out after losing the Chief Lieutenant, you noticed connections the rest of the precinct missed—including the missing Dorm 304 keys on Minhyung's case file, the hidden link to Cold Case #GG-0814, and the quiet pattern tying Park Jaehyuk and his grandmother back to 2008.\n\nMost officers sent undercover stop the moment command orders them to stand down. You stayed inside Dorm 304, looked after those students when they had nobody else left to trust, and walked into the northern woods before dawn knowing how thin the margin was. Because of you, Kim Hyukkyu made it home alive, Park Suhwan was finally returned to his family after eighteen years, and Park Jaehyuk will stand trial for every life he stole.\n\nThe Chief Lieutenant—and the three officers we lost on that transport—would be deeply proud to have served alongside you. Your final field report and Seoul transfer clearance have both been signed off cleanly on my desk; there is nothing left keeping you tied down here.\n\nThank you again, Sanghyeok. Take a long rest when you get back to the capital, and don't carry the weight of the people we couldn't reach in time. If Gyeong-gwan ever owes an officer a debt it can't repay, it's you.\n\nWith deepest respect and gratitude,\n\nInspector Kang Minhyeok\nSpecial Investigation Unit · Gyeong-gwan`,
    time: '18:45',
    unread: true,
  };

export const CH14_WANGHO_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-wh-ch14-1',
    sender: 'me',
    text: 'Hey Wangho. How are you? Do you want to talk?',
    time: 'Tuesday, 19:30',
    read: true,
  },
  {
    id: 'wh-sh-ch14-2',
    sender: 'them',
    text: "I'm... just deep in thought right now.",
    time: 'Tuesday, 19:30',
    delayMs: 1650,
  },
  {
    id: 'sh-wh-ch14-3',
    sender: 'me',
    text: 'Have you talked to Geumjae yet?',
    time: 'Tuesday, 19:31',
    read: true,
  },
  {
    id: 'wh-sh-ch14-4',
    sender: 'them',
    text: 'Yeah, that was the first thing I did.',
    time: 'Tuesday, 19:31',
    delayMs: 1500,
  },
  {
    id: 'wh-sh-ch14-5',
    sender: 'them',
    text: 'He said he was really sad about everything, but he thanked me... He said I helped him face his mother and be more independent.',
    time: 'Tuesday, 19:31',
    delayMs: 2450,
  },
  {
    id: 'wh-sh-ch14-6',
    sender: 'them',
    text: "And honestly, I don’t blame her. She lost a son, it's natural she is very protective of him..",
    time: 'Tuesday, 19:32',
    delayMs: 2200,
  },
  {
    id: 'wh-sh-ch14-7',
    sender: 'them',
    text: "He's even thinking about going to study in China now or something like that.",
    time: 'Tuesday, 19:32',
    delayMs: 1950,
  },
  {
    id: 'sh-wh-ch14-8',
    sender: 'me',
    text: "That's good to hear. And how about Suhwan?",
    time: 'Tuesday, 19:33',
    read: true,
  },
  {
    id: 'wh-sh-ch14-9',
    sender: 'them',
    text: "We haven't talked much yet. Everything still feels so incredibly strange.",
    time: 'Tuesday, 19:33',
    delayMs: 1950,
  },
  {
    id: 'wh-sh-ch14-10',
    sender: 'them',
    text: "He's really sensitive right now, and honestly, so am I. But I told him he can sleep over here at my place, of course.",
    time: 'Tuesday, 19:34',
    delayMs: 2400,
  },
  {
    id: 'sh-wh-ch14-11',
    sender: 'me',
    text: 'His house was completely sealed off by the police anyway.',
    time: 'Tuesday, 19:34',
    read: true,
  },
  {
    id: 'wh-sh-ch14-12',
    sender: 'them',
    text: "Yeah, I know... He stayed over at Wooje's place last night.",
    time: 'Tuesday, 19:35',
    delayMs: 1800,
  },
  {
    id: 'wh-sh-ch14-13',
    sender: 'them',
    text: 'I really want him to come here, but at the same time I keep wondering if I should just move out too. This place carries such a heavy energy...',
    time: 'Tuesday, 19:35',
    delayMs: 2550,
  },
  {
    id: 'sh-wh-ch14-14',
    sender: 'me',
    text: 'I think Suhwan is going to want to stay close to his brother.',
    time: 'Tuesday, 19:36',
    read: true,
  },
  {
    id: 'wh-sh-ch14-15',
    sender: 'them',
    text: '...',
    time: 'Tuesday, 19:36',
    delayMs: 1150,
  },
  {
    id: 'wh-sh-ch14-16',
    sender: 'them',
    text: 'His brother...',
    time: 'Tuesday, 19:36',
    delayMs: 1450,
  },
  {
    id: 'sh-wh-ch14-17',
    sender: 'me',
    text: 'Give it some time. Things are still too fresh for both of you.',
    time: 'Tuesday, 19:37',
    read: true,
  },
  {
    id: 'sh-wh-ch14-18',
    sender: 'me',
    text: 'But if you do decide to move, I completely support you. This city really is strange, and I just want you to be okay.',
    time: 'Tuesday, 19:37',
    read: true,
  },
  {
    id: 'wh-sh-ch14-18a',
    sender: 'them',
    text: 'You know what gets me...',
    time: 'Tuesday, 19:37',
    delayMs: 1650,
  },
  {
    id: 'wh-sh-ch14-18b',
    sender: 'them',
    text: "I've known Suhwan for a while now. Like, we were never close or anything, I'd never even spoken to him, but he was close to almost all my friends...",
    time: 'Tuesday, 19:37',
    delayMs: 2450,
  },
  {
    id: 'wh-sh-ch14-18c',
    sender: 'them',
    text: "And I was friends with Jaehyuk... and I never, ever suspected a thing.",
    time: 'Tuesday, 19:37',
    delayMs: 2050,
  },
  {
    id: 'wh-sh-ch14-18d',
    sender: 'them',
    text: "I thought that because he had a grandmother, a brother, it couldn't possibly be him. But my God... he was right in front of me the whole time.",
    time: 'Tuesday, 19:38',
    delayMs: 2550,
  },
  {
    id: 'wh-sh-ch14-18e',
    sender: 'them',
    text: "He was right in front of my face for nine months, hyung, and I never noticed... I never felt anything.",
    time: 'Tuesday, 19:38',
    delayMs: 2250,
  },
  {
    id: 'wh-sh-ch14-18f',
    sender: 'them',
    text: 'Jaehyuk lied to me, he deceived me... the entire time, he talked to me knowing my baby was with him.',
    time: 'Tuesday, 19:38',
    delayMs: 2350,
  },
  {
    id: 'wh-sh-ch14-18g',
    sender: 'them',
    text: 'That is so bizarre, so... it hurts so much.',
    time: 'Tuesday, 19:38',
    delayMs: 1850,
  },
  {
    id: 'sh-wh-ch14-18h',
    sender: 'me',
    text: "There was no way you could have known. Now he's back home. ",
    time: 'Tuesday, 19:38',
    read: true,
  },
  {
    id: 'wh-sh-ch14-19',
    sender: 'them',
    text: 'Are you leaving now, Sanghyeok?',
    time: 'Tuesday, 19:38',
    delayMs: 1650,
  },
  {
    id: 'sh-wh-ch14-20',
    sender: 'me',
    text: "Yeah, I'm heading back to the capital.",
    time: 'Tuesday, 19:38',
    read: true,
  },
  {
    id: 'sh-wh-ch14-21',
    sender: 'me',
    text: 'But wherever you end up choosing to move, I can always come visit you.',
    time: 'Tuesday, 19:39',
    read: true,
  },
  {
    id: 'wh-sh-ch14-22',
    sender: 'them',
    text: "Wow... I didn't imagine we'd have so little time together.",
    time: 'Tuesday, 19:39',
    delayMs: 1850,
  },
  {
    id: 'sh-wh-ch14-23',
    sender: 'me',
    text: "Don't worry about that. I don't intend to disappear or stop contacting you.",
    time: 'Tuesday, 19:40',
    read: true,
  },
  {
    id: 'wh-sh-ch14-24',
    sender: 'them',
    text: 'Does the police plan on telling Eunhee that Jaehyuk is her son?',
    time: 'Tuesday, 19:40',
    delayMs: 1950,
  },
  {
    id: 'sh-wh-ch14-25',
    sender: 'me',
    text: "I don't think so. Jaehyuk specifically asked us not to say anything to her.",
    time: 'Tuesday, 19:41',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26',
    sender: 'me',
    text: "He said it would just ruin another person's life... He just wants everyone to forget he ever existed.",
    time: 'Tuesday, 19:41',
    read: true,
  },
  {
    id: 'wh-sh-ch14-26a',
    sender: 'them',
    text: "Wait... are you guys really sure he's Eunhee's son?",
    time: 'Tuesday, 19:41',
    delayMs: 1850,
  },
  {
    id: 'wh-sh-ch14-26b',
    sender: 'them',
    text: "I mean, he confessed that Suhwan is my brother, but how are you certain he's her son?",
    time: 'Tuesday, 19:42',
    delayMs: 2250,
  },
  {
    id: 'sh-wh-ch14-26c',
    sender: 'me',
    text: "The inspector contacted Eunhee's husband, and he sent over some documents and old photos of the boy. It's unmistakably Jaehyuk.",
    time: 'Tuesday, 19:42',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26d',
    sender: 'me',
    text: "He also said he never believed the boy was dead and never gave up looking for him, but since Eunhee was in such a bad state back then, he decided to go along with her version of things.",
    time: 'Tuesday, 19:42',
    read: true,
  },
  {
    id: 'wh-sh-ch14-26e',
    sender: 'them',
    text: 'When you went into the woods, did you already know it was him?',
    time: 'Tuesday, 19:43',
    delayMs: 1950,
  },
  {
    id: 'sh-wh-ch14-26f',
    sender: 'me',
    text: "I wasn't 100% certain, but he was my prime suspect.",
    time: 'Tuesday, 19:43',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26g',
    sender: 'me',
    text: 'Ever since you mentioned that Eunhee had a son your age and that the maid used to work at her house, an alarm went off in my head.',
    time: 'Tuesday, 19:43',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26h',
    sender: 'me',
    text: 'Sure, it could have been anything or just a coincidence, but something inside me kept telling me that was it.',
    time: 'Tuesday, 19:43',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26i',
    sender: 'me',
    text: 'Up until then, I was torn between Siwoo and Jaehyuk. When you called me, my suspicions grew even stronger, so I followed you. I was almost sure Siwoo was involved too or that the two of them were acting together somehow.',
    time: 'Tuesday, 19:44',
    read: true,
  },
  {
    id: 'wh-sh-ch14-26j',
    sender: 'them',
    text: "Why didn't you ever suspect other people in town?",
    time: 'Tuesday, 19:44',
    delayMs: 1850,
  },
  {
    id: 'sh-wh-ch14-26k',
    sender: 'me',
    text: 'I did suspect others, especially Hyunjoon. He was always super nervous and kept disappearing.',
    time: 'Tuesday, 19:44',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26l',
    sender: 'me',
    text: 'But then I started looking for reasons behind the killings, and everything began to connect.',
    time: 'Tuesday, 19:44',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26m',
    sender: 'me',
    text: "In Minseok's statement, he said the killer put on a whole act pretending to be the original killer. And then there was Eunhee's case.",
    time: 'Tuesday, 19:44',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26n',
    sender: 'me',
    text: "The killer was picking some random victims to create panic, sure, but Kwanghee was definitely targeted out of revenge. Trying to break into Kyu's house again only reinforced that, it was personal, tied to revenge.",
    time: 'Tuesday, 19:45',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26o',
    sender: 'me',
    text: 'That meant it had to be linked to the past. That very same night, Minseok told me everything that happened to Suhwan in the night he was arrested.',
    time: 'Tuesday, 19:45',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26p',
    sender: 'me',
    text: "Then, that day at Wooje's house, I realized the only reason the Bunny would kill police officers right in the middle of the road yet let Suhwan escape alive was because he was trying to protect him.",
    time: 'Tuesday, 19:45',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26q',
    sender: 'me',
    text: "I'd already seen some weird posts from Suhwan about his birth certificate, so I started piecing together that he might be your brother.",
    time: 'Tuesday, 19:45',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26r',
    sender: 'me',
    text: "I couldn't accuse anyone outright yet, but if the Bunny was trying to protect Suhwan, and the Bunny was someone linked to the original killer's past and around your age, it could only be one of the two—most likely Jaehyuk.",
    time: 'Tuesday, 19:45',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26s',
    sender: 'me',
    text: "After that, Eunhee's husband confirmed everything, so I had my certainty. Jaehyuk worked at the hospital, so he could easily change the tests.",
    time: 'Tuesday, 19:45',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26t',
    sender: 'me',
    text: "I didn't want to just call the police right away because we didn't know where he was and Kyu was already missing. I needed to catch him in a way that kept people safe, and I knew the police wouldn't handle it that way.",
    time: 'Tuesday, 19:46',
    read: true,
  },
  {
    id: 'wh-sh-ch14-26u',
    sender: 'them',
    text: 'Whoa... hearing it all laid out like that gives me chills.',
    time: 'Tuesday, 19:46',
    delayMs: 1950,
  },
  {
    id: 'wh-sh-ch14-26v',
    sender: 'them',
    text: 'You really pieced the whole thing together quietly while the rest of us were completely in the dark.',
    time: 'Tuesday, 19:46',
    delayMs: 2150,
  },
  {
    id: 'wh-sh-ch14-26w',
    sender: 'them',
    text: 'And honestly, thank you for handling it the way you did. If the police had rushed in, me and Hyukkyu might not have made it out.',
    time: 'Tuesday, 19:46',
    delayMs: 2450,
  },
  {
    id: 'sh-wh-ch14-26x',
    sender: 'me',
    text: 'I just did what needed to be done.',
    time: 'Tuesday, 19:46',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26y',
    sender: 'me',
    text: 'Honestly, the local police were heavily suspicious of Jinseong and Dohyeon the entire time. They kept trying to pin the whole thing on them from the start.',
    time: 'Tuesday, 19:46',
    read: true,
  },
  {
    id: 'sh-wh-ch14-26z',
    sender: 'me',
    text: "I never bought it, though. They had zero motive to do any of this.",
    time: 'Tuesday, 19:46',
    read: true,
  },
  {
    id: 'wh-sh-ch14-26za',
    sender: 'them',
    text: 'Yeah, it never made sense when people started pointing fingers at them.',
    time: 'Tuesday, 19:46',
    delayMs: 1850,
  },
  {
    id: 'wh-sh-ch14-26zb',
    sender: 'them',
    text: "I'm just glad you were the one investigating this, Sanghyeok. Nobody else would've looked past the surface like that.",
    time: 'Tuesday, 19:46',
    delayMs: 2250,
  },
  {
    id: 'wh-sh-ch14-27',
    sender: 'them',
    text: "I never would've imagined... He was always such a quiet, calm person.",
    time: 'Tuesday, 19:47',
    delayMs: 2000,
  },
  {
    id: 'sh-wh-ch14-28',
    sender: 'me',
    text: "Yeah... He went through a lot. But he's cooperating now, and he's going to pay for everything he did.",
    time: 'Tuesday, 19:47',
    read: true,
  },
  {
    id: 'wh-sh-ch14-29',
    sender: 'them',
    text: 'Siwoo told me the truth about what happened back then...',
    time: 'Tuesday, 19:47',
    delayMs: 1850,
  },
  {
    id: 'wh-sh-ch14-30',
    sender: 'them',
    text: 'And it was exactly what you thought, Sanghyeok.',
    time: 'Tuesday, 19:47',
    delayMs: 1650,
  },
  {
    id: 'wh-sh-ch14-31',
    sender: 'them',
    text: 'Dohyeon was just trying to help him get some money... Kwanghee disappeared before paying Siwoo, so Dohyeon went after him to demand what was owed, but he never came back.',
    time: 'Tuesday, 19:47',
    delayMs: 2700,
  },
  {
    id: 'wh-sh-ch14-32',
    sender: 'them',
    text: 'Siwoo said he feels so guilty about everything...',
    time: 'Tuesday, 19:47',
    delayMs: 1650,
  },
  {
    id: 'wh-sh-ch14-33',
    sender: 'them',
    text: "And he's furious at Jaehyuk. He used to help Jaehyuk out whenever he needed it... he can't process how Jaehyuk could do all of this to everyone.",
    time: 'Tuesday, 19:47',
    delayMs: 2550,
  },
  {
    id: 'sh-wh-ch14-34',
    sender: 'me',
    text: "Tell Siwoo not to carry that guilt. Nobody could have predicted the depth of Jaehyuk's dark side, least of all the people who were kindest to him.",
    time: 'Tuesday, 19:47',
    read: true,
  },
  {
    id: 'sh-wh-ch14-35',
    sender: 'me',
    text: "It wasn't Siwoo's fault, and it wasn't Dohyeon's either. They were just looking out for each other.",
    time: 'Tuesday, 19:47',
    read: true,
  },
  {
    id: 'wh-sh-ch14-36',
    sender: 'them',
    text: "I'll tell him... thank you, Sanghyeok.",
    time: 'Tuesday, 19:48',
    delayMs: 1600,
  },
  {
    id: 'wh-sh-ch14-37',
    sender: 'them',
    text: 'Hey, can I come over and help you pack your things?',
    time: 'Tuesday, 19:48',
    delayMs: 1750,
  },
  {
    id: 'wh-sh-ch14-38',
    sender: 'them',
    text: "I really need to distract myself for a few hours... if I sit here doing nothing, I know I'm just going to start crying again.",
    time: 'Tuesday, 19:48',
    delayMs: 2450,
  },
  {
    id: 'sh-wh-ch14-39',
    sender: 'me',
    text: 'Of course. Come over whenever you\'re ready. I really appreciate your company…',
    time: 'Tuesday, 19:48',
    read: true,
  },
];


export const CH15_WANGHO_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-wh-ch15-1',
    sender: 'me',
    text: 'Hellooooo',
    time: 'Saturday, 10:15',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-wh-ch15-2',
    sender: 'me',
    text: "How's the move going? And how are things with Suhwan and the rest of the guys?",
    time: 'Saturday, 10:15',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'wh-sh-ch15-3',
    sender: 'them',
    text: 'I was actually just thinking about you.',
    time: 'Saturday, 10:16',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1700,
  },
  {
    id: 'wh-sh-ch15-4',
    sender: 'them',
    text: 'It was good! Getting out of Gyeong-gwan really was the right decision... the air feels a lot lighter here.',
    time: 'Saturday, 10:16',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2250,
  },
  {
    id: 'wh-sh-ch15-5',
    sender: 'them',
    text: "Suhwan actually found a job in this new town. It's something he really enjoys doing, though I'm still trying to nudge him to go back to university eventually.",
    time: 'Saturday, 10:17',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2600,
  },
  {
    id: 'wh-sh-ch15-6',
    sender: 'them',
    text: "He told me he just wants to take some time off for now, which I completely understand after everything. I still catch him crying at night sometimes and it breaks my heart. At first he didnt allow me in, but he's slowly trusting me more...",
    time: 'Saturday, 10:17',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2200,
  },
  {
    id: 'wh-sh-ch15-7',
    sender: 'them',
    text: 'Actually, Suhwan even mentioned wanting to talk to you again soon.',
    time: 'Saturday, 10:18',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1900,
  },
  {
    id: 'sh-wh-ch15-8',
    sender: 'me',
    text: 'You can tell him he can text or call me whenever he wants, Wangho. My door is always open for him.',
    time: 'Saturday, 10:18',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'wh-sh-ch15-9',
    sender: 'them',
    text: 'I think he wants to ask about Jaehyuk...',
    time: 'Saturday, 10:19',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1750,
  },
  {
    id: 'sh-wh-ch15-10',
    sender: 'me',
    text: "That's completely fine. If he needs answers or just needs to talk through it, I'll be here.",
    time: 'Saturday, 10:19',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'wh-sh-ch15-11',
    sender: 'them',
    text: 'I get worried about him, you know?',
    time: 'Saturday, 10:20',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1650,
  },
  {
    id: 'wh-sh-ch15-12',
    sender: 'them',
    text: 'I know Jaehyuk raised him all those years... I know I can never replace Jaehyuk or make up for the time we lost.',
    time: 'Saturday, 10:20',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2450,
  },
  {
    id: 'wh-sh-ch15-13',
    sender: 'them',
    text: 'I just want to protect him now.',
    time: 'Saturday, 10:20',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1550,
  },
  {
    id: 'sh-wh-ch15-14',
    sender: 'me',
    text: "You're already doing an amazing job protecting him, Wangho.",
    time: 'Saturday, 10:21',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-wh-ch15-15',
    sender: 'me',
    text: "You don't need to erase the past to be a good brother today.",
    time: 'Saturday, 10:21',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'wh-sh-ch15-16',
    sender: 'them',
    text: 'And Siwoo is doing okay now too. He\'s balancing work and studying again.',
    time: 'Saturday, 10:22',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2050,
  },
  {
    id: 'wh-sh-ch15-17',
    sender: 'them',
    text: "Even if it doesn't always look like it, he's really hard-working. He originally started university at the same time I did, but had to pause because of money issues that forced him into full-time work. I'm just glad he's finally able to rebuild his balance.",
    time: 'Saturday, 10:22',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 3000,
  },
  {
    id: 'wh-sh-ch15-18',
    sender: 'them',
    text: 'As for the others... Wooje is still in university and will graduate next year. But Jihoon and Mingyu are probably going to stay in town since they found jobs nearby.',
    time: 'Saturday, 10:23',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2650,
  },
  {
    id: 'wh-sh-ch15-19',
    sender: 'them',
    text: "I'm honestly a bit worried about Wooje being left all alone for his final year...",
    time: 'Saturday, 10:23',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2000,
  },
  {
    id: 'sh-wh-ch15-20',
    sender: 'me',
    text: "I'm really glad to hear everyone is finding their footing, even Wooje, he's strong, but I know why you worry.",
    time: 'Saturday, 10:24',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'wh-sh-ch15-21',
    sender: 'them',
    text: 'Yeah... I guess.',
    time: 'Saturday, 10:24',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1450,
  },
  {
    id: 'wh-sh-ch15-22',
    sender: 'them',
    text: 'Honestly, hyung... I really miss you.',
    time: 'Saturday, 10:25',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1850,
  },
  {
    id: 'wh-sh-ch15-23',
    sender: 'them',
    text: 'Do you think you could come stay over for a few days?',
    time: 'Saturday, 10:25',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1850,
  },
  {
    id: 'sh-wh-ch15-24',
    sender: 'me',
    text: "I'd love that, I've missed you too.",
    time: 'Saturday, 10:26',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-wh-ch15-25',
    sender: 'me',
    text: "I just need to make sure I'm back in town later for Minseok's graduation.",
    time: 'Saturday, 10:26',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'wh-sh-ch15-26',
    sender: 'them',
    text: "Oh, I'm definitely planning on going to their graduation too! We can go together.",
    time: 'Saturday, 10:26',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2100,
  },
  {
    id: 'sh-wh-ch15-27',
    sender: 'me',
    text: "I can't think of anyone I'd rather have by my side.",
    time: 'Saturday, 10:27',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-wh-ch15-28',
    sender: 'me',
    text: "In fact, I've been counting down the days just to see you again.",
    time: 'Saturday, 10:27',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'wh-sh-ch15-29',
    sender: 'them',
    text: 'You really know how to make my heart race, you know that?',
    time: 'Saturday, 10:27',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1950,
  },
  {
    id: 'wh-sh-ch15-30',
    sender: 'them',
    text: "Every time my phone buzzes, I secretly hope it's you.",
    time: 'Saturday, 10:28',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1850,
  },
  {
    id: 'sh-wh-ch15-31',
    sender: 'me',
    text: 'I feel that too, all the time. I will pack my bags.',
    time: 'Saturday, 10:28',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'wh-sh-ch15-32',
    sender: 'them',
    text: "You can't come fast enough...",
    time: 'Saturday, 10:28',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1650,
  },
  {
    id: 'wh-sh-ch15-33',
    sender: 'them',
    text: "I'll make sure the guest room is ready... though, to be honest, you don't really have to sleep in the guest room if you don't want to.",
    time: 'Saturday, 10:29',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2450,
  },
  {
    id: 'sh-wh-ch15-34',
    sender: 'me',
    text: "I was hoping you'd say that.",
    time: 'Saturday, 10:29',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'wh-sh-ch15-35',
    sender: 'them',
    text: "I'll be waiting for you.",
    time: 'Saturday, 10:29',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1650,
  },
  {
    id: 'wh-sh-ch15-36',
    sender: 'them',
    text: 'You still owe me a date tho… ',
    time: 'Saturday, 10:30',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1750,
  },
  {
    id: 'sh-wh-ch15-37',
    sender: 'me',
    text: "I haven't forgotten.",
    time: 'Saturday, 10:30',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-wh-ch15-38',
    sender: 'me',
    text: 'Wherever you are is where I want to keep coming back to.',
    time: 'Saturday, 10:30',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-wh-ch15-39',
    sender: 'me',
    text: "So take your time picking out that date. I'm all yours.",
    time: 'Saturday, 10:31',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
];

export const CH15_JAEHYUK_TRIAL_PDF_PAGES = [
  {
    id: 'ch15-jaehyuk-trial-pdf',
    label: 'Page 1',
    fileName: 'Preliminary_Judicial_Summary_Park_Jaehyuk.pdf',
    imageUrl:
      resolveAssetUrl('/assets/media/image_dd297548.png') ??
      '/assets/media/image_dd297548.png',
  },
];

export const CH15_SUHWAN_OPENING: WhatsAppMessage[] = [
  {
    id: 'suh-sh-ch15-open-1',
    sender: 'them',
    text: "Hello, Detective Lee. I hope I'm not bothering you at a bad time.",
    time: 'Saturday, 19:15',
    dateLabel: 'Saturday, Nov 28',
  },
  {
    id: 'suh-sh-ch15-open-2',
    sender: 'them',
    text: "Wangho told me I could text you whenever I needed to... I hope it's okay that I'm reaching out.",
    time: 'Saturday, 19:15',
    dateLabel: 'Saturday, Nov 28',
  },
];

export const CH15_SUHWAN_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-suh-ch15-3',
    sender: 'me',
    text: 'Hi Suhwan. How are you doing today?',
    time: 'Saturday, 19:16',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'suh-sh-ch15-4',
    sender: 'them',
    text: "I'm... holding up, thank you. I just wanted to ask if you have any news about Jaehyuk.",
    time: 'Saturday, 19:16',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2100,
  },
  {
    id: 'suh-sh-ch15-5',
    sender: 'them',
    text: "Do you know when I'll be able to see him?",
    time: 'Saturday, 19:17',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1700,
  },
  {
    id: 'suh-sh-ch15-6',
    sender: 'them',
    text: "It's not that I've forgiven him for what he did... I haven't. But I can't just pretend he never existed and forget about him either.",
    time: 'Saturday, 19:17',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2550,
  },
  {
    id: 'suh-sh-ch15-7',
    sender: 'them',
    text: "I just want to sit down and talk to him calmly. Even if it's for the last time.",
    time: 'Saturday, 19:18',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2050,
  },
  {
    id: 'suh-sh-ch15-8',
    sender: 'them',
    text: "When he was at the hospital in Gyeong-gwan, the guards wouldn't let me anywhere near his room. And then they transferred him to the capital, and since then I haven't heard a single word.",
    time: 'Saturday, 19:18',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2850,
  },
  {
    id: 'suh-sh-ch15-9',
    sender: 'them',
    text: "You're really my only hope.",
    time: 'Saturday, 19:19',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1550,
  },
  {
    id: 'suh-sh-ch15-10',
    sender: 'them',
    text: "The authorities won't tell me anything... they act like I'm not 'real family' just because of what came out, as if I didn't spend my entire life growing up with him.",
    time: 'Saturday, 19:19',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2700,
  },
  {
    id: 'sh-suh-ch15-11',
    sender: 'me',
    text: "Right now he's under formal investigation and strict visitation restrictions while the prosecutor's office prepares the trial filings.",
    time: 'Saturday, 19:20',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-12',
    sender: 'me',
    text: "Because of the open case status, standard visitations aren't open to the public yet, but I can speak with the magistrate handling his custody file.",
    time: 'Saturday, 19:20',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-13',
    sender: 'me',
    text: "I'll submit an official request for a supervised visitation for you. Give me a couple of days to pull the strings, and I'll make sure you get your chance to speak with him.",
    time: 'Saturday, 19:21',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'suh-sh-ch15-14',
    sender: 'them',
    text: 'Thank you so much... Really. That means the world to me.',
    time: 'Saturday, 19:21',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1950,
  },
  {
    id: 'suh-sh-ch15-15',
    sender: 'them',
    text: "Do you know anything about what his sentence might be, or where he's going to be kept?",
    time: 'Saturday, 19:22',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2150,
  },
  {
    id: 'sh-suh-ch15-16',
    sender: 'me',
    text: 'Nothing is 100% final yet, legal proceedings like this take a lot of time.',
    time: 'Saturday, 19:22',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-17',
    sender: 'me',
    text: "However, I can send you a copy of the preliminary trial and evaluation document that was just filed. It summarizes the charges, his mental evaluation, and the court's direction.",
    time: 'Saturday, 19:23',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-18',
    sender: 'me',
    text: '',
    time: 'Saturday, 19:23',
    dateLabel: 'Saturday, Nov 28',
    read: true,
    pdfAttachment: {
      id: 'ch15-jaehyuk-trial-pdf',
      title: 'Preliminary Judicial Summary - State v. Park Jaehyuk',
      subtitle: 'Seoul Central District Court · Tap to view & zoom',
    },
  },
  {
    id: 'suh-sh-ch15-19',
    sender: 'them',
    text: "I don't really understand what most of it means.",
    time: 'Saturday, 19:24',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2250,
  },
  {
    id: 'sh-suh-ch15-20',
    sender: 'me',
    text: 'First, the court formally found him guilty of the crimes, including the 19 murders, the arson, the kidnappings, and altering police evidence.',
    time: 'Saturday, 19:24',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-21',
    sender: 'me',
    text: 'Second, regarding his state of mind: the psychological evaluations at the National Forensic Hospital proved that your grandmother systematically drugged, manipulated, and conditioned him his entire life.',
    time: 'Saturday, 19:25',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-22',
    sender: 'me',
    text: "Because of that extreme mental abuse, the court recognized 'diminished capacity.' That means they acknowledge his ability to make his own free choices was heavily impaired.",
    time: 'Saturday, 19:25',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-23',
    sender: 'me',
    text: 'Because of this, instead of a standard prison, he will be placed in a specialized medical correctional facility where he will receive mandatory, high-security psychiatric treatment alongside his sentence.',
    time: 'Saturday, 19:26',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-24',
    sender: 'me',
    text: "Lastly, regarding the sentence length: the court noted that he confessed fully and helped us solve everything, showing real remorse. But because 19 people lost their lives, the law doesn't allow for a short or reduced fixed sentence.",
    time: 'Saturday, 19:26',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-25',
    sender: 'me',
    text: 'In short... he will be spending the rest of his life there but will pass thr extense psychological treatments.',
    time: 'Saturday, 19:27',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'suh-sh-ch15-26',
    sender: 'them',
    text: 'I see...',
    time: 'Saturday, 19:27',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1650,
  },
  {
    id: 'suh-sh-ch15-27',
    sender: 'them',
    text: "Knowing  that they acknowledged what she did to him... it brings a strange kind of relief, even if it's still heavy.",
    time: 'Saturday, 19:28',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2550,
  },
  {
    id: 'suh-sh-ch15-28',
    sender: 'them',
    text: 'Thank you for explaining it to me, Sanghyeok.',
    time: 'Saturday, 19:28',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1850,
  },
  {
    id: 'sh-suh-ch15-29',
    sender: 'me',
    text: "I'm really sorry for everything you had to go through, Suhwan. None of this was fair to you.",
    time: 'Saturday, 19:29',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'suh-sh-ch15-30',
    sender: 'them',
    text: 'I just... I keep feeling so sorry, too.',
    time: 'Saturday, 19:29',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1850,
  },
  {
    id: 'suh-sh-ch15-31',
    sender: 'them',
    text: "I'm sorry for not noticing anything back then, for not stopping all of this before it even started... I lived in the same house and I didn't see a single sign.",
    time: 'Saturday, 19:30',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 2650,
  },
  {
    id: 'sh-suh-ch15-32',
    sender: 'me',
    text: "Don't blame yourself for that.",
    time: 'Saturday, 19:30',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-33',
    sender: 'me',
    text: 'You were just a child back then, Suhwan. You were a victim of them just as much as anyone else.',
    time: 'Saturday, 19:31',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-34',
    sender: 'me',
    text: "And you're still so young. It was never your job or your responsibility to protect adults from their own monsters.",
    time: 'Saturday, 19:31',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-35',
    sender: 'me',
    text: "You've been given a fresh start now in a new town. Focus on taking care of yourself, lean on Wangho, and try your absolute best to leave this nightmare in the past.",
    time: 'Saturday, 19:32',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'sh-suh-ch15-36',
    sender: 'me',
    text: 'You deserve to actually live your life now.',
    time: 'Saturday, 19:32',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
  {
    id: 'suh-sh-ch15-37',
    sender: 'them',
    text: "Thank you, Sanghyeok... I'll try. I really will.",
    time: 'Saturday, 19:33',
    dateLabel: 'Saturday, Nov 28',
    delayMs: 1950,
  },
  {
    id: 'sh-suh-ch15-38',
    sender: 'me',
    text: 'For whatever you need, me, Wangho and your friends are here...',
    time: 'Saturday, 19:33',
    dateLabel: 'Saturday, Nov 28',
    read: true,
  },
];

export const CH15_MINSEOK_OPENING: WhatsAppMessage[] = [
  {
    id: 'ms-sh-ch15-open-1',
    sender: 'them',
    text: 'Hyung!! Guess what day it is today 🎓✨',
    time: 'Saturday, 08:30',
    dateLabel: 'Saturday, Dec 12',
  },
];

export const CH15_MINSEOK_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch15-2',
    sender: 'me',
    text: 'Congratulations, Minseok. I already have my suit ready.',
    time: 'Saturday, 08:31',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-3',
    sender: 'them',
    text: 'You really are coming, right? Wangho hyung told me yesterday that you two were heading over together!',
    time: 'Saturday, 08:31',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1850,
  },
  {
    id: 'sh-ms-ch15-4',
    sender: 'me',
    text: "Wouldn't miss it for the world. We're actually already on the city, Wangho wanted to visit someone first.",
    time: 'Saturday, 08:32',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-5',
    sender: 'them',
    text: "I'm so glad... honestly, a few months ago I didn't even know if I'd make it to graduation.",
    time: 'Saturday, 08:32',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1950,
  },
  {
    id: 'ms-sh-ch15-6',
    sender: 'them',
    text: 'Hyunjoon is right next to me panicking because his tie is crooked lol. Tell Wangho hyung that Wooje already saved seats in the front row!',
    time: 'Saturday, 08:33',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 2250,
  },
  {
    id: 'sh-ms-ch15-7',
    sender: 'me',
    text: 'Will do. Enjoy your morning, Minseok 😄😄😄😄',
    time: 'Saturday, 08:34',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-8',
    sender: 'them',
    text: 'See you soon, hyung! I want actual nice pictures today.',
    time: 'Saturday, 08:35',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1800,
  },
];

export const CH15_GRAD_BACKGROUND_IMAGE =
  resolveAssetUrl('/assets/media/image_c4aa35ad.png') ??
  '/assets/media/image_c4aa35ad.png';

export const CH15_GRAD_SUBTITLES: BlackScreenSubtitleBeat[] = [
  {
    id: 'ch15-grad-1',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'The auditorium was loud, bright, and packed with proud families.',
  },
  {
    id: 'ch15-grad-2',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'When the ceremony finally let out into the sunlit courtyard, the group immediately scattered into clusters of hugs, flower bouquets, and endless photos.',
  },
  {
    id: 'ch15-grad-3',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'Taking advantage of a moment when Wangho was pulled aside by Jihoon and Siwoo to take a group picture, Suhwan stepped up beside Sanghyeok. He looked cleaner, healthier, though his hands were tucked tightly into his jacket pockets.',
  },
  {
    id: 'ch15-grad-4',
    kind: 'dialogue',
    speaker: 'Suhwan',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"Hyung,"',
  },
  {
    id: 'ch15-grad-4b',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: "Suhwan said quietly, keeping his voice low so it wouldn't carry over the chatter.",
  },
  {
    id: 'ch15-grad-4c',
    kind: 'dialogue',
    speaker: 'Suhwan',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"Thanks for coming today."',
  },
  {
    id: 'ch15-grad-5',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"Of course,"',
  },
  {
    id: 'ch15-grad-5b',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'Sanghyeok replied, turning his attention fully to him.',
  },
  {
    id: 'ch15-grad-5c',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"How are you holding up, Suhwan?"',
  },
  {
    id: 'ch15-grad-6',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'Suhwan glanced over his shoulder toward Wangho, making sure his brother was still distracted by the camera flashes, before looking back at Sanghyeok.',
  },
  {
    id: 'ch15-grad-7',
    kind: 'dialogue',
    speaker: 'Suhwan',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"Did... did the magistrate get back to you yet? About the visitation?"',
  },
  {
    id: 'ch15-grad-8',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'Sanghyeok nodded subtly.',
  },
  {
    id: 'ch15-grad-9',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"They approved it for day 23."',
  },
  {
    id: 'ch15-grad-10',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'Suhwan let out a slow, shaky breath, his shoulders dropping as relief and dread seemed to hit him at the exact same time. He stared down at his shoes for a beat before looking back up.',
  },
  {
    id: 'ch15-grad-11',
    kind: 'dialogue',
    speaker: 'Suhwan',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"I know this is a huge favor to ask, hyung, especially after everything you\'ve already done,"',
  },
  {
    id: 'ch15-grad-11b',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'Suhwan began, rushing his words slightly.',
  },
  {
    id: 'ch15-grad-11c',
    kind: 'dialogue',
    speaker: 'Suhwan',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"Buses to the capital take forever, and if I disappear for a whole day, Wangho is going to ask where I\'m going. Could you... maybe give me a ride there and back? Just for the visit?"',
  },
  {
    id: 'ch15-grad-12',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: "Sanghyeok studied the younger boy's face.",
  },
  {
    id: 'ch15-grad-13',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"You haven\'t told him yet?"',
  },
  {
    id: 'ch15-grad-14',
    kind: 'dialogue',
    speaker: 'Suhwan',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"I don\'t know what to tell him... He\'s been trying so hard to protect me and give me a normal life."',
  },
  {
    id: 'ch15-grad-15',
    kind: 'dialogue',
    speaker: 'Suhwan',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"If I tell him I\'m going to visit Jaehyuk, he\'s either going to be hurt, or furious, or try to stop me. I just... I need to do this on my own first. Once I get closure, I\'ll figure out how to explain it to him."',
  },
  {
    id: 'ch15-grad-16',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: "Sanghyeok was silent for a moment, glancing over at Wangho, who was laughing at something the others had just said, before looking back at Suhwan. He understood Wangho's protective instincts, just as he understood Suhwan's need.",
  },
  {
    id: 'ch15-grad-17',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"Alright,"',
  },
  {
    id: 'ch15-grad-17b',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'Sanghyeok said.',
  },
  {
    id: 'ch15-grad-17c',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"I\'ll pick you up early and I\'ll have you back before dinner."',
  },
  {
    id: 'ch15-grad-18',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: "Suhwan's eyes widened slightly.",
  },
  {
    id: 'ch15-grad-19',
    kind: 'dialogue',
    speaker: 'Suhwan',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"Really? Thank you, hyung. Seriously, thank you."',
  },
  {
    id: 'ch15-grad-20',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"It\'s okay,"',
  },
  {
    id: 'ch15-grad-20b',
    kind: 'narration',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: 'Sanghyeok said, giving him a brief, reassuring nod just as Wangho turned around and started walking back toward them, holding up his phone to show off the photos.',
  },
  {
    id: 'ch15-grad-20c',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_GRAD_BACKGROUND_IMAGE,
    text: '"Just enjoy today first."',
  },
];

export const CH15_GRAD_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch15-graduation') ?? {
    id: 'narration-ch15-graduation',
    chapter: 15,
    title: 'Graduation Courtyard — Suhwan’s Request',
    location: 'Gyeong-gwan University · Courtyard',
    dateTime: 'Sat, Dec 12 · 17:00',
    summary:
      'Outside the loud graduation auditorium, Suhwan quietly asks Sanghyeok about the approved day 23 visitation and asks for a ride to the capital before Wangho notices—and Sanghyeok agrees.',
    beats: CH15_GRAD_SUBTITLES,
  };

export const CH15_MINSEOK_NIGHT_OPENING: WhatsAppMessage[] = [
  {
    id: 'ms-sh-ch15-night-open-1',
    sender: 'them',
    text: 'Hyuuung',
    time: 'Saturday, 22:00',
    dateLabel: 'Saturday, Dec 12',
  },
  {
    id: 'ms-sh-ch15-night-open-2',
    sender: 'them',
    text: 'Send me the photos you took!',
    time: 'Saturday, 22:00',
    dateLabel: 'Saturday, Dec 12',
  },
];

export const CH15_MINSEOK_NIGHT_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-ms-ch15-night-1',
    sender: 'me',
    text: '',
    imageUrls: [
      resolveAssetUrl('/assets/media/image_68782242.png') ??
        '/assets/media/image_68782242.png',
      resolveAssetUrl('/assets/media/image__2__e6935056.png') ??
        '/assets/media/image__2__e6935056.png',
      resolveAssetUrl('/assets/media/image__1__eef5fac2.png') ??
        '/assets/media/image__1__eef5fac2.png',
    ],
    blurredPhotoLabel: '+14 photos',
    time: 'Saturday, 22:01',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-night-2',
    sender: 'them',
    text: 'OH MY GOD HAHAHAHAHAHA',
    time: 'Saturday, 22:02',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1650,
  },
  {
    id: 'ms-sh-ch15-night-3',
    sender: 'them',
    text: 'HELP...',
    time: 'Saturday, 22:02',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1100,
  },
  {
    id: 'ms-sh-ch15-night-4',
    sender: 'them',
    text: '😭',
    time: 'Saturday, 22:02',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1850,
  },
  {
    id: 'sh-ms-ch15-night-5',
    sender: 'me',
    text: 'Did you like them?',
    time: 'Saturday, 22:03',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-night-6',
    sender: 'them',
    text: 'Some of them lol',
    time: 'Saturday, 22:03',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1450,
  },
  {
    id: 'ms-sh-ch15-night-7',
    sender: 'them',
    text: 'The group one at the table is actually really good though. Everyone looks so happy.',
    time: 'Saturday, 22:03',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1950,
  },
  {
    id: 'ms-sh-ch15-night-8',
    sender: 'them',
    text: "Dinner was really nice, wasn't it?",
    time: 'Saturday, 22:04',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1550,
  },
  {
    id: 'sh-ms-ch15-night-9',
    sender: 'me',
    text: "Yeah, it's good to see all of you happy.",
    time: 'Saturday, 22:04',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'sh-ms-ch15-night-10',
    sender: 'me',
    text: "Have you decided what you're going to do next year, Minseok?",
    time: 'Saturday, 22:04',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-night-11',
    sender: 'them',
    text: 'Hmmm',
    time: 'Saturday, 22:05',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1350,
  },
  {
    id: 'ms-sh-ch15-night-12',
    sender: 'them',
    text: "I think I'm going to stay here",
    time: 'Saturday, 22:05',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1550,
  },
  {
    id: 'ms-sh-ch15-night-13',
    sender: 'them',
    text: "With Kyu and Jihoon hyung... and with Wooje too, I can't just leave them all alone.",
    time: 'Saturday, 22:05',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 2100,
  },
  {
    id: 'ms-sh-ch15-night-14',
    sender: 'them',
    text: "And if I can't find a job in my field right away, I can just work at the convenience store, it's no big deal because I love it there.",
    time: 'Saturday, 22:06',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 2350,
  },
  {
    id: 'sh-ms-ch15-night-15',
    sender: 'me',
    text: 'Haha, cute.',
    time: 'Saturday, 22:06',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-night-16',
    sender: 'them',
    text: 'Me?',
    time: 'Saturday, 22:06',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1250,
  },
  {
    id: 'sh-ms-ch15-night-17',
    sender: 'me',
    text: 'Well, you do have a criminal investigation on your resume now.',
    time: 'Saturday, 22:07',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-night-18',
    sender: 'them',
    text: "That's true... but I don't want to deal with any of that stuff anymore, hyung. I'll leave that to you.",
    time: 'Saturday, 22:07',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 2200,
  },
  {
    id: 'sh-ms-ch15-night-19',
    sender: 'me',
    text: 'Good. Stay out of trouble.',
    time: 'Saturday, 22:08',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'sh-ms-ch15-night-20',
    sender: 'me',
    text: "Just don't disappear.",
    time: 'Saturday, 22:08',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-night-21',
    sender: 'them',
    text: "I won't.",
    time: 'Saturday, 22:09',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1350,
  },
  {
    id: 'ms-sh-ch15-night-22',
    sender: 'them',
    text: "Even if I tried, I don't think I could lol.",
    time: 'Saturday, 22:09',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1700,
  },
  {
    id: 'ms-sh-ch15-night-23',
    sender: 'them',
    text: "We're definitely still going to see each other a lot.",
    time: 'Saturday, 22:09',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1750,
  },
  {
    id: 'ms-sh-ch15-night-24',
    sender: 'them',
    text: 'Right?',
    time: 'Saturday, 22:09',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1150,
  },
  {
    id: 'sh-ms-ch15-night-25',
    sender: 'me',
    text: "Definitely. You're stuck with me now.",
    time: 'Saturday, 22:10',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-night-26',
    sender: 'them',
    text: 'YOU ARE',
    time: 'Saturday, 22:10',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1300,
  },
  {
    id: 'sh-ms-ch15-night-27',
    sender: 'me',
    text: 'Through thick and thin, Minseok.',
    time: 'Saturday, 22:11',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'ms-sh-ch15-night-28',
    sender: 'them',
    text: 'Through thick and thin.',
    time: 'Saturday, 22:11',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1650,
  },
];

export const CH15_HYUNJUN_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-hj-ch15-1',
    sender: 'me',
    text: 'Congratulations again on graduating today, Hyunjoon.',
    time: 'Saturday, 22:15',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'hj-sh-ch15-2',
    sender: 'them',
    text: "Thank you, hyung. Honestly, it still doesn't feel completely real.",
    time: 'Saturday, 22:15',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1750,
  },
  {
    id: 'hj-sh-ch15-3',
    sender: 'them',
    text: 'Did you see the reserved spots at the graduation?',
    time: 'Saturday, 22:16',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1650,
  },
  {
    id: 'sh-hj-ch15-4',
    sender: 'me',
    text: 'I saw that. It was really heartfelt, Hyunjoon.',
    time: 'Saturday, 22:16',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'hj-sh-ch15-5',
    sender: 'them',
    text: "Yeah... everyone actually had the exact same idea. It's good knowing no one is forgetting them.",
    time: 'Saturday, 22:17',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 2150,
  },
  {
    id: 'hj-sh-ch15-6',
    sender: 'them',
    text: 'Wangho hyung came with me to visit Dohyeon earlier, too.',
    time: 'Saturday, 22:17',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1850,
  },
  {
    id: 'sh-hj-ch15-7',
    sender: 'me',
    text: "I know, he told me. I'm glad you two went together.",
    time: 'Saturday, 22:18',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'sh-hj-ch15-8',
    sender: 'me',
    text: 'You worked hard to get here, Hyunjoon. Congratulations again.',
    time: 'Saturday, 22:18',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
  {
    id: 'hj-sh-ch15-9',
    sender: 'them',
    text: 'Thank you for everything, hyung. Seriously.',
    time: 'Saturday, 22:19',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1700,
  },
  {
    id: 'hj-sh-ch15-10',
    sender: 'them',
    text: 'See you later... someday.',
    time: 'Saturday, 22:19',
    dateLabel: 'Saturday, Dec 12',
    delayMs: 1450,
  },
  {
    id: 'sh-hj-ch15-11',
    sender: 'me',
    text: 'Take care of yourself, Hyunjoon. Until next time.',
    time: 'Saturday, 22:20',
    dateLabel: 'Saturday, Dec 12',
    read: true,
  },
];

export const CH15_DEC23_CAR_BACKGROUND_IMAGE =
  resolveAssetUrl('/assets/media/image_65ce1bad.png') ??
  '/assets/media/image_65ce1bad.png';

export const CH15_DEC23_CAR_SUBTITLES: BlackScreenSubtitleBeat[] = [
  {
    id: 'ch15-dec23-car-1',
    kind: 'narration',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: 'Suhwan was sat in the passenger seat, resting his forehead lightly against the cool glass of the window as the distant hills and city outskirts began to slide past.',
  },
  {
    id: 'ch15-dec23-car-2',
    kind: 'narration',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: 'He had barely spoken since Sanghyeok picked him up, clutching the strap of his jacket with one hand while watching the distance markers count down.',
  },
  {
    id: 'ch15-dec23-car-3',
    kind: 'narration',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: 'Sanghyeok kept both hands steady on the wheel, glancing over occasionally to check on him without pressing him to talk.',
  },
  {
    id: 'ch15-dec23-car-3b',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: '"Did you get any sleep last night?"',
  },
  {
    id: 'ch15-dec23-car-4',
    kind: 'dialogue',
    speaker: 'Suhwan',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: '"A little. I kept rehearsing what I wanted to say, and then every time I closed my eyes, my mind just went completely blank."',
  },
  {
    id: 'ch15-dec23-car-5',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: '"You don\'t need a script,"',
  },
  {
    id: 'ch15-dec23-car-5b',
    kind: 'narration',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: 'Sanghyeok said evenly, keeping his eyes on the road ahead as the skyline of the capital slowly emerged through the mist.',
  },
  {
    id: 'ch15-dec23-car-5c',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: '"Just say whatever you need to say for yourself."',
  },
  {
    id: 'ch15-dec23-car-6',
    kind: 'dialogue',
    speaker: 'Lee Sanghyeok',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: '"Whenever you\'re ready to leave, we go straight home."',
  },
  {
    id: 'ch15-dec23-car-7',
    kind: 'narration',
    image: CH15_DEC23_CAR_BACKGROUND_IMAGE,
    text: 'As the concrete walls of the medical facility came into view ahead, Suhwan took one last, deep breath, steadying himself for the final step before finally turning the page.',
  },
];

export const CH15_DEC23_CAR_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch15-dec23-car') ?? {
    id: 'narration-ch15-dec23-car',
    chapter: 15,
    title: 'Road to the Capital — Suhwan & Sanghyeok',
    location: 'Highway to the Capital · Sanghyeok’s Car',
    dateTime: 'Wed, Dec 23 · 14:00',
    summary:
      'On December 23 at 14:00, Sanghyeok drives a quiet, anxious Suhwan along the misty outskirts toward the capital medical facility for Jaehyuk’s visitation.',
    beats: CH15_DEC23_CAR_SUBTITLES,
  };

export const CH15_WANGHO_DEC23_OPENING: WhatsAppMessage[] = [
  {
    id: 'wh-sh-ch15-dec23-open-1',
    sender: 'them',
    text: 'Bae??',
    time: 'Wednesday, 14:16',
    dateLabel: 'Wednesday, Dec 23',
  },
  {
    id: 'wh-sh-ch15-dec23-open-2',
    sender: 'them',
    text: 'Where are you?',
    time: 'Wednesday, 14:16',
    dateLabel: 'Wednesday, Dec 23',
  },
];

export const CH15_WANGHO_DEC23_SCRIPT: ScriptedChatStep[] = [
  {
    id: 'sh-wh-ch15-dec23-1',
    sender: 'me',
    text: "I'm out running a quick errand with Suhwan right now. Everything's okay.",
    time: 'Wednesday, 14:17',
    dateLabel: 'Wednesday, Dec 23',
    read: true,
  },
  {
    id: 'wh-sh-ch15-dec23-2',
    sender: 'them',
    text: 'With Suhwan??',
    time: 'Wednesday, 14:17',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 1450,
  },
  {
    id: 'wh-sh-ch15-dec23-3',
    sender: 'them',
    text: 'I woke up and his room was completely empty, I almost had a heart attack',
    time: 'Wednesday, 14:17',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 1950,
  },
  {
    id: 'wh-sh-ch15-dec23-4',
    sender: 'them',
    text: 'Where did you two?',
    time: 'Wednesday, 14:18',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 1400,
  },
  {
    id: 'sh-wh-ch15-dec23-5',
    sender: 'me',
    text: "Sorry, we left quiet so we wouldn't wake you up.",
    time: 'Wednesday, 14:18',
    dateLabel: 'Wednesday, Dec 23',
    read: true,
  },
  {
    id: 'sh-wh-ch15-dec23-6',
    sender: 'me',
    text: "He had something important he needed to take care of and asked me for a ride. We're already wrapping up and heading back soon.",
    time: 'Wednesday, 14:19',
    dateLabel: 'Wednesday, Dec 23',
    read: true,
  },
  {
    id: 'wh-sh-ch15-dec23-7',
    sender: 'them',
    text: 'Wait... did you go to the capital?',
    time: 'Wednesday, 14:19',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 1800,
  },
  {
    id: 'sh-wh-ch15-dec23-8',
    sender: 'me',
    text: "I'll let him explain everything to you himself once we get home, okay? He's completely safe, I promise.",
    time: 'Wednesday, 14:20',
    dateLabel: 'Wednesday, Dec 23',
    read: true,
  },
  {
    id: 'wh-sh-ch15-dec23-9',
    sender: 'them',
    text: '...',
    time: 'Wednesday, 14:20',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 1400,
  },
  {
    id: 'wh-sh-ch15-dec23-10',
    sender: 'them',
    text: 'Alright. I trust you.',
    time: 'Wednesday, 14:21',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 1550,
  },
  {
    id: 'wh-sh-ch15-dec23-11',
    sender: 'them',
    text: "Just drive safely and let me know when you're on your way back, okay? I'll buy something good for us to eat when you guys get here.",
    time: 'Wednesday, 14:21',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 2200,
  },
  {
    id: 'sh-wh-ch15-dec23-12',
    sender: 'me',
    text: "We will. It won't take long.",
    time: 'Wednesday, 14:22',
    dateLabel: 'Wednesday, Dec 23',
    read: true,
  },
  {
    id: 'wh-sh-ch15-dec23-13',
    sender: 'them',
    text: "Thank you for always looking out for him, Sanghyeok. Honestly... I don't know what we would've done without you.",
    time: 'Wednesday, 14:22',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 2150,
  },
  {
    id: 'sh-wh-ch15-dec23-14',
    sender: 'me',
    text: "You don't ever have to thank me for that.",
    time: 'Wednesday, 14:23',
    dateLabel: 'Wednesday, Dec 23',
    read: true,
  },
  {
    id: 'sh-wh-ch15-dec23-15',
    sender: 'me',
    text: "He's your family, which means he's important to me too. You've carried everything by yourself for way too long, let me share the weight with you from now on.",
    time: 'Wednesday, 14:23',
    dateLabel: 'Wednesday, Dec 23',
    read: true,
  },
  {
    id: 'wh-sh-ch15-dec23-16',
    sender: 'them',
    text: 'Ugh, you really know how to make my heart ache...',
    time: 'Wednesday, 14:24',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 1900,
  },
  {
    id: 'wh-sh-ch15-dec23-17',
    sender: 'them',
    text: 'Hurry back, okay? The house feels way too quiet now.',
    time: 'Wednesday, 14:24',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 1850,
  },
  {
    id: 'sh-wh-ch15-dec23-18',
    sender: 'me',
    text: "I'm coming straight back to you. I love you..",
    time: 'Wednesday, 14:25',
    dateLabel: 'Wednesday, Dec 23',
    read: true,
  },
  {
    id: 'wh-sh-ch15-dec23-19',
    sender: 'them',
    text: 'I love you too, Sanghyeok. So much. Drive safe.',
    time: 'Wednesday, 14:25',
    dateLabel: 'Wednesday, Dec 23',
    delayMs: 1900,
  },
];

export const CH15_VISITATION_SUBTITLES: BlackScreenSubtitleBeat[] = [
  {
    id: 'ch15-visitation-1',
    kind: 'narration',
    text: 'The visitation room was stark and antiseptic, smelling faintly of disinfectant and cold concrete.',
  },
  {
    id: 'ch15-visitation-2',
    kind: 'narration',
    text: 'Unlike a standard prison, there was no thick glass wall separating them, only a bolted metal table, two chairs, and a uniformed guard standing quietly near the reinforced door, keeping a respectful distance while maintaining sightlines.',
  },
  {
    id: 'ch15-visitation-3',
    kind: 'narration',
    text: 'When the side door clicked open, Suhwan felt his breath hitch.',
  },
  {
    id: 'ch15-visitation-4',
    kind: 'narration',
    text: 'Jaehyuk looked thinner, dressed in pale, standard-issue institutional attire, his wrists free of cuffs inside the secure ward. For a second, Suhwan braced himself for the hollow, frantic intensity he had seen in those final hours in Gyeong-gwan.',
  },
  {
    id: 'ch15-visitation-5',
    kind: 'narration',
    text: 'Instead, Jaehyuk looked strikingly calm. The familiar, quiet sadness was still etched around his eyes, resting on his features like a permanent shadow, yet the suffocating, erratic turmoil that had once consumed him seemed to have finally burned itself out.',
  },
  {
    id: 'ch15-visitation-6',
    kind: 'narration',
    text: 'Jaehyuk stopped briefly when he saw Suhwan sitting at the table.',
  },
  {
    id: 'ch15-visitation-7',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"You came,"',
  },
  {
    id: 'ch15-visitation-7b',
    kind: 'narration',
    text: 'Jaehyuk said softly.',
  },
  {
    id: 'ch15-visitation-8',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"I had to,"',
  },
  {
    id: 'ch15-visitation-8b',
    kind: 'narration',
    text: 'Suhwan replied, gripping his hands together beneath the table to keep them from shaking.',
  },
  {
    id: 'ch15-visitation-8c',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"You didn\'t think I was just going to let you disappear without saying a word, did you?"',
  },
  {
    id: 'ch15-visitation-9',
    kind: 'narration',
    text: 'Jaehyuk looked down at the metal surface between them, a faint, bitter curve touching the corner of his mouth.',
  },
  {
    id: 'ch15-visitation-9b',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"I hoped you would. It would have been easier for you."',
  },
  {
    id: 'ch15-visitation-10',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"Nothing about this has been easy, hyung,"',
  },
  {
    id: 'ch15-visitation-10b',
    kind: 'narration',
    text: "Suhwan said. He swallowed hard, forcing himself to meet Jaehyuk's gaze.",
  },
  {
    id: 'ch15-visitation-10c',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"I\'m still angry. Every time I close my eyes, I remember everything, all the people you hurt, all the lies. I haven\'t forgiven you. I don\'t even know if I ever can."',
  },
  {
    id: 'ch15-visitation-11',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"You shouldn\'t,"',
  },
  {
    id: 'ch15-visitation-11b',
    kind: 'narration',
    text: 'Jaehyuk answered immediately, without hesitation or self-pity.',
  },
  {
    id: 'ch15-visitation-11c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"What I did is unforgivable. Don\'t waste your energy trying to find excuses for me."',
  },
  {
    id: 'ch15-visitation-12',
    kind: 'narration',
    text: 'Silence stretched between them for a moment, heavy but strangely unhurried. Suhwan stared at the person who had cooked his meals, patched up his scrapes, and worked endless hours to keep a roof over their heads, the same person who had carried a monster beneath that quiet surface.',
  },
  {
    id: 'ch15-visitation-13',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"Do you... are they treating you okay here?"',
  },
  {
    id: 'ch15-visitation-13b',
    kind: 'narration',
    text: 'Suhwan asked quietly.',
  },
  {
    id: 'ch15-visitation-13c',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"The doctors?"',
  },
  {
    id: 'ch15-visitation-14',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Better than I deserve,"',
  },
  {
    id: 'ch15-visitation-14b',
    kind: 'narration',
    text: 'Jaehyuk said simply.',
  },
  {
    id: 'ch15-visitation-14c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"They stopped the old medication she used to give me. My head is clearer now. It hurts to remember everything without the fog, because there\'s nowhere left to hide from what I did... but at least the noise in my head is quiet."',
  },
  {
    id: 'ch15-visitation-15',
    kind: 'narration',
    text: 'Jaehyuk paused, his fingers brushing lightly against the edge of the metal table as if weighing whether to speak further. Then, looking back up at Suhwan, he added quietly:',
  },
  {
    id: 'ch15-visitation-15b',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Actually, I\'m glad you came today. There was something I wanted to tell you."',
  },
  {
    id: 'ch15-visitation-16',
    kind: 'narration',
    text: 'Suhwan tensed slightly, leaning in.',
  },
  {
    id: 'ch15-visitation-16b',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"What is it?"',
  },
  {
    id: 'ch15-visitation-17',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"My biological father came to see me a few days ago,"',
  },
  {
    id: 'ch15-visitation-17b',
    kind: 'narration',
    text: 'Jaehyuk said, his tone remarkably even, though a complex shadow passed across his face.',
  },
  {
    id: 'ch15-visitation-17c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Shin Jaewon."',
  },
  {
    id: 'ch15-visitation-18',
    kind: 'narration',
    text: 'Suhwan blinked, caught completely off guard.',
  },
  {
    id: 'ch15-visitation-18b',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"What did he say?"',
  },
  {
    id: 'ch15-visitation-19',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Nothing,"',
  },
  {
    id: 'ch15-visitation-19b',
    kind: 'narration',
    text: 'Jaehyuk murmured, looking slightly distant as he recalled the visit.',
  },
  {
    id: 'ch15-visitation-19c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"He wasn\'t angry. If anything, he seemed relieved just to know I was alive, even in a place like this. He told me he never stopped looking, and that he was sorry he couldn\'t save me before she twisted everything."',
  },
  {
    id: 'ch15-visitation-20',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"Did he... did he tell Eunhee?"',
  },
  {
    id: 'ch15-visitation-20b',
    kind: 'narration',
    text: 'Suhwan asked carefully.',
  },
  {
    id: 'ch15-visitation-21',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"No. We agreed she shouldn\'t know, it would break her,"',
  },
  {
    id: 'ch15-visitation-21b',
    kind: 'narration',
    text: 'Jaehyuk said, letting out a heavy sigh.',
  },
  {
    id: 'ch15-visitation-21c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"He said he\'ll keep his distance to protect her, though he intends to keep up with the legal proceedings quietly on his own. Hearing that from him... it felt strange."',
  },
  {
    id: 'ch15-visitation-22',
    kind: 'narration',
    text: 'Suhwan frowned slightly, processing the weight of the words, before asking quietly:',
  },
  {
    id: 'ch15-visitation-22b',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"How did you even feel, sitting across from him? You didn\'t remember him at all, did you?"',
  },
  {
    id: 'ch15-visitation-23',
    kind: 'narration',
    text: 'Jaehyuk shook his head slowly.',
  },
  {
    id: 'ch15-visitation-23b',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"No. He brought an old baby photo with him, but… I dont know.."',
  },
  {
    id: 'ch15-visitation-24',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"Did he want you to call him Dad? Or... or try to get you out of here?"',
  },
  {
    id: 'ch15-visitation-24b',
    kind: 'narration',
    text: 'Suhwan pressed gently.',
  },
  {
    id: 'ch15-visitation-25',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"He knew better than to ask for either,"',
  },
  {
    id: 'ch15-visitation-25b',
    kind: 'narration',
    text: 'Jaehyuk replied calmly.',
  },
  {
    id: 'ch15-visitation-25c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"He didn\'t try to force a bond that isn\'t there, and he didn\'t make excuses for what I\'ve done. He just wanted to look me in the eyes once and make sure I wasn\'t being mistreated in here."',
  },
  {
    id: 'ch15-visitation-26',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Knowing someone out there spent years refusing to believe I was dead... it doesn\'t undo anything, Suhwan. It doesn\'t change what I am. But for the first time, it felt like my life didn\'t start in that house."',
  },
  {
    id: 'ch15-visitation-27',
    kind: 'narration',
    text: "Jaehyuk looked down briefly, a faint, almost sad breath escaping him before he met Suhwan's eyes again.",
  },
  {
    id: 'ch15-visitation-27b',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Honestly, when the staff told me this morning that I had another visitor approved, I thought it was him coming back—not you. Knowing it was you instead... I\'m really glad it was you, Suhwan. And I\'m glad to see you looking well."',
  },
  {
    id: 'ch15-visitation-28',
    kind: 'narration',
    text: 'Suhwan nodded slowly, feeling an ache tighten in his chest as the weight of that revelation settled between them. He looked down at his thumbs, hesitating before voicing the question that had kept him awake night after night since the move.',
  },
  {
    id: 'ch15-visitation-28b',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"I keep thinking about that night,"',
  },
  {
    id: 'ch15-visitation-28c',
    kind: 'narration',
    text: 'Suhwan murmured.',
  },
  {
    id: 'ch15-visitation-28d',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"If Hyunjoon hadn\'t shown up when he did... would we really have left? What was going to happen to us?"',
  },
  {
    id: 'ch15-visitation-29',
    kind: 'narration',
    text: 'Jaehyuk went still. For a long moment, he just looked at Suhwan, the sorrow in his dark eyes deepening until it looked almost unbearable.',
  },
  {
    id: 'ch15-visitation-30',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Don\'t think about that, Suhwan,"',
  },
  {
    id: 'ch15-visitation-30b',
    kind: 'narration',
    text: 'Jaehyuk said gently, his voice firm yet remarkably calm.',
  },
  {
    id: 'ch15-visitation-30c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Don\'t let your mind wander down roads that were never meant to exist."',
  },
  {
    id: 'ch15-visitation-31',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"I just need to know—"',
  },
  {
    id: 'ch15-visitation-32',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Even if we had gotten away that night, we never would have truly escaped,"',
  },
  {
    id: 'ch15-visitation-32b',
    kind: 'narration',
    text: 'Jaehyuk interrupted softly.',
  },
  {
    id: 'ch15-visitation-32c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"You would have spent your whole life running, hiding in the shadows because of my sins. My place is right here. I don\'t deserve to be out there, and I certainly didn\'t deserve to run away with you."',
  },
  {
    id: 'ch15-visitation-33',
    kind: 'narration',
    text: 'Suhwan bit his lip, blinking back the sudden sting in his eyes. He refused to cry—not here, not in front of the guard—so he took a slow, steadying breath and forced his shoulders back.',
  },
  {
    id: 'ch15-visitation-34',
    kind: 'narration',
    text: 'Jaehyuk watched him carefully, his posture softening just a fraction as he leaned forward slightly.',
  },
  {
    id: 'ch15-visitation-34b',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"How is Wangho treating you? Is he taking good care of you?"',
  },
  {
    id: 'ch15-visitation-35',
    kind: 'narration',
    text: 'Suhwan blinked, caught slightly off guard by the shift, before a small, genuine warmth broke through the heaviness in his chest.',
  },
  {
    id: 'ch15-visitation-35b',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"Yeah. He is. Honestly, he hovers a lot—always checking if I ate, trying to convince me to go back to university, making sure I\'m not alone for too long."',
  },
  {
    id: 'ch15-visitation-36',
    kind: 'narration',
    text: "A faint, almost imperceptible smile touched Jaehyuk's lips.",
  },
  {
    id: 'ch15-visitation-36b',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Good. That sounds like him."',
  },
  {
    id: 'ch15-visitation-37',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"He\'s a good person, Suhwan. A genuinely good person. He\'s going to give you a good life—the kind of life I never could. With him, you\'re never going to have to worry about anything."',
  },
  {
    id: 'ch15-visitation-38',
    kind: 'narration',
    text: 'Jaehyuk paused, his gaze turning slightly thoughtful, almost hesitant, before he spoke again.',
  },
  {
    id: 'ch15-visitation-38b',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"And what about the others? Are Mingyu, Jihoon, and Siwoo doing alright?"',
  },
  {
    id: 'ch15-visitation-39',
    kind: 'narration',
    text: 'Suhwan looked surprised at the mention of their names, then nodded slowly, keeping his voice measured.',
  },
  {
    id: 'ch15-visitation-39b',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"Yeah... they\'re getting by. Mingyu is still shaken up after everything that happened, and Jihoon has been staying close to him."',
  },
  {
    id: 'ch15-visitation-40',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"That\'s good,"',
  },
  {
    id: 'ch15-visitation-40b',
    kind: 'narration',
    text: 'Jaehyuk murmured, looking down at his hands.',
  },
  {
    id: 'ch15-visitation-40c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"They never deserved to get caught in the middle of any of that."',
  },
  {
    id: 'ch15-visitation-41',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"And Siwoo,"',
  },
  {
    id: 'ch15-visitation-41b',
    kind: 'narration',
    text: 'Suhwan continued softly,',
  },
  {
    id: 'ch15-visitation-41c',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"he\'s doing okay, too. He\'s working and finishing up his studies, trying to move forward like the rest of us. Sometimes he sends me messages, just being… himself, like always.."',
  },
  {
    id: 'ch15-visitation-42',
    kind: 'narration',
    text: 'Jaehyuk nodded once, not looking into his brother eyes for a moment.',
  },
  {
    id: 'ch15-visitation-43',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Let yourself be young. Study what you want, build a life."',
  },
  {
    id: 'ch15-visitation-44',
    kind: 'narration',
    text: 'Near the door, the guard glanced at his watch and cleared his throat softly—the five-minute warning.',
  },
  {
    id: 'ch15-visitation-45',
    kind: 'narration',
    text: "Suhwan looked down at his hands, then back up at Jaehyuk, taking in the quiet stillness of the man across from him. The anger hadn't vanished, and the grief of losing the brother he thought he knew still lingered, sharp and unresolved. Yet, sitting there in the sterile light, the suffocating confusion finally began to loosen its grip.",
  },
  {
    id: 'ch15-visitation-46',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"I don\'t know when I\'ll be able to come back here again,"',
  },
  {
    id: 'ch15-visitation-46b',
    kind: 'narration',
    text: 'Suhwan admitted softly, his voice steady despite the weight behind it.',
  },
  {
    id: 'ch15-visitation-46c',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"I\'m going to need some time... a lot of time, probably, to sort everything out in my head. But this isn\'t goodbye."',
  },
  {
    id: 'ch15-visitation-47',
    kind: 'narration',
    text: "Jaehyuk's eyes softened, the deep sorrow in them giving way to a quiet, accepting warmth.",
  },
  {
    id: 'ch15-visitation-47b',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Whatever you decide, Suhwan, I\'ll be happy with it. Whether you come back or decide you never want to see me again… Just live well. Please."',
  },
  {
    id: 'ch15-visitation-48',
    kind: 'narration',
    text: 'Suhwan swallowed the lump in his throat and nodded.',
  },
  {
    id: 'ch15-visitation-48b',
    kind: 'dialogue',
    speaker: 'Suhwan',
    text: '"If I can, I\'ll write you letters. I just... I don\'t know when I\'ll be strong enough to look you in the eyes again."',
  },
  {
    id: 'ch15-visitation-49',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"You don\'t have to rush anything,"',
  },
  {
    id: 'ch15-visitation-49b',
    kind: 'narration',
    text: 'Jaehyuk replied gently.',
  },
  {
    id: 'ch15-visitation-49c',
    kind: 'dialogue',
    speaker: 'Jaehyuk',
    text: '"Take all the time you need. Thank you for coming today, Suhwan."',
  },
  {
    id: 'ch15-visitation-50',
    kind: 'narration',
    text: 'Suhwan stood up, gave one final, silent nod, and walked toward the door. Leaving the weight of the past behind the metal table, ready to step back out into the sunlight.',
  },
];

export const CH15_VISITATION_NARRATION_MEMO: NarrationMemoItem =
  loadNarrationMemo('narration-ch15-visitation') ?? {
    id: 'narration-ch15-visitation',
    chapter: 15,
    title: 'The Visitation Room — Suhwan & Jaehyuk',
    location: 'Capital Medical Facility · Secure Ward',
    dateTime: 'Wed, Dec 23 · 14:30',
    summary:
      'Inside the stark visitation room, Suhwan faces Jaehyuk one last time, learns about Shin Jaewon’s quiet visit, and steps back out toward the sunlight without forgiving—ready to live his own life.',
    beats: CH15_VISITATION_SUBTITLES,
  };

const CALL_LOGS_BY_CHAPTER: { chapter: number; log: CallLogItem }[] = [
  {
    chapter: 13,
    log: {
      id: 'call-log-ch12-wangho',
      name: CH12_WANGHO_CALL_SCRIPT.name,
      subtitle: CH12_WANGHO_CALL_SCRIPT.subtitle,
      number: CH12_WANGHO_CALL_SCRIPT.number,
      status: 'Call Dropped',
      time: '22:10',
      dateLabel: 'Sunday, Nov 1',
      durationLabel: '00:32',
      lines: CH12_WANGHO_CALL_SCRIPT.lines,
    },
  },
  {
    chapter: 13,
    log: {
      id: 'call-log-ch12-minseok',
      name: CH12_MINSEOK_CALL_SCRIPT.name,
      subtitle: CH12_MINSEOK_CALL_SCRIPT.subtitle,
      number: CH12_MINSEOK_CALL_SCRIPT.number,
      status: 'Incoming',
      time: '10:00',
      dateLabel: 'Sunday, Nov 1',
      durationLabel: '01:16',
      lines: CH12_MINSEOK_CALL_SCRIPT.lines,
    },
  },
  {
    chapter: 5,
    log: {
      id: 'call-log-ch4-missed-chief',
      name: 'Chief Lieutenant',
      subtitle: 'GGPD Precinct',
      number: '+82 10-4402-0100',
      status: 'Missed',
      time: '03:41',
      dateLabel: 'Sunday, Oct 25',
    },
  },
  {
    chapter: 3,
    log: {
      id: 'call-log-ch3-chief',
      name: 'Chief Lieutenant',
      subtitle: 'GGPD Precinct',
      number: '+82 10-4402-0100',
      status: 'Incoming',
      time: '10:18',
      dateLabel: 'Saturday, Oct 24',
      durationLabel: '02:05',
    },
  },
  {
    chapter: 1,
    log: {
      id: 'call-log-ch1-dorm',
      name: 'Dorm 304 (Group)',
      subtitle: 'Dormitory Line',
      number: '+82 10-3304-0000',
      status: 'Outgoing',
      time: '22:14',
      dateLabel: 'Wednesday, Oct 21',
      durationLabel: '01:42',
    },
  },
  {
    chapter: 1,
    log: {
      id: 'call-log-ch1-chief',
      name: 'Chief Lieutenant',
      subtitle: 'GGPD Homicide',
      number: '+82 10-4402-0100',
      status: 'Incoming',
      time: '21:05',
      dateLabel: 'Wednesday, Oct 21',
      durationLabel: '03:18',
    },
  },
];

export function getCallLogsForChapter(chapterId: number): CallLogItem[] {
  return CALL_LOGS_BY_CHAPTER.filter((item) => item.chapter <= chapterId).map(
    (item) => item.log
  );
}

export const INITIAL_DIRECT_MESSAGES: DirectMessageThread[] = [];

export const AVAILABLE_WEATHER_CITIES: WeatherCity[] = [
  {
    id: 'gyeong-gwan',
    name: 'Gyeong-gwan',
    tempC: 11,
    condition: 'Overcast · Fog',
    highC: 16,
    lowC: 8,
    hourly: [
      { time: '04:00', tempC: 11, icon: 'cloud' },
      { time: '05:00', tempC: 10, icon: 'cloud' },
      { time: '06:00', tempC: 10, icon: 'rain' },
      { time: '07:00', tempC: 11, icon: 'rain' },
      { time: '08:00', tempC: 12, icon: 'cloud' },
    ],
  },
  {
    id: 'seoul',
    name: 'Seoul',
    tempC: 13,
    condition: 'Light Rain',
    highC: 17,
    lowC: 10,
    hourly: [
      { time: '04:00', tempC: 13, icon: 'rain' },
      { time: '05:00', tempC: 12, icon: 'rain' },
      { time: '06:00', tempC: 12, icon: 'cloud' },
      { time: '07:00', tempC: 13, icon: 'cloud' },
      { time: '08:00', tempC: 14, icon: 'cloud' },
    ],
  },
  {
    id: 'busan',
    name: 'Busan',
    tempC: 16,
    condition: 'Clear Night',
    highC: 21,
    lowC: 14,
    hourly: [
      { time: '04:00', tempC: 16, icon: 'sun' },
      { time: '05:00', tempC: 16, icon: 'cloud' },
      { time: '06:00', tempC: 17, icon: 'cloud' },
      { time: '07:00', tempC: 18, icon: 'cloud' },
      { time: '08:00', tempC: 19, icon: 'sun' },
    ],
  },
];

// All Character Accounts for X and Instagram (active cast + dorm mate Lee Minhyung)
const BASE_CHARACTER_ACCOUNTS: CharacterAccount[] = [
  {
    id: 'wangho',
    name: 'Wangho',
    xHandle: '@wangho_98',
    igHandle: 'wangho.han',
    bio: '28. Business Administration |',
    followers: '1,420',
    following: '849',
    avatarPalette: ['#4338ca', '#1e1b4b'],
  },
  {
    id: 'kyu',
    name: 'Kyu',
    xHandle: '@kyu_gg',
    igHandle: 'kyuhyukim',
    bio: 'Gyeong-gwan. Nurse',
    followers: '612',
    following: '115',
    avatarPalette: ['#0369a1', '#0f172a'],
  },
  {
    id: 'kwanghee',
    name: 'Kwanghee',
    xHandle: '@kwanghee_live',
    igHandle: 'kwanghee.k',
    bio: 'Don’t take life too seriously.',
    followers: '2,108',
    following: '490',
    avatarPalette: ['#be185d', '#31102f'],
  },
  {
    id: 'minseok',
    name: 'Minseok',
    xHandle: '@minseok_keria',
    igHandle: 'rminseokk',
    bio: 'Trying to keep the house bright.',
    followers: '890',
    following: '230',
    avatarPalette: ['#f59e0b', '#78350f'],
  },
  {
    id: 'jihoon',
    name: 'Jihoon',
    xHandle: '@jihoonjjjj',
    igHandle: 'jihoonjjjj',
    bio: 'Spare me the small talk.',
    followers: '540',
    following: '62',
    avatarPalette: ['#334155', '#09090b'],
  },
  {
    id: 'wooje',
    name: 'Wooje',
    xHandle: '@wooje_z',
    igHandle: 'wooje.days',
    bio: 'Things can be simple.',
    followers: '418',
    following: '95',
    avatarPalette: ['#6d28d9', '#2e1065'],
  },
  {
    id: 'jaehyuk',
    name: 'Jaehyuk',
    xHandle: '@jh2912',
    igHandle: 'jh2912',
    bio: 'Mind.',
    followers: '1,945',
    following: '140',
    avatarPalette: ['#047857', '#022c22'],
  },
  {
    id: 'mingyu',
    name: 'Mingyu',
    xHandle: '@jmingyu_fm',
    igHandle: 'lastfmrobbott',
    bio: 'Carry on my waywward son.',
    followers: '376',
    following: '211',
    avatarPalette: ['#4f46e5', '#172554'],
  },
  {
    id: 'siwoo',
    name: 'Siwoo',
    xHandle: '@sihaos',
    igHandle: 'siwoo.afterhours',
    bio: 'IDC',
    followers: '1,632',
    following: '520',
    avatarPalette: ['#dc2626', '#450a0a'],
  },
  {
    id: 'suhwan',
    name: 'Suhwan',
    xHandle: '@suhwan_gg',
    igHandle: 'suhwan.p',
    bio: '!',
    followers: '485',
    following: '132',
    avatarPalette: ['#0284c7', '#082f49'],
  },
  {
    id: 'sanghyeok',
    name: 'Lee Sanghyeok',
    xHandle: '@sanghyeok_lee',
    igHandle: 'lee.sanghyeok',
    bio: 'hi :)',
    followers: '94',
    following: '38',
    avatarPalette: ['#27272a', '#09090b'],
  },
  {
    id: 'hyunjun',
    name: 'Hyunjoon',
    xHandle: '@hyunjoonchoi',
    igHandle: 'hyunjoon.c00',
    bio: 'Computer Science',
    followers: '204',
    following: '108',
    avatarPalette: ['#475569', '#0f172a'],
  },
  {
    id: 'moon',
    name: 'Moon',
    xHandle: '@moon_watch',
    igHandle: 'moon.002',
    bio: 'Pay attention...',
    followers: '3120',
    following: '1490',
    avatarPalette: ['#b45309', '#451a03'],
  },
  {
    id: 'minhyung',
    name: 'Lee Minhyung',
    xHandle: '@minhyung01',
    igHandle: 'minhyung.lee',
    bio: 'Film. Youtube @leemhfilm',
    followers: '2300',
    following: '1930',
    avatarPalette: ['#2563eb', '#1e3a8a'],
  },
  {
    id: 'dohyeon',
    name: 'Dohyeon',
    xHandle: '@dohyeon_v',
    igHandle: 'dohyeon.vip',
    bio: 'Economics & International Trade',
    followers: '2,840',
    following: '900',
    avatarPalette: ['#7c3aed', '#1e1b4b'],
  },
  {
    id: 'geumjae',
    name: 'Geumjae',
    xHandle: '@geumjae_18',
    igHandle: 'sgeumjaenew',
    bio: '20',
    followers: '158',
    following: '92',
    avatarPalette: ['#0d9488', '#042f2e'],
  },
  {
    id: 'kiin',
    name: 'Kiin',
    xHandle: '@kiin_press',
    igHandle: 'kiin.investigates',
    bio: 'Investigative Reporter.',
    followers: '8,910',
    following: '612',
    avatarPalette: ['#b91c1c', '#18181b'],
  },
  {
    id: 'soyeon',
    name: 'Kang Soyeon',
    xHandle: '@soyeon_art',
    igHandle: 'soyeon.canvas',
    bio: 'Gyeong-gwan Univ Fine Arts ’23 · ',
    followers: '742',
    following: '286',
    avatarPalette: ['#d97706', '#451a03'],
  },
  {
    id: 'mina',
    name: 'Song Mina',
    xHandle: '@mina_arch',
    igHandle: 'mina.arch',
    bio: 'Architecture Sophomore ·',
    followers: '518',
    following: '240',
    avatarPalette: ['#0284c7', '#0f172a'],
  },
  {
    id: 'chaewon',
    name: 'Baek Chaewon',
    xHandle: '@chaewon_film',
    igHandle: 'chaewon.35mm',
    bio: 'Media & Film Junior · Shooting campus life on 35mm.',
    followers: '1,124',
    following: '312',
    avatarPalette: ['#be123c', '#3b0764'],
  },
  {
    id: 'yuna',
    name: 'Park Yuna',
    xHandle: '@yuna_biz',
    igHandle: 'yuna.ggu',
    bio: 'Surviving midterms.',
    followers: '389',
    following: '295',
    avatarPalette: ['#059669', '#064e3b'],
  },
  {
    id: 'seoyun',
    name: 'Han Seoyun',
    xHandle: '@seoyun_photo',
    igHandle: 'seoyun.film',
    bio: 'Photography Senior',
    followers: '964',
    following: '218',
    avatarPalette: ['#b91c1c', '#450a0a'],
  },
  {
    id: 'eunji',
    name: 'Choi Eunji',
    xHandle: '@eunji_nur',
    igHandle: 'eunji.care',
    bio: 'GGU Nursing ’24 · Student Council Safety Liaison',
    followers: '648',
    following: '304',
    avatarPalette: ['#0ea5e9', '#1e3a8a'],
  },
  {
    id: 'jinseong',
    name: 'Park Jinseong',
    xHandle: '@jinseong_p',
    igHandle: 'jinseong.p',
    bio: '28',
    followers: '214',
    following: '87',
    avatarPalette: ['#18181b', '#3f3f46'],
  },
  {
    id: 'twinskulls',
    name: 'TwinSkulls Crime',
    xHandle: '@TwinSkullsLive',
    igHandle: 'twinskulls.live',
    bio: 'Two hosts, zero filters. Breaking cold cases, live trials & leaked crime tea on YouTube 🎙️💀 Business: twinskullsmedia@gmail.com',
    followers: '684.5K',
    following: '312',
    verified: true,
    avatarPalette: ['#ea580c', '#09090b'],
  },
];

export const CHARACTER_ACCOUNTS: CharacterAccount[] = BASE_CHARACTER_ACCOUNTS.map(
  (acc) => ({
    ...acc,
    avatarUrl: SOCIAL_MEDIA_AVATARS[acc.id],
  })
);

export const INITIAL_TWEETS: SocialPost[] = loadProfileXPosts(CHARACTER_ACCOUNTS);

export const INITIAL_IG_POSTS: IgPost[] = loadProfileIgPosts(CHARACTER_ACCOUNTS);

export const INITIAL_ALARMS: AlarmItem[] = [
  { id: 'a1', time: '07:25', label: '', enabled: true },
  { id: 'a2', time: '22:00', label: '', enabled: false },
  { id: 'a3', time: '23:15', label: '', enabled: false },
];

const RAW_MINSEOK_PHONE_CHATS: WhatsAppChat[] = [
  {
    id: 'minseok-jihoon',
    name: 'Jihoon',
    subtitle: 'Offline',
    number: '+82 10-7712-4091',
    avatarUrl: SOCIAL_MEDIA_AVATARS.jihoon,
    lastTime: 'Wed · 00:16',
    unread: 0,
    messages: [
      {
        id: 'ms-jh-1',
        sender: 'me',
        text: "Kyu is being super cold to me... He barely even looks at my face when we cross paths in the kitchen.",
        time: 'Tuesday, 23:15',
        read: true,
      },
      {
        id: 'ms-jh-2',
        sender: 'them',
        text: "Hyung has been really closed off. Just give him some time, the fight with Kwanghee really messed with his head.",
        time: 'Tuesday, 23:18',
      },
      {
        id: 'ms-jh-3',
        sender: 'me',
        text: "It just really hurts, you know? We've been close friends for so long. He's being totally unreasonable with me, acting like I'm covering everything up.",
        time: 'Tuesday, 23:20',
        read: true,
      },
      {
        id: 'ms-jh-4',
        sender: 'them',
        text: "I'm not going to force you to talk about anything.",
        time: 'Tuesday, 23:22',
      },
      {
        id: 'ms-jh-5',
        sender: 'me',
        text: "what did you and Suhwan end up doing that night?",
        time: 'Tuesday, 23:25',
        read: true,
      },
      {
        id: 'ms-jh-6',
        sender: 'them',
        text: "I went after Jaehyuk to check if he was okay. But only Suhwan was there and he didn't know anything",
        time: 'Tuesday, 23:28',
      },
      {
        id: 'ms-jh-7',
        sender: 'them',
        text: "We figured Jaehyuk might be over at Mingyu's place on campus. Since we were starving, we stopped by McDonald's first.",
        time: 'Tuesday, 23:31',
      },
      {
        id: 'ms-jh-8',
        sender: 'them',
        text: "We headed to Mingyu's apartment on campus, it was already almost one in the morning. All the lights were out, which is weird for Mingyu and Siwoo. Nobody answered.",
        time: 'Tuesday, 23:35',
      },
      {
        id: 'ms-jh-9',
        sender: 'me',
        text: 'And then? Did you guys leave?',
        time: 'Tuesday, 23:37',
        read: true,
      },
      {
        id: 'ms-jh-10',
        sender: 'them',
        text: "We were just about to leave when Mingyu showed up coming up the stairs. He didn't have anything on him, just his phone, and said he'd been rehearsing for his recital.",
        time: 'Tuesday, 23:40',
      },
      {
        id: 'ms-jh-11',
        sender: 'them',
        text: "We stood outside processing all of that. Not even ten minutes later, Siwoo showed up carrying a backpack. He walked straight in, acting cocky as hell, and locked himself in his bedroom without saying a word to us.",
        time: 'Tuesday, 23:45',
      },
      {
        id: 'ms-jh-12',
        sender: 'them',
        text: "We ended up crashing there with Mingyu until early morning. Just before dawn, we went back home to avoid another argument with Suhwan's grandma. Though I think Siwoo went back out again later while the three of us were asleep.",
        time: 'Tuesday, 23:55',
      },
      {
        id: 'ms-jh-13',
        sender: 'me',
        text: 'And what about Jaehyuk? Did he show up?',
        time: 'Wednesday, 00:02',
        read: true,
      },
      {
        id: 'ms-jh-14',
        sender: 'them',
        text: "By the time we got back he was already home sleeping. Later, before heading out to work, I asked him where he'd been.",
        time: 'Wednesday, 00:03',
      },
      {
        id: 'ms-jh-15',
        sender: 'them',
        text: "He let slip that he was at someone's house... it must've been Dohyeon's place.",
        time: 'Wednesday, 00:04',
      },
      {
        id: 'ms-jh-16',
        sender: 'me',
        text: "That's so weird...",
        time: 'Wednesday, 00:05',
        read: true,
      },
      {
        id: 'ms-jh-17',
        sender: 'them',
        text: 'Anyway, where are you right now?',
        time: 'Wednesday, 00:08',
      },
      {
        id: 'ms-jh-18',
        sender: 'me',
        text: "I'm staying at Wooje's place, it was the only spot I had to sleep.",
        time: 'Wednesday, 00:12',
        read: true,
      },
      {
        id: 'ms-jh-19',
        sender: 'them',
        text: "Okay, stay put there and try to get some sleep. Text me tomorrow before you come back to the house.",
        time: 'Wednesday, 00:16',
      },
    ],
  },
  {
    id: 'minseok-kyu',
    name: 'Kyu',
    subtitle: 'Offline',
    number: '+82 10-9140-8821',
    avatarUrl: SOCIAL_MEDIA_AVATARS.kyu,
    lastTime: 'Mon · 23:52',
    unread: 0,
    messages: [
      {
        id: 'ms-kyu-1',
        sender: 'them',
        text: "Where are you? Don't tell me you actually walked out after Kwanghee tonight.",
        time: 'Monday, 04:00',
      },
      {
        id: 'ms-kyu-2',
        sender: 'them',
        text: 'Minseok. Pick up your phone. Your things are still sitting by the door.',
        time: 'Monday, 09:15',
      },
      {
        id: 'ms-kyu-3',
        sender: 'them',
        text: "If you're going to keep defending him and hiding what went on here, stop pretending everything's normal.",
        time: 'Monday, 13:42',
      },
      {
        id: 'ms-kyu-4',
        sender: 'them',
        text: "Why didn't you just come home?",
        time: 'Monday, 17:18',
      },
      {
        id: 'ms-kyu-5',
        sender: 'them',
        text: "Jihoon said you haven't even touched your bag. I'm pulling double hospital shifts all week, I don't have time to keep chasing you.",
        time: 'Monday, 20:05',
      },
      {
        id: 'ms-kyu-6',
        sender: 'them',
        text: 'Forget it. Whenever you finally decide to stop lying about Sunday night, leave your spare key on the counter.',
        time: 'Monday, 23:52',
      },
    ],
  },
  {
    id: 'minseok-wooje',
    name: 'Wooje',
    subtitle: 'Offline',
    number: '+82 10-5504-3912',
    avatarUrl: SOCIAL_MEDIA_AVATARS.wooje,
    lastTime: 'Thu · 09:10',
    unread: 0,
    messages: [
      {
        id: 'ms-wj-1',
        sender: 'me',
        text: 'hey wooje... are you awake? can I sleep on your couch tonight',
        time: 'Tuesday, 13:09',
        read: true,
      },
      {
        id: 'ms-wj-2',
        sender: 'them',
        text: "yeah of course hyung!! door's unlocked, come straight up",
        time: 'Tuesday, 13:29',
      },
      {
        id: 'ms-wj-3',
        sender: 'them',
        text: "are you okay?",
        time: 'Tuesday, 13:30',
      },
      {
        id: 'ms-wj-4',
        sender: 'me',
        text: "i'm okay, just exhausted. thank you seriously",
        time: 'Tuesday, 13:35',
        read: true,
      },
      {
        id: 'ms-wj-5',
        sender: 'them',
        text: 'left an extra hoodie & water bottle on the table for you. grab some sleep, we can queue aram tomorrow if you want',
        time: 'Tuesday, 13:54',
      },
    ],
  },
  {
    id: 'minseok-hyunjun',
    name: 'Hyunjoon',
    subtitle: 'Offline',
    number: '+82 10-8812-3041',
    avatarUrl: SOCIAL_MEDIA_AVATARS.hyunjun,
    lastTime: 'Wed · 14:20',
    unread: 0,
    messages: [
      {
        id: 'ms-hj-1',
        sender: 'them',
        text: 'Minseok, were have you been?',
        time: 'Tuesday, 18:10',
      },
      {
        id: 'ms-hj-2',
        sender: 'me',
        text: "I'm taking some days off to clear my head. but thanks for checking in hyung",
        time: 'Tuesday, 18:45',
        read: true,
      },
      {
        id: 'ms-hj-3',
        sender: 'them',
        text: "Be careful out there today, seriously.",
        time: 'Wednesday, 14:20',
      },
    ],
  },
  {
    id: 'minseok-moon',
    name: 'Moon',
    subtitle: 'Offline',
    number: '+82 10-6321-3042',
    avatarUrl: SOCIAL_MEDIA_AVATARS.moon,
    lastTime: 'Wed · 17:00',
    unread: 0,
    messages: [
      {
        id: 'ms-mn-1',
        sender: 'them',
        text: "Hey Minseok, some of Minhyung's spare textbooks and jacket are still in our room if you want them.",
        time: 'Wednesday, 16:35',
      },
      {
        id: 'ms-mn-2',
        sender: 'me',
        text: "yes...",
        time: 'Wednesday, 16:40',
        read: true,
      },
      {
        id: 'ms-mn-3',
        sender: 'me',
        text: "I'll ask Sanghyeok to bring the rest of his stuff over too, since he's already grabbing things from there.",
        time: 'Wednesday, 16:42',
        read: true,
      },
      {
        id: 'ms-mn-4',
        sender: 'them',
        text: "Honestly, it still hasn't really sunk in.",
        time: 'Wednesday, 16:45',
      },
      {
        id: 'ms-mn-5',
        sender: 'me',
        text: "Yeah... same here. It doesn't feel real at all.",
        time: 'Wednesday, 16:47',
        read: true,
      },
      {
        id: 'ms-mn-6',
        sender: 'them',
        text: "Anyway, be careful with that Sanghyeok guy. He's kind of weird.",
        time: 'Wednesday, 16:50',
      },
      {
        id: 'ms-mn-7',
        sender: 'me',
        text: "Weird how? Why do you say that?",
        time: 'Wednesday, 16:52',
        read: true,
      },
      {
        id: 'ms-mn-8',
        sender: 'them',
        text: "He's way too quiet and always acts like he's hiding something. Plus, he moves and reacts completely different from everyone else around here.",
        time: 'Wednesday, 16:55',
      },
      {
        id: 'ms-mn-9',
        sender: 'me',
        text: "I think he's just quieter than most people. That's pretty normal.",
        time: 'Wednesday, 16:57',
        read: true,
      },
      {
        id: 'ms-mn-10',
        sender: 'them',
        text: "I don't know... it still feels weird to me. But with everything going on, everyone's a suspect anyway.",
        time: 'Wednesday, 17:00',
      },
    ],
  },
  {
    id: 'minseok-kwanghee',
    name: 'Kwanghee',
    subtitle: 'Offline',
    number: '+82 10-3902-7745',
    avatarUrl: SOCIAL_MEDIA_AVATARS.kwanghee,
    lastTime: 'Tue · 15:12',
    unread: 0,
    messages: [
      {
        id: 'ms-kh-1',
        sender: 'them',
        text: 'bro 💀 ',
        time: 'Sunday, 18:20',
      },
      {
        id: 'ms-kh-2',
        sender: 'me',
        text: 'wtf happened hyung',
        time: 'Sunday, 18:24',
        read: true,
      },
      {
        id: 'ms-kh-3',
        sender: 'them',
        text: 'im sorry',
        time: 'Sunday, 21:14',
      },
      {
        id: 'ms-kh-4',
        sender: 'them',
        text: "...",
        time: 'Sunday, 21:16',
      },
      {
        id: 'ms-kh-5',
        sender: 'me',
        text: "omg how could you do that?? you and Kyu JUST got back together?? why??",
        time: 'Sunday, 21:18',
        read: true,
      },
      {
        id: 'ms-kh-6',
        sender: 'them',
        text: "I messed up big time, I'm gonna try to fix it. I started seeing him before we got back togheter and things just happened very fast...",
        time: 'Sunday, 21:21',
      },
      {
        id: 'ms-kh-7',
        sender: 'me',
        text: "honestly this makes me really sad... how could you betray Kyu like that",
        time: 'Sunday, 21:23',
        read: true,
      },
      {
        id: 'ms-kh-8',
        sender: 'them',
        text: "I'm an idiot, I know I messed up, I own that. it's gonna be okay though, don't worry about it",
        time: 'Sunday, 21:25',
      },
       {
        id: 'ms-kh-9',
        sender: 'me',
        text: "anyway, he said you need to pick your things and leave.",
        time: 'Sunday, 21:23',
        read: true,
      },
      {
        id: 'ms-kh-10',
        sender: 'them',
        text: "ok",
        time: 'Sunday, 21:25',
      },
      {
        id: 'ms-kh-11',
        sender: 'me',
        text: "tell me you're alive",
        time: 'Tuesday, 15:12',
        read: false,
      },
      {
        id: 'ms-kh-12',
        sender: 'me',
        text: "i still have hope",
        time: 'Tuesday, 15:12',
        read: false,
      },
      {
        id: 'ms-kh-13',
        sender: 'me',
        text: "i forgive you for what you did, just tell me you're alive please, i won't come after you hyung, just give me a sign :()",
        time: 'Tuesday, 15:13',
        read: false,
      },
      
    ],
  },
  {
    id: 'minseok-suhwan',
    name: 'Suhwan',
    subtitle: 'Offline',
    number: '+82 10-4489-1120',
    avatarUrl: SOCIAL_MEDIA_AVATARS.suhwan,
    lastTime: 'Tue · 20:28',
    unread: 0,
    messages: [
      {
        id: 'ms-sh-1',
        sender: 'me',
        text: 'hey Suhwan, are you ok?',
        time: 'Tuesday, 19:40',
        read: true,
      },
      {
        id: 'ms-sh-2',
        sender: 'them',
        text: "Yeah, why?",
        time: 'Tuesday, 20:08',
      },
      {
        id: 'ms-sh-3',
        sender: 'me',
        text: "I saw your tweets earlier...",
        time: 'Tuesday, 20:05',
        read: true,
      },
      {
        id: 'ms-sh-4',
        sender: 'them',
        text: "it's fine, don't worry about it",
        time: 'Tuesday, 20:08',
      },
      {
        id: 'ms-sh-5',
        sender: 'me',
        text: "you can ask me if you need anything, seriously",
        time: 'Tuesday, 20:09',
        read: true,
      },
      {
        id: 'ms-sh-6',
        sender: 'them',
        text: "its ok",
        time: 'Tuesday, 20:11',
      },
      {
        id: 'ms-sh-7',
        sender: 'me',
        text: "Wooje was actually talking about you earlier",
        time: 'Tuesday, 20:13',
        read: true,
      },
      {
        id: 'ms-sh-8',
        sender: 'them',
        text: "wait seriously? what?",
        time: 'Tuesday, 20:15',
      },
      {
        id: 'ms-sh-9',
        sender: 'me',
        text: "nothing crazy, just that you're really cool and he wanted to get closer to you",
        time: 'Tuesday, 20:17',
        read: true,
      },
      {
        id: 'ms-sh-10',
        sender: 'them',
        text: "I wanted to get to know him better too but rn is a terrible time",
        time: 'Tuesday, 20:20',
      },
      {
        id: 'ms-sh-11',
        sender: 'me',
        text: "I get that, but he still wants to see you, even if it's just going to the movies or something",
        time: 'Tuesday, 20:22',
        read: true,
      },
      {
        id: 'ms-sh-12',
        sender: 'them',
        text: "I'll think about it",
        time: 'Tuesday, 20:24',
      },
      {
        id: 'ms-sh-13',
        sender: 'me',
        text: "ok",
        time: 'Tuesday, 20:24',
      },
      {
        id: 'ms-sh-14',
        sender: 'me',
        text: "Wooje is a little clingy sometimes, so don't be mean to him",
        time: 'Tuesday, 20:26',
        read: true,
      },
      {
        id: 'ms-sh-15',
        sender: 'them',
        text: "don't worry hyung",
        time: 'Tuesday, 20:28',
      },
    ],
  },
  {
    id: 'minseok-minhyung',
    name: 'Lee Minhyung',
    subtitle: 'Offline',
    number: '+82 10-4402-0188',
    avatarUrl: SOCIAL_MEDIA_AVATARS.minhyung,
    lastTime: 'Sat · 10:22',
    unread: 0,
    messages: [
      {
        id: 'ms-mh-1',
        sender: 'them',
        text: 'yo minseok bring your laptop to study room B after lecture, i finally cut the ending scene',
        time: 'Friday, 11:45',
      },
      {
        id: 'ms-mh-2',
        sender: 'me',
        text: "RUNNING RIGHT NOW!! don't start without me!!",
        time: 'Friday, 11:47',
        read: true,
      },
      {
        id: 'ms-mh-3',
        sender: 'them',
        text: "bringing the spare mic tomorrow too so don't stress about the presentation audio",
        time: 'Friday, 15:30',
      },
      {
        id: 'ms-mh-4',
        sender: 'me',
        text: "Minhyung tell me that news alert isn't real",
        time: 'Saturday, 10:20',
        read: false,
      },
      {
        id: 'ms-mh-5',
        sender: 'me',
        text: 'Pick up please',
        time: 'Saturday, 10:22',
        read: false,
      },
    ],
  },
];

const MINSEOK_CHAT_WEEKDAY_DATES: Record<string, string> = {
  friday: 'Friday, Oct 23',
  saturday: 'Saturday, Oct 24',
  sunday: 'Sunday, Oct 25',
  monday: 'Monday, Oct 26',
  tuesday: 'Tuesday, Oct 27',
  wednesday: 'Wednesday, Oct 28',
};

export const MINSEOK_PHONE_CHATS: WhatsAppChat[] = RAW_MINSEOK_PHONE_CHATS.map(
  (chat) => ({
    ...chat,
    messages: chat.messages.map((msg) => {
      if (msg.dateLabel) return msg;
      const weekdayMatch = msg.time.match(
        /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i
      );
      const mappedDate = weekdayMatch
        ? MINSEOK_CHAT_WEEKDAY_DATES[weekdayMatch[1].toLowerCase()]
        : undefined;
      return mappedDate ? { ...msg, dateLabel: mappedDate } : msg;
    }),
  })
);

export const MINSEOK_PHONE_NOTES: NoteItem[] = [
  {
    id: 'ms-note-1',
    title: 'shopping list',
    body: '- Milk + iced coffee cans\n- Cough drops\n- Bandages & bottled water\n- Extra phone charger cable\n- shampoo extra\n- candy bar to suhwan\n-',
    updatedAt: 'Oct 12, 11:50',
  },
  {
    id: 'ms-note-2',
    title: 'want to play',
    body: '- Minesweeper (hard)\n- that stupid rhythm game on mute',
    updatedAt: 'Sep 13, 22:14',
  },
  {
    id: 'ms-note-3',
    title: '...',
    body: 'quiet hallways and late lights,\nkeeping every word inside.\nif the night gets way too cold,\nstill i’m here until you hold.',
    updatedAt: 'Oct 19, 01:42',
  },
   {
    id: 'ms-note-3',
    title: '<3',
    body: 'cat\n quiet',
    updatedAt: 'Oct 15, 01:42',
  },
];

export const MINSEOK_GALLERY_PHOTOS: PhotoItem[] = [
  {
    id: 'ms-photo-2',
    title: '',
    date: 'Oct 20 · 19:40',
    location: '',
    palette: ['#cbd5e1', '#94a3b8', '#475569'],
    dataUrl: resolveAssetUrl(
      '/assets/media/4b305bbba9ba2151b0e68931d2303492_9f35d319.jpg'
    ),
    favorite: true,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-13',
    title: '',
    date: 'Oct 19 · 16:05',
    location: '',
    palette: ['#0f172a', '#475569', '#bae6fd'],
    dataUrl: resolveAssetUrl('/assets/media/image_2f71bb48.png'),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-14',
    title: '',
    date: 'Oct 18 · 11:30',
    location: '',
    palette: ['#334155', '#94a3b8', '#e2e8f0'],
    dataUrl: resolveAssetUrl('/assets/media/image_34e6aa77.png'),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-10',
    title: '',
    date: 'Oct 10 · 23:40',
    location: '',
    palette: ['#be123c', '#fda4af', '#f5f5f4'],
    dataUrl: resolveAssetUrl('/assets/media/image_90f10aa1.png'),
    favorite: false,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-8',
    title: '',
    date: 'Sep 13 · 17:10',
    location: '',
    palette: ['#b45309', '#d97706', '#a8a29e'],
    dataUrl: resolveAssetUrl('/assets/media/image_2e5740ba.png'),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-4',
    title: '',
    date: 'Aug 20 · 14:10',
    location: '',
    palette: ['#78350f', '#92400e', '#d6d3d1'],
    dataUrl: resolveAssetUrl(
      '/assets/media/9ac0b778907103c0afe4df6f5aba9ebb_e8cb718c.jpg'
    ),
    favorite: false,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-3',
    title: '',
    date: 'Aug 13 · 15:22',
    location: '',
    palette: ['#7f1d1d', '#991b1b', '#1f2937'],
    dataUrl: resolveAssetUrl(
      '/assets/media/f929a65eb338cf7bc317cc33ded6b0d7_a3eb6b58.jpg'
    ),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-11',
    title: '',
    date: 'Jul 22 · 13:20',
    location: '',
    palette: ['#991b1b', '#d97706', '#e7e5e4'],
    dataUrl: resolveAssetUrl('/assets/media/image_18b40cbf.png'),
    favorite: true,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-1',
    title: '',
    date: 'Jul 14 · 21:14',
    location: '',
    palette: ['#f5ebe0', '#e3d5ca', '#d5bdaf'],
    dataUrl: resolveAssetUrl(
      '/assets/media/e56493ca2058be56006468988bba7aa0_2087155f.jpg'
    ),
    favorite: true,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-6',
    title: '',
    date: 'Jun 5 · 20:18',
    location: '',
    palette: ['#18181b', '#27272a', '#ea580c'],
    dataUrl: resolveAssetUrl(
      '/assets/media/e30c2fcfe5a4a21fd9f47ec82c7582d0_a0d77d67.jpg'
    ),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-5',
    title: '',
    date: 'Jun 2 · 22:05',
    location: '',
    palette: ['#44403c', '#78716c', '#d6d3d1'],
    dataUrl: resolveAssetUrl(
      '/assets/media/07729bac696f9bd979762f151ed8b653_33a1a0a5.jpg'
    ),
    favorite: false,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-9',
    title: '',
    date: 'May 30 · 17:55',
    location: '',
    palette: ['#365314', '#57534e', '#d6d3d1'],
    dataUrl: resolveAssetUrl('/assets/media/image_b5cbfff4.png'),
    favorite: false,
    caption: '',
    source: 'camera',
  },
  {
    id: 'ms-photo-12',
    title: '',
    date: 'May 23 · 13:24',
    location: '',
    palette: ['#57534e', '#a8a29e', '#fef3c7'],
    dataUrl: resolveAssetUrl('/assets/media/image_e32903d9.png'),
    favorite: false,
    caption: '',
    source: 'gallery',
  },
  {
    id: 'ms-photo-7',
    title: '',
    date: 'May 12 · 15:45',
    location: '',
    palette: ['#3f6212', '#78350f', '#a8a29e'],
    dataUrl: resolveAssetUrl('/assets/media/image_e56e31dc.png'),
    favorite: true,
    caption: '',
    source: 'camera',
  },
];

export const MINSEOK_CALL_LOGS: CallLogItem[] = [
  {
    id: 'ms-call-1',
    name: 'Kyu',
    number: '+82 10-9140-8821',
    status: 'Missed',
    time: '09:14',
    dateLabel: 'Monday',
  },
  {
    id: 'ms-call-2',
    name: 'Wooje',
    number: '+82 10-5504-3912',
    status: 'Outgoing',
    time: '00:08',
    dateLabel: 'Wednesday',
    durationLabel: '2m 14s',
  },
  {
    id: 'ms-call-3',
    name: 'Kwanghee',
    number: '+82 10-3902-7745',
    status: 'Outgoing',
    time: '15:10',
    dateLabel: 'Tuesday',
    durationLabel: 'No answer',
  },
  {
    id: 'ms-call-4',
    name: 'Jihoon',
    number: '+82 10-7712-4091',
    status: 'Incoming',
    time: '23:12',
    dateLabel: 'Tuesday',
    durationLabel: '1m 48s',
  },
];
