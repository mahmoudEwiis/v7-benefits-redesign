import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Flavor } from '../../core/models/content.models';

/** Horizontal travel (px) of the specular highlight for one full "turn". */
export const SHINE_PERIOD = 480;

/**
 * The official V7 can, rendered from the brand's own product photography
 * (transparent cut-outs) so the packaging design is 1:1 with the real product.
 *
 * Motion is layered on top with compositor-only transforms:
 *  - `--turn` (deg): a gentle rotateY so the can turns towards the viewer,
 *  - `--spin` (px): a specular highlight, masked to the can silhouette, that
 *    sweeps across the metal and sells the rotation,
 *  - flavor changes flip the can around its axis (enter/leave animations).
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
  /** Use high fetch priority for the above-the-fold instance (LCP). */
  readonly priority = input(false);

  protected readonly ariaLabel = computed(() => `علبة V7 بنكهة ${this.flavor().name}`);
  /** Single-item list keyed by flavor id so a flavor swap re-runs enter/leave. */
  protected readonly current = computed(() => [this.flavor()]);
}
