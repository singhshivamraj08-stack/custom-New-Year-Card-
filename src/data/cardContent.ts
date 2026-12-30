export type CardThemeId = 'ivory' | 'blush' | 'midnight';

export interface CardState {
  recipient: string;
  sender: string;
  coverNote: string;
  message: string;
  theme: CardThemeId;
}

export interface CardThemeConfig {
  id: CardThemeId;
  label: string;
  swatch: string;
  surfaceClass: string;
  headingClass: string;
  bodyClass: string;
  mutedClass: string;
  dividerClass: string;
  accentTextClass: string;
  lyricBoxClass: string;
  borderClass: string;
}

export interface SyncedLyricLine {
  time: number; // seconds
  text: string;
}

export const SHOP_NAME = 'The Cake Delight';
export const SHOP_TAGLINE = 'Happiness with Every bite';
export const CARD_YEAR = '2027';

export const BRAND_SONG_SRC = '/assets/aistudio/The_Cake_Delight_5899d0eb.mp3';
export const BRAND_SONG_TITLE = 'The Cake Delight — Happy New Year 2027';

export const HERO_CARD_IMAGE = '/src/assets/images/cake_delight_newyear_hero_1798642951053.jpg';

export const SYNCED_LYRICS: SyncedLyricLine[] = [
  { time: 0, text: 'The Cake Delight · Happiness with Every bite' },
  { time: 11.5, text: 'Nayi subah hai, naya saal hai, tere sang har pal kamaal hai…' },
  { time: 21.0, text: 'Kuch meethi yaadein, kuch pyari baatein, tere bina adhoori meri raatein…' },
  { time: 30.5, text: 'Teri muskaan mein mithaas hai, tere saath har din khaas hai…' },
  { time: 36.0, text: 'Jab cake ka pehla bite liya, dil ne bas tera naam liya…' },
  { time: 41.8, text: 'Happy New Year my love, har khushi ho tere naam…' },
  { time: 46.8, text: 'Ek mithaas ke sang pyaar rahe subah o shaam…' },
  { time: 51.8, text: 'Ek slice ho khushiyon ka, ek pal ho pyaar bhara…' },
  { time: 56.8, text: 'Har celebration ho special jab saath ho apna…' },
  { time: 62.0, text: 'Is naye saal mein kuch meetha ho jaaye…' },
  { time: 66.8, text: 'Apno ke sang har lamha yaadgaar ban jaaye…' },
  { time: 71.8, text: 'The Cake Delight · Happiness with Every bite · Happy New Year 2027!' },
  { time: 82.0, text: 'Wishing you love, joy & sweetness all through 2027…' },
];

export const DEFAULT_CARD_STATE: CardState = {
  recipient: 'My Special One',
  sender: 'The Cake Delight Family',
  coverNote: 'Naya Saal Mubarak',
  message:
    'Is naye saal 2027 mein dua hai ki aapki zindagi khushiyon, muskaan aur pyaar se mehak uthe. Jaise har cake ka pehla bite dil ko sukoon deta hai, waise hi is saal ka har pal aapke liye khaas aur meetha ho.',
  theme: 'ivory',
};

export const CARD_THEMES: Record<CardThemeId, CardThemeConfig> = {
  ivory: {
    id: 'ivory',
    label: 'Ivory Classic',
    swatch: '#FBF6EE',
    surfaceClass: 'bg-[#FBF6EE] paper-grain',
    headingClass: 'text-[#241A18]',
    bodyClass: 'text-[#3D2E2A]',
    mutedClass: 'text-[#766057]',
    dividerClass: 'bg-[#D4A853]/45',
    accentTextClass: 'text-[#8C6220]',
    lyricBoxClass: 'bg-[#F3E9DA]/80 border-[#D4A853]/30 text-[#5B3E2B]',
    borderClass: 'border-[#D4A853]/45',
  },
  blush: {
    id: 'blush',
    label: 'Rose Blush',
    swatch: '#F8ECEB',
    surfaceClass: 'bg-[#F8ECEB] paper-grain',
    headingClass: 'text-[#2E1A1D]',
    bodyClass: 'text-[#4A2E32]',
    mutedClass: 'text-[#846266]',
    dividerClass: 'bg-[#C87D7B]/45',
    accentTextClass: 'text-[#96494B]',
    lyricBoxClass: 'bg-[#F1DDD9]/80 border-[#C87D7B]/35 text-[#66363A]',
    borderClass: 'border-[#C87D7B]/45',
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight Gold',
    swatch: '#1E1621',
    surfaceClass: 'bg-[#1D1620]',
    headingClass: 'text-[#F8F1E5]',
    bodyClass: 'text-[#DFD2C3]',
    mutedClass: 'text-[#AE9B8C]',
    dividerClass: 'bg-[#D4A853]/35',
    accentTextClass: 'text-[#E5C178]',
    lyricBoxClass: 'bg-[#291F2D]/90 border-[#D4A853]/25 text-[#EAD3A0]',
    borderClass: 'border-[#D4A853]/35',
  },
};

export function encodeCardToUrl(state: CardState): string {
  const params = new URLSearchParams();
  params.set('to', state.recipient.trim() || DEFAULT_CARD_STATE.recipient);
  params.set('from', state.sender.trim() || DEFAULT_CARD_STATE.sender);
  params.set('note', state.coverNote.trim() || DEFAULT_CARD_STATE.coverNote);
  params.set('msg', state.message.trim() || DEFAULT_CARD_STATE.message);
  params.set('theme', state.theme);

  const url = new URL(window.location.href);
  url.search = '';
  url.hash = params.toString();
  return url.toString();
}

export function decodeCardFromUrl(): CardState {
  try {
    const rawHash = window.location.hash.replace(/^#/, '');
    const rawSearch = window.location.search.replace(/^\?/, '');
    const paramString = rawHash.includes('=') ? rawHash : rawSearch;
    if (!paramString) return DEFAULT_CARD_STATE;

    const params = new URLSearchParams(paramString);
    const themeParam = params.get('theme');

    const validTheme: CardThemeId =
      themeParam === 'ivory' || themeParam === 'blush' || themeParam === 'midnight'
        ? themeParam
        : DEFAULT_CARD_STATE.theme;

    return {
      recipient: params.get('to') || DEFAULT_CARD_STATE.recipient,
      sender: params.get('from') || DEFAULT_CARD_STATE.sender,
      coverNote: params.get('note') || DEFAULT_CARD_STATE.coverNote,
      message: params.get('msg') || DEFAULT_CARD_STATE.message,
      theme: validTheme,
    };
  } catch {
    return DEFAULT_CARD_STATE;
  }
}
