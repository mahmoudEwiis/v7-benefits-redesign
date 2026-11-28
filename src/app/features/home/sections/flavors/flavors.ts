import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, PLATFORM_ID, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { I18n } from '../../../../core/i18n/i18n';
import { UI } from '../../../../core/i18n/ui-strings';
import { isPlatformBrowser } from '@angular/common';
import { PRODUCT_LINES } from '../../../../core/data/site-content';
import { ScrollService } from '../../../../core/services/scroll.service';
import { LOOK_AHEAD } from '../../../can/can-stops';

/**
 * Pinned "flavor carousel": the section is N viewports tall and its stage is
 * sticky. Each step is an empty marker that tells the scroll can which flavor
 * to wear; this component only tracks the active index for the copy.
 */
@Component({
  selector: 'app-flavors',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './flavors.html',
  styleUrl: './flavors.scss',
  host: { '[style.--steps]': 'flavors.length' },
})
export class Flavors {
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;
  private readonly scroll = inject(ScrollService);
  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');

  protected readonly flavors = PRODUCT_LINES[0].flavors;
  protected readonly index = signal(0);
  protected readonly active = computed(() => this.flavors[this.index()]);

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const el = this.section().nativeElement;
      const stop = this.scroll.onFrame(({ vh }) => {
        // Each step is exactly one viewport tall. Use the same 35% look-ahead
        // as the scroll can (flavorAt) so the copy and the can swap together.
        const top = el.getBoundingClientRect().top;
        const raw = Math.floor((-top + vh * LOOK_AHEAD) / vh);
        const next = Math.min(this.flavors.length - 1, Math.max(0, raw));
        if (next !== this.index()) this.index.set(next);
      });
      destroyRef.onDestroy(stop);
    });
  }
}
