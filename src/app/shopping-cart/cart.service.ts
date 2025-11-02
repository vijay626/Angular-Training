import { Injectable } from '@angular/core';
import { Item as CartItem, Item } from './models/Item';
@Injectable({
  providedIn: 'root'
})
export class CartService {

 private cartItems: CartItem[] = [];
private storageKey = 'shoppingCart';



  constructor() {
    
    
  }

  //Add Product to Cart
 
  addToCart(item: CartItem): void {
    const cart = this.getCartItems();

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
    const cart = this.getCartItems().filter(p => p.productId !== productId);
    this.saveCart(cart);
  }

  //Clear Entire Cart
   clearCart(): void {
    sessionStorage.removeItem(this.storageKey);
  }

  //Calculate Total Items
  getTotalItems(): number {
    
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  //Calculate Total Amount
  getTotalPrice(): number {
    
    return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  // Private helper
  private saveCart(cart: CartItem[]): void {
    sessionStorage.setItem(this.storageKey, JSON.stringify(cart));
  }
}
