import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const PATHS: Record<string, string> = {
  leaf: 'M5 19c0-8 5-14 15-15-1 10-7 15-15 15Zm0 0 7-7',
  shield: 'M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
  honey: 'M12 3 19 7v8l-7 4-7-4V7l7-4Zm0 5-3 2v3l3 2 3-2v-3l-3-2Z',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z',
  drop: 'M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z',
  play: 'M8 5v14l11-7L8 5Z',
  arrow: 'M19 12H5m6-6-6 6 6 6',
};

/** Minimal inline icon set (stroke icons, inherits currentColor). */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg viewBox="0 0 24 24" aria-hidden="true" [class.filled]="filled()">
    <path [attr.d]="path()" />
  </svg>`,
  styles: `
    :host { display: inline-grid; inline-size: 1.5em; block-size: 1.5em; }
    svg { inline-size: 100%; block-size: 100%; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    svg.filled { fill: currentColor; stroke: none; }
  `,
})
export class Icon {
  readonly name = input.required<string>();
  readonly filled = input(false);
  protected readonly path = computed(() => PATHS[this.name()] ?? '');
}
