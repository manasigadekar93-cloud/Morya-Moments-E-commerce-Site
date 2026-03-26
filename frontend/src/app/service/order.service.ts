import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Order } from '../types/order';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  http = inject(HttpClient);
  constructor() {}

  addOrder(order: Order) {
    return this.http.post(environment.apiUrl + '/customer/orders', order);
  }
  getCustomerOrders() {
    return this.http.get<Order[]>(environment.apiUrl + '/customer/orders');
  }

  getAdminOrder() {
    return this.http.get<Order[]>(environment.apiUrl + '/orders');
  }

  // update stock
  purchaseProduct(id: string, quantity: number) {
    return this.http.put(environment.apiUrl + '/products/' + id, quantity);
  }

  updateOrderStatus(id: string, status: string) {
    return this.http.post(environment.apiUrl + '/orders/' + id, {
      status: status,
    });
  }

  getTotalOrders() {
    console.log('📢 Calling getTotalCustomers() API');
    return this.http.get<{ totalOrders: number }>(
      environment.apiUrl + '/orders/count'
    );
  }

  getOrders(params: any) {
    return this.http.get<any>(`${environment.apiUrl}/ordersReport`, { params });
  }

  getSellingReport() {
    return this.http.get<any>('http://localhost:3000/sellingReport');
  }

  // getSellingReport(filters: any) {
  //   return this.http.get<any>('http://localhost:3000/sellingReport', {
  //     params: filters,
  //   });
  // }
}
