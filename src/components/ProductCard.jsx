import { Link } from 'react-router-dom';
import '../css/ProductCard.css'; // создадим этот файл стилей чуть позже

export default function ProductCard({ product, onAddToCart }) {
  const { id, title, price, image, category, isAvailable, badge, oldPrice } = product;

  return (
    <article className={`product-card ${badge === 'Скидка' ? 'product-card--discount' : ''} ${badge === 'Новинка' ? 'product-card--featured' : ''}`}>
      {/* Бейдж */}
      {badge && <span className={`product-card__badge product-card__badge--${badge.toLowerCase()}`}>{badge}</span>}
      
      {/* Фото */}
      <div className="product-card__image">
        <img src={image} alt={title} loading="lazy" />
      </div>

      {/* Категория */}
      <span className="product-card__category">{category}</span>

      {/* Название и цена */}
      <h3 className="product-card__title">{title}</h3>
      <p className="product-card__price">
        {oldPrice && <s className="product-card__price-old">{oldPrice} руб.&nbsp;</s>}
        {price} руб.
      </p>

      {/* Кнопки действий */}
      <div className="product-card__actions">
        {/* Кнопка просмотра деталей */}
        <Link 
          to={`/product/${id}`} 
          className="button button--secondary product-card__button"
        >
          Подробнее
        </Link>

        {/* Кнопка Добавить в корзину (для счетчика) */}
        <button 
          onClick={() => onAddToCart && onAddToCart(product)} 
          disabled={!isAvailable} 
          className="button button--primary product-card__button"
          style={{ pointerEvents: !isAvailable ? 'none' : 'auto', opacity: !isAvailable ? 0.6 : 1 }}
        >
          {isAvailable ? 'В корзину' : 'Нет в наличии'}
        </button>

        {/* Кнопка Оформить заявку (оставляем как есть, если нужна) */}
        <Link 
          to={`/order?productId=${id}`} 
          className="button button--info product-card__button" /* другой цвет */
          disabled={!isAvailable}
          style={{ pointerEvents: !isAvailable ? 'none' : 'auto', opacity: !isAvailable ? 0.6 : 1, marginLeft: '8px' }}
        >
          {isAvailable ? 'Купить сразу' : 'Нет в наличии'}
        </Link>
      </div>
    </article>
  );
}