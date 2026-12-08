import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () =>
      import('./welcome/welcome').then(({ Welcome }) => Welcome),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
