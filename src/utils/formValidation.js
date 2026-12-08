export function validateOrderForm(formData) {
  const errors = {};
  const name = formData.name.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();

  if (name.length < 2) {
    errors.name = 'Введите имя не короче 2 символов.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.email = 'Введите корректный e-mail.';
  }

  const phonePattern = /^[\d+()\s-]+$/;
  if (phone.length < 6 || !phonePattern.test(phone)) {
    errors.phone = 'Введите корректный номер телефона.';
  }

  return errors;
}