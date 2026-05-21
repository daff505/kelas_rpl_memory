'use client';

import styles from './Footer.module.css';
import TypewriterEffect from './TypewriterEffect';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.instagramSection}>
           <TypewriterEffect as="span" className={styles.label} text="INSTAGRAM" />
           <a 
            href="https://www.instagram.com/12rplcoding/#" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.igLink}
           >
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
             <TypewriterEffect as="span" text="12rplcoding" delay={0.2} />
           </a>
        </div>
        
        <div className={styles.copyright}>
          <TypewriterEffect as="p" text="© 2026 XII RPL. ALL RIGHTS RESERVED" delay={0.1} speed={0.02} />
          <TypewriterEffect as="p" className={styles.school} text="SMK TUNAS MEDIA" delay={0.3} speed={0.03} />
        </div>
      </div>
    </footer>
  );
}
