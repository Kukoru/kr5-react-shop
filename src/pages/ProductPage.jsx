import { useParams } from 'react-router-dom';
import { getProducts } from '../api/productsApi'; // Оставляем твой импорт
import { useEffect, useState } from 'react';

// Импортируем компоненты MUI
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProduct() {
      try {
        const allProducts = await getProducts();
        const found = allProducts.find(p => String(p.id) === id);
        if (found) {
          setProduct(found);
        } else {
          setError('Товар не найден');
        }
      } catch (err) {
        setError('Ошибка при загрузке данных');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <Typography variant="h6">Загрузка товара...</Typography>
      </Box>
    );
  }

  if (error || !product) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || 'Произошла ошибка при загрузке товара.'}
        </Alert>
        <Button component="a" href="/catalog" variant="contained">
          Назад в каталог
        </Button>
      </Box>
    );
  }

  const formattedPrice = `${product.price.toLocaleString()} руб.`;

  return (
    <main style={{ padding: '40px' }}>
      <Card sx={{ maxWidth: 1200, mx: 'auto', display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
        
        {/* Левая часть: Фото */}
        <CardMedia
          component="img"
          sx={{ width: { xs: '100%', md: '40%' }, objectFit: 'cover' }}
          image={product.image}
          alt={product.title}
        />

        {/* Правая часть: Описание */}
        <CardContent sx={{ flexGrow: 1, p: 3 }}>
          
          {/* Бейдж скидки */}
          {product.discountPercent && product.discountPercent > 0 && (
            <Chip 
              label={`Скидка ${product.discountPercent}%`} 
              color="success" 
              size="small" 
              sx={{ mb: 2 }} 
            />
          )}

          <Typography variant="h4" gutterBottom>
            {product.title}
          </Typography>
          
          <Typography variant="body1" paragraph color="text.secondary">
            {product.description}
          </Typography>

          <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', mb: 2 }}>
            {formattedPrice}
          </Typography>

          <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
            <Button 
              href="/order" 
              variant="contained" 
              size="large"
              disabled={!product.isAvailable}
            >
              Оформить заявку
            </Button>
            <Button 
              href="/catalog" 
              variant="outlined" 
              size="large"
            >
              Назад в каталог
            </Button>
          </Stack>

          {/* Таблица характеристик */}
          <Paper sx={{ mt: 3 }}>
            <Table size="small">
              <TableBody>
                <TableRow><TableCell><strong>Категория</strong></TableCell><TableCell>{product.categoryName}</TableCell></TableRow>
                <TableRow><TableCell><strong>Материал</strong></TableCell><TableCell>—</TableCell></TableRow>
                <TableRow><TableCell><strong>Цвет</strong></TableCell><TableCell>—</TableCell></TableRow>
                <TableRow><TableCell><strong>Наличие</strong></TableCell><TableCell>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</TableCell></TableRow>
                <TableRow><TableCell><strong>Гарантия</strong></TableCell><TableCell>12 месяцев</TableCell></TableRow>
              </TableBody>
            </Table>
          </Paper>

        </CardContent>
      </Card>
    </main>
  );
}