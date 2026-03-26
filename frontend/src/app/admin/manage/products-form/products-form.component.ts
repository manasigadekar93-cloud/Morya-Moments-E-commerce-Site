import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Category } from '../../../types/category';
import { CategorisService } from '../../../service/categoris.service';
import { ProductService } from '../../../service/product.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-products-form',
  imports: [ReactiveFormsModule, MatInputModule, MatButton, MatSelectModule],
  templateUrl: './products-form.component.html',
  styleUrl: './products-form.component.css',
})
export class ProductsFormComponent {
  formBuilder = inject(FormBuilder);
  productForm = this.formBuilder.group({
    prodId: [null],
    name: [null],
    image: this.formBuilder.array([]),
    id_size: [null],
    DhotarColor: [null],
    UparnColor: [null],
    Price: [null],
    Discount: [null],
    discription: [null],
    stock: [null],
    categoryId: [null],
    isNewModel: [false],
    longDescription: [null],
  });
  // $index: any;

  productService = inject(ProductService);

  categoryService = inject(CategorisService);
  categories: Category[] = [];
  id!: string;
  route = inject(ActivatedRoute);

  ngOnInit() {
    this.addImage();
    this.categoryService.getCategories().subscribe((result) => {
      this.categories = result;
    });
    this.id = this.route.snapshot.params['id'];
    console.log(this.id);
    if (this.id) {
      this.productService.getProductById(this.id).subscribe((result) => {
        for (let $index = 0; $index < result.image.length; $index++) {}
        this.productForm.patchValue(result as any);
      });
    } else {
      this.addImage();
    }
  }

  router = inject(Router);
  addProduct() {
    let value = this.productForm.value;
    console.log(value);
    this.productService.addProduct(value as any).subscribe((result) => {
      alert('Product Added!');
      this.router.navigateByUrl('/admin/products');
    });
  }

  updateProduct() {
    let value = this.productForm.value;
    console.log(value);
    this.productService
      .updateProduct(this.id, value as any)
      .subscribe((result) => {
        alert('Product Updated!');
        this.router.navigateByUrl('/admin/products');
      });
  }

  addImage() {
    this.images.push(this.formBuilder.control(null));
  }

  removeImage() {
    this.images.removeAt(this.images.controls.length - 1);
  }

  get images() {
    return this.productForm.get('image') as FormArray;
  }
}
