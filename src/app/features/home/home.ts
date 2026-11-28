import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Flavors } from './sections/flavors/flavors';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Flavors],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-about />
    <app-flavors />
  `,
})
export class Home {}
