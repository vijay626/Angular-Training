import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../cart.service';
import { Item } from '../models/Item';

@Component({
  selector: 'app-place-order',
  standalone: true,
   imports: [CommonModule, FormsModule],
  templateUrl: './place-order.component.html',
  styleUrl: './place-order.component.css'
})
export class PlaceOrderComponent {
cartItems: Item[] = [];
  totalAmount: number = 0;
  totalItems: number = 0;

  orderDetails = {
    deliveryAddress: '',
    paymentMethod: ''
  };

   constructor(private router: Router, private cartService: CartService) {}
   ngOnInit() {
   this.cartItems = this.cartService.getCart();
    this.totalAmount = this.cartService.getTotalAmount();
    this.totalItems = this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

     confirmOrder(): void {
    if (!this.orderDetails.deliveryAddress || !this.orderDetails.paymentMethod) {
      alert('Please fill in all order details before confirming.');
      return;
    }

    alert('🎉 Your order has been placed successfully!');
    this.cartService.clearCart();
    this.router.navigate(['/home']);
  }

  cancelOrder(): void {
    this.router.navigate(['/cart']);
  }
}
