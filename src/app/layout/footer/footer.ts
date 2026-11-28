import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Logo } from '../../shared/components/logo/logo';
import { FOOTER_LINKS } from '../../core/data/site-content';

@Component({
  selector: 'app-footer',
  imports: [Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly links = FOOTER_LINKS;
  protected readonly year = new Date().getFullYear();
}
