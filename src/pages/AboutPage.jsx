import { Typography, Paper } from '@mui/material';

export default function AboutPage() {
  return (
    <main style={{ padding: '40px' }}>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
        <Typography variant="h4" gutterBottom>
          О нашем магазине
        </Typography>
        <Typography sx={{ mb: 2 }}>
          Добро пожаловать в наш учебный интернет-магазин ShopProject! Мы
          создали этот проект для демонстрации возможностей React,
          маршрутизации и работы с состоянием.
        </Typography>
        <Typography sx={{ mb: 2 }}>
          В каталоге представлены товары различных категорий: от умной техники
          для дома до электроники. Вы можете добавлять товары в корзину,
          оформлять заявки на консультацию и сохранять черновики форм прямо в
          браузере.
        </Typography>
        <Typography sx={{ fontWeight: 'bold' }}>
          Технологии проекта: React, React Router, Material UI, Vite.
        </Typography>
      </Paper>
    </main>
  );
}
