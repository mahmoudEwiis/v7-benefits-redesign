import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ScrollService } from '../../../core/services/scroll.service';
import { AnchorScroll } from '../../../core/services/anchor-scroll';
import { I18n } from '../../../core/i18n/i18n';
import { UI } from '../../../core/i18n/ui-strings';

/** Ring circumference for r = 22 (2πr). */
const RING = 138.23;

/**
 * Floating "back to top" button with a scroll-progress ring.
 * Appears after the first viewport; the ring is updated by writing the
 * stroke offset directly each frame (no change detection while scrolling).
 */
@Component({
  selector: 'app-back-to-top',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './back-to-top.html',
  styleUrl: './back-to-top.scss',
  host: { '[class.is-visible]': 'visible()' },
})
export class BackToTop {
  private readonly scroll = inject(ScrollService);
  private readonly anchors = inject(AnchorScroll);
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;
  protected readonly ring = RING;
  protected readonly visible = signal(false);
  private readonly progress = viewChild.required<ElementRef<SVGCircleElement>>('progress');

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let last = '';
      const stop = this.scroll.onFrame(({ y, vh, progress }) => {
        const show = y > vh * 0.9;
        if (show !== this.visible()) this.visible.set(show);
        const offset = (RING * (1 - progress)).toFixed(1);
        if (offset !== last) {
          last = offset;
          this.progress().nativeElement.style.strokeDashoffset = offset;
        }
      });
      destroyRef.onDestroy(stop);
    });
  }

  protected toTop(): void {
    this.anchors.scrollTo('top');
    (document.querySelector('.brand') as HTMLElement | null)?.focus({ preventScroll: true });
  }
}
