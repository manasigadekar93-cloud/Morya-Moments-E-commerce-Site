import { Component, inject } from '@angular/core';
import { OrderService } from '../../../service/order.service';
import { Order } from '../../../types/order';
import { DatePipe } from '@angular/common';
import { Product } from '../../../types/product';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
  selector: 'app-orders',
  imports: [DatePipe, MatButtonToggleModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css',
})
export class OrdersComponent {
  orderService = inject(OrderService);
  orders: Order[] = [];

  ngOnInit() {
    this.orderService.getAdminOrder().subscribe((result) => {
      this.orders = result;
    });
  }
  sellingPrice(product: Product) {
    return product.Price - (product.Price * product.Discount) / 100;
  }
  statusChange(button: any, order: Order) {
    console.log(button.value);
    this.orderService
      .updateOrderStatus(order._id!, button.value)
      .subscribe((result) => {
        alert('Order Status Updated!!');
      });
  }
}
