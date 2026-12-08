import React from 'react';
import { Link } from 'react-router-dom';
import '../css/NotFoundPage.css'; // Создай этот пустой файл стилей

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1>Страница не найдена</h1>
      <p>Такой страницы не существует.</p>
      <Link to="/" className="button button--primary">Вернуться на главную</Link>
    </div>
  );
}