import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react'; 
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import NotFoundPage from './pages/NotFoundPage';
import Header from './components/Header';
import Footer from './components/Footer';
import OrderForm from './components/OrderForm';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import ContactsPage from './pages/ContactsPage';

export default function App() {
  // Состояние корзины (загружаем из хранилища)
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Счетчик для шапки сайта
  const [addedCount, setAddedCount] = useState(() => {
    const saved = localStorage.getItem('addedCount');
    return saved ? Number(saved) : 0;
  });

  // Функция добавления товара в корзину
  const handleAddToCart = (product) => {
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(item => item.id === product.id);

      if (existingItemIndex > -1) {
        // Если товар уже есть — увеличиваем количество
        const newItems = [...prevItems];
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: (newItems[existingItemIndex].quantity || 1) + 1,
        };
        return newItems;
      } else {
        // Если товара нет — добавляем новый с количеством 1
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Функция удаления товара из корзины
  const handleRemoveFromCart = (productId) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => item.id !== productId);
      return newItems; // Возвращаем отфильтрованный массив
    });
  };

  // Хук: автоматически обновляем счетчик товаров и сохраняем его в localStorage
  // при любом изменении массива cartItems
  useEffect(() => {
    // Считаем общее количество всех единиц товара во всей корзине
    const totalQuantity = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    // Обновляем состояние и сохраняем значение
    setAddedCount(totalQuantity);
    localStorage.setItem('addedCount', String(totalQuantity));
  }, [cartItems]); // Перезапускается каждый раз, когда меняется корзина

  // Сохранение самой корзины в localStorage
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <>
      <Header addedCount={addedCount} />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage onAdd={handleAddToCart} />} />
          <Route path="/product/:id" element={<ProductPage onAdd={handleAddToCart} />} />
          <Route path="/order" element={<OrderForm />} />
          <Route path="/cart" element={<CartPage items={cartItems} onRemove={handleRemoveFromCart} />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}