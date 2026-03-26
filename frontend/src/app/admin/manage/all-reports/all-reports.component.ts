import { Component, AfterViewInit, ElementRef, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { createIcons, icons } from 'lucide';
import { CustomerService } from '../../../service/customer.service';

@Component({
  selector: 'app-all-reports',
  standalone: true,
  imports: [RouterModule], // Pick only used icons],
  templateUrl: './all-reports.component.html',
  styleUrl: './all-reports.component.css',
})
export class AllReportsComponent implements AfterViewInit {
  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    // Replace all placeholder elements with Lucide icons
    createIcons({ icons, attrs: { width: '24', height: '24' } });
    createIcons();
  }

  dashboardCards = [
    { title: 'Total Users', value: 2, icon: 'user' },
    { title: 'Total Categories', value: 7, icon: 'layers' },
    { title: 'Total Sellers', value: 2, icon: 'shopping-cart' },
    { title: 'Total Orders', value: 5, icon: 'package' },
  ];

  // ngAfterViewInit() {
  //   createIcons();  // Initialize icons after the view loads
  // }
}
