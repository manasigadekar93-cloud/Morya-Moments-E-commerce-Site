import { Component, inject, viewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CategorisService } from '../../../service/categoris.service';
import { MatButtonModule } from '@angular/material/button';
import { RouterEvent } from '@angular/router';
import { RouterLink } from '@angular/router';
import { Category } from '../../../types/category';
import { ProductService } from '../../../service/product.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-products',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatButtonModule,
    RouterLink,
    MatIconModule,
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  displayedColumns: string[] = [
    // 'id',
    'prodId',
    'name',
    'id_size',
    'DhotarColor',
    'UparnColor',
    'Price',
    'Discount',
    'discription',
    'stock',
    'action',
    // 'shortDescription',
  ];
  dataSource: MatTableDataSource<Category>;

  readonly paginator = viewChild.required(MatPaginator);
  readonly sort = viewChild.required(MatSort);

  productService = inject(ProductService);
  constructor() {
    this.dataSource = new MatTableDataSource([] as any);
  }

  ngOnInit() {
    this.getServerData();
  }

  private getServerData() {
    this.productService.getAllProducts().subscribe((result: any) => {
      console.log(result);
      this.dataSource.data = result;
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator();
    this.dataSource.sort = this.sort();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  delete(id: string) {
    this.productService.deleteProduct(id).subscribe((result) => {
      alert('Product Deleted!');
      this.getServerData();
    });
  }
}
