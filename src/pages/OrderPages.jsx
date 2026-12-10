import { useState, useEffect } from 'react';
import '../css/OrderPage.css';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';
import { Alert } from '@mui/material';

const ORDER_DRAFT_KEY = 'kr5-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: ''
};

export default function OrderPage({ selectedProduct }) {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  // Чтение черновика при загрузке страницы
  useEffect(() => {
    const savedDraft = localStorage.getItem(ORDER_DRAFT_KEY);
    if (savedDraft) {
      try {
        setFormData(JSON.parse(savedDraft));
      } catch {
        localStorage.removeItem(ORDER_DRAFT_KEY);
      }
    }
  }, []);

  // Сохранение черновика при изменении полей
  useEffect(() => {
    localStorage.setItem(ORDER_DRAFT_KEY, JSON.stringify(formData));
  }, [formData]);

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage('Проверьте правильность заполнения полей.');
      return;
    }

    console.log('Заявка:', { ...formData, product: selectedProduct?.title });
    setFormMessage('Заявка успешно подготовлена!');
    
    // Очистка черновика после успешной отправки
    localStorage.removeItem(ORDER_DRAFT_KEY);
    setFormData(initialFormData);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setIsSubmitted(false);
    localStorage.removeItem(ORDER_DRAFT_KEY);
    setFormMessage('');
  };

  return (
    <main className="app-main">
      <section className="order-page">
        <h2>Оформление заявки</h2>
        {selectedProduct && (
          <p><strong>Выбран товар:</strong> {selectedProduct.title}</p>
        )}
        
        <form className="order-form" onSubmit={handleSubmit} noValidate>
          <FormField 
            label="Имя *" 
            name="name" 
            value={formData.name} 
            error={isSubmitted ? errors.name : ''} 
            onChange={handleFieldChange} 
            placeholder="Иван Иванов" 
          />
          
          <FormField 
            label="E-mail *" 
            name="email" 
            type="email" 
            value={formData.email} 
            error={isSubmitted ? errors.email : ''} 
            onChange={handleFieldChange} 
            placeholder="example@mail.ru" 
          />
          
          <FormField 
            label="Телефон *" 
            name="phone" 
            type="tel" 
            value={formData.phone} 
            error={isSubmitted ? errors.phone : ''} 
            onChange={handleFieldChange} 
            placeholder="+7 (999) 000-00-00" 
          />
          
          <FormField 
            label="Комментарий" 
            name="comment" 
            value={formData.comment} 
            error={isSubmitted ? errors.comment : ''} 
            onChange={handleFieldChange} 
            placeholder="Дополнительная информация" 
            as="textarea" 
          />

          <div className="order-form__actions">
            <button type="submit" className="button button--primary">Отправить заявку</button>
            <button type="button" className="button button--secondary" onClick={handleReset}>Очистить форму</button>
          </div>

          {formMessage && (
            <Alert severity={isFormValid ? 'success' : 'warning'} sx={{ mt: 2 }}>
              {formMessage}
            </Alert>
          )}
        </form>
      </section>
    </main>
  );
}