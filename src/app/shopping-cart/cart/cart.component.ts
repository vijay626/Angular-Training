import { Component } from '@angular/core';
import { Item as CartItem, Item } from '../models/Item';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../cart.service';
import { Route, Router } from '@angular/router';
import { SignInComponent } from '../../membership/sign-in/sign-in.component';


@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule,SignInComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
 cartItems: CartItem[] = [];
  totalAmount: number = 0;

  constructor(private cartService: CartService,private router: Router) {}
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
  goShopping() {
      this.router.navigate(['/productlist']);
  }
  Login() {
    
    
  }
  Loginbeforeorder() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  if (isLoggedIn === 'true') {
    this.router.navigate(['/place-order']);
  } else {
    alert('Please log in to place your order.');
    this.router.navigate(['/login']);
  }
}
}