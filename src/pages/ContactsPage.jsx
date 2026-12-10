import { Box, Typography, Paper, Stack } from '@mui/material';

export default function ContactsPage() {
  return (
    <main style={{ padding: '40px' }}>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
        <Typography variant="h4" gutterBottom align="center">
          Контакты
        </Typography>
        
        <Stack spacing={3}>
          <Box>
            <Typography variant="h6">Адрес:</Typography>
            <Typography>г. Москва, ул. Учебная, д. 1</Typography>
          </Box>
          
          <Box>
            <Typography variant="h6">Телефон:</Typography>
            <Typography>+7 (999) 000-00-00</Typography>
          </Box>
          
          <Box>
            <Typography variant="h6">Email:</Typography>
            <Typography>support@shopproject.ru</Typography>
          </Box>
          
          <Box>
            <Typography variant="h6">Режим работы:</Typography>
            <Typography>Ежедневно с 9:00 до 21:00</Typography>
          </Box>
        </Stack>
      </Paper>
    </main>
  );
}