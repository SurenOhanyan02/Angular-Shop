import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'products',
    loadComponent: () =>
      import('./components/products-page.component/products-page.component').then(
        m => m.ProductsPageComponent
      )
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./components/product-details-page.component/product-details-page.component').then(
        m => m.ProductDetailsPageComponent
      )
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./components/cart-page.component/cart-page.component').then(
        m => m.CartPageComponent
      )
  },
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'products'
  }
];
