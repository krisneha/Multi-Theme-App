import { useTheme } from '../context/ThemeContext';

export const useCurrentTheme = () => {
  const { theme } = useTheme();
  
  const getThemeClass = (styles: Record<string, string>) => {
    switch (theme) {
      case 'theme1': return styles.theme1;
      case 'theme2': return styles.theme2;
      case 'theme3': return styles.theme3;
      default: return styles.theme1;
    }
  };
  
  return { theme, getThemeClass };
};