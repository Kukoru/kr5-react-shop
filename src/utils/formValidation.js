// src/utils/formValidation.js

export function validateOrderForm(formData) {
  const errors = {};
  const { name, email, phone, comment } = formData;

  // Валидация имени
  if (!name.trim()) {
    errors.name = 'Имя обязательно для заполнения.';
  } else if (name.trim().length < 2) {
    errors.name = 'Имя должно быть не короче 2 символов.';
  }

  // Валидация Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) {
    errors.email = 'E-mail обязателен.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Введите корректный e-mail.';
  }

  // Валидация телефона
  const phonePattern = /^[\d+()\s-]{6,}$/; // Минимум 6 цифр/символов
  if (!phone.trim()) {
    errors.phone = 'Телефон обязателен.';
  } else if (!phonePattern.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите корректный номер телефона.';
  }

  // Валидация комментария (необязательный, но если заполнен — минимум 10 символов)
  if (comment.trim() && comment.trim().length < 10) {
    errors.comment = 'Комментарий должен содержать не менее 10 символов.';
  }

  return errors;
}