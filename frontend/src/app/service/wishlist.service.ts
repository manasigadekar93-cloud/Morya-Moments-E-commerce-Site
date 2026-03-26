import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../types/product';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  constructor() {}
  http = inject(HttpClient);
  wishlists: Product[] = [];

  init() {
    return this.getWishList().subscribe((result) => {
      this.wishlists = result;
    });
  }
  getWishList() {
    return this.http.get<Product[]>(environment.apiUrl + '/customer/wishlists');
  }
  addInWishlist(productId: string) {
    return this.http.post(
      environment.apiUrl + '/customer/wishlists/' + productId,
      {}
    );
  }
  removeFromWishlist(productId: string) {
    return this.http.delete(
      environment.apiUrl + '/customer/wishlists/' + productId
    );
  }
}
