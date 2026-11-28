import { Routes } from '@angular/router';
import { langGuard } from './core/i18n/lang.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'ar' },
  {
    path: ':lang',
    canMatch: [langGuard],
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  { path: '**', redirectTo: 'ar' },
];
