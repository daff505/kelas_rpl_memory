'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ElementType } from 'react';

interface TypewriterEffectProps {
  text: string;
  as?: ElementType;
  className?: string;
  speed?: number;
  delay?: number;
}

export default function TypewriterEffect({
  text,
  as: Component = 'span',
  className = '',
  speed = 0.05,
  delay = 0,
}: TypewriterEffectProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  const words = text.split(' ');

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: speed, delayChildren: delay },
    },
  };

  const charVariants = {
    hidden: { opacity: 0, display: 'none' },
    visible: { opacity: 1, display: 'inline-block' },
  };

  return (
    <Component ref={ref} className={className}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        aria-label={text}
        style={{ display: 'inline-block' }}
      >
        {words.map((word, wordIndex) => (
          <span key={wordIndex} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {Array.from(word).map((char, charIndex) => (
              <motion.span key={charIndex} variants={charVariants}>
                {char}
              </motion.span>
            ))}
            {wordIndex < words.length - 1 && (
              <span style={{ display: 'inline-block', width: '0.25em' }}>&nbsp;</span>
            )}
          </span>
        ))}
      </motion.span>
    </Component>
  );
}
