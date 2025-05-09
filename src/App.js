import React from 'react';
import './App.css';
import LoginPage from './pages/LoginPage';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme'; // استيراد الثيم المخصص

function App() {
  return (
    <ThemeProvider theme={theme}>
      <LoginPage />
    </ThemeProvider>
  );
}

export default App;
