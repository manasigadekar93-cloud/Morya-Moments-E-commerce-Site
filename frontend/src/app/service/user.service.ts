import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor() {}
  http = inject(HttpClient);

  getUsers(params: any) {
    return this.http.get<any>(`${environment.apiUrl}/users`, { params }); // ✅ Corrected URL
  }
}
