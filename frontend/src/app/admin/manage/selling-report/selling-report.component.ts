import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../../service/order.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AllReportsComponent } from '../all-reports/all-reports.component';

@Component({
  selector: 'app-selling-report',
  imports: [FormsModule, CommonModule, AllReportsComponent],
  templateUrl: './selling-report.component.html',
  styleUrl: './selling-report.component.css',
})
export class SellingReportComponent implements OnInit {
  filters = {
    customerName: '',
    paymentType: '',
    status: '',
    date: '',
  };
  orders: any[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.fetchOrders();
    console.log('Orders Data in Component:', this.orders);
  }
  totalSales: number = 0;
  fetchOrders() {
    this.orderService.getSellingReport().subscribe(
      (data) => {
        console.log('Orders received from API:', data);
        this.orders = data;

        // ✅ Calculate total sales
        this.totalSales = this.orders.reduce(
          (sum, order) => sum + order.totalOrderPrice,
          0
        );
      },
      (error) => {
        console.error('Error fetching orders:', error);
      }
    );
  }
}
