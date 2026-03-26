// import { Component, inject, Input } from '@angular/core';
// import { Order } from '../../types/order';
// import { OrderService } from '../../service/order.service';
// import { Product } from '../../types/product';
// import { DatePipe } from '@angular/common';
// import { RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-customer-orders',
//   standalone: true,
//   imports: [DatePipe, RouterLink],
//   templateUrl: './customer-orders.component.html',
//   styleUrl: './customer-orders.component.css',
// })
// export class CustomerOrdersComponent {
//   orders: Order[] = [];
//   orderService = inject(OrderService);

//   ngOnInit() {
//     this.orderService.getCustomerOrders().subscribe((result) => {
//       this.orders = result;
//       console.log(this.orders);
//     });
//   }

//   sellingPrice(product: Product) {
//     return product.Price - (product.Price * product.Discount) / 100;
//   }

//   @Input() product!: Product;
// }
import { Component, inject, Input } from '@angular/core';
import { Order } from '../../types/order';
import { OrderService } from '../../service/order.service';
import { Product } from '../../types/product';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-customer-orders',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './customer-orders.component.html',
  styleUrl: './customer-orders.component.css',
})
export class CustomerOrdersComponent {
  orders: Order[] = [];

  orderService = inject(OrderService);

  ngOnInit() {
    this.orderService.getCustomerOrders().subscribe((result) => {
      this.orders = result;
      console.log(this.orders);
    });
  }

  sellingPrice(product: Product) {
    return product.Price - (product.Price * product.Discount) / 100;
  }

  @Input() product!: Product;
}
