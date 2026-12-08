import React from 'react';
import '../css/CatalogControls.css'; // Создай этот пустой файл стилей

export default function CatalogControls({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory }) {
  const categories = ['all', 'kitchen', 'home', 'audio', 'electronics'];

  return (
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
        {categories.map(cat => (
          cat !== 'all' && (
            <option key={cat} value={cat}>
              {cat === 'kitchen' ? 'Кухня' : cat === 'home' ? 'Дом' : cat === 'audio' ? 'Аудио' : 'Электроника'}
            </option>
          )
        ))}
      </select>
    </div>
  );
}