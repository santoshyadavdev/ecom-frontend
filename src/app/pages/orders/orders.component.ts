import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService, Order } from '../../core/services/order.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  orderService = inject(OrderService);
  orders: Order[] = [];

  ngOnInit() {
    this.orderService.getOrders().subscribe(orders => this.orders = orders);
  }

  cancel(id: string) {
    this.orderService.cancelOrder(id).subscribe(updated => {
      const i = this.orders.findIndex(o => o._id === id);
      if (i >= 0) this.orders[i] = updated;
    });
  }
}
