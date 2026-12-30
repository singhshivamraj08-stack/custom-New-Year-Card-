import { BRAND_SONG_SRC, SYNCED_LYRICS } from '../data/cardContent';

export interface SongPlaybackState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  lyricIndex: number;
}

type PlaybackListener = (state: SongPlaybackState) => void;

function findLyricIndex(time: number): number {
  let idx = 0;
  for (let i = 0; i < SYNCED_LYRICS.length; i++) {
    if (time >= SYNCED_LYRICS[i].time) {
      idx = i;
    } else {
      break;
    }
  }
  return idx;
}

export class BrandSongPlayer {
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<PlaybackListener>();
  private volume = 0.8;
  private isMuted = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(BRAND_SONG_SRC);
      el.loop = true;
      el.preload = 'auto';
      el.volume = this.isMuted ? 0 : this.volume;

      el.addEventListener('play', () => this.emit());
      el.addEventListener('pause', () => this.emit());
      el.addEventListener('timeupdate', () => this.emit());
      el.addEventListener('loadedmetadata', () => this.emit());
      el.addEventListener('ended', () => this.emit());

      this.audio = el;
    }
    return this.audio;
  }

  subscribe(listener: PlaybackListener): () => void {
    this.listeners.add(listener);
    this.ensureAudio();
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private getState(): SongPlaybackState {
    const currentTime = this.audio?.currentTime ?? 0;
    const rawDuration = this.audio?.duration;
    const duration = Number.isFinite(rawDuration) && rawDuration ? rawDuration : 0;
    return {
      isPlaying: Boolean(this.audio && !this.audio.paused),
      currentTime,
      duration,
      lyricIndex: findLyricIndex(currentTime),
    };
  }

  private emit() {
    const snapshot = this.getState();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  play() {
    const el = this.ensureAudio();
    if (!el) return;
    el.volume = this.isMuted ? 0 : this.volume;
    void el.play().catch(() => {
      this.emit();
    });
  }

  pause() {
    this.audio?.pause();
  }

  toggle() {
    const el = this.ensureAudio();
    if (!el) return;
    if (el.paused) {
      this.play();
    } else {
      this.pause();
    }
  }

  seek(time: number) {
    const el = this.ensureAudio();
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    el.currentTime = Math.max(0, Math.min(el.duration, time));
    this.emit();
  }

  restartAndPlay() {
    const el = this.ensureAudio();
    if (!el) return;
    el.currentTime = 0;
    this.play();
  }

  setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.audio) {
      this.audio.volume = this.isMuted ? 0 : this.volume;
    }
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.audio) {
      this.audio.volume = this.isMuted ? 0 : this.volume;
    }
  }

  dispose() {
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
  }
}

export const brandSongPlayer = new BrandSongPlayer();
