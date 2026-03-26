import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './edit-profile.component.html',
  styleUrl: './edit-profile.component.css',
})
export class EditProfileComponent {
  authService = inject(AuthService);
  formBuilder = inject(FormBuilder);
  editForm = this.formBuilder.group({
    id: [null],
    name: [null],
    email: [null],
    mobileNo: [null],
    city: [null],
    // isAdmin: user.isAdmin,
    fullName: [null],
    gender: [null],
  });

  id!: string;
  route = inject(ActivatedRoute);

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    console.log(this.id);
    if (this.id) {
      this.authService.getUserById(this.id).subscribe((result) => {
        this.editForm.patchValue(result as any);
      });
    } else {
    }
  }

  editProfile() {}
}

// export class EditProfileComponent implements OnInit {
//   editForm: FormGroup;
//   customerId: number | null = null;

//   constructor(private fb: FormBuilder, private authService: AuthService) {
//     this.editForm = this.fb.group({
//       fullName: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       gender: ['', Validators.required],
//       // birthday: ['', Validators.required],
//       mobileNo: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
//       // hintName: [''],
//     });
//   }

//   ngOnInit(): void {
//     this.customerId = this.authService.getUserId();

//     console.log('Fetched Customer ID:', this.customerId); // Debugging Line ✅

//     if (this.customerId) {
//       this.authService.getCustomerById(this.customerId).subscribe((data) => {
//         console.log('Fetched Customer Data:', data); // Debugging Line ✅
//         this.editForm.patchValue(data);
//       });
//     } else {
//       alert('No customer ID found! Please log in again.');
//     }
//   }

//   onSubmit() {
//     if (this.editForm.valid && this.customerId) {
//       this.authService
//         .updateCustomer(this.customerId, this.editForm.value)
//         .subscribe(() => {
//           alert('Profile updated successfully!');
//         });
//     }
//   }
// }
