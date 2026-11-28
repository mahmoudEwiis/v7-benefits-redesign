import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject } from '@angular/core';
import { ScrollSpy } from '../../core/services/scroll-spy';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Flavors } from './sections/flavors/flavors';
import { Products } from './sections/products/products';
import { Video } from './sections/video/video';
import { Testimonials } from './sections/testimonials/testimonials';
import { Events } from './sections/events/events';
import { Contact } from './sections/contact/contact';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Flavors, Products, Video, Testimonials, Events, Contact],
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
    <app-events />
    <app-contact />
  `,
})
export class Home {
  constructor() {
    const spy = inject(ScrollSpy);
    // Sections that own a header link; "flavors" lights up "products" too.
    afterNextRender(() => spy.watch(['about', 'flavors', 'products', 'events', 'contact']));
    inject(DestroyRef).onDestroy(() => spy.stop());
  }
}
