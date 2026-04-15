import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Product } from './pages/product/product';
import { Cart } from './pages/cart/cart';
import { productResolver } from './resolvers/product-resolver';

const routes: Routes = [
  {
    path: '',
    component: Product,
    resolve: {
      products: productResolver
    }
  },
  {
    path: 'cart',
    component: Cart
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }