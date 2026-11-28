import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../../../core/i18n/i18n';
import { UI } from '../../../../core/i18n/ui-strings';
import { CONTACT_URL } from '../../../../core/data/site-content';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;
  protected readonly contactUrl = CONTACT_URL;
}
