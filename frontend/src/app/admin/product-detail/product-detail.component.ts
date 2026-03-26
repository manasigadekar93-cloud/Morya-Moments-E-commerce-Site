import { Component, inject, Input } from '@angular/core';
import { CustomerService } from '../../service/customer.service';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../types/product';
import { ProductCardMainComponent } from '../product-card-main/product-card-main.component';
import { WishlistService } from '../../service/wishlist.service';
import { CartService } from '../../service/cart.service';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
} from '@angular/forms';
import { ReviewService } from '../../service/review.service';
import { ReviewComponent } from '../review/review.component';
import { OrderService } from '../../service/order.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';
declare var Razorpay: any;

@Component({
  selector: 'app-product-detail',
  imports: [
    ProductCardMainComponent,
    FormsModule,
    ReactiveFormsModule,
    ReviewComponent,
  ],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent {
  customerService = inject(CustomerService);
  route = inject(ActivatedRoute);
  product!: Product;
  mainImage!: String;
  newProduct: any;
  similarProduct: Product[] = [];
  // review: Review[] = [];

  reviewService = inject(ReviewService);
  //review1!: Review; //added for review

  //constructor(private cdr: ChangeDetectorRef) {} //added

  ngOnInit() {
    this.route.params.subscribe((x: any) => {
      this.getProductDetails(x.id);
    });
    this.cartService.init();
    this.calculateTotal();

    // this.reviewService.getReview().subscribe((result) => {
    //   this.review = result;
    // });
  }

  getProductDetails(id: string) {
    this.customerService.getProductById(id).subscribe((result) => {
      this.product = result;
      this.mainImage = 'http://localhost:3000' + this.product.image[0];
      console.log(this.product);

      this.customerService
        .getProducts('', this.product.categoryId, '', -1, 1, 4)
        .subscribe((result) => {
          this.similarProduct = result;
        });
    });
  }

  changeImages(url: String) {
    this.mainImage = 'http://localhost:3000' + url;
  }

  get sellingPrice() {
    return Math.round(
      this.product.Price - (this.product.Price * this.product.Discount) / 100
    );
  }

  wishlistService = inject(WishlistService);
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

  //
  // for bye now

  get cartItems() {
    return this.cartService.items;
  }

  sellingPrice1(product: Product) {
    return product.Price - (product.Price * product.Discount) / 100;
  }

  // added
  OriginalPrice(product: Product) {
    return product.Price;
  }

  OriginalDiscount(product: Product) {
    return product.Discount;
  }

  removeFromCart(productId: string) {
    this.cartService.removeFromCart(productId).subscribe((result) => {
      alert('Do you want to delete the product?');
      this.cartService.init();
    });
  }

  get totalAmount() {
    let amount = 0;
    for (let index = 0; index < this.cartItems.length; index++) {
      const element = this.cartItems[index];
      amount += this.sellingPrice1(element.product) * element.quantity;
    }
    return amount;
  }

  // added
  get totalOriginalAmt() {
    let amount = 0;
    for (let index = 0; index < this.cartItems.length; index++) {
      const element = this.cartItems[index];
      amount += this.OriginalPrice(element.product) * element.quantity;
    }
    return amount;
  }

  get totalOriginalDisc() {
    let amount = 0;
    for (let index = 0; index < this.cartItems.length; index++) {
      const element = this.cartItems[index];
      amount += this.OriginalDiscount(element.product) * element.quantity;
    }
    return amount;
  }
  orderStep: number = 0;
  formbuilder = inject(FormBuilder);
  //
  paymentForm: FormGroup;
  constructor(private formBuilder: FormBuilder) {
    this.paymentForm = this.formBuilder.group({
      paymentMethod: ['cash'], // Default to 'cash'
    });
  }
  //
  paymentType = 'cash';
  addressForm = this.formbuilder.group({
    name: [''],
    mobileNo: [''],
    address1: [''],
    address2: [''],
    city: [''],
    pincode: [''],
  });
  checkout() {
    this.orderStep = 1;
    this.buyNow(this.product);
  }
  addAddress() {
    this.orderStep = 2;
  }
  orderService = inject(OrderService);
  // for payment
  http = inject(HttpClient);

  totalAmountNew: number = 0;

  calculateTotal() {
    this.totalAmountNew = this.cartService.items.reduce(
      (sum, item) => sum + item.product.Price * item.quantity,
      0
    );
  }

  // completeOrder() {
  //   let order = {
  //     items: this.cartService.items,
  //     // paymentType: 'Razorpay',
  //     paymentType: this.paymentForm.value.paymentMethod,
  //     address: this.addressForm.value,
  //     date: new Date(),
  //     totalAmount: this.totalAmount,
  //   };

  //   this.orderService.addOrder(order).subscribe(() => {
  //     alert('Your order is completed!');
  //     this.cartService.init();
  //   });
  // }

  makePayment() {
    const selectedPayment = this.paymentForm.value.paymentMethod;

    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }

    if (selectedPayment === 'razorpay') {
      this.initiateRazorpay();
    } else {
      this.completeOrder();
    }
  }

  initiateRazorpay() {
    const amount = this.totalAmount;

    this.http
      .post(environment.apiUrl + '/customer/orders', {
        amount: amount,
        currency: 'INR',
      })
      .subscribe((response: any) => {
        const options = {
          key: 'rzp_test_X9sFUlfl124NjD',
          amount: response.amount,
          currency: response.currency,
          order_id: response.id,
          handler: (paymentResponse: any) => {
            alert(
              'Payment successful! Payment ID: ' +
                paymentResponse.razorpay_payment_id
            );
            this.completeOrder();
          },
        };

        const rzp = new Razorpay(options);
        rzp.open();
      });
  }

  //update product

  completeOrder() {
    let order = {
      items: this.cartService.items,
      paymentType: this.paymentForm.value.paymentMethod,
      address: this.addressForm.value,
      date: new Date(),
      totalAmount: this.totalAmount,
    };

    this.orderService.addOrder(order).subscribe(() => {
      alert('Your order is completed!');

      // Reduce stock for each product
      this.cartService.items.forEach((item) => {
        if (item.product._id) {
          this.customerService
            .updateStock(item.product._id, item.quantity)
            .subscribe(
              (response) => {
                console.log(
                  `Stock updated for product: ${item.product.name}`,
                  response
                );
              },
              (error) => {
                console.error(
                  `Stock update failed for product: ${item.product.name}`,
                  error
                );
              }
            );
        } else {
          console.error('Missing product ID for:', item.product);
        }
      });

      this.cartService.init();
    });
  }

  buyNow(product: Product) {
    if (!product) {
      alert('Product not found!');
      return;
    }

    // Fetch the latest stock from the database before proceeding
    this.customerService
      .getProductById(product._id!)
      .subscribe((latestProduct) => {
        if (Number(latestProduct.stock) < 1) {
          // Convert stock to a number
          alert(`This product is out of stock!`);
          return;
        }

        // Create order with quantity always set to 1
        let order = {
          items: [{ product: product, quantity: 1 }], // Quantity is always 1
          paymentType: this.paymentForm.value.paymentMethod,
          address: this.addressForm.value,
          date: new Date(),
          totalAmount: this.sellingPrice1(product), // Price for 1 item
        };

        // this.orderService.addOrder(order).subscribe(() => {
        //   alert('Your order is completed!');

        //   // Reduce stock in the database
        //   this.customerService.updateStock(product._id!, 1).subscribe(
        //     (response) => {
        //       console.log(
        //         `✅ Stock updated for product: ${product.name}`,
        //         response
        //       );
        //     },
        //     (error) => {
        //       console.error(
        //         `❌ Stock update failed for product: ${product.name}`,
        //         error
        //       );
        //     }
        //   );
        // });
      });
  }
}
