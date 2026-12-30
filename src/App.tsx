import { useEffect, useRef, useState } from 'react';
import { brandSongPlayer } from './audio/hindiMelodyEngine';
import { AnimatedGreetingCard } from './components/AnimatedGreetingCard';
import { CardEditor } from './components/CardEditor';
import { CelebrationCanvas } from './components/CelebrationCanvas';
import { MusicBar } from './components/MusicBar';
import {
  CARD_YEAR,
  SHOP_NAME,
  SHOP_TAGLINE,
  decodeCardFromUrl,
  encodeCardToUrl,
  type CardState,
} from './data/cardContent';

export default function App() {
  const [card, setCard] = useState<CardState>(() => decodeCardFromUrl());
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [lyricIndex, setLyricIndex] = useState(0);

  const [copiedState, setCopiedState] = useState<'link' | 'whatsapp' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  useEffect(() => {
    brandSongPlayer.setVolume(volume);
    const unsub = brandSongPlayer.subscribe((state) => {
      setIsPlaying(state.isPlaying);
      setCurrentTime(state.currentTime);
      setDuration(state.duration);
      setLyricIndex(state.lyricIndex);
    });
    return () => {
      unsub();
      if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      brandSongPlayer.dispose();
    };
    // Initial audio setup only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep browser URL hash updated softly as user edits (without spamming history)
  useEffect(() => {
    try {
      const encoded = encodeCardToUrl(card);
      const urlObj = new URL(encoded);
      window.history.replaceState(null, '', urlObj.hash);
    } catch {
      // Ignore if environment blocks replaceState
    }
  }, [card]);

  const handleOpenCard = () => {
    if (isOpening || isCardOpen) return;
    setIsOpening(true);
    setBurstTrigger((n) => n + 1);
    brandSongPlayer.restartAndPlay();

    openTimerRef.current = window.setTimeout(() => {
      setIsCardOpen(true);
      setIsOpening(false);
    }, 560);
  };

  const handleCloseCard = () => {
    setIsCardOpen(false);
    setIsOpening(false);
  };

  const handleCelebrate = () => {
    setBurstTrigger((n) => n + 1);
    if (!isPlaying) {
      brandSongPlayer.play();
    }
  };

  const handleChangeCard = (patch: Partial<CardState>) => {
    setCard((prev) => ({ ...prev, ...patch }));
  };

  const handleTogglePlay = () => {
    brandSongPlayer.toggle();
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    brandSongPlayer.setMuted(next);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    if (val > 0 && isMuted) {
      setIsMuted(false);
      brandSongPlayer.setMuted(false);
    }
    brandSongPlayer.setVolume(val);
  };

  const handleSeek = (time: number) => {
    brandSongPlayer.seek(time);
  };

  const copyTextSafely = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyLink = async () => {
    const shareUrl = encodeCardToUrl(card);
    const ok = await copyTextSafely(shareUrl);
    if (ok) {
      setCopiedState('link');
      showToast('Shareable greeting link copied!');
      window.setTimeout(() => setCopiedState(null), 2400);
    } else {
      showToast('Unable to copy automatically. Copy the URL from your address bar.');
    }
  };

  const handleCopyWhatsApp = async () => {
    const shareUrl = encodeCardToUrl(card);
    const text = `Happy New Year ${CARD_YEAR}, ${card.recipient || 'dear'}! ${SHOP_NAME} (${SHOP_TAGLINE}) ki taraf se ek khaas musical greeting card aapke liye:\n\n${shareUrl}`;
    const ok = await copyTextSafely(text);
    if (ok) {
      setCopiedState('whatsapp');
      showToast('WhatsApp message & card link copied!');
      window.setTimeout(() => setCopiedState(null), 2400);
    } else {
      showToast('Unable to copy message right now.');
    }
  };

  const handlePrint = () => {
    if (!isCardOpen) {
      setIsCardOpen(true);
      window.setTimeout(() => window.print(), 250);
    } else {
      window.print();
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <CelebrationCanvas burstTrigger={burstTrigger} />

      {/* Top Bar: Clean 3-zone contract */}
      <header className="relative z-20 w-full border-b border-[#D4A853]/15 bg-[#141016]/80 backdrop-blur-md no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#card-stage"
            className="font-display text-2xl font-semibold tracking-tight text-[#FBF6EE] whitespace-nowrap shrink-0"
          >
            {SHOP_NAME}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm text-[#D8C7B8]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('card-stage')}
              className="hover:text-[#E5C178] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Card
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('personalize')}
              className="hover:text-[#E5C178] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Personalize
            </button>
          </nav>

          <button
            type="button"
            onClick={handleCopyLink}
            className="px-4 py-2 rounded-lg bg-[#D4A853] text-[#141016] text-xs font-semibold hover:bg-[#E5C178] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Share Card
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        {/* Hero Shop Branding Lockup */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-4 text-center no-print">
          <p className="text-xs text-[#E5C178] tracking-wide mb-2.5">
            Happy New Year {CARD_YEAR} <span aria-hidden="true">·</span> Musical Greeting Edition
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#FBF6EE] leading-[1.08] tracking-tight text-balance">
            {SHOP_NAME}
          </h1>
          <p className="font-display italic text-xl sm:text-2xl text-[#E5C178] mt-2">
            {SHOP_TAGLINE}
          </p>
        </section>

        {/* Centerpiece Interactive Animated Card */}
        <AnimatedGreetingCard
          card={card}
          isOpen={isCardOpen}
          isOpening={isOpening}
          isPlaying={isPlaying}
          lyricIndex={lyricIndex}
          onOpen={handleOpenCard}
          onClose={handleCloseCard}
          onCelebrate={handleCelebrate}
          onJumpToEditor={() => scrollToSection('personalize')}
          onShare={handleCopyLink}
        />

        {/* Single-Track Song Player Bar */}
        <div className="px-4 sm:px-6 mt-6">
          <MusicBar
            isPlaying={isPlaying}
            isMuted={isMuted}
            volume={volume}
            currentTime={currentTime}
            duration={duration}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onVolumeChange={handleVolumeChange}
            onSeek={handleSeek}
          />
        </div>

        {/* Editable Name & Message Studio */}
        <CardEditor
          card={card}
          copiedState={copiedState}
          onChangeCard={handleChangeCard}
          onCopyLink={handleCopyLink}
          onCopyWhatsApp={handleCopyWhatsApp}
          onPrint={handlePrint}
        />
      </main>

      {/* Quiet Refined Footer */}
      <footer className="relative z-10 border-t border-[#D4A853]/15 py-8 px-4 sm:px-6 no-print">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89487]">
          <p className="font-display text-lg text-[#F0E5D6]">
            {SHOP_NAME}{' '}
            <span className="italic text-[#D4A853] ml-1.5">{SHOP_TAGLINE}</span>
          </p>
          <p>
            Happy New Year {CARD_YEAR} <span aria-hidden="true">·</span> Crafted with sweetness
          </p>
        </div>
      </footer>

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[#241A24] border border-[#D4A853]/45 text-xs sm:text-sm text-[#FBF6EE] shadow-2xl whitespace-nowrap no-print"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
