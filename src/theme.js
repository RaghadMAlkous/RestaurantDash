import { createTheme } from '@mui/material/styles';

const theme = createTheme({

  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  typography: {
    fontFamily: 'INTER',
  },
  palette: {
    primary: {
      main: '#FF914D', // ← اللون الأساسي الجديد
      hover: '#e57f3f'
    },

  },
});

export default theme;
