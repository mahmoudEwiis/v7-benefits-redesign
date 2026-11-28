import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Flavor } from '../../core/models/content.models';

/** Width of the printed label = circumference of a 200px wide can (π · d). */
export const LABEL_WIDTH = 628;

/**
 * A drinks can built from layered HTML + inline SVG (no images, no WebGL).
 *
 * The label is a seamless strip twice the circumference wide. Rotating the can
 * is faked by translating that strip horizontally (`--spin`, in px) behind a
 * static cylindrical shading layer, so the effect is a pure compositor
 * transform: no layout, no repaint per frame.
 */
@Component({
  selector: 'app-can',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './can.html',
  styleUrl: './can.scss',
  host: {
    '[style.--c]': 'flavor().color',
    '[style.--a]': 'flavor().accent',
    '[attr.aria-label]': 'ariaLabel()',
    role: 'img',
  },
})
export class Can {
  readonly flavor = input.required<Flavor>();
  protected readonly ariaLabel = computed(() => `علبة V7 بنكهة ${this.flavor().name}`);
  protected readonly faces = [0, 1];
  protected readonly labelWidth = LABEL_WIDTH;
}
