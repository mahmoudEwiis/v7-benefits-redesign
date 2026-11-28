import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/** Tracks the user's `prefers-reduced-motion` preference. */
@Injectable({ providedIn: 'root' })
export class MotionService {
  readonly reduced = signal(false);

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID)) || typeof matchMedia !== 'function') return;
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    this.reduced.set(query.matches);
    query.addEventListener('change', (e) => this.reduced.set(e.matches));
  }
}
