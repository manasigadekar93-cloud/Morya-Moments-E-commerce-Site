import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../service/product.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AllReportsComponent } from '../all-reports/all-reports.component';

@Component({
  selector: 'app-product-report',
  standalone: true,
  imports: [CommonModule, FormsModule, AllReportsComponent],
  templateUrl: './product-report.component.html',
  styleUrl: './product-report.component.css',
})
export class ProductReportComponent implements OnInit {
  products: any[] = [];
  filters = {
    prodId: '',
    DhotarColor: '',
    UparnColor: '',
    minPrice: '',
    maxPrice: '',
    isNewModel: '',
  };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.fetchProducts(); // ✅ Load all products initially
  }

  fetchProducts(): void {
    // Ensure minPrice and maxPrice are strings (not null)
    this.filters.minPrice = this.filters.minPrice
      ? String(this.filters.minPrice)
      : '';
    this.filters.maxPrice = this.filters.maxPrice
      ? String(this.filters.maxPrice)
      : '';

    console.log('🟠 Sending Filters:', this.filters);

    this.productService.getProducts(this.filters).subscribe(
      (data) => {
        this.products = data;
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    );
  }

  // ✅ Update filters and fetch products
  onFilterChange(): void {
    this.fetchProducts();
  }
}
