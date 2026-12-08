import { useState } from 'react';
import ProductList from '../components/ProductList';
import '../css/CatalogPage.css'; // Создадим этот файл чуть позже

export default function CatalogPage({ onAdd }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <section>
      <h1>Каталог товаров</h1>
      
      {/* Блок фильтров */}
      <div className="catalog-controls">
        <input
          type="text"
          placeholder="Поиск по названию..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="catalog-search"
        />
        
        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)} 
          className="catalog-select"
        >
          <option value="all">Все категории</option>
          <option value="kitchen">Кухня</option>
          <option value="home">Дом</option>
          <option value="audio">Аудио</option>
          <option value="electronics">Электроника</option>
        </select>
      </div>

      {/* Список товаров */}
      <ProductList searchQuery={searchQuery} selectedCategory={selectedCategory} onAddToCart={onAdd}/>
      
    </section>
  );
}