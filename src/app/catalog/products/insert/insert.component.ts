import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CounterComponent } from '../counter/counter.component';
import { Product } from '../../models/product';
import { ProductService } from '../../product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-insert',
  standalone: true,
  imports: [FormsModule,CounterComponent],
  templateUrl: './insert.component.html',
  styleUrl: './insert.component.css'
})
export class InsertComponent {

  product: Product = {
    id: 0,
    title: '',
    description: '',
    price: 0,
    likes: 0,
    imageurl: ''
  };
  constructor(private productService: ProductService, private router: Router) {}

  onSubmit(form: any): void {
    if (form.valid) {
      this.productService.add(this.product);
      alert('✅ Product added successfully!');
      this.router.navigate(['/products']);
    } else {
      alert('⚠️ Please fill all required fields.');
    }
  }

  onUpdate(updatedLikes: number) {
    this.product.likes = updatedLikes;
  }

}
