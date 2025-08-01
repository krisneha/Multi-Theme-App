import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import Card from '../components/Card';
import { fetchContent } from '../services/api';
import styles from '../assets/styles/Theme1.module.css';
import theme2Styles from '../assets/styles/Theme2.module.css';
import theme3Styles from '../assets/styles/Theme3.module.css';

const Home: React.FC = () => {
  const { theme } = useTheme();
  const [content, setContent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const data = await fetchContent();
        setContent(data);
      } catch (error) {
        console.error('Failed to load content:', error);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  const getThemeStyles = () => {
    switch (theme) {
      case 'theme1': return styles;
      case 'theme2': return theme2Styles;
      case 'theme3': return theme3Styles;
      default: return styles;
    }
  };

  const currentStyles = getThemeStyles();

  return (
    <div className={currentStyles.container}>
      <h1 className={currentStyles.title}>Welcome to our Multi-Theme App</h1>
      <p className={currentStyles.paragraph}>
        This is a demonstration of a theme switcher that changes not just colors but also layout, fonts, and spacing.
      </p>
      
      <button className={currentStyles.button}>Click Me</button>
      
      <h2 className={currentStyles.subtitle}>Content Cards</h2>
      
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className={currentStyles.cardContainer}>
          {content.map((item) => (
            <Card 
              key={item.id}
              title={item.title}
              content={item.content}
              theme={theme}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;