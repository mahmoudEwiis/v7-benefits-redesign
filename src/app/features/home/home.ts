import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Flavors } from './sections/flavors/flavors';
import { Products } from './sections/products/products';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Flavors, Products],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-about />
    <app-flavors />
    <app-products />
  `,
})
export class Home {}
