
# E-Commerce Test Automation Portfolio

A hands-on Playwright learning project developed to demonstrate
UI, API and end-to-end testing of an e-commerce application.

## Technologies

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- REST API Testing
- Git and GitHub

## Test Coverage

| Module | Coverage |
| --- | --- |
| Authentication | Valid and invalid login, logout |
| Product | Product search and validation |
| Shopping Cart | Add, update and remove items |
| Checkout | Billing and mandatory field validation |
| Payment | Successful payment and negative scenarios |
| Invoice | Invoice validation |
| API | GET and POST requests, status codes and response validation |
| End-to-End | Complete e-commerce workflows |

## Test Results

- 30 tests passed in the baseline test run
- 22 UI tests
- 8 API tests
- 5 reusable Page Object classes

## Application Under Test

https://practicesoftwaretesting.com/

## Installation

1. Install dependencies:

   npm ci

2. Install Playwright browsers:

   npx playwright install

3. Copy `.env.example` to `.env` and provide valid test account credentials.

4. Run the tests:

   npx playwright test

5. View the HTML test report:

   npx playwright show-report

## About the Author

Wong Yue Kai

ISTQB-certified QA professional with approximately 20 years
of experience in software testing, including banking, payments
and SaaS applications.

Currently expanding my hands-on test automation skills
with Playwright and TypeScript.
