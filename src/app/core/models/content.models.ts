import { Localized } from '../i18n/i18n';

export interface Flavor {
  id: string;
  name: Localized;
  /** Latin name printed on the can label. */
  label: string;
  /** Main can color. */
  color: string;
  /** Secondary color used for gradients and highlights. */
  accent: string;
  image?: string;
  badge?: Localized;
}

export interface ProductLine {
  id: string;
  title: string;
  description: Localized;
  flavors: Flavor[];
}

export interface Feature {
  icon: string;
  title: Localized;
}

export interface Testimonial {
  name: Localized;
  quote: Localized;
  rating: number;
}

export interface NewsEvent {
  title: Localized;
  image: string;
  href: string;
}

export interface NavLink {
  label: Localized;
  fragment: string;
}
