import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Flavors } from './sections/flavors/flavors';
import { Products } from './sections/products/products';
import { Video } from './sections/video/video';
import { Testimonials } from './sections/testimonials/testimonials';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Flavors, Products, Video, Testimonials],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-about />
    <app-flavors />
    <app-products />
    @defer (on viewport) {
      <app-video />
    } @placeholder {
      <div class="defer-slot" style="min-height: 60vh"></div>
    }
    <app-testimonials />
  `,
})
export class Home {}
