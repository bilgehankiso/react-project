# Paradise Nursery Plant Catalog and Cart Demo

A React course-project demo where visitors browse a fixed catalog of houseplants, add products to a cart, and
adjust quantities. It has no order-processing backend or checkout integration.

## Project Overview

The app presents a fixed set of plant products in six categories. Visitors can add products to a client-side cart,
adjust quantities, remove items, and see the cart total. Checkout is a placeholder; the app does not place orders.

## Features

- **Landing Page**: Beautiful welcome screen with company branding and "Get Started" button
- **Product Catalog**: Browse the hard-coded Indoor Plants, Outdoor Plants, Succulents, Flowering Plants,
  Medicinal Plants, and Decorative Plants categories.
- **Product Cards**: See each product's image, name, and listed price.
- **Shopping Cart**: Add products, increment or decrement quantities, remove items, clear the cart, and see
  quantity and price totals.
- **Navigation**: Move between the home, products, cart, and about routes; the navigation bar displays the cart
  quantity.

## Technology Stack

- React `18.2.0`, React Router `6.14.0`, Redux Toolkit `1.9.5`, and React Redux `8.1.1`.
- CSS stylesheets and Create React App scripts (`react-scripts` `5.0.1`).
- npm; package versions are declared in `package.json`.

## Repository Structure

```
src/
├── components/Navbar.jsx
├── features/cart/       # App, product list, cart, and about page
├── store/                # Redux store and cart slice
├── styles/               # Application styles
└── index.js               # Router and React entry point
```

## Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/bilgehankiso/react-project.git
cd react-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open the local address printed by the development server in your browser.

## Usage

1. **Browse Plants**: Click "Get Started" on the landing page to view the product catalog
2. **Add to Cart**: Click "Add to Cart" button on any plant to add it to your shopping cart
3. **View Cart**: Click the cart icon in the navbar to view your shopping cart
4. **Manage Cart**: Adjust quantities, remove items, or clear your cart
5. **Checkout**: The button displays a “coming soon” placeholder; no checkout service is implemented.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Starts the Create React App test runner; no application test files are currently included.

## Routes and Components

`src/index.js` defines the `/`, `/products`, `/cart`, and `/about` routes. `src/components/Navbar.jsx` provides
navigation; `src/features/cart/` contains the route pages and product/cart UI.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Architecture and Integrations

The React Router routes render local page components. Redux Toolkit stores cart items and totals in client-side
application state. The checked-in project does not define a backend, external API, or persistent cart storage.

## Roadmap and Known Limitations

- Checkout is a placeholder and does not submit an order.
- Cart state is in memory and is not persisted across reloads.
- No TODO/FIXME markers or application test files were found.

## Verification Required

The original README described the project as fully functional and claimed responsive design; the source only
implements a client-side catalog/cart demo and a placeholder checkout. Product data and image URLs are hard-coded
in the product-list component. The project license is listed in [LICENSE](LICENSE).