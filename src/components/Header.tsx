import React from 'react';
import { Link } from 'react-router-dom';
import ThemeSwitcher from './ThemeSwitcher';
import styles from '../assets/styles/Theme1.module.css';

const Header: React.FC = () => {
  return (
    <header className={`${styles.header} header-global`}>
      <div className={styles.logo}>MultiTheme App</div>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <Link to="/" className={styles.navLink}>Home</Link>
          </li>
          <li className={styles.navItem}>
            <Link to="/about" className={styles.navLink}>About</Link>
          </li>
          <li className={styles.navItem}>
            <Link to="/contact" className={styles.navLink}>Contact</Link>
          </li>
        </ul>
      </nav>
      <ThemeSwitcher />
    </header>
  );
};

export default Header;