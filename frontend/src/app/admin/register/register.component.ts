import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  formbuilder = inject(FormBuilder);
  registerForm = this.formbuilder.group({
    name: ['', [Validators.required]],
    fullName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    mobileNo: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
    city: ['', Validators.required],
    gender: ['', Validators.required],
  });

  authService = inject(AuthService);

  router = inject(Router);

  register() {
    let value = this.registerForm.value;
    console.log(value);
    this.authService
      .register(
        value.name!,
        value.email!,
        value.password!,
        value.mobileNo!,
        value.city!,
        value.fullName!,
        value.gender!
        // value,.DOB!
      )
      .subscribe((result) => {
        alert('You are registered!');
        this.router.navigateByUrl('/login');
      });
  }
}
