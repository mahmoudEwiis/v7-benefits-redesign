import { DestroyRef, Injectable, NgZone, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface ScrollFrame {
  /** Current vertical scroll offset in px. */
  y: number;
  /** Viewport height in px. */
  vh: number;
  /** Whole-page progress, 0..1. */
  progress: number;
  /** Smoothed scroll velocity (px per frame). */
  velocity: number;
}

type FrameListener = (frame: ScrollFrame) => void;

/**
 * Single source of truth for scroll position.
 *
 * One passive `scroll` listener + one requestAnimationFrame per frame for the
 * whole app. Heavy consumers (the animated can) subscribe imperatively and
 * write CSS variables directly, so scrolling never triggers change detection.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly zone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly listeners = new Set<FrameListener>();

  private ticking = false;
  private request = () => {};
  private lastY = 0;
  private velocity = 0;

  /** Lightweight UI state for templates (only changes when crossing the threshold). */
  readonly scrolled = signal(false);

  constructor() {
    if (!this.isBrowser) return;
    this.zone.runOutsideAngular(() => {
      const request = (this.request = () => {
        if (this.ticking) return;
        this.ticking = true;
        requestAnimationFrame(this.flush);
      });
      addEventListener('scroll', request, { passive: true });
      addEventListener('resize', request, { passive: true });
      inject(DestroyRef).onDestroy(() => {
        removeEventListener('scroll', request);
        removeEventListener('resize', request);
      });
      request();
    });
  }

  /** Register a per-frame callback. Returns an unsubscribe function. */
  onFrame(listener: FrameListener): () => void {
    this.listeners.add(listener);
    if (this.isBrowser) listener(this.snapshot());
    return () => this.listeners.delete(listener);
  }

  snapshot(): ScrollFrame {
    const y = scrollY;
    const vh = innerHeight;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    return { y, vh, progress: Math.min(1, Math.max(0, y / max)), velocity: this.velocity };
  }

  private readonly flush = () => {
    this.ticking = false;
    const frame = this.snapshot();
    this.velocity = this.velocity * 0.8 + (frame.y - this.lastY) * 0.2;
    frame.velocity = this.velocity;
    this.lastY = frame.y;

    const isScrolled = frame.y > 24;
    if (isScrolled !== this.scrolled()) this.zone.run(() => this.scrolled.set(isScrolled));

    for (const listener of this.listeners) listener(frame);

    // Keep ticking briefly after the last scroll event so velocity-based
    // effects can settle back to rest, then go fully idle.
    if (Math.abs(this.velocity) > 0.05) this.request();
    else this.velocity = 0;
  };
}
