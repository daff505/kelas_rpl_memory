'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import styles from './Students.module.css';
import InteractiveName from './InteractiveName';
import PhysicsWord from './PhysicsWord';
import { motion } from 'framer-motion';
import TypewriterEffect from './TypewriterEffect';

interface Student {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
}

interface StudentsProps {
  students: Student[];
}

export default function Students({ students }: StudentsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [allFallen, setAllFallen] = useState(false);
  const [bounceCount, setBounceCount] = useState(0);
  const constraintsRef = useRef<HTMLDivElement>(null);

  const filteredStudents = (Array.isArray(students) ? students : []).filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isBackgroundClick = useRef(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    isBackgroundClick.current = e.target === e.currentTarget;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isBackgroundClick.current && e.target === e.currentTarget) {
      if (!allFallen) {
        setAllFallen(true);
      } else {
        setBounceCount(prev => prev + 1);
      }
    }
    isBackgroundClick.current = false;
  };

  return (
    <section id="students" className={styles.studentsSection}>
      <motion.div 
        className="container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className={styles.header}>
          <div className={styles.titleInfo}>
            <TypewriterEffect as="span" className={styles.tag} text="THE MEMBERS" />
            <TypewriterEffect as="h2" className={styles.title} text="THE SQUAD / MEMBERS" delay={0.5} />
          </div>
          <div className={styles.searchBox}>
            <input 
              type="text" 
              placeholder="SEARCH NAMES..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </div>
        </div>

        <div className={styles.grid}>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, idx) => (
              <motion.div 
                key={student.id} 
                className={styles.cardContainer}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (idx % 8) * 0.1 }}
              >
                <div className={styles.flipCardInner}>
                  {/* Front Side */}
                  <div className={styles.flipCardFront}>
                    <div className={styles.imageWrapper}>
                      <Image
                        src={student.image}
                        alt={student.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        style={{ objectFit: 'cover', objectPosition: 'top' }}
                        loading="lazy"
                        quality={95}
                      />
                    </div>
                    <div className={styles.details}>
                      <InteractiveName name={student.name} />
                      <span className={styles.role}>{student.role}</span>
                    </div>
                  </div>
                  
                  {/* Back Side */}
                  <div className={styles.flipCardBack}>
                    {/* Foto siswa sebagai background */}
                    <Image
                      src={student.image}
                      alt={student.name}
                      fill
                      className={styles.backPhoto}
                      style={{ objectFit: 'cover', objectPosition: 'top' }}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      quality={90}
                    />
                    <div className={styles.quoteWrapper}>
                      <svg className={styles.quoteIcon} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V4L22.017 4V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM3.01691 21L3.01691 18C3.01691 16.8954 3.91234 16 5.01691 16H8.01691C8.56919 16 9.01691 15.5523 9.01691 15V9C9.01691 8.44772 8.56919 8 8.01691 8H5.01691C3.91234 8 3.01691 7.10457 3.01691 6V4L11.0169 4V15C11.0169 18.3137 8.33062 21 5.01691 21H3.01691Z" />
                      </svg>
                      <p className={styles.quoteText}>{student.quote}</p>
                      <div className={styles.backFooter}>
                        <span className={styles.backName}>{student.name}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className={styles.noResults}>NO STUDENTS FOUND</div>
          )}
        </div>

        <div className={styles.footerContainer}>
           <div className={styles.interactiveNameInfo}>
              <TypewriterEffect as="span" className={styles.interactiveTag} text="INTERACTIVE NAME" delay={0.2} />
              <div 
                className={styles.interactiveNamesList} 
                ref={constraintsRef}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                style={{ cursor: 'pointer' }}
              >
                {students.map((s, idx) => (
                  <PhysicsWord 
                    key={idx} 
                    word={s.name} 
                    constraintsRef={constraintsRef} 
                    forceFall={allFallen} 
                    bounceCount={bounceCount}
                  />
                ))}
              </div>
           </div>
        </div>
      </motion.div>
    </section>
  );
}
