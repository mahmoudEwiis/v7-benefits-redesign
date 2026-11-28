import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'V7 – مشروب فوار بالفيتامينات | من مصر إلى العالم',
  },
  { path: '**', redirectTo: '' },
];
