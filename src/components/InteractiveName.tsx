'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './InteractiveName.module.css';
import { motion } from 'framer-motion';

interface InteractiveNameProps {
  name: string;
}

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function InteractiveName({ name }: InteractiveNameProps) {
  const [displayText, setDisplayText] = useState(name);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAnimation = () => {
    let iteration = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(
        name
          .split("")
          .map((letter, index) => {
            if (index < iteration) return name[index];
            if (letter === " ") return " ";
            return letters[Math.floor(Math.random() * 26)];
          })
          .join("")
      );

      if (iteration >= name.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
      iteration += 1 / 3;
    }, 30);
  };

  useEffect(() => {
    startAnimation();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [name]);

  // Framer Motion Variants for Staggered Blur Fade
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 * i },
    }),
  };

  const child = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
      y: 10,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h4 
      className={styles.interactiveName} 
      onMouseEnter={startAnimation}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {displayText.split("").map((char, index) => (
        <motion.span 
          key={index} 
          variants={child}
          style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </motion.h4>
  );
}
