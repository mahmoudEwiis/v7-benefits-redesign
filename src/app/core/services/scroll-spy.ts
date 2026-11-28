import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

/**
 * Tracks which page section is under the reading line (35% from the top of
 * the viewport) with a single IntersectionObserver: no scroll listeners and no
 * layout reads.
 */
@Injectable({ providedIn: 'root' })
export class ScrollSpy {
  private readonly document = inject(DOCUMENT);
  private observer?: IntersectionObserver;
  private readonly visible = new Set<string>();
  private order: string[] = [];

  /** Id of the active section, or null (e.g. while on the hero). */
  readonly active = signal<string | null>(null);

  /** Start (or restart) watching the given section ids, in page order. */
  watch(ids: string[]): void {
    const view = this.document.defaultView;
    if (!view || !('IntersectionObserver' in view)) return;
    this.observer?.disconnect();
    this.visible.clear();
    this.order = ids;

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.visible.add(entry.target.id);
          else this.visible.delete(entry.target.id);
        }
        // If two sections touch the line, the later one wins.
        const current = [...this.order].reverse().find((id) => this.visible.has(id)) ?? null;
        if (current !== this.active()) this.active.set(current);
      },
      { rootMargin: '-35% 0px -64% 0px' },
    );

    for (const id of ids) {
      const el = this.document.getElementById(id);
      if (el) this.observer.observe(el);
    }
  }

  stop(): void {
    this.observer?.disconnect();
    this.visible.clear();
    this.active.set(null);
  }
}
