import { state } from '@angular/animations';
import { inject } from '@angular/core';
import { CanActivate, CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../service/auth.service';

export const adminGaurd: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn) {
    if (authService.isAdmin) {
      return true;
    } else {
      router.navigateByUrl('/');
      return false;
    }
    return true;
  } else {
    router.navigateByUrl('/login');
    return false;
  }
};
