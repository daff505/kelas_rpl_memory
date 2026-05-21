'use client';

import Image from 'next/image';
import styles from './Teacher.module.css';
import { motion } from 'framer-motion';
import TypewriterEffect from './TypewriterEffect';

interface TeacherProps {
  data: {
    image: string;
    best: string;
    tag: string;
    quotes: string;
    name: string;
    role: string;
  };
}

export default function Teacher({ data }: TeacherProps) {
  return (
    <section id="teacher" className={styles.teacherSection}>
      <motion.div 
        className={`container ${styles.teacherLayout}`}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className={styles.titleSection}>
          <TypewriterEffect as="h2" text="Teacher" />
        </div>
        <div className={styles.contentSection}>
          <div className={styles.imageWrapper}>
            <motion.div 
              className={styles.cardContainer}
              whileHover="hover"
            >
              <motion.div 
                className={styles.backgroundShape}
                variants={{
                  hover: { 
                    transform: 'translate(45px, 45px)',
                    rotate: 2
                  }
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              ></motion.div>
              <motion.div
                className={styles.teacherImgWrapper}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                variants={{
                  hover: { 
                    y: -10,
                    x: -10,
                    rotate: -2
                  }
                }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Image
                  src={data.image}
                  alt="Teacher"
                  className={styles.teacherImg}
                  width={420}
                  height={560}
                  priority
                  quality={90}
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                />
              </motion.div>
            </motion.div>
          </div>
          
          <div className={styles.textWrapper}>
            <TypewriterEffect as="span" className={styles.tag} text={data.tag} />
            <TypewriterEffect as="h3" className={styles.bestTitle} text={data.best} delay={0.2} speed={0.08} />
            <TypewriterEffect as="p" className={styles.quotes} text={`"${data.quotes}"`} delay={0.5} speed={0.03} />
            <div className={styles.nameRole}>
              <TypewriterEffect as="h4" text={data.name} delay={1.5} />
              <TypewriterEffect as="span" text={data.role} delay={2} />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
