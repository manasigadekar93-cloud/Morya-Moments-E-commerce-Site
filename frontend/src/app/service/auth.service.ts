import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../types/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor() {}
  http = inject(HttpClient);

  register(
    name: string,
    email: string,
    password: string,
    mobileNo: string,
    city: string,
    fullName: string,
    gender: string
  ) {
    return this.http.post(environment.apiUrl + '/auth/register', {
      name,
      email,
      password,
      mobileNo,
      city,
      fullName,
      gender,
    });
  }
  //

  login(email: string, password: string) {
    return this.http.post(environment.apiUrl + '/auth/login', {
      email,
      password,
    });
  }

  editProfile(id: string, model: User) {
    return this.http.put(environment.apiUrl + '/profile/' + id, model);
  }

  getUserById(id: string) {
    return this.http.get<User>(environment.apiUrl + '/profile/' + id);
  }

  // for displaying user name in profile

  get isLoggedIn() {
    let token = localStorage.getItem('token');
    if (token) {
      return true;
    }
    return false;
  }

  get isAdmin() {
    let userData = localStorage.getItem('user');
    if (userData) {
      return JSON.parse(userData).isAdmin;
    }
    return false;
  }

  get userName() {
    let userData = localStorage.getItem('user');
    if (userData) {
      return JSON.parse(userData).name;
    }
    return null;
  }

  get userEmail() {
    let userData = localStorage.getItem('user');
    if (userData) {
      return JSON.parse(userData).email;
    }
    return null;
  }

  get fullName() {
    let userData = localStorage.getItem('user');
    if (userData) {
      return JSON.parse(userData).fullName;
    }
    return null;
  }

  get city() {
    let userData = localStorage.getItem('user');
    if (userData) {
      return JSON.parse(userData).city;
    }
    return null;
  }

  get mobileNo() {
    let userData = localStorage.getItem('user');
    if (userData) {
      return JSON.parse(userData).mobileNo;
    }
    return null;
  }

  get gender() {
    let userData = localStorage.getItem('user');
    if (userData) {
      return JSON.parse(userData).gender;
    }
    return null;
  }

  // for edit profile
  // getUserId(): string | null {
  //   let userData = localStorage.getItem('user');

  //   if (userData) {
  //     let parsedUser = JSON.parse(userData);
  //     return parsedUser.id ? parsedUser.id : null;
  //   }

  //   return null;
  // }
  getUserId(): string | null {
    return localStorage.getItem('userId')
      ? String(localStorage.getItem('userId'))
      : null;
  }

  //

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}
