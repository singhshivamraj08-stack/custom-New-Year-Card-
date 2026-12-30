import { useState } from 'react';
import { Gift, Heart, Music, PencilLine, RotateCcw, Share2 } from 'lucide-react';
import {
  BRAND_SONG_TITLE,
  CARD_THEMES,
  CARD_YEAR,
  HERO_CARD_IMAGE,
  SHOP_NAME,
  SHOP_TAGLINE,
  SYNCED_LYRICS,
  type CardState,
} from '../data/cardContent';

interface AnimatedGreetingCardProps {
  card: CardState;
  isOpen: boolean;
  isOpening: boolean;
  isPlaying: boolean;
  lyricIndex: number;
  onOpen: () => void;
  onClose: () => void;
  onCelebrate: () => void;
  onJumpToEditor: () => void;
  onShare: () => void;
}

export function AnimatedGreetingCard({
  card,
  isOpen,
  isOpening,
  isPlaying,
  lyricIndex,
  onOpen,
  onClose,
  onCelebrate,
  onJumpToEditor,
  onShare,
}: AnimatedGreetingCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const theme = CARD_THEMES[card.theme];

  const currentLyric =
    SYNCED_LYRICS[lyricIndex % SYNCED_LYRICS.length]?.text ?? SYNCED_LYRICS[0].text;

  const displayRecipient = card.recipient.trim() || 'My Special One';
  const displaySender = card.sender.trim() || 'The Cake Delight Family';
  const displayCoverNote = card.coverNote.trim() || 'Naya Saal Mubarak';

  return (
    <section
      id="card-stage"
      className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6"
      aria-label="Interactive New Year greeting card"
    >
      {!isOpen ? (
        /* ---------- CLOSED: 3D Wax-Sealed Luxury Envelope ---------- */
        <div className="flex flex-col items-center justify-center py-6 sm:py-10">
          <div className="envelope-perspective w-full max-w-[540px]">
            <div
              onClick={onOpen}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpen();
                }
              }}
              aria-label={`Open New Year card for ${displayRecipient}`}
              className={`envelope-body-exit relative w-full aspect-[16/11] rounded-2xl cursor-pointer select-none shadow-[0_32px_70px_-18px_rgba(0,0,0,0.75)] ${
                isOpening ? 'opacity-0 translate-y-10 scale-95' : 'opacity-100 translate-y-0 scale-100'
              }`}
            >
              {/* Envelope back interior */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3C1E26] via-[#2A151B] to-[#1D0F14] border border-[#D4A853]/35 overflow-hidden">
                {/* Inner soft ivory letter peeking up slightly during opening */}
                <div
                  className={`absolute left-6 right-6 bottom-5 top-8 rounded-lg bg-[#FBF6EE] shadow-md transition-transform duration-700 ease-out flex items-start justify-center pt-5 ${
                    isOpening ? '-translate-y-16' : 'translate-y-2'
                  }`}
                >
                  <span className="font-display italic text-lg sm:text-xl text-[#8C6220]">
                    Happy New Year {CARD_YEAR}
                  </span>
                </div>

                {/* Envelope diagonal pocket shadows */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top right, #4A232D 49.4%, transparent 50%), linear-gradient(to top left, #431F29 49.4%, transparent 50%)',
                    opacity: 0.96,
                  }}
                />

                {/* Bottom folded pocket triangle for tactile crispness */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[62%]"
                  style={{
                    background: 'linear-gradient(180deg, #562834 0%, #3E1B24 100%)',
                    clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)',
                    borderTop: '1px solid rgba(212,168,83,0.22)',
                  }}
                />

                {/* Recipient inscription on lower pocket */}
                <div className="absolute inset-x-6 bottom-5 sm:bottom-7 z-10 text-center pointer-events-none">
                  <p className="text-xs tracking-wide text-[#E5C178]/85 mb-1">
                    {displayCoverNote} · {CARD_YEAR}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-medium text-[#FBF6EE] truncate">
                    For {displayRecipient}
                  </p>
                  <p className="font-display italic text-sm text-[#D8C2B4] mt-1">
                    {SHOP_NAME} — {SHOP_TAGLINE}
                  </p>
                </div>

                {/* Fine inner gold border line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-2.5 rounded-xl border border-[#D4A853]/25 pointer-events-none"
                />
              </div>

              {/* 3D Animated Top Flap */}
              <div
                aria-hidden="true"
                className={`envelope-flap absolute inset-x-0 top-0 h-[56%] z-20 pointer-events-none ${
                  isOpening ? 'envelope-flap-open' : ''
                }`}
              >
                <div
                  className="w-full h-full rounded-t-2xl"
                  style={{
                    background: 'linear-gradient(180deg, #5D2C39 0%, #441F29 100%)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.42))',
                  }}
                />
              </div>

              {/* Embossed Antique Gold Wax Seal Button */}
              <div
                className={`seal-idle absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 z-30 w-18 h-18 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-opacity duration-300 ${
                  isOpening ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
                style={{
                  background:
                    'radial-gradient(circle at 32% 30%, #F1D899 0%, #D4A853 46%, #966B22 100%)',
                  boxShadow:
                    '0 10px 26px rgba(0,0,0,0.5), inset 0 2px 3px rgba(255,250,235,0.6), inset 0 -4px 8px rgba(78,50,10,0.5)',
                }}
              >
                <div className="w-[78%] h-[78%] rounded-full border border-[#5B3D12]/40 flex flex-col items-center justify-center text-[#2C1C0A]">
                  <span className="font-display text-lg font-semibold leading-none tracking-wider">
                    TCD
                  </span>
                  <span className="text-[10px] font-medium tracking-widest mt-0.5 leading-none">
                    {CARD_YEAR}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={onOpen}
              className="px-7 py-3 rounded-lg bg-[#D4A853] text-[#141016] text-sm font-semibold hover:bg-[#E5C178] transition-colors shadow-[0_10px_28px_-8px_rgba(212,168,83,0.45)] cursor-pointer whitespace-nowrap"
            >
              Open Your Card
            </button>
            <p className="text-xs text-[#BDA99B] text-center">
              Tap the seal to unfold the greeting and play the song
            </p>
          </div>
        </div>
      ) : (
        /* ---------- OPEN: Two-Panel Luxury Greeting Card Spread ---------- */
        <div className="card-reveal py-4 sm:py-6">
          <article
            className={`print-card relative w-full rounded-2xl border ${theme.borderClass} ${theme.surfaceClass} shadow-[0_36px_90px_-24px_rgba(0,0,0,0.8)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch`}
          >
            {/* Left Panel: Bespoke New Year Cake Artwork & Branding */}
            <div className="relative lg:col-span-5 min-h-[340px] sm:min-h-[420px] lg:min-h-[540px] overflow-hidden bg-[#1B141A]">
              {!imgFailed ? (
                <img
                  src={HERO_CARD_IMAGE}
                  alt="Artisan New Year celebration cake decorated with edible gold leaf and sparklers from The Cake Delight"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#3C1E26] via-[#24161D] to-[#141016] flex flex-col items-center justify-center p-8 text-center">
                  <Gift className="w-12 h-12 text-[#D4A853] mb-3" />
                  <p className="font-display text-3xl text-[#FBF6EE]">{SHOP_NAME}</p>
                  <p className="font-display italic text-base text-[#E5C178] mt-1">{SHOP_TAGLINE}</p>
                </div>
              )}

              {/* Measured bottom scrim for crisp white editorial legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#120C10]/90 via-[#120C10]/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-left">
                <p className="text-xs text-[#E7C67F] tracking-wide mb-1.5">
                  {SHOP_NAME} <span aria-hidden="true">·</span> Edition {CARD_YEAR}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FBF6EE] leading-tight text-balance">
                  Happy New Year {CARD_YEAR}
                </h2>
                <p className="font-display italic text-base sm:text-lg text-[#EAD9C8] mt-1">
                  {SHOP_TAGLINE}
                </p>
              </div>
            </div>

            {/* Right Panel: Heartfelt Editable Letter & Synced Song Lyric */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between card-inner-fade">
              <div>
                <div className="flex items-center justify-between gap-4 pb-5">
                  <p className={`text-xs tracking-wide ${theme.mutedClass}`}>
                    {displayCoverNote} <span aria-hidden="true">·</span> {CARD_YEAR}
                  </p>
                  <Heart className={`w-4 h-4 shrink-0 ${theme.accentTextClass}`} aria-hidden="true" />
                </div>

                <div className={`h-px w-full ${theme.dividerClass}`} />

                <div className="mt-7 sm:mt-8">
                  <p className={`font-display text-2xl sm:text-3xl font-medium ${theme.headingClass}`}>
                    Dear {displayRecipient},
                  </p>

                  <p
                    className={`mt-5 font-display text-xl sm:text-[23px] leading-[1.6] whitespace-pre-line ${theme.bodyClass}`}
                  >
                    {card.message.trim() || 'Wishing you a joyful and sweet New Year 2027!'}
                  </p>
                </div>

                {/* Synced Lyric Line from The Cake Delight song */}
                <div
                  className={`mt-8 rounded-xl border px-4 py-3.5 ${theme.lyricBoxClass}`}
                  aria-live="polite"
                >
                  <div className="flex items-center gap-2 text-xs opacity-80 mb-1">
                    <Music className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {BRAND_SONG_TITLE}
                      {isPlaying ? ' · Playing' : ' · Paused'}
                    </span>
                  </div>
                  <p
                    key={lyricIndex}
                    className="lyric-fade font-display italic text-lg sm:text-xl leading-snug"
                  >
                    “{currentLyric}”
                  </p>
                </div>
              </div>

              <div className="mt-9 pt-6 border-t border-current/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className={`text-xs ${theme.mutedClass}`}>With love & sweetness,</p>
                  <p className={`font-display italic text-2xl sm:text-[26px] font-medium mt-0.5 ${theme.headingClass}`}>
                    {displaySender}
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className={`font-display text-base font-semibold ${theme.accentTextClass}`}>
                    {SHOP_NAME}
                  </p>
                  <p className={`font-display italic text-xs ${theme.mutedClass}`}>{SHOP_TAGLINE}</p>
                </div>
              </div>
            </div>
          </article>

          {/* Action Bar below open card */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 no-print">
            <button
              type="button"
              onClick={onCelebrate}
              className="px-4 py-2.5 rounded-lg bg-[#D4A853] text-[#141016] text-xs sm:text-sm font-semibold hover:bg-[#E5C178] transition-colors cursor-pointer whitespace-nowrap"
            >
              Celebrate Again
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-[#D4A853]/35 bg-[#1D1620]/80 text-[#F2E9DC] text-xs sm:text-sm font-medium hover:border-[#D4A853]/70 transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay Envelope
            </button>
            <button
              type="button"
              onClick={onJumpToEditor}
              className="px-4 py-2.5 rounded-lg border border-[#D4A853]/35 bg-[#1D1620]/80 text-[#F2E9DC] text-xs sm:text-sm font-medium hover:border-[#D4A853]/70 transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <PencilLine className="w-3.5 h-3.5" />
              Edit Name & Message
            </button>
            <button
              type="button"
              onClick={onShare}
              className="px-4 py-2.5 rounded-lg border border-[#D4A853]/35 bg-[#1D1620]/80 text-[#F2E9DC] text-xs sm:text-sm font-medium hover:border-[#D4A853]/70 transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Card
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
