export interface Flavor {
  id: string;
  name: string;
  /** Latin name printed on the can label. */
  label: string;
  /** Main can color. */
  color: string;
  /** Secondary color used for gradients and highlights. */
  accent: string;
  image?: string;
  badge?: string;
}

export interface ProductLine {
  id: string;
  title: string;
  description: string;
  flavors: Flavor[];
}

export interface Feature {
  icon: string;
  title: string;
}

export interface Testimonial {
  name: string;
  quote: string;
  rating: number;
}

export interface NewsEvent {
  title: string;
  image: string;
  href: string;
}

export interface NavLink {
  label: string;
  fragment: string;
}
