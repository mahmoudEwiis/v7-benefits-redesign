import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { I18n, isLang } from './i18n';

/** Matches /ar and /en, sets the active language, and redirects anything else to /ar. */
export const langGuard: CanMatchFn = (_route, segments) => {
  const lang = segments[0]?.path;
  if (!isLang(lang)) return inject(Router).createUrlTree(['/ar']);
  inject(I18n).lang.set(lang);
  return true;
};
