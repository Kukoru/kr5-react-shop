import { useState, useEffect } from 'react';
import '../css/OrderForm.css'; 
import { useLocation } from 'react-router-dom';
import { getProducts } from '../api/productsApi';

export default function OrderForm() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const productId = searchParams.get('productId');

  // const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null); // Теперь стейт внутри компонента

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [agreement, setAgreement] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  // Загружаем товары и ищем выбранный по ID
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProducts();
        // setProducts(data);
        
        if (productId) {
          const found = data.find(p => String(p.id) === productId);
          setSelectedProduct(found);
        }
      } catch (err) {
        setError('Не удалось загрузить товары.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [productId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name || !email || !phone || !agreement) {
      setError('Пожалуйста, заполните все обязательные поля и согласитесь с условиями.');
      return;
    }

    setError('');

    const orderData = {
      product: selectedProduct?.title || 'Товар',
      name,
      email,
      phone,
      comment,
      date: new Date().toLocaleString()
    };

    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    setSuccessMessage('Заявка успешно отправлена!');
    setTimeout(() => {
      setSuccessMessage('');
      setName('');
      setEmail('');
      setPhone('');
      setComment('');
      setAgreement(false);
    }, 1500);
  };

  if (loading) return <p>Загрузка...</p>;

  return (
    <div className="order-form-container">
      <h2>Оформление заявки</h2>
      
      {/* Показываем информацию о товаре */}
      {selectedProduct && (
        <div className="order-product-info" style={{ marginBottom: '20px' }}>
          <h3>Выбран товар: {selectedProduct.title}</h3>
          <p>Цена: {selectedProduct.price} руб.</p>
        </div>
      )}
      
      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}
      
      {error && (
        <div className="form-error">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="order-form" noValidate>
        {/* Скрытое поле можно оставить или убрать, оно не влияет на отображение */}
        <input type="hidden" value={selectedProduct?.id || ''} />

        {/* ... остальные поля формы оставляем как у тебя ... */}
        <div className="order-form__field">
          <label htmlFor="order-name">Имя *</label>
          <input
            id="order-name"
            type="text"
            placeholder="Введите ваше имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
          />
        </div>

        <div className="order-form__field">
          <label htmlFor="order-email">E-mail *</label>
          <input
            id="order-email"
            type="email"
            placeholder="example@mail.ru"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="order-form__field">
          <label htmlFor="order-phone">Телефон *</label>
          <input
            id="order-phone"
            type="tel"
            placeholder="+7 (900) 000-00-00"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="order-form__field">
          <label htmlFor="order-comment">Комментарий</label>
          <textarea
            id="order-comment"
            rows="3"
            placeholder="Дополнительная информация"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>
        </div>

        <div className="order-form__field order-form__field--checkbox">
          <label>
            <input
              type="checkbox"
              checked={agreement}
              onChange={(e) => setAgreement(e.target.checked)}
              required
            />
            Я согласен на обработку персональных данных *
          </label>
        </div>

        <div className="order-form__actions">
          <button type="submit" className="button button--primary">
            Отправить заявку
          </button>
          <button 
            type="button" 
            className="button button--secondary"
            onClick={() => window.history.back()}
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}