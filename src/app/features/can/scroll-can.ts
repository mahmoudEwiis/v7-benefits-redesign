import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Can, LABEL_WIDTH } from './can';
import { ALL_FLAVORS } from '../../core/data/site-content';
import { ScrollFrame, ScrollService } from '../../core/services/scroll.service';

/** Label travel per scrolled pixel. ~0.55 gives one full turn every ~1150px. */
const SPIN_RATIO = 0.55;

/**
 * Fixed, pointer-transparent stage that hosts the hero can and drives it from
 * scroll. All per-frame work writes CSS custom properties directly on the host
 * element (no Angular change detection, no layout reads inside the frame).
 */
@Component({
  selector: 'app-scroll-can',
  imports: [Can],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './scroll-can.html',
  styleUrl: './scroll-can.scss',
  host: { 'aria-hidden': 'true' },
})
export class ScrollCan {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly scroll = inject(ScrollService);

  protected readonly flavor = signal(ALL_FLAVORS[0]);

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const stop = this.scroll.onFrame((frame) => this.render(frame));
      destroyRef.onDestroy(stop);
    });
  }

  private render({ y }: ScrollFrame): void {
    const spin = (y * SPIN_RATIO) % LABEL_WIDTH;
    this.host.style.setProperty('--spin', `${spin.toFixed(1)}px`);
  }
}
