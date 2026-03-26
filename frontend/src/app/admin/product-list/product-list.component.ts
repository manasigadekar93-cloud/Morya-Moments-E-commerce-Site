import { Component, inject } from '@angular/core';
import { CustomerService } from '../../service/customer.service';
import { Product } from '../../types/product';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductCardMainComponent } from '../product-card-main/product-card-main.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Category } from '../../types/category';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardMainComponent, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  customerService = inject(CustomerService);
  searchTerm: string = '';
  categoryId: string = '';
  sortBy: string = '';
  sortOrder: number = -1;
  page = 1;
  pageSize = 6;
  products: Product[] = [];
  route = inject(ActivatedRoute);
  category: Category[] = [];

  ngOnInit() {
    this.customerService.getCategories().subscribe((result) => {
      this.category = result;
    });

    this.route.queryParams.subscribe((x: any) => {
      this.searchTerm = x.search || '';
      this.categoryId = x.categoryId || '';
      this.getProducts();
    });
  }
  getProducts() {
    setTimeout(() => {
      this.customerService
        .getProducts(
          this.searchTerm,
          this.categoryId,
          this.sortBy,
          this.sortOrder,
          this.page,
          this.pageSize
        )
        .subscribe((result) => {
          this.products = result;
        });
    }, 500);
  }

  orderChange(event: any) {
    (this.sortBy = 'Price'), (this.sortOrder = event.target.value);
    this.getProducts();
    console.log(event.target.value);
  }
}
