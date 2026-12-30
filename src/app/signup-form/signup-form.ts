import { Component, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CustomerApiService } from '../customer-api.service';

@Component({
  selector: 'app-signup-form',
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
  ],
  templateUrl: './signup-form.html',
  styleUrl: './signup-form.css',
})
export class SignupForm {
  private readonly customerApi = inject(CustomerApiService);

  protected readonly signupForm = new FormGroup({
    firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });

  protected isSubmitted = false;
  protected isSubmitting = false;
  protected submissionError: string | null = null;

  protected onSubmit(): void {
    if (this.isSubmitting || this.isSubmitted) {
      return;
    }

    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submissionError = null;

    this.customerApi.createCustomer(this.signupForm.getRawValue()).subscribe({
      next: () => {
        this.isSubmitted = true;
        this.isSubmitting = false;
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 0) {
          this.submissionError =
            'The mock API is not reachable. Restart the app with "npm start" from the project folder, then try again.';
        } else if (error.status === 404) {
          this.submissionError =
            'The API route was not found. Stop the old dev server and restart with "npm start" from the project folder.';
        } else {
          const apiMessage =
            typeof error.error?.error === 'string' ? error.error.error : null;
          this.submissionError =
            apiMessage ?? `We could not save your sign-up (HTTP ${error.status}). Please try again.`;
        }
        this.isSubmitting = false;
      },
    });
  }
}
