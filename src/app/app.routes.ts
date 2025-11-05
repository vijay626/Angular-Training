import { Routes } from '@angular/router';
import { SignInComponent } from './membership/sign-in/sign-in.component';
import { ListComponent } from './catalog/products/list/list.component';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { DetailsComponent } from './catalog/products/details/details.component';
import { UpdateComponent } from './catalog/products/update/update.component';
import { DeleteComponent } from './catalog/products/delete/delete.component';
import { CartComponent } from './shopping-cart/cart/cart.component';
import { RegisterComponent } from './membership/register/register.component';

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
    {path: 'update/:id', component: UpdateComponent},
    {path: 'delete/:id', component: DeleteComponent},
    {path:'addtocart/:id',component:CartComponent},
    {path:'cart',component:CartComponent  },
    {path:'register',component:RegisterComponent  },
];
