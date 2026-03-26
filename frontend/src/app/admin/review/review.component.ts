import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ Import CommonModule
import { ReviewService } from '../../service/review.service';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Review } from '../../types/review';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule], // ✅ Add CommonModule
  templateUrl: './review.component.html',
  styleUrl: './review.component.css',
})
export class ReviewComponent implements OnInit {
  reviews: Review[] = [];
  visibleReviews: number = 2;
  showAll: boolean = false;

  formbuilder = inject(FormBuilder);
  reviewService = inject(ReviewService);

  reviewForm = this.formbuilder.group({
    name: [''],
    rating: [''],
    message: [''],
  });

  ngOnInit() {
    this.reviewService.getReview().subscribe((result) => {
      this.reviews = result;
    });
  }

  review() {
    let value: Review = this.reviewForm.value as Review;
    console.log('Form Data Submitted:', value);

    this.reviewService.addReview(value).subscribe(() => {
      alert('Thank you for your response😊!');
      this.reviewForm.reset();
      this.ngOnInit();
    });
  }

  toggleReviews() {
    this.visibleReviews = this.showAll ? 2 : this.reviews.length;
    this.showAll = !this.showAll;
  }

  // Function to generate an array of stars based on rating
  getStars(rating: any): number[] {
    return Array(Number(rating) || 0).fill(0);
  }
}
