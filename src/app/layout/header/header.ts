import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Logo } from '../../shared/components/logo/logo';
import { NAV_LINKS } from '../../core/data/site-content';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-header',
  imports: [Logo],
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
  protected readonly links = NAV_LINKS;
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
