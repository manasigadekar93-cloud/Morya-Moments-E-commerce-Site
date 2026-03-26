// import { Component, inject, Input } from '@angular/core';
// import { CartService } from '../../service/cart.service';
// import { Product } from '../../types/product';
// import {
//   FormBuilder,
//   FormsModule,
//   ReactiveFormsModule,
//   FormGroup,
// } from '@angular/forms';
// import { OrderService } from '../../service/order.service';
// import { Order } from '../../types/order';
// import { AuthService } from '../../service/auth.service';

// @Component({
//   selector: 'app-shopping-cart',
//   standalone: true,
//   imports: [ReactiveFormsModule, FormsModule],
//   templateUrl: './shopping-cart.component.html',
//   styleUrl: './shopping-cart.component.css',
// })
// export class ShoppingCartComponent {
//   // @Input() product!: Product;
//   cartService = inject(CartService);

//   ngOnInit() {
//     this.cartService.init();
//   }

//   get cartItems() {
//     return this.cartService.items;
//   }

//   sellingPrice(product: Product) {
//     return product.Price - (product.Price * product.Discount) / 100;
//   }

//   // added
//   OriginalPrice(product: Product) {
//     return product.Price;
//   }

//   OriginalDiscount(product: Product) {
//     return product.Discount;
//   }

//   addToCart(productId: string, quantity: number) {
//     this.cartService.addToCart(productId, quantity).subscribe((result) => {
//       this.cartService.init();
//     });
//   }

//   removeFromCart(productId: string) {
//     this.cartService.removeFromCart(productId).subscribe((result) => {
//       alert('Do you want to delete the product?');
//       this.cartService.init();
//     });
//   }

//   get totalAmount() {
//     let amount = 0;
//     for (let index = 0; index < this.cartItems.length; index++) {
//       const element = this.cartItems[index];
//       amount += this.sellingPrice(element.product) * element.quantity;
//     }
//     return amount;
//   }
//   // added
//   get totalOriginalAmt() {
//     let amount = 0;
//     for (let index = 0; index < this.cartItems.length; index++) {
//       const element = this.cartItems[index];
//       amount += this.OriginalPrice(element.product) * element.quantity;
//     }
//     return amount;
//   }

//   get totalOriginalDisc() {
//     let amount = 0;
//     for (let index = 0; index < this.cartItems.length; index++) {
//       const element = this.cartItems[index];
//       amount += this.OriginalDiscount(element.product) * element.quantity;
//     }
//     return amount;
//   }

//   orderStep: number = 0;
//   formbuilder = inject(FormBuilder);
//   paymentType = 'cash';
//   addressForm = this.formbuilder.group({
//     name: [''],
//     mobileNo: [''],
//     address1: [''],
//     address2: [''],
//     city: [''],
//     pincode: [''],
//   });
//   checkout() {
//     this.orderStep = 1;
//   }
//   addAddress() {
//     this.orderStep = 2;
//   }
//   orderService = inject(OrderService);
//   completeOrder() {
//     let order: Order = {
//       items: this.cartItems,
//       paymentType: this.paymentType,
//       address: this.addressForm.value,
//       date: new Date(),
//       totalAmount: this.totalAmount,
//     };
//     this.orderService.addOrder(order).subscribe((result) => {
//       alert('Your order is completed!');
//       this.cartService.init();
//       this.orderStep = 0;
//     });

//     console.log(order);
//   }
// }

declare var Razorpay: any;

import { Component, inject, Input } from '@angular/core';
import { CartService } from '../../service/cart.service';
import { Product } from '../../types/product';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
} from '@angular/forms';
import { OrderService } from '../../service/order.service';
import { HttpClient } from '@angular/common/http';
import { Order } from '../../types/order';
import { environment } from '../../../environments/environment.development';
import { RouterLink } from '@angular/router';
import { CustomerService } from '../../service/customer.service';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.css',
})
export class ShoppingCartComponent {
  cartService = inject(CartService);

  //
  // product1:Product[]=[]
  //

  ngOnInit() {
    this.cartService.init();
    // for payment
    this.cartService.init();
    this.calculateTotal();
    //
  }

  get cartItems() {
    return this.cartService.items;
  }

  sellingPrice(product: Product) {
    return product.Price - (product.Price * product.Discount) / 100;
  }

  // added
  OriginalPrice(product: Product) {
    return product.Price;
  }

  OriginalDiscount(product: Product) {
    return product.Discount;
  }

  addToCart(productId: string, quantity: number) {
    this.cartService.addToCart(productId, quantity).subscribe((result) => {
      this.cartService.init();
    });
  }

  //
  // addToCart(productId: string, change: number) {
  //   this.customerService
  //     .getProductById(productId)
  //     .subscribe((latestProduct) => {
  //       if (!latestProduct) {
  //         alert('Product not found!');
  //         return;
  //       }

  //       const availableStock: number = Number(latestProduct.stock); // Ensure it's a number
  //       let cartItem = this.cartItems.find(
  //         (item) => item.product._id === productId
  //       );
  //       let currentQuantity = cartItem ? cartItem.quantity : 0;
  //       let newQuantity = currentQuantity + change;

  //       if (newQuantity > availableStock) {
  //         alert(`Only ${availableStock} units are available!`);
  //         newQuantity = availableStock; // Limit to stock
  //       }

  //       if (newQuantity < 1) {
  //         alert('Quantity cannot be less than 1.');
  //         return;
  //       }

  //       this.cartService.addToCart(productId, newQuantity).subscribe(() => {
  //         this.cartService.init();
  //       });
  //     });
  // }

  // update product
  // addToCart(productId: string, quantity: number) {
  //   if (this.productQuntity() == quantity) {
  //     this.cartService.addToCart(productId, quantity).subscribe((result) => {
  //       this.cartService.init();
  //     });
  //   }
  // }
  // productQuntity(product: Product) {
  //   return product.stock
  // }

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
      amount += this.sellingPrice(element.product) * element.quantity;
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

  customerService = inject(CustomerService);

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
}
