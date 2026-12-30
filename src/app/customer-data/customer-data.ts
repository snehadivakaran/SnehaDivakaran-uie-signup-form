import { DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { CustomerApiService } from '../customer-api.service';
import { Customer } from '../customer';

@Component({
  selector: 'app-customer-data',
  imports: [
    DatePipe,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatTableModule,
    RouterLink,
  ],
  templateUrl: './customer-data.html',
  styleUrl: './customer-data.css',
})
export class CustomerData implements OnInit {
  private readonly customerApi = inject(CustomerApiService);

  protected readonly displayedColumns = ['id', 'firstName', 'lastName', 'email', 'createdAt', 'action'];
  protected customers: Customer[] = [];
  protected isLoading = true;
  protected errorMessage: string | null = null;

  ngOnInit(): void {
    this.loadCustomers();
  }

  protected loadCustomers(): void {
    this.isLoading = true;
    this.errorMessage = null;

    this.customerApi.getCustomers().subscribe({
      next: (customers) => {
        this.customers = customers;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Customer data could not be loaded. Check that the mock API is running, then try again.';
        this.isLoading = false;
      },
    });
  }
}
