import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../../../core/i18n/i18n';
import { UI } from '../../../../core/i18n/ui-strings';
import { EVENTS } from '../../../../core/data/site-content';
import { Icon } from '../../../../shared/components/icon/icon';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-events',
  imports: [Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './events.html',
  styleUrl: './events.scss',
})
export class Events {
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;
  protected readonly events = EVENTS;
}
