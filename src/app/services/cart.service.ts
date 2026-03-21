import { Injectable, computed, signal } from '@angular/core';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItems = signal<CartItem[]>(this.loadCart());

  totalPrice = computed(() =>
    this.cartItems().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
  );

  totalCount = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
  );

  addToCart(product: Product) {
    const items = [...this.cartItems()];
    const found = items.find(item => item.product.id === product.id);

    if (found) {
      found.quantity += 1;
    } else {
      items.push({ product, quantity: 1 });
    }

    this.cartItems.set(items);
    this.saveCart();
  }

  increase(id: number) {
    const items = [...this.cartItems()];
    const found = items.find(item => item.product.id === id);

    if (found) {
      found.quantity += 1;
    }

    this.cartItems.set(items);
    this.saveCart();
  }

  decrease(id: number) {
    const items = [...this.cartItems()];
    const found = items.find(item => item.product.id === id);

    if (found && found.quantity > 1) {
      found.quantity -= 1;
    }

    this.cartItems.set(items);
    this.saveCart();
  }

  remove(id: number) {
    const items = this.cartItems().filter(item => item.product.id !== id);
    this.cartItems.set(items);
    this.saveCart();
  }

  clearCart() {
    this.cartItems.set([]);
    this.saveCart();
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems()));
  }

  private loadCart(): CartItem[] {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  }
}
