# MarketConnect

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.15.
MarketConnect – Customer Sign-Up Application

1. Project Overview

MarketConnect is a responsive customer sign-up application built using Angular. It allows users to register their details through a simple sign-up form and view the list of customers who have successfully registered.

The application includes form validation, mock REST API integration, customer data storage, and a customer listing page. It is also designed to be extensible, allowing additional customer information to be captured in the future.

2. Application Features & User Flow

Step 1: Access the Sign-Up Page

When the application loads, the user is presented with the MarketConnect sign-up page.

The page provides a clean and user-friendly interface for capturing customer information.

The layout is responsive and adapts to different screen sizes, including desktop and mobile devices.

Step 2: Complete the Sign-Up Form

The sign-up form captures the following customer details:

First Name – Mandatory field.

Last Name – Mandatory field.

Email Address – Mandatory field.

Form validation:

All three fields are required.

Appropriate validation is applied to ensure the email address is entered in a valid format.

Users are prompted with validation messages when mandatory fields are left empty or invalid information is entered.

The form submission is enabled only when the required information is valid.

Step 3: Submit the Form

Once all mandatory fields have been completed successfully, the user can click the Connect button to submit the form.

On clicking the button, the application sends a request to a mock REST API endpoint.

The submitted customer information is stored in a JSON file through the mock API implementation.

The API processes the request and returns a successful HTTP 200 response.

Step 4: Display the Success Message

Once a successful API response is received, a confirmation message is displayed on the user interface.

The message confirms that the customer has successfully joined the list.

The customer's first name is included in the confirmation message to provide a more personalised experience.

Example:
"You're on the list, John!"

Step 5: Navigate to the Customer List

The application header includes a Customer List navigation option in the top-right corner.

Clicking this option navigates the user to a separate Customer List page.

This page displays all customers who have been successfully added through the sign-up form.

Step 6: View Registered Customers

All registered customers are displayed in a structured table.

The table provides an overview of the customer information captured during registration, including:

First Name

Last Name

Email Address

The customer list provides a centralised view of the registrations received so far.

Step 7: Future Extensibility – Add More Customer Details

Each customer record includes an Add More button on the right-hand side.

This functionality provides a foundation for extending the application in the future.

Additional customer information and questions can be introduced without changing the overall sign-up experience.

The application structure is designed to support future enhancements as business requirements evolve.

3. Technical Highlights

Frontend Framework: Angular

Form Handling: Form validation with mandatory fields.

API Integration: Mock REST API endpoint.

Data Storage: JSON-based customer data storage.

API Response: HTTP 200 on successful submission.

Responsive Design: Supports desktop and mobile devices.

Navigation: Separate Sign-Up and Customer List pages.

Scalability: Designed to accommodate additional customer fields and information in the future.


## Development server

Run the app and its JSON-backed mock API together:

```bash
npm start
```

Open `http://localhost:4200/`. Sign-ups are sent to `POST /api/customers` and saved in `mock-api/customers.json`; successful submissions return HTTP 200. The customer table is available at `/customers`. To run only the API, use `npm run start:mock-api`. This local mock API is for development only.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
