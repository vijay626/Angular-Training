import { Component,Input, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { CounterComponent } from '../counter/counter.component';
import { CartService } from '../../../shopping-cart/cart.service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../product.service';
import { Item } from '../../../shopping-cart/models/Item';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule,CounterComponent,FormsModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class DetailsComponent implements OnInit {
  @Input() product: Product | undefined;


  currentProductId:any;

  constructor(private router:Router,private route: ActivatedRoute, 
              private productService: ProductService,private cartService: CartService) {}

  ngOnInit() {
     this.currentProductId=this.route.snapshot.paramMap.get("id");
    this.product=this.productService.getProductById(this.currentProductId);
  }

  onUpdate(data: any) {
    if (this.product != undefined)
      this.product.likes = data.count;
    this.productService.updateProduct(this.product);
  }

   addToCart(): void {
    if (!this.product) return;
    const newItem = new Item(
      this.product.id,
      this.product.title,
      this.product.price,
      1, // default quantity
      this.product.imageurl
    );

    // Add to cart
    this.cartService.addToCart(newItem);

    // ✅ Show alert
    alert(`${this.product.title} added to cart successfully!`);

    // ✅ Redirect to cart page
    this.router.navigate(['/addtocart', this.product.id]);
  }




  goToUpdate(): void {
   let  id=this.currentProductId;
   console.log("Updating product with id:", id);
   this.router.navigate(['./update/', id]);
  }

  goToDelete(id:number): void {
    console.log("Deleting product with id:", id);
    this.router.navigate(['./delete/', id]);
  }
}



