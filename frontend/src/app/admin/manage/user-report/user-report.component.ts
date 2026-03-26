import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../service/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AllReportsComponent } from '../all-reports/all-reports.component';

@Component({
  selector: 'app-user-report',
  imports: [CommonModule, FormsModule, AllReportsComponent],
  templateUrl: './user-report.component.html',
  styleUrl: './user-report.component.css',
})
export class UserReportComponent implements OnInit {
  users: any[] = [];
  filters = {
    gender: '',
    city: '',
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.fetchUsers(); // ✅ Load all users initially
  }

  fetchUsers(): void {
    this.userService.getUsers(this.filters).subscribe(
      (data) => {
        this.users = data;
      },
      (error) => {
        console.error('Error fetching users:', error);
      }
    );
  }

  // ✅ Update filters and fetch users
  onFilterChange(): void {
    this.fetchUsers();
  }
}
