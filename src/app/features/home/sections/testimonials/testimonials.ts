import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TESTIMONIALS } from '../../../../core/data/site-content';
import { Icon } from '../../../../shared/components/icon/icon';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-testimonials',
  imports: [Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  protected readonly items = TESTIMONIALS;
  /** Two copies for a seamless loop; the second copy is hidden from assistive tech. */
  protected readonly loop = [...TESTIMONIALS, ...TESTIMONIALS];
  protected readonly stars = [1, 2, 3, 4, 5];
}
