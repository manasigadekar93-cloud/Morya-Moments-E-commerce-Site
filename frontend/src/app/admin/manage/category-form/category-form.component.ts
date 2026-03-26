import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { CategorisService } from '../../../service/categoris.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-category-form',
  imports: [FormsModule, MatInputModule, MatButtonModule],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.css',
})
export class CategoryFormComponent {
  name!: string;
  categoryService = inject(CategorisService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  isEdit = false;
  id!: string;
  ngOnInit() {
    this.id = this.route.snapshot.params['id'];

    if (this.id) {
      this.isEdit = true;
      this.categoryService.getCategoryById(this.id).subscribe((result: any) => {
        console.log(result);
        this.name = result.name;
      });
    }
  }

  add() {
    console.log(this.name);
    this.categoryService.addCategories(this.name).subscribe((result: any) => {
      alert('Category Added');
      this.router.navigateByUrl('/admin/categories');
    });
  }

  update() {
    console.log(this.name);
    this.categoryService
      .updateCategories(this.id, this.name)
      .subscribe((result: any) => {
        alert('Category Updated');
        this.router.navigateByUrl('/admin/categories');
      });
  }
}
