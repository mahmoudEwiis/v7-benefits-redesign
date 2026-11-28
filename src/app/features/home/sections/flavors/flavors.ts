import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PRODUCT_LINES } from '../../../../core/data/site-content';
import { ScrollService } from '../../../../core/services/scroll.service';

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
        // getBoundingClientRect on a single element is cheap and layout is clean here
        // (no writes happen before this read within the frame).
        const rect = el.getBoundingClientRect();
        const travel = Math.max(1, rect.height - vh);
        const progress = Math.min(0.999, Math.max(0, -rect.top / travel));
        const next = Math.floor(progress * this.flavors.length);
        if (next !== this.index()) this.index.set(next);
      });
      destroyRef.onDestroy(stop);
    });
  }
}
