import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

  cartItems: CartItem[] = [];

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cartItems = cart;
    });
  }

  loadCart() {
    console.log("Cart Loaded:", this.cartItems);
  }

  remove(id: number) {
    this.cartService.removeItem(id);
    this.loadCart();
  }

  increase(item: CartItem) {
    item.quantity++;
    this.cartService.updateQuantity(item.product.id!, item.quantity);
  }

  decrease(item: CartItem) {
    if (item.quantity > 1) {
      item.quantity--;
      this.cartService.updateQuantity(item.product.id!, item.quantity);
    }
  }

  getTotal(): number {
    return this.cartItems.reduce((total, item) =>
      total + (item.product.price * item.quantity), 0);
  }

}