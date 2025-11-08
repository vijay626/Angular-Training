import { Routes } from '@angular/router';
import { SignInComponent } from './membership/sign-in/sign-in.component';
import { ListComponent } from './catalog/products/list/list.component';

import { DetailsComponent } from './catalog/products/details/details.component';
import { UpdateComponent } from './catalog/products/update/update.component';
import { DeleteComponent } from './catalog/products/delete/delete.component';
import { CartComponent } from './shopping-cart/cart/cart.component';
import { RegisterComponent } from './membership/register/register.component';
import { HomeComponent } from './dashboard/home/home.component';
import { AboutComponent } from './dashboard/about/about.component';
import { ContactComponent } from './dashboard/contact/contact.component';
import { InsertComponent } from './catalog/products/insert/insert.component';
import { authGuard } from './membership/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'Home', pathMatch: 'full' },
   {path: 'Home', component: HomeComponent },
  { path: 'login', component: SignInComponent },
  { path: 'productlist', component: ListComponent },
  { path: 'about', component: AboutComponent },
  {path: 'contact',component:ContactComponent},
  {path: 'details/:id', component: DetailsComponent},///Paramterized Routing
  {path: 'lists/:id', component: DetailsComponent},
    {path: 'details/:id', component: DetailsComponent},///Paramterized Routing
    { path: 'edit/:id', component: UpdateComponent, canActivate: [authGuard] },
    {path: 'delete/:id', component: DeleteComponent},
    {path:'addtocart/:id',component:CartComponent},
    {path:'cart',component:CartComponent  },
    {path:'register',component:RegisterComponent  },
    {
  path: 'create',
  component: InsertComponent,
  canActivate: [authGuard]
},
{
  path: 'edit/:id',
  component: UpdateComponent,
  canActivate: [authGuard]
},
{
  path: 'place-order',
  loadComponent: () =>
    import('./shopping-cart/place-order/place-order.component')
      .then(m => m.PlaceOrderComponent)
}
];
