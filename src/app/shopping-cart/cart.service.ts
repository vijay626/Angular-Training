import { Injectable } from '@angular/core';
import { Item as CartItem, Item } from './models/Item';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class CartService {

private cartItems: CartItem[] = [];
private storageKey = 'shoppingCart';

 private cartKey = 'flowerCart';
 private cartCount = new BehaviorSubject<number>(0);
cartCount$ = this.cartCount.asObservable();



 constructor() {
    this.updateCartCount();
  }
    
    
  getCart(): CartItem[] {
    const data = sessionStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
  

  //Add Product to Cart
 
  addToCart(item: CartItem): void {
    const cart = this.getCart();

    const existingItem = cart.find(p => p.productId === item.productId);
    if (existingItem) {
      existingItem.quantity += 1; // increase quantity
    } else {
      cart.push(item);
    }

    this.saveCart(cart);
  }
  

  //Get All Cart Items
 
  getCartItems(): CartItem[] {
    
    return this.cartItems;
  }

  //Update Quantity
  
  updateQuantity(productId: number, quantity: number): void {
    const cart = this.getCartItems();
    const item = cart.find(p => p.productId === productId);
    if (item) item.quantity = quantity;
    this.saveCart(cart);
  }

  //Remove Product from Cart
  
  
  removeFromCart(productId: number): void {
    const cart = this.getCart().filter(p => p.productId !== productId);
    this.saveCart(cart);
  }
  

  //Clear Entire Cart
   clearCart(): void {
    sessionStorage.removeItem(this.storageKey);
  }

  //Calculate Total Items
  private updateCartCount() {
    const cart = this.getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    this.cartCount.next(count);
  }

  //Calculate Total Amount
  getTotalAmount(): number {
    const cart = this.getCart();
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  // Private helper
   saveCart(cart: CartItem[]): void {
    sessionStorage.setItem(this.storageKey, JSON.stringify(cart));
    this.updateCartCount();
  }
  
}
