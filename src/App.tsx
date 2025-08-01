import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import AppRoutes from './routes';
import './assets/styles/global.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppRoutes />
    </ThemeProvider>
  );
};

export default App;