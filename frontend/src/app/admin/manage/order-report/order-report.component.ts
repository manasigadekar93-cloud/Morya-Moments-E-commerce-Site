import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../../service/order.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AllReportsComponent } from '../all-reports/all-reports.component';

@Component({
  selector: 'app-order-report',
  imports: [FormsModule, CommonModule, AllReportsComponent],
  templateUrl: './order-report.component.html',
  styleUrl: './order-report.component.css',
})
export class OrderReportComponent implements OnInit {
  filters = {
    customerName: '',
    paymentType: '',
    status: '',
    date: '',
  };
  orders: any[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.fetchOrders();
  }
  fetchOrders(): void {
    this.orderService.getOrders(this.filters).subscribe(
      (data: any[]) => {
        this.orders = data.map((order: any) => ({
          ...order,
          userName: order.userId?.name || 'Unknown',
          userEmail: order.userId?.email || 'N/A',
          userMobile: order.userId?.mobileNo || 'N/A',
        }));

        console.log('Filtered Orders:', this.orders);
      },
      (error) => {
        console.error('Error fetching orders:', error);
      }
    );
  }

  onFilterChange(): void {
    this.fetchOrders();
  }

  // fetchOrders() {
  //   this.orderService.getOrders(this.filters).subscribe(
  //     (data) => {
  //       this.orders = data;
  //       console.log('Filtered Orders:', this.orders);
  //     },
  //     (error) => {
  //       console.error('Error fetching orders:', error);
  //     }
  //   );
  // }
}
