import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../../models/cart.model';
import { ProductModel } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartKey = 'cart';

  private cartSubject = new BehaviorSubject<CartItem[]>(this.getCart());
  cart$ = this.cartSubject.asObservable();

  private getCart(): CartItem[] {
    const data = localStorage.getItem(this.cartKey);
    return data ? JSON.parse(data) : [];
  }

  private saveCart(cart: CartItem[]) {
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  addToCart(product: ProductModel) {
    const cart = [...this.cartSubject.value];

    const item = cart.find(p => p.id === product.id);

    if (item) {
      item.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    this.cartSubject.next(cart);
    this.saveCart(cart);
  }

  removeFromCart(id: number) {
    const cart = this.cartSubject.value.filter(p => p.id !== id);

    this.cartSubject.next(cart);
    this.saveCart(cart);
  }

  updateQuantity(id: number, quantity: number) {
    if (quantity < 1) {
      this.removeFromCart(id);
      return;
    }

    const cart = this.cartSubject.value.map(p =>
      p.id === id ? { ...p, quantity } : p
    );

    this.cartSubject.next(cart);
    this.saveCart(cart);
  }

  clearCart() {
    this.cartSubject.next([]);
    localStorage.removeItem(this.cartKey);
  }
}