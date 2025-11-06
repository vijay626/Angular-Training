import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,AboutComponent,ContactComponent,HeaderComponent,HomeComponent
  ],
  exports: [ HeaderComponent,HomeComponent,ContactComponent,AboutComponent ]
})
export class DashboardModule { }
