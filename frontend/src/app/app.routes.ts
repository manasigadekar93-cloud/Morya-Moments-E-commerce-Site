import { Routes } from '@angular/router';
import { HomeComponent } from './admin/home/home.component';
import { CategoriesComponent } from './admin/manage/categories/categories.component';
import { CategoryFormComponent } from './admin/manage/category-form/category-form.component';
import { ProductsComponent } from './admin/manage/products/products.component';
import { ProductsFormComponent } from './admin/manage/products-form/products-form.component';
import { ProductListComponent } from './admin/product-list/product-list.component';
import { ProductDetailComponent } from './admin/product-detail/product-detail.component';
import { RegisterComponent } from './admin/register/register.component';
import { LoginComponent } from './admin/login/login.component';
import { authGaurd } from './core/auth-guard';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { adminGaurd } from './core/admin-guard';
import { ProfileComponent } from './admin/profile/profile.component';
import { ProductListNewComponent } from './admin/product-list-new/product-list-new.component';
import { WishlistComponent } from './admin/wishlist/wishlist.component';
import { ShoppingCartComponent } from './admin/shopping-cart/shopping-cart.component';
import { CustomerOrdersComponent } from './admin/customer-orders/customer-orders.component';
import { OrdersComponent } from './admin/manage/orders/orders.component';
import { EditProfileComponent } from './admin/edit-profile/edit-profile.component';
import { UserReportComponent } from './admin/manage/user-report/user-report.component';
import { AllReportsComponent } from './admin/manage/all-reports/all-reports.component';
import { DashbordComponent } from './admin/manage/dashbord/dashbord.component';
import { ProductReportComponent } from './admin/manage/product-report/product-report.component';
import { OrderReportComponent } from './admin/manage/order-report/order-report.component';
import { SellingReportComponent } from './admin/manage/selling-report/selling-report.component';
import { OrderDetailsComponent } from './admin/order-details/order-details.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    // canActivate: [authGaurd],
  },
  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/categories',
    component: CategoriesComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/categories/add',
    component: CategoryFormComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/categories/:id',
    component: CategoryFormComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/products',
    component: ProductsComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/products/add',
    component: ProductsFormComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/products/:id',
    component: ProductsFormComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/orders',
    component: OrdersComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/reports',
    component: AllReportsComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/userReports',
    component: UserReportComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/productReports',
    component: ProductReportComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/orderReports',
    component: OrderReportComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/sellingReports',
    component: SellingReportComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'admin/dash',
    component: DashbordComponent,
    canActivate: [adminGaurd],
  },
  {
    path: 'product',
    component: ProductListComponent,
    canActivate: [authGaurd],
  },
  {
    path: 'product/:id',
    component: ProductDetailComponent,
    canActivate: [authGaurd],
  },
  {
    path: 'register',
    component: RegisterComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [authGaurd],
  },
  {
    path: 'profile/:id',
    component: EditProfileComponent,
    canActivate: [authGaurd],
  },
  {
    path: 'wishlists',
    component: WishlistComponent,
    canActivate: [authGaurd],
  },
  {
    path: 'cart',
    component: ShoppingCartComponent,
    canActivate: [authGaurd],
  },
  {
    path: 'orders',
    component: CustomerOrdersComponent,
    canActivate: [authGaurd],
  },
  {
    path: 'orders/:id',
    component: OrderDetailsComponent,
    canActivate: [authGaurd],
  },
];
