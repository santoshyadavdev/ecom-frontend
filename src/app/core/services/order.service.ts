import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface Order {
  _id: string;
  items: any[];
  total: number;
  status: string;
  shippingAddress: any;
  paymentStatus: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  checkout(shippingAddress: any) {
    return this.http.post<Order>(`${this.apiUrl}/orders`, { shippingAddress });
  }

  getOrders() {
    return this.http.get<Order[]>(`${this.apiUrl}/orders`);
  }

  getOrder(id: string) {
    return this.http.get<Order>(`${this.apiUrl}/orders/${id}`);
  }

  cancelOrder(id: string) {
    return this.http.patch<Order>(`${this.apiUrl}/orders/${id}/cancel`, {});
  }
}
