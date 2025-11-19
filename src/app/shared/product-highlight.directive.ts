import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';
import { Product } from '../catalog/models/product';

@Directive({
  selector: '[appProductHighlight]',
  
})
export class ProductHighlightDirective {

 @Input('appProductHighlight') product!: Product;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

 ngOnInit(): void {
  

    
    if ((this.product.discount ?? 0) > 0) {
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid green');
      this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 0 10px rgba(0,128,0,0.3)');
    }

    
    else {
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid yellow');
      this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 0 10px rgba(255,255,0,0.3)');
    }

    
    if ((this.product.stock ?? 1) === 0) {
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid red');
      this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.5');  
      
    }
  }

}
