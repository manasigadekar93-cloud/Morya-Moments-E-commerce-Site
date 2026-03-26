import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../types/product';
import { environment } from '../../environments/environment.development';
import { Category } from '../types/category';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  constructor() {}
  http = inject(HttpClient);

  // for payment
  // selectedProductForCheckout!: Product;

  // getSelectedProductForCheckout() {
  //   return this.selectedProductForCheckout
  // }

  // setSelectedProductForCheckout(product: Product) {
  //   this.selectedProductForCheckout = product;
  // }
  //

  getNewProduct() {
    return this.http.get<Product[]>(
      environment.apiUrl + '/customer/new-product'
    );
  }

  getCategories() {
    return this.http.get<Category[]>(environment.apiUrl + '/customer/category');
  }

  getProducts(
    searchTerm: string,
    categoryId: String,
    sortBy: string,
    sortOrder: number,
    page: number,
    pageSize: number
  ) {
    return this.http.get<Product[]>(
      environment.apiUrl +
        `/customer/products?searchTerm=${searchTerm}&categoryId=${categoryId}&sortBy=${sortBy}&sortOrder=${sortOrder}&page=${page}&pageSize=${pageSize}`
    );
  }

  getProductById(id: string) {
    return this.http.get<Product>(
      environment.apiUrl + '/customer/product/' + id
    );
  }

  // update stock

  updateStock(productId: string, purchasedQuantity: number) {
    console.log(
      `📢 Calling updateStock() for Product ID: ${productId}, Quantity: ${purchasedQuantity}`
    );

    return this.http.put(
      environment.apiUrl + '/orders/updateStock', // Ensure correct endpoint
      { productId, purchasedQuantity } // ✅ Match backend field names
    );
  }

  // total user
  // API to get total number of customers
  getTotalCustomers() {
    console.log('📢 Calling getTotalCustomers() API');
    return this.http.get<{ totalCustomers: number }>(
      environment.apiUrl + '/customer/count'
    );
  }
}
