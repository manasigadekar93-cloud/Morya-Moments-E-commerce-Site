import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RazorpayService {
  http = inject(HttpClient);
  constructor() {}
  createOrder(orderData: any) {
    return this.http.post('http://localhost:5000/create-order', orderData);
  }

  verifyPayment(paymentData: any) {
    return this.http.post('http://localhost:5000/verify-payment', paymentData);
  }
}
