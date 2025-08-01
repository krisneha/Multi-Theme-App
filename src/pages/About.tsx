import React from 'react';
import { useTheme } from '../context/ThemeContext';
import styles from '../assets/styles/Theme1.module.css';
import theme2Styles from '../assets/styles/Theme2.module.css';
import theme3Styles from '../assets/styles/Theme3.module.css';

const About: React.FC = () => {
  const { theme } = useTheme();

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
      <h1 className={currentStyles.title}>About Us</h1>
      <div className={currentStyles.content}>
        <p className={currentStyles.paragraph}>
          We are a creative team dedicated to building amazing user experiences with customizable themes.
        </p>
        <p className={currentStyles.paragraph}>
          Our mission is to demonstrate how theme switching can transform not just colors but the entire look and feel of an application.
        </p>
      </div>
    </div>
  );
};

export default About;