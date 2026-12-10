// src/theme/muiTheme.js
import { createTheme } from '@mui/material/styles';

const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2', // Синий цвет для кнопок и акцентов
    },
    secondary: {
      main: '#dc004e', // Красный/Малиновый
    },
    success: {
      main: '#388e3c', // Зеленый для статусов "В наличии"
    },
    error: {
      main: '#d32f2f', // Красный для ошибок
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export default muiTheme;