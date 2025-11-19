import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../product.service';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { DetailsComponent } from '../details/details.component';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CartComponent } from '../../../shopping-cart/cart/cart.component';
import { CounterComponent } from '../counter/counter.component';
import { SharedModule } from '../../../shared/shared.module';


@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, DetailsComponent,CartComponent,RouterOutlet, RouterLink, CounterComponent,SharedModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent implements OnInit {
  products: Product[] = [];
  isAdmin: boolean = false;
  constructor(private productService: ProductService,private router: Router,private route: ActivatedRoute) {}


  ngOnInit() {
  this.loadProducts();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const role = localStorage.getItem('role');
  this.isAdmin = isLoggedIn && role === 'admin';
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
  editProduct(id: number) {
  if (this.isAdmin) {
    this.router.navigate(['/edit', id]);  
  }
}

deleteProduct(id: number) {
  if (this.isAdmin && confirm('Are you sure you want to delete this product?')) {
   // this.productService.deleteProduct(id);
    this.loadProducts(); // refresh list
  }
}


}
