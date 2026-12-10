import React from 'react';
import { Link } from 'react-router-dom';
import '../css/CartPage.css'; // Подключаем стили

export default function CartPage({ items, onRemove }) {
  // Вычисляем итоговую сумму заказа
  const totalPrice = items.reduce((sum, item) => {
    const quantity = item.quantity || 1; // Если количество не задано, считаем за 1
    return sum + item.price * quantity;
  }, 0);

  return (
    <main className="app-main">
      <section className="cart-page">
        <h1>Корзина покупок</h1>

        {/* Кнопка возврата в каталог */}
        <Link to="/catalog" className="button button--secondary">
          Перейти в каталог
        </Link>

        {/* Проверяем, есть ли товары */}
        {items.length === 0 ? (
          <p className="cart-empty-message">
            Ваша корзина пока пуста. Добавьте товары из каталога, чтобы оформить заказ.
          </p>
        ) : (
          <>
            {/* Список товаров */}
            <div className="cart-items">
              {items.map((item, index) => (
                <div key={index} className="cart-item">
                  <div className="cart-item__info">
                    <h3 className="cart-item__title">{item.title}</h3>
                    <p>Количество: {item.quantity} шт. × {item.price.toLocaleString()} руб.</p>
                  </div>
                  
                  {/* Итоговая цена за позицию */}
                  <div className="cart-item__total-price">
                    {(item.price * item.quantity).toLocaleString()} руб.
                  </div>

                  {/* Кнопка удаления */}
                  <button 
                    onClick={() => onRemove(item.id)} 
                    className="cart-item__delete-btn"
                  >
                    Удалить
                  </button>
                </div>
              ))}

            </div>
            {/* Итоговая сумма внизу */}
            <div className="cart-total">
              <p>Итого к оплате: {totalPrice.toLocaleString()} руб.</p>
            </div>
          </>
        )}
      </section>
    </main>
  );
}