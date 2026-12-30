import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BRAND_SONG_TITLE, SHOP_TAGLINE } from '../data/cardContent';

interface MusicBarProps {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onVolumeChange: (val: number) => void;
  onSeek: (time: number) => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
}

export function MusicBar({
  isPlaying,
  isMuted,
  volume,
  currentTime,
  duration,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  onSeek,
}: MusicBarProps) {
  const safeDuration = duration > 0 ? duration : 1;

  return (
    <div
      className="w-full max-w-4xl mx-auto rounded-xl border border-[#D4A853]/25 bg-[#1C1520]/85 backdrop-blur-md px-4 py-3 sm:px-5 no-print"
      aria-label="The Cake Delight New Year song player"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-5">
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause song' : 'Play song'}
            className="w-10 h-10 shrink-0 rounded-full bg-[#D4A853] text-[#141016] flex items-center justify-center hover:bg-[#E5C178] transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-[1px]" />}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-[#F6EFE4] truncate">
                {BRAND_SONG_TITLE}
              </span>
              <span className="inline-flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
                <span
                  className={`w-[2px] h-full bg-[#D4A853] rounded-full ${isPlaying ? 'eq-bar' : 'eq-bar-paused'}`}
                  style={{ animationDelay: '0ms' }}
                />
                <span
                  className={`w-[2px] h-full bg-[#D4A853] rounded-full ${isPlaying ? 'eq-bar' : 'eq-bar-paused'}`}
                  style={{ animationDelay: '180ms' }}
                />
                <span
                  className={`w-[2px] h-full bg-[#D4A853] rounded-full ${isPlaying ? 'eq-bar' : 'eq-bar-paused'}`}
                  style={{ animationDelay: '340ms' }}
                />
              </span>
            </div>
            <p className="font-display italic text-xs text-[#CBB8AA] truncate">
              {SHOP_TAGLINE}
            </p>
          </div>
        </div>

        {/* Sleek playback progress scrubber */}
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <span className="text-[11px] text-[#BDA99B] tabular-nums shrink-0 w-8 text-right">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={safeDuration}
            step={0.1}
            value={Math.min(currentTime, safeDuration)}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            aria-label="Song progress"
            className="flex-1 min-w-0 accent-[#D4A853] cursor-pointer"
          />
          <span className="text-[11px] text-[#BDA99B] tabular-nums shrink-0 w-8">
            {formatTime(duration)}
          </span>
        </div>

        {/* Volume control */}
        <div className="flex items-center gap-1.5 shrink-0 justify-end">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="p-2 text-[#D8C7B8] hover:text-[#E5C178] transition-colors cursor-pointer"
          >
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Song volume"
            className="w-16 sm:w-20 accent-[#D4A853] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
