import React from 'react';
import { useTheme } from '../context/ThemeContext';
import styles from '../assets/styles/Theme1.module.css';
import theme2Styles from '../assets/styles/Theme2.module.css';
import theme3Styles from '../assets/styles/Theme3.module.css';

const Contact: React.FC = () => {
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
      <h1 className={currentStyles.title}>Contact Us</h1>
      <div className={currentStyles.contactInfo}>
        <p>Hipster Pte. Ltd.</p>
        <p>#01-04, 75 Auer Rajah Crescent</p>
        <p>139953, Singapore</p>
        <p>UEN: 201621408D</p>
        <p>Phone: +65 8231 4107</p>
        <p>Email: hr@hipster-inc.com</p>
        <p>Website: www.hipster-inc.com</p>
      </div>
    </div>
  );
};

export default Contact;