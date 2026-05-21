'use client';

import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''} ${isMenuOpen ? styles.navbarOpen : ''}`}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>XII RPL</div>
        
        <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle Menu">
          <div className={`${styles.bar} ${isMenuOpen ? styles.bar1 : ''}`}></div>
          <div className={`${styles.bar} ${isMenuOpen ? styles.bar2 : ''}`}></div>
          <div className={`${styles.bar} ${isMenuOpen ? styles.bar3 : ''}`}></div>
        </button>

        <ul className={`${styles.navLinks} ${isMenuOpen ? styles.navLinksOpen : ''}`}>
          <li><a href="#home" onClick={() => setIsMenuOpen(false)}>HOME</a></li>
          <li><a href="#teacher" onClick={() => setIsMenuOpen(false)}>TEACHER</a></li>
          <li><a href="#students" onClick={() => setIsMenuOpen(false)}>STUDENTS</a></li>
          <li><a href="#moments" onClick={() => setIsMenuOpen(false)}>GALLERY/MEMORYS</a></li>
        </ul>
      </div>
    </nav>
  );
}
