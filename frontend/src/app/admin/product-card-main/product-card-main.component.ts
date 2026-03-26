import { Component, inject, Input } from '@angular/core';
import { Product } from '../../types/product';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../service/wishlist.service';

@Component({
  selector: 'app-product-card-main',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-card-main.component.html',
  styleUrl: './product-card-main.component.css',
})
export class ProductCardMainComponent {
  @Input() product!: Product;
  wishlistService = inject(WishlistService);

  get sellingPrice() {
    return (
      this.product.Price - (this.product.Price * this.product.Discount) / 100
    );
  }

  addToWishList(product: Product) {
    console.log(product);
    if (this.isInWishlist(product)) {
      this.wishlistService
        .removeFromWishlist(product._id!)
        .subscribe((result) => {
          this.wishlistService.init();
        });
    } else {
      this.wishlistService.addInWishlist(product._id!).subscribe((result) => {
        this.wishlistService.init();
      });
    }
  }

  isInWishlist(product: Product) {
    let isExist = this.wishlistService.wishlists.find(
      (x) => x._id == product._id
    );
    if (isExist) return true;
    else return false;
  }
}
