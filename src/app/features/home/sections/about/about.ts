import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../../../core/i18n/i18n';
import { UI } from '../../../../core/i18n/ui-strings';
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
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;
  protected readonly text = ABOUT_TEXT;
  protected readonly features = FEATURES;
  /** Duplicated once so the CSS marquee can loop seamlessly. */
  protected readonly marquee = [...FEATURES, ...FEATURES];
}
