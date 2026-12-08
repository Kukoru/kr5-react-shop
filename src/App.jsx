import { Routes, Route } from 'react-router-dom';
import { useState } from 'react'; 
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import NotFoundPage from './pages/NotFoundPage';
import Header from './components/Header';
import Footer from './components/Footer';
import OrderForm from './components/OrderForm';
import CartPage from './pages/CartPage';

export default function App() {
  // Состояние корзины
  const [cartItems, setCartItems] = useState([]);
  
  // Счетчик для шапки сайта
  const [addedCount, setAddedCount] = useState(0);

  // Функция добавления товара (принимает объект товара)
  const handleAddToCart = (product) => {
    setAddedCount(prev => prev + 1);
    setCartItems(prevItems => [...prevItems, product]);
  };

  return (
    <>
      <Header addedCount={addedCount} />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage onAdd={handleAddToCart} />} />
          <Route path="/product/:id" element={<ProductPage onAdd={handleAddToCart} />} />
          <Route path="/order" element={<OrderForm />} />
          <Route path="/cart" element={<CartPage items={cartItems} />} /> {/* Один маршрут */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}