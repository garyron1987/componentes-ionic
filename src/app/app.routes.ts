import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.page').then((m) => m.InicioPage),
  },
  {
    path: 'alert',
    loadComponent: () => import('./pages/alert/alert.page').then((m) => m.AlertPage),
  },
  {
    path: 'action-sheet',
    loadComponent: () => import('./pages/action-sheet/action-sheet.page').then((m) => m.ActionSheetPage),
  },
  


{
  path: 'input',
  loadComponent: () =>
    import('./pages/input/input.page').then((m) => m.InputPage),
},
{

    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'input',
    loadComponent: () => import('./pages/input/input.page').then((m) => m.InputPage),
  },
];
