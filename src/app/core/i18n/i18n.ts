import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export type Lang = 'ar' | 'en';
export const LANGS: readonly Lang[] = ['ar', 'en'];
export const DEFAULT_LANG: Lang = 'ar';

/** A piece of copy in every supported language. */
export type Localized = Record<Lang, string>;

export const isLang = (value: unknown): value is Lang => LANGS.includes(value as Lang);

const META: Record<Lang, { title: string; description: string }> = {
  ar: {
    title: 'V7 – مشروب فوار بالفيتامينات | من مصر إلى العالم',
    description:
      'V7 مشروب فوار طبيعي بالفيتامينات والعسل، بدون مواد حافظة وبدون كافيين. من مصر إلى العالم.',
  },
  en: {
    title: 'V7 – Vitamin Sparkling Drink | From Egypt to the World',
    description:
      'V7 is a natural vitamin sparkling drink with honey, no preservatives and no caffeine. From Egypt to the world.',
  },
};

/**
 * Current language as a signal. Keeps <html lang/dir>, the document title
 * and meta description in sync; the router sets it from the URL (/ar, /en).
 */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly lang = signal<Lang>(DEFAULT_LANG);
  readonly dir = computed(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
  readonly isRtl = computed(() => this.dir() === 'rtl');
  readonly other = computed<Lang>(() => (this.lang() === 'ar' ? 'en' : 'ar'));

  constructor() {
    effect(() => {
      const lang = this.lang();
      const html = this.document.documentElement;
      html.lang = lang;
      html.dir = this.dir();
      this.title.setTitle(META[lang].title);
      this.meta.updateTag({ name: 'description', content: META[lang].description });
      this.meta.updateTag({ property: 'og:locale', content: lang === 'ar' ? 'ar_EG' : 'en_US' });
    });
  }

  /** Pick the current language's string. Reading it in a template tracks the lang signal. */
  t(value: Localized): string {
    return value[this.lang()];
  }
}
