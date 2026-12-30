# ShopWave — E-Commerce Web Application

**Live demo:** https://ziadhanii.github.io/iti-angular-project-with-json-server/

ShopWave is a multi-role e-commerce web application built with **Angular 21** and backed by **JSON Server** as a mock REST API. It provides a customer storefront along with dedicated **Seller** and **Admin** dashboards, role-based route guards, and HTTP interceptors.

## Features

- **Customer Storefront:** Home page with banner slider, product catalog & product details, wishlist, shopping cart, checkout, order history/details, and user profile.
- **Authentication:** Login, registration, and email confirmation routes with role-based access control (`authGuard`, `guestGuard`, `sellerGuard`, `adminGuard`).
- **Seller Portal:** Seller dashboard, product management, and inventory management.
- **Admin Portal:** Admin dashboard and management views for users, products, categories, orders, and banners.
- **HTTP Pipeline:** Auth, error-handling, and loading-spinner interceptors with toast notifications.

## Technologies Used

- **Angular 21** (`@angular/core` 21.2.11, `@angular/router`, `@angular/forms`, `@angular/animations`, Angular CLI 21.2.9)
- **TypeScript** (`~5.9.2`) & **RxJS** (`~7.8.0`)
- **Bootstrap** (`^5.3.8`) & **Font Awesome** (`^7.2.0`)
- **SCSS**
- **ngx-toastr** (`^20.0.5`)
- **JSON Server** (`^0.17.4`) with `db.json`
- **Vitest** (`^4.0.8`) & **jsdom** (`^27.1.0`)

## Project Structure

```text
├── db.json                 # JSON Server mock database (users, sellers, categories, products, cart, wishlist, orders, payments, banners, reviews)
├── angular.json            # Angular CLI workspace configuration
├── package.json            # Dependencies and npm scripts
└── src/
    ├── app/                # Root component, appConfig, and lazy-loaded routes
    ├── core/               # Route guards, HTTP interceptors, and API services
    ├── environments/       # Environment config (apiUrl: http://localhost:2000)
    ├── features/           # Feature pages (home, products, cart, checkout, orders, wishlist, profile, auth, seller, admin, not-found)
    ├── layouts/            # Layouts for main storefront, auth, seller, and admin
    ├── models/             # TypeScript models (user, seller, category, product, cart, wishlist, order, payment)
    └── shared/             # Shared components (navbar, footer, product-card, star-rating, loading-spinner)
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the JSON Server mock API** (runs on `http://localhost:2000`):

   ```bash
   npm run server
   ```

3. **Start the Angular development server** (runs on `http://localhost:4200/`):

   ```bash
   npm start
   ```

### Additional Scripts

- `npm run build` — Build the application for production into `dist/`
- `npm test` — Run unit tests with Vitest via `ng test`
