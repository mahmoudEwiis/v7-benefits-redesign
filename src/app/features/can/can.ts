import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Flavor } from '../../core/models/content.models';
import { I18n } from '../../core/i18n/i18n';
import { UI } from '../../core/i18n/ui-strings';
import { CAN_CANVAS, CanTexture, SPIN_PERIOD, drawCan, loadCanTexture } from './can-renderer';

/** Duration of the extra full turn played when the flavor changes. */
const SWAP_MS = 750;

/**
 * The official V7 can, rendered from the brand's product photography onto a
 * canvas so it can genuinely rotate around its own axis (see can-renderer.ts).
 *
 * The rotation angle is pushed in imperatively with `setSpin()` from the
 * scroll stage, so scrolling never goes through change detection. Changing
 * flavor plays one fast full turn and swaps the label halfway through it.
 */
@Component({
  selector: 'app-can',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './can.html',
  styleUrl: './can.scss',
  host: {
    '[attr.aria-label]': 'ariaLabel()',
    role: 'img',
  },
})
export class Can {
  readonly flavor = input.required<Flavor>();

  private readonly i18n = inject(I18n);
  protected readonly ariaLabel = computed(
    () => `${this.i18n.t(UI.canLabel)} ${this.i18n.t(this.flavor().name)}`,
  );
  protected readonly size = CAN_CANVAS;

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private ctx?: CanvasRenderingContext2D;
  private texture?: CanTexture;
  private pending?: CanTexture;
  private spin = 0;
  private boost = 0;
  private swapFrame = 0;

  constructor() {
    if (!this.isBrowser) return;

    afterNextRender(() => {
      this.ctx = this.canvas().nativeElement.getContext('2d') ?? undefined;
      this.paint();
    });

    effect(() => {
      const url = this.flavor().image;
      if (!url) return;
      loadCanTexture(url)
        .then((texture) => {
          if (this.flavor().image === url) this.swapTo(texture);
        })
        .catch(() => {
          /* keep showing the previous can if a photo fails to load */
        });
    });

    inject(DestroyRef).onDestroy(() => cancelAnimationFrame(this.swapFrame));
  }

  /** Set the rotation angle in radians. */
  setSpin(radians: number): void {
    if (radians === this.spin) return;
    this.spin = radians;
    if (!this.swapFrame) this.paint();
  }

  private swapTo(texture: CanTexture): void {
    if (!this.texture || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.texture = texture;
      this.paint();
      return;
    }
    this.pending = texture;
    cancelAnimationFrame(this.swapFrame);
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / SWAP_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      this.boost = eased * SPIN_PERIOD;
      if (t >= 0.45 && this.pending) {
        this.texture = this.pending;
        this.pending = undefined;
      }
      this.paint();
      if (t < 1) {
        this.swapFrame = requestAnimationFrame(tick);
      } else {
        this.boost = 0;
        this.swapFrame = 0;
        this.paint();
      }
    };
    this.swapFrame = requestAnimationFrame(tick);
  }

  private paint(): void {
    if (!this.ctx || !this.texture) return;
    drawCan(this.ctx, this.texture, this.spin + this.boost);
  }
}
