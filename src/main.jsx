import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './css/index.css';        // базовый стиль с переменными
import "./css/responsive.css";   // адаптивность

// Импортируем провайдеры MUI и нашу тему
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import muiTheme from './theme/muiTheme'; // <-- Путь к файлу темы, который мы создавали ранее

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      {/* Оборачиваем всё приложение в провайдер темы */}
      <ThemeProvider theme={muiTheme}>
        {/* CssBaseline сбрасывает стили браузера для единообразия */}
        <CssBaseline />
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);