import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../product.service';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { DetailsComponent } from '../details/details.component';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CartComponent } from '../../../shopping-cart/cart/cart.component';
import { CounterComponent } from '../counter/counter.component';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, DetailsComponent,CartComponent,RouterOutlet, RouterLink, CounterComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent implements OnInit {
  products: Product[] = [];
  constructor(private productService: ProductService,private router: Router,private route: ActivatedRoute) {}


  ngOnInit() {
    this.loadProducts();
  }
  
  loadProducts() {
     this.products=this.productService.getAll();
  };
  logout() {
    // Clear any stored login info (optional)
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/Home']);
  }
  goToProduct(id:number): void {
    this.router.navigate(['/details',id]);
    
  }

}
