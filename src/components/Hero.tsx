'use client';

import { useEffect, useState } from 'react';
import styles from './Hero.module.css';
import { motion } from 'framer-motion';
import TypewriterEffect from './TypewriterEffect';

interface HeroProps {
  data: {
    title1: string;
    title2: string;
    subtitle: string;
  };
}

export default function Hero({ data }: HeroProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.section 
      id="home" 
      className={styles.heroSection}
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <div className={styles.heroBackground}>
        {/* We can use an actual image later. For now, a solid/gradient or an image if available */}
        <div className={styles.overlay}></div>
      </div>
      
      <div className={styles.heroContent}>
        <TypewriterEffect as="h2" text="XII RPL" />
        <TypewriterEffect as="p" className={styles.subtitle} text={data.subtitle} delay={0.5} />
      </div>

      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeRow}>
          <div className={styles.marqueeContent}>
            <div className={styles.marqueePart}>
              <span>{data.title1}</span>
              <span>{data.title1}</span>
              <span>{data.title1}</span>
              <span>{data.title1}</span>
            </div>
            <div className={styles.marqueePart}>
              <span>{data.title1}</span>
              <span>{data.title1}</span>
              <span>{data.title1}</span>
              <span>{data.title1}</span>
            </div>
          </div>
        </div>
        <div className={styles.marqueeRow}>
          <div className={styles.marqueeContent}>
            <div className={styles.marqueePart}>
              <span>{data.title2}</span>
              <span>{data.title2}</span>
              <span>{data.title2}</span>
              <span>{data.title2}</span>
            </div>
            <div className={styles.marqueePart}>
              <span>{data.title2}</span>
              <span>{data.title2}</span>
              <span>{data.title2}</span>
              <span>{data.title2}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
