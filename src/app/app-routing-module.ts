import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Products } from './components/products/products';
import { Users } from './components/users/users';
import { Cart } from './components/cart/cart';

  const routes: Routes = [
  {
  path: 'products',
  component: Products
  },
  {
    path: 'users',
    component: Users
  },
  {
    path: 'cart',
    component: Cart
  },
]
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
