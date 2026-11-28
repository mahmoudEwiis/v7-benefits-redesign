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
import { Can, LABEL_WIDTH } from './can';
import { CanStop, flavorAt, poseAt, readStops } from './can-stops';
import { ALL_FLAVORS } from '../../core/data/site-content';
import { ScrollFrame, ScrollService } from '../../core/services/scroll.service';

/** Label travel per scrolled pixel. ~0.55 gives one full turn every ~1150px. */
const SPIN_RATIO = 0.55;
const CAN_W = 200;
const CAN_H = 400;

/**
 * Fixed, pointer-transparent stage that hosts the hero can and drives it from
 * scroll. Sections declare where the can should be with `data-can-*`
 * attributes (see can-stops.ts). All per-frame work writes transforms / CSS
 * custom properties directly: no change detection, no layout reads.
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
  private readonly rig = viewChild.required<ElementRef<HTMLElement>>('rig');

  protected readonly flavor = signal(ALL_FLAVORS[0]);

  private stops: CanStop[] = [];
  private measured = { w: 0, h: 0, docH: 0 };

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Re-measure whenever the document size changes (lazy route, images, fonts).
      const resizeObserver = new ResizeObserver(() => this.measure());
      resizeObserver.observe(document.body);
      const stop = this.scroll.onFrame((frame) => this.render(frame));
      destroyRef.onDestroy(() => {
        stop();
        resizeObserver.disconnect();
      });
    });
  }

  private measure(): void {
    this.stops = readStops();
    this.measured = { w: innerWidth, h: innerHeight, docH: document.documentElement.scrollHeight };
    this.render(this.scroll.snapshot());
  }

  private render(frame: ScrollFrame): void {
    const { y, vh } = frame;
    if (innerWidth !== this.measured.w || vh !== this.measured.h) this.measure();

    const pose = poseAt(this.stops, y);
    const vw = this.measured.w;
    const tx = pose.x * vw - CAN_W / 2;
    const ty = pose.y * vh - CAN_H / 2;
    const rig = this.rig().nativeElement;
    rig.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${pose.rot.toFixed(2)}deg) scale(${pose.scale.toFixed(3)})`;
    rig.style.opacity = pose.opacity.toFixed(3);
    rig.style.visibility = pose.opacity < 0.01 ? 'hidden' : 'visible';

    const spin = (y * SPIN_RATIO) % LABEL_WIDTH;
    this.host.style.setProperty('--spin', `${spin.toFixed(1)}px`);

    this.syncFlavor(flavorAt(this.stops, y, vh * 0.35));
  }

  private syncFlavor(id: string | undefined): void {
    if (!id || id === this.flavor().id) return;
    const next = ALL_FLAVORS.find((f) => f.id === id);
    if (!next) return;
    this.flavor.set(next);
    document.documentElement.style.setProperty('--flavor', next.color);
  }
}
