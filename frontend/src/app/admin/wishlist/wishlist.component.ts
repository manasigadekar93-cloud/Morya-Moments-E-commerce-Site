import { Component, inject, Input } from '@angular/core';
import { Product } from '../../types/product';
import { WishlistService } from '../../service/wishlist.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../service/cart.service';
import { CustomerService } from '../../service/customer.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent {
  @Input() product!: Product;
  wishlistService = inject(WishlistService);
  wishlists: Product[] = [];

  customerService = inject(CustomerService);
  route = inject(ActivatedRoute);
  // product!: Product;

  sellingPrice(product: Product) {
    return product.Price - (product.Price * product.Discount) / 100;
  }

  ngOnInit() {
    this.wishlistService.init();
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

  cartService = inject(CartService);

  addToCart(product: Product) {
    console.log(product);
    if (!this.isProductInCart(product._id!)) {
      this.cartService.addToCart(product._id!, 1).subscribe(() => {
        this.cartService.init();
      });
    } else {
      this.cartService.removeFromCart(product._id!).subscribe(() => {
        this.cartService.init();
      });
    }
  }
  isProductInCart(productId: string) {
    if (this.cartService.items.find((x) => x.product._id == productId)) {
      return true;
    } else {
      return false;
    }
  }
}
