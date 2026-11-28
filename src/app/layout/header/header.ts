import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Logo } from '../../shared/components/logo/logo';
import { NAV_LINKS } from '../../core/data/site-content';
import { ScrollService } from '../../core/services/scroll.service';
import { I18n } from '../../core/i18n/i18n';
import { UI } from '../../core/i18n/ui-strings';

@Component({
  selector: 'app-header',
  imports: [Logo, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '[class.is-scrolled]': 'scroll.scrolled()',
    '[class.menu-open]': 'menuOpen()',
    '(document:keydown.escape)': 'menuOpen.set(false)',
  },
})
export class Header {
  protected readonly scroll = inject(ScrollService);
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;
  protected readonly links = NAV_LINKS;
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
