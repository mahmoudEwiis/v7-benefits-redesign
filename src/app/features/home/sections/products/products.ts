import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { I18n } from '../../../../core/i18n/i18n';
import { UI } from '../../../../core/i18n/ui-strings';
import { PRODUCT_LINES } from '../../../../core/data/site-content';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-products',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;
  protected readonly lines = PRODUCT_LINES;
  protected readonly activeId = signal(PRODUCT_LINES[0].id);
  protected readonly active = computed(() => this.lines.find((l) => l.id === this.activeId())!);

  protected select(id: string): void {
    const apply = () => this.activeId.set(id);
    // Use a View Transition for a smooth crossfade where supported.
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  }
}
