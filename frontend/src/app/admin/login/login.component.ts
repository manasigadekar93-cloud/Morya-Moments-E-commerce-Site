import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  formbuilder = inject(FormBuilder);
  loginform = this.formbuilder.group({
    email: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  authService = inject(AuthService);

  router = inject(Router);

  // login() {
  //   // let value = this.loginform.value;
  //   // console.log(value);
  //   // console.log(this.loginform.value);
  //   this.authService
  //     .login(this.loginform.value.email!, this.loginform.value.password!)
  //     .subscribe((result: any) => {
  //       console.log(result);
  //       localStorage.setItem('token', result.token);
  //       localStorage.setItem('user', JSON.stringify(result.user));
  //       this.router.navigateByUrl('/');
  //     });
  // }

  login() {
    if (this.loginform.invalid) return;

    this.authService
      .login(this.loginform.value.email!, this.loginform.value.password!)
      .subscribe({
        next: (result: any) => {
          localStorage.setItem('token', result.token);
          localStorage.setItem('user', JSON.stringify(result.user));
          this.router.navigateByUrl('/');
        },
        error: (err) => {
          console.error(err);
          alert(err.error.error); // "Email or Password is incorrect"
        },
      });
  }
}
