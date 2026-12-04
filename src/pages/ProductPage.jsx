import { useParams } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import { useEffect, useState } from 'react';
import '../css/ProductPage.css'; // Создадим позже

export default function ProductPage() {
  const { id } = useParams(); // Получаем id из ссылки /product/:id
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      try {
        const allProducts = await getProducts();
        const found = allProducts.find(p => String(p.id) === id);
        setProduct(found || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]); // Перезагружаем, если сменился id в ссылке

  if (loading) return <p>Загрузка...</p>;
  if (!product) return <p>Товар не найден.</p>;

  return (
    <div className="product-detail">
      {/* Левая колонка: Фото */}
      <div className="product-detail__image">
        <img src={product.image} alt={product.title} />
      </div>

      {/* Правая колонка: Описание */}
      <div className="product-detail__info">
        {/* Бейдж */}
        {product.discountPercent && product.discountPercent > 0 && (
          <span className="badge text-bg-success mb-3">Скидка {product.discountPercent}%</span>
        )}
        
        <h1>{product.title}</h1>
        <p className="lead text-muted">{product.description}</p>
        
        <p className="fs-3 fw-bold">{product.price} руб.</p>
        
        <div className="d-flex gap-2 mb-4">
          <a href="/order" className="button button--primary btn-lg">Оформить заявку</a>
          <a href="/catalog" className="button button-outline-secondary btn-lg">Назад в каталог</a>
        </div>

        {/* Таблица характеристик */}
        <section className="mt-5">
          <h2 className="h4 mb-3">Характеристики</h2>
          <table className="table table-striped table-hover align-middle">
            <caption>Параметры товара</caption>
            <tbody>
              <tr><th>Категория</th><td>{product.categoryName}</td></tr>
              <tr><th>Материал</th><td>—</td></tr>
              <tr><th>Цвет</th><td>—</td></tr>
              <tr><th>Наличие</th><td>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</td></tr>
              <tr><th>Гарантия</th><td>12 месяцев</td></tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}