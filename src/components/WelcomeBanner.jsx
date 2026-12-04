import { useState, useEffect } from 'react';
import '../css/WelcomeBanner.css'; // Создадим стили ниже

export default function WelcomeBanner() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Проверяем, закрывал ли пользователь баннер ранее
    const closed = localStorage.getItem('welcome-banner-closed');
    if (closed === 'true') {
      setIsVisible(false);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('welcome-banner-closed', 'true'); // Запоминаем закрытие
  };

  if (!isVisible) return null;

  return (
    <div className="welcome-banner">
      <div className="welcome-banner__inner container">
        <span className="welcome-banner__text" id="welcome-text">
          Добро пожаловать в наш интернет-магазин! Используйте фильтры каталога для быстрого поиска товаров.
        </span>
        <button 
          className="welcome-banner__close" 
          type="button" 
          id="welcome-close" 
          aria-label="Закрыть"
          onClick={handleClose}
        >
          ×
        </button>
      </div>
    </div>
  );
}