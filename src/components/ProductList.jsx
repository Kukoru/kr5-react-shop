import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { getProducts } from '../api/productsApi'; // Путь проверен по твоей структуре

// Компонент принимает пропсы фильтрации от CatalogPage
export default function ProductList({ searchQuery = '', selectedCategory = 'all', onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Загрузка товаров при монтировании компонента
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError('Не удалось загрузить товары.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []); // Пустой массив зависимостей — грузим один раз

  // Фильтрация полученного массива на основе пропсов
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) return <p>Загрузка товаров...</p>;
  if (error) return <p className="text-danger">{error}</p>;
  if (filteredProducts.length === 0) return <p>Товаров по вашему запросу не найдено.</p>;

  return (
    <div className="products-grid">
      {filteredProducts.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart}/>
      ))}
    </div>
  );
}