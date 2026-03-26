import { Component, inject, Input } from '@angular/core';
import { AuthService } from '../../service/auth.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { User } from '../../types/user';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  authService = inject(AuthService);

  @Input() user!: User;

  // userId: string | null = null; // Define userId property

  // ngOnInit(): void {
  //   userId = this.authService.getUserId(); // Assign userId
  //   console.log('User ID:', this.userId);
  // }
}
