import { Component } from '@angular/core';
import { Item as CartItem } from '../models/Item';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../cart.service';


@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
 cartItems: CartItem[] = [];
  totalPrice = 0;

  constructor(private cartService: CartService) {}
  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    
    this.totalPrice = this.cartService.getTotalPrice();
    this.cartItems = this.cartService.getCartItems();
    
    
  }
  // ✅ Update total price when quantity changes
  updateTotal(): void {
    this.totalPrice = this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    this.saveCart();
  }

  removeItem(id: number): void {
    this.cartItems = this.cartItems.filter(item => item.productId !== id);
    this.updateTotal();
  }
    updateQuantity(id: number, quantity: number): void {
    this.cartService.updateQuantity(id, quantity);
    this.loadCart();
  }

  // ✅ Clear all items
  clearCart(): void {
    this.cartItems = [];
    this.totalPrice = 0;
    sessionStorage.removeItem('cart');
  }

  // ✅ Save updated cart back to sessionStorage
  private saveCart(): void {
    sessionStorage.setItem('cart', JSON.stringify(this.cartItems));
  }
}