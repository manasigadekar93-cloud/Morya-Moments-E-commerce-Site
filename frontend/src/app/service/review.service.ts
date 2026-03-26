import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Review } from '../types/review';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  constructor() {}
  http = inject(HttpClient);

  addReview(model: Review) {
    return this.http.post(environment.apiUrl + '/review', model);
  }

  getReview() {
    return this.http.get<Review[]>(environment.apiUrl + '/review');
  }

  items: Review[] = [];
}
