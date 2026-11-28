import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Can } from './can';
import { CanStop, LOOK_AHEAD, flavorAt, poseAt, readStops } from './can-stops';
import { ALL_FLAVORS } from '../../core/data/site-content';
import { ScrollFrame, ScrollService } from '../../core/services/scroll.service';
import { MotionService } from '../../core/services/motion.service';
import { I18n } from '../../core/i18n/i18n';

/** One full turn of the can every N scrolled pixels. */
const PX_PER_TURN = 1100;
const CAN_W = 240;
const CAN_H = 384;
/** Max squash/stretch applied from scroll velocity (jelly feel). */
const MAX_SQUASH = 0.14;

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
  private readonly scroll = inject(ScrollService);
  private readonly motion = inject(MotionService);
  private readonly i18n = inject(I18n);
  private readonly injector = inject(Injector);
  private readonly rig = viewChild.required<ElementRef<HTMLElement>>('rig');
  private readonly jelly = viewChild.required<ElementRef<HTMLElement>>('jelly');
  private readonly can = viewChild.required(Can);

  protected readonly flavor = signal(ALL_FLAVORS[0]);

  private stops: CanStop[] = [];
  /** Last values written to the DOM, to skip redundant style writes. */
  private last = { transform: '', opacity: '', jelly: '' };
  private measured = { w: 0, h: 0, docH: 0 };

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Re-measure whenever the document size changes (lazy route, images, fonts).
      const resizeObserver =
        typeof ResizeObserver === 'function' ? new ResizeObserver(() => this.measure()) : undefined;
      resizeObserver?.observe(document.body);
      const stop = this.scroll.onFrame((frame) => this.render(frame));
      this.preloadFlavors();
      // Layout direction flips the choreography: re-measure after the switch renders.
      const i18n = this.i18n;
      const dirEffect = effect(
        () => {
          i18n.dir();
          requestAnimationFrame(() => this.measure());
        },
        { injector: this.injector },
      );
      destroyRef.onDestroy(() => {
        dirEffect.destroy();
        stop();
        resizeObserver?.disconnect();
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

    this.syncFlavor(flavorAt(this.stops, y, vh * LOOK_AHEAD));

    const pose = poseAt(this.stops, y);
    const vw = this.measured.w;
    const tx = pose.x * vw - CAN_W / 2;
    const ty = pose.y * vh - CAN_H / 2;
    const rig = this.rig().nativeElement;
    const opacity = pose.opacity.toFixed(2);
    if (opacity !== this.last.opacity) {
      this.last.opacity = opacity;
      rig.style.opacity = opacity;
      rig.style.visibility = pose.opacity < 0.01 ? 'hidden' : 'visible';
    }
    // Nothing else to do while the can is fully hidden.
    if (pose.opacity < 0.01) return;

    const transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${pose.rot.toFixed(2)}deg) scale(${pose.scale.toFixed(3)})`;
    if (transform !== this.last.transform) {
      this.last.transform = transform;
      rig.style.transform = transform;
    }

    if (!this.motion.reduced()) {
      // Real rotation around the can's own axis, redrawn only when it changes.
      this.can().setSpin((y / PX_PER_TURN) * Math.PI * 2);
      this.squash(frame.velocity);
    }

  }

  /** Stretch along the scroll direction and lean into it, like a jelly. */
  private squash(velocity: number): void {
    const v = Math.max(-1, Math.min(1, velocity / 60));
    const stretch = 1 + Math.abs(v) * MAX_SQUASH;
    const skew = v * 6;
    const transform = `skewY(${skew.toFixed(2)}deg) scale(${(1 / Math.sqrt(stretch)).toFixed(3)}, ${stretch.toFixed(3)})`;
    if (transform === this.last.jelly) return;
    this.last.jelly = transform;
    this.jelly().nativeElement.style.transform = transform;
  }

  /** Warm the cache with every flavor photo once the page is idle. */
  private preloadFlavors(): void {
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
    const run = () => ALL_FLAVORS.forEach((f) => f.image && (new Image().src = f.image));
    if (idle) idle(run);
    else setTimeout(run, 1500);
  }

  private syncFlavor(id: string | undefined): void {
    if (!id || id === this.flavor().id) return;
    const next = ALL_FLAVORS.find((f) => f.id === id);
    if (!next) return;
    this.flavor.set(next);
    document.documentElement.style.setProperty('--flavor', next.color);
  }
}
