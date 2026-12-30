# Paradise Nursery Shopping Application

A client-side plant catalog and shopping-cart demo for browsing houseplants from Paradise Nursery.

## Project Overview

Paradise Nursery Shopping Application is a fully functional shopping cart system built with React and Redux. The application allows users to browse a diverse collection of plants organized by category, view detailed product information, add items to their cart, and manage their shopping experience seamlessly.

## Features

- **Landing Page**: Beautiful welcome screen with company branding and "Get Started" button
- **Product Catalog**: Browse plants organized by categories (Indoor Plants, Outdoor Plants, Succulents, Flowering Plants, Medicinal Plants, Decorative Plants)
- **Product Display**: Each plant includes thumbnail image, name, and price
- **Shopping Cart**: Manage cart items with quantity adjustment, item removal, and total cost calculation
- **Navigation**: Persistent navbar with Home, Plants, and Cart links
- **Cart Counter**: Real-time cart icon showing total number of items
- **Responsive Design**: User-friendly interface optimized for various screen sizes

## Technology Stack

- **Frontend**: React.js
- **State Management**: Redux
- **Styling**: CSS3
- **Package Manager**: npm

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

## Components

`src/index.js` defines the `/`, `/products`, `/cart`, and `/about` routes. `src/components/Navbar.jsx` provides
navigation; `src/features/cart/` contains the route pages and product/cart UI.

## Author

Paradise Nursery Development Team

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

The README's former component tree did not match the current `src/` layout. The root `package.json` declares
React 18.2.0, React Router 6.14.0, Redux 4.2.1, Redux Toolkit 1.9.5, and `react-scripts` 5.0.1. The project
license is listed in [LICENSE](LICENSE).