import { Component, inject } from '@angular/core';
import { Category } from '../../types/category';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { CustomerService } from '../../service/customer.service';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../service/cart.service';
import { AdminDashboardComponent } from '../admin-dashboard/admin-dashboard.component';

@Component({
  selector: 'app-header',
  imports: [RouterLink, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  customerService = inject(CustomerService);
  categoryList: Category[] = [];
  authService = inject(AuthService);
  searchTerm!: String;

  // for cart number
  cartService = inject(CartService);
  get cartItems() {
    return this.cartService.items;
  }
  get totalCarts() {
    let amount = 0;
    for (let index = 0; index < this.cartItems.length; index++) {
      const element = this.cartItems[index];
      amount += element.quantity;
    }
    return amount;
  }

  ngOnInit() {
    this.customerService.getCategories().subscribe((result) => {
      this.categoryList = result;
    });
  }

  router = inject(Router);
  onSearch(e: any) {
    if (e.target.value) {
      this.router.navigateByUrl('/product?search=' + e.target.value);
    }
  }

  searchCategory(id: string) {
    this.searchTerm = '';
    this.router.navigateByUrl('/product?categoryId=' + id);
  }

  logout() {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
