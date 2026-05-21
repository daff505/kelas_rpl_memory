'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './Moments.module.css';
import { motion } from 'framer-motion';
import TypewriterEffect from './TypewriterEffect';

interface MomentsProps {
  images: string[];
}

export default function Moments({ images }: MomentsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const itemsPerPage = 6;
  
  const totalPages = Math.ceil(images.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentImages = images.slice(startIndex, startIndex + itemsPerPage);

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <section id="moments" className={styles.momentsSection}>
      <motion.div 
        className="container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <TypewriterEffect as="h2" className={styles.title} text="MOMENTS" />
        <div className={styles.grid}>
          {currentImages.map((img, index) => (
            <motion.div 
              key={`${currentPage}-${index}`}
              className={styles.imageCard}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedImage(img)}
            >
              <Image
                src={img}
                alt={`Moment ${startIndex + index + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
                loading="lazy"
                quality={95}
                className={styles.momentImg}
              />
            </motion.div>
          ))}
          {/* Fill empty spots if any to maintain grid structure */}
          {[...Array(itemsPerPage - currentImages.length)].map((_, i) => (
            <div key={`empty-${i}`} className={`${styles.imageCard} ${styles.placeholder}`}></div>
          ))}
        </div>

        <div className={styles.pagination}>
          <button onClick={handlePrev} disabled={currentPage === 1} className={styles.pageBtn}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button 
              key={page} 
              onClick={() => setCurrentPage(page)}
              className={`${styles.pageNumber} ${currentPage === page ? styles.active : ''}`}
            >
              {page}
            </button>
          ))}
          <button onClick={handleNext} disabled={currentPage === totalPages} className={styles.pageBtn}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className={styles.modal} onClick={() => setSelectedImage(null)}>
          <button className={styles.closeBtn} onClick={() => setSelectedImage(null)}>&times;</button>
          <motion.div
            className={styles.modalImgWrapper}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Selected moment"
              fill
              sizes="90vw"
              style={{ objectFit: 'contain' }}
              quality={100}
              priority
            />
          </motion.div>
        </div>
      )}
    </section>
  );
}
