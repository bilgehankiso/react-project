import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store/Store';
import App from './features/cart/App';
import ProductList from './features/cart/ProductList';
import CartItem from './features/cart/CartItem';
import AboutUs from './features/cart/AboutUs';
import './styles/App.css';

const Root = () => {
  return (
    <Provider store={store}>
      <Router>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/cart" element={<CartItem />} />
            <Route path="/about" element={<AboutUs />} />
          </Routes>
          <footer className="footer">
            <p>&copy; 2024 Paradise Nursery. All rights reserved.</p>
          </footer>
        </div>
      </Router>
    </Provider>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Root />);
