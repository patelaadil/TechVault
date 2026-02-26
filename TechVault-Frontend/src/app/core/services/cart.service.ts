import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartKey = 'techvault_cart';

  private cartSubject = new BehaviorSubject<any[]>(this.getCart());
  cart$ = this.cartSubject.asObservable();

  constructor() {}

  private getCart(): any[] {
    return JSON.parse(localStorage.getItem(this.cartKey) || '[]');
  }

  private saveCart(cart: any[]) {
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
    this.cartSubject.next(cart); // 🔥 notify all components
  }

  addToCart(product: Product) {
    const cart = this.getCart();

    const existing = cart.find(item => item.product.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ product, quantity: 1 });
    }

    this.saveCart(cart);
  }

  removeItem(productId: number) {
    const cart = this.getCart().filter(item => item.product.id !== productId);
    this.saveCart(cart);
  }

  updateQuantity(productId: number, quantity: number) {
    const cart = this.getCart();
    const item = cart.find(i => i.product.id === productId);

    if (item) {
      item.quantity = quantity;
    }

    this.saveCart(cart);
  }

  clearCart() {
    this.saveCart([]);
  }
}