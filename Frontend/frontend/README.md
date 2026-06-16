# AlfaShop Frontend

This project is a React TypeScript frontend for an e-commerce application similar to alfagift.id.

## Features

- Responsive design for mobile and desktop
- Product browsing and searching
- Product categories
- Product details
- Shopping cart
- Checkout process
- User authentication
- User profile management

## Tech Stack

- React 18
- TypeScript
- React Router for navigation
- Material-UI for UI components
- Styled Components for custom styling
- Axios for API requests

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
# or
yarn install
```

### Running the Development Server

```bash
npm start
# or
yarn start
```

This will start the development server at [http://localhost:3000](http://localhost:3000).

### Building for Production

```bash
npm run build
# or
yarn build
```

This will create an optimized production build in the `build` folder.

## Project Structure

- `src/components/` - Reusable UI components
  - `common/` - Common components used across the app
  - `layout/` - Layout components (Header, Footer)
  - `home/` - Components specific to the homepage
  - `product/` - Components related to products
  - `cart/` - Components related to shopping cart
  - `checkout/` - Components related to checkout
  - `auth/` - Components related to authentication
- `src/pages/` - Page components
- `src/services/` - API services
- `src/utils/` - Utility functions
- `src/styles/` - Global styles
- `src/assets/` - Static assets (images, icons)

## Backend Integration

This frontend is designed to work with a .NET backend. The API endpoints are configured in `src/services/api.ts`. Make sure the backend server is running and the API base URL is correctly set.

## License

This project is licensed under the MIT License.