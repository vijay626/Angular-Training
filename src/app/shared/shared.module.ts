import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductHighlightDirective } from './product-highlight.directive';



@NgModule({
  declarations: [ProductHighlightDirective],
  imports: [
    CommonModule
  ]
  , exports: [ProductHighlightDirective]
})
export class SharedModule { }
