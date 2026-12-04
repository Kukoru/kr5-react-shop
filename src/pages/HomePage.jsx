import '../css/HomePage.css';
import { Link } from 'react-router-dom';
import WelcomeBanner from '../components/WelcomeBanner';

export default function HomePage() {
  return (
    <>
      <WelcomeBanner />

      {/* Герой-секция */}
      <section className="hero">
        <h1>Учебный интернет-магазин</h1>
        <p>Это стартовая страница учебного frontend-проекта.</p>
        <Link to="/catalog" className="button button--primary">Перейти к товарам</Link>
      </section>

      {/* Преимущества проекта */}
      <section className="section" id="advantages">
        <h2>Преимущества проекта</h2>
        <ul className="advantages-list">
          <li>Понятная HTML-структура</li>
          <li>Семантические блоки страницы</li>
          <li>Внешний CSS-файл</li>
          <li>Подготовка к многостраничному сайту</li>
        </ul>
      </section>

      {/* Популярные товары */}
      <section className="section" id="popular">
        <h2>Популярные товары</h2>
        <p className="text-center text-muted">Список популярных товаров будет загружен динамически.</p>
      </section>

      {/* Информация для студентов */}
      <aside className="aside-info">
        <h2>Информация для студентов</h2>
        <p>На следующих занятиях проект будет расширяться: появятся формы, модальные окна, Flex/Grid, БЭМ-структура и адаптивная версия сайта.</p>
      </aside>
    </>
  );
}