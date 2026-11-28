import { ChangeDetectionStrategy, Component } from '@angular/core';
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
  protected readonly events = EVENTS;
}
