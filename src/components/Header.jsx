import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box, Badge } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

// Функция определяет стиль кнопки в зависимости от активного маршрута
const getButtonVariant = ({ isActive }) => (isActive ? 'contained' : 'text');

export default function Header({ addedCount }) {
  return (
    <AppBar position="static" color="default">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
        
        {/* Логотип слева */}
        <Box sx={{ flexGrow: 1 }}>
          <Typography 
            variant="h6" 
            component={Link} 
            to="/" 
            className="site-header__logo" 
            sx={{ textDecoration: 'none', color: 'inherit' }}
          >
            ShopProject
          </Typography>
        </Box>

        {/* Меню навигации справа */}
        <nav aria-label="Основная навигация">
          <Button 
            component={Link} 
            to="/" 
            color="inherit" 
            variant={getButtonVariant}
            sx={{ mx: 1 }}
          >
            Главная
          </Button>
          <Button 
            component={Link} 
            to="/catalog" 
            color="inherit" 
            variant={getButtonVariant}
            sx={{ mx: 1 }}
          >
            Каталог
          </Button>
          <Button 
            component={Link} 
            to="/order" 
            color="inherit" 
            variant={getButtonVariant}
            sx={{ mx: 1 }}
          >
            Заявка
          </Button>
          
          {/* Добавляем эти две кнопки */}
          <Button 
            component={Link} 
            to="/about" 
            color="inherit" 
            variant={getButtonVariant}
            sx={{ mx: 1 }}
          >
            О нас
          </Button>
          <Button 
            component={Link} 
            to="/contacts" 
            color="inherit" 
            variant={getButtonVariant}
            sx={{ mx: 1 }}
          >
            Контакты
          </Button>

          {/* Кнопка корзины с бейджем количества товаров */}
          <Button 
            component={Link} 
            to="/cart" 
            color="inherit" 
            variant={getButtonVariant}
            startIcon={
              <Badge badgeContent={addedCount || 0} color="secondary">
                <ShoppingCartIcon />
              </Badge>
            }
            sx={{ mx: 1 }}
          >
            Корзина
          </Button>
        </nav>
        
      </Toolbar>
    </AppBar>
  );
}