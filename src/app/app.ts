import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { ScrollCan } from './features/can/scroll-can';
import { BackToTop } from './shared/components/back-to-top/back-to-top';
import { I18n } from './core/i18n/i18n';
import { UI } from './core/i18n/ui-strings';
import { AnchorScroll } from './core/services/anchor-scroll';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, ScrollCan, BackToTop],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;

  constructor() {
    inject(AnchorScroll).init();
  }
}
