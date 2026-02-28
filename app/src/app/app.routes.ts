import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dictamen',
    pathMatch: 'full',
  },
  {
    path: 'dictamen',
    loadChildren: () =>
      import('./features/dictamen/dictamen.routes').then((m) => m.DICTAMEN_ROUTES),
  },
];
