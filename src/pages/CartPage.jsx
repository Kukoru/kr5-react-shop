import React from 'react';
import { Link } from 'react-router-dom';
import '../css/CartPage.css';

export default function CartPage({ items }) {
  return (
    <main className="app-main">
      <section>
        <h1>Корзина покупок</h1>
        
        {items.length === 0 ? (
          <p>Ваша корзина пока пуста. Добавьте товары из каталога, чтобы оформить заказ.</p>
        ) : (
          <div>
            {items.map((item, index) => (
              <div key={index} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
                <h3>{item.title}</h3>
                <p>{item.price} руб.</p>
              </div>
            ))}
          </div>
        )}

        <Link to="/catalog" className="button button--secondary">Перейти в каталог</Link>
      </section>
    </main>
  );
}