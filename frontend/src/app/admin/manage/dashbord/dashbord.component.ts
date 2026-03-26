import { Component, inject } from '@angular/core';
import { CustomerService } from '../../../service/customer.service';
import { AllReportsComponent } from '../all-reports/all-reports.component';
import { ProductService } from '../../../service/product.service';
import { OrderService } from '../../../service/order.service';

@Component({
  selector: 'app-dashbord',
  imports: [AllReportsComponent],
  templateUrl: './dashbord.component.html',
  styleUrl: './dashbord.component.css',
})
export class DashbordComponent {
  customerService = inject(CustomerService);
  productService = inject(ProductService);
  orderService = inject(OrderService);

  // totalCustomers: number = 0;
  totalCustomers: number | null = null; // ✅ Declare totalCustomers property
  totalProducts: number | null = null;
  totalOrders: number | null = null;

  ngOnInit() {
    this.customerService.getTotalCustomers().subscribe({
      next: (data) => {
        console.log('✅ API Response:', data); // 🔍 Check API response
        if (data && data.totalCustomers !== undefined) {
          this.totalCustomers = data.totalCustomers;
          console.log('✔️ Total Customers Set:', this.totalCustomers);
        } else {
          console.error('❌ API Response is invalid:', data);
        }
      },
      error: (error) => {
        console.error('❌ Error fetching customer count:', error);
      },
    });

    this.fetchProductCount();

    this.fetchOrderCount();
  }

  fetchProductCount() {
    console.log('📢 Fetching product count...');
    this.productService.getTotalProducts().subscribe({
      next: (data) => {
        console.log('✔️ Received from API:', data); // 🔍 Debugging log
        if (data && typeof data.totalProducts !== 'undefined') {
          this.totalProducts = data.totalProducts;
          console.log('✔️ Total Products:', this.totalProducts);
        } else {
          console.warn('⚠️ API response does not contain totalProducts:', data);
        }
      },
      error: (error) => {
        console.error('❌ Error fetching product count:', error);
      },
    });
  }

  fetchOrderCount() {
    console.log('📢 Fetching order count...');
    this.orderService.getTotalOrders().subscribe({
      next: (data) => {
        console.log('✔️ Received from API:', data); // 🔍 Debugging log
        if (data && typeof data.totalOrders !== 'undefined') {
          this.totalOrders = data.totalOrders;
          console.log('✔️ Total order:', this.totalOrders);
        } else {
          console.warn('⚠️ API response does not contain totalOrder:', data);
        }
      },
      error: (error) => {
        console.error('❌ Error fetching order count:', error);
      },
    });
  }
}
