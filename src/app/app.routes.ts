import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { NotFound } from './features/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },

  {
    path: 'i18n-example',
    loadComponent: () => import('./features/i18n-example/i18n-example')
      .then(mod => mod.I18nExample)
  },

  { path: '**', component: NotFound }
];