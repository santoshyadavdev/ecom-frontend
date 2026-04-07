import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Cart {
  items: CartItem[];
  userId: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private apiUrl = environment.apiUrl;
  cart = signal<Cart>({ items: [], userId: '' });

  constructor(private http: HttpClient) {}

  loadCart() {
    return this.http.get<Cart>(`${this.apiUrl}/cart`).pipe(
      tap(cart => this.cart.set(cart))
    );
  }

  addToCart(item: CartItem) {
    return this.http.post<Cart>(`${this.apiUrl}/cart/add`, item).pipe(
      tap(cart => this.cart.set(cart))
    );
  }

  updateQuantity(productId: string, quantity: number) {
    return this.http.put<Cart>(`${this.apiUrl}/cart/item/${productId}`, { quantity }).pipe(
      tap(cart => this.cart.set(cart))
    );
  }

  removeItem(productId: string) {
    return this.http.delete<Cart>(`${this.apiUrl}/cart/item/${productId}`).pipe(
      tap(cart => this.cart.set(cart))
    );
  }

  clearCart() {
    return this.http.delete(`${this.apiUrl}/cart/clear`).pipe(
      tap(() => this.cart.set({ items: [], userId: '' }))
    );
  }

  get itemCount() {
    return this.cart().items.reduce((sum, i) => sum + i.quantity, 0);
  }

  get total() {
    return this.cart().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }
}
