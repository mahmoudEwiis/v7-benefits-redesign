import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Logo } from '../../shared/components/logo/logo';
import { FOOTER_LINKS } from '../../core/data/site-content';
import { I18n } from '../../core/i18n/i18n';
import { UI } from '../../core/i18n/ui-strings';

@Component({
  selector: 'app-footer',
  imports: [Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;
  protected readonly links = FOOTER_LINKS;
  protected readonly year = new Date().getFullYear();
}
