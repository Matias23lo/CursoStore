import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'inicio',
    loadComponent: () =>
      import('./page/inicio/inicio.page').then(m => m.InicioPage),
  },
  {
    path: 'productos',
    loadComponent: () =>
      import('./page/productos/productos.page').then(m => m.ProductosPage),
  },
];
