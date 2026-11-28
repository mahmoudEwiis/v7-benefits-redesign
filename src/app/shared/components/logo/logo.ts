import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Official V7 logo. The source artwork is white-on-transparent, so it is used
 * as a CSS mask: this lets us paint it in any brand color without new assets.
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="visually-hidden">V7 Vitamin Sparkling Drink</span>`,
  host: {
    role: 'img',
    'aria-label': 'V7',
    '[style.--logo-color]': 'color()',
    '[style.--logo-size]': 'size()',
  },
  styles: `
    :host {
      display: inline-block;
      inline-size: var(--logo-size);
      aspect-ratio: 101 / 90;
      background: var(--logo-color);
      -webkit-mask: url('/assets/brand/logo.webp') center / contain no-repeat;
      mask: url('/assets/brand/logo.webp') center / contain no-repeat;
    }
  `,
})
export class Logo {
  readonly color = input('var(--v7-green)');
  readonly size = input('56px');
}
