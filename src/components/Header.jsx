import { Link } from 'react-router-dom';
import '../css/Header.css';

export default function Header({ addedCount }) {
  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <Link to="/" className="site-header__logo">ShopProject</Link>

        <nav aria-label="Основная навигация">
          <ul className="site-nav__list">
            <li><Link to="/" className="site-nav__link">Главная</Link></li>
            <li><Link to="/catalog" className="site-nav__link">Каталог</Link></li>
            <li><Link to="/order" className="site-nav__link">Заявка</Link></li>
            <li><Link to="/about" className="site-nav__link">О нас</Link></li>
            <li><Link to="/contacts" className="site-nav__link">Контакты</Link></li>
            <li> <Link to="/cart" className="site-nav__link site-nav__link--cart"> 🛒 Корзина ({addedCount || 0}) </Link> </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}