import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ABOUT_TEXT, FEATURES } from '../../../../core/data/site-content';
import { Icon } from '../../../../shared/components/icon/icon';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly text = ABOUT_TEXT;
  protected readonly features = FEATURES;
  /** Duplicated once so the CSS marquee can loop seamlessly. */
  protected readonly marquee = [...FEATURES, ...FEATURES];
}
