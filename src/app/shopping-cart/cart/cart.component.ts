import { Component } from '@angular/core';
import { Item as CartItem, Item } from '../models/Item';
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
  totalAmount: number = 0;

  constructor(private cartService: CartService) {}
  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    
    this.cartItems = this.cartService.getCart();
    this.updateTotal();

  }
  // ✅ Update total price when quantity changes
  updateTotal(): void {
     this.totalAmount = this.cartService.getTotalAmount();
    this.saveCart();
  }
  

  removeItem(id: number): void {
     this.cartService.removeFromCart(id);
    this.loadCart();

    this.updateTotal();
  }


    updateQuantity(id: number, quantity: number): void {
    this.cartService.updateQuantity(id, quantity);
    this.loadCart();
  }

  
  // ✅ Clear all items
  clearCart(): void {
    this.cartItems = [];
    this.totalAmount = 0;
    sessionStorage.removeItem('cart');
  }

  // ✅ Save updated cart back to sessionStorage
  private saveCart(): void {
    sessionStorage.setItem('cart', JSON.stringify(this.cartItems));
  }
  increaseQuantity(item: Item) {
    item.quantity += 1;
    this.cartService.saveCart(this.cartItems);
    this.updateTotal();
  }

  decreaseQuantity(item: Item) {
    if (item.quantity > 1) {
      item.quantity -= 1;
      this.cartService.saveCart(this.cartItems);
    } else {
      this.removeItem(item.productId);
    }
    this.updateTotal();
  }
}