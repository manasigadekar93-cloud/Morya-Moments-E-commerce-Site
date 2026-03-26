import { Component, inject } from '@angular/core';
import { CustomerService } from '../../service/customer.service';
import { Product } from '../../types/product';
import { ProductCardComponent } from '../product-card/product-card.component';
import { WishlistService } from '../../service/wishlist.service';
import { CartService } from '../../service/cart.service';
import { SliderComponent } from '../slider/slider.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductCardComponent, SliderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  customerService = inject(CustomerService);
  newProduct: Product[] = [];
  wishlistService = inject(WishlistService);
  cartService = inject(CartService);

  ngOnInit() {
    this.customerService.getNewProduct().subscribe((result) => {
      this.newProduct = result;
      // console.log(this.newProduct);
    });
  }
}
