export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
}

export type NewCustomer = Pick<Customer, 'firstName' | 'lastName' | 'email'>;
