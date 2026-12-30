import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Customer, NewCustomer } from './customer';

@Injectable({ providedIn: 'root' })
export class CustomerApiService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = '/api/customers';

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.endpoint);
  }

  createCustomer(customer: NewCustomer): Observable<Customer> {
    return this.http.post<Customer>(this.endpoint, customer);
  }
}
