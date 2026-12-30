import { Routes } from '@angular/router';
import { CustomerData } from './customer-data/customer-data';
import { SignupForm } from './signup-form/signup-form';

export const routes: Routes = [
  { path: '', component: SignupForm, pathMatch: 'full' },
  { path: 'customers', component: CustomerData },
  { path: '**', redirectTo: '' },
];
