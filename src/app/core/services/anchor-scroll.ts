import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, inject } from '@angular/core';
import { MotionService } from './motion.service';

/**
 * In-page anchors (`href="#about"`) resolve against `<base href="/">`, so the
 * browser would navigate to `/#about` and leave `/ar` or `/en`. This service
 * intercepts same-page hash links once, app-wide, and scrolls smoothly to the
 * target instead (the fixed header is accounted for by `scroll-padding-top`).
 */
@Injectable({ providedIn: 'root' })
export class AnchorScroll {
  private readonly document = inject(DOCUMENT);
  private readonly motion = inject(MotionService);

  init(): void {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href')!.slice(1);
      event.preventDefault();
      this.scrollTo(id);
    };
    this.document.addEventListener('click', onClick);
    inject(DestroyRef).onDestroy(() => this.document.removeEventListener('click', onClick));
  }

  scrollTo(id: string): void {
    const view = this.document.defaultView;
    if (!view) return;
    const behavior: ScrollBehavior = this.motion.reduced() ? 'auto' : 'smooth';
    const target = id && id !== 'top' ? this.document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior, block: 'start' });
    else view.scrollTo({ top: 0, behavior });

    // Keep the fragment in the URL for sharing without triggering navigation.
    const url = new URL(view.location.href);
    url.hash = id && id !== 'top' ? id : '';
    view.history.replaceState(view.history.state, '', url);
    if (target instanceof HTMLElement && id === 'main') target.focus({ preventScroll: true });
  }
}
