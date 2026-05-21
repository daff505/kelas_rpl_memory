'use client';

import { motion, useAnimation } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

export default function PhysicsWord({ 
  word, 
  constraintsRef,
  forceFall,
  bounceCount = 0
}: { 
  word: string, 
  constraintsRef: React.RefObject<HTMLDivElement | null>,
  forceFall?: boolean,
  bounceCount?: number
}) {
  const [hasFallen, setHasFallen] = useState(false);
  const controls = useAnimation();
  const wordRef = useRef<HTMLSpanElement>(null);
  const lastBounceCount = useRef(bounceCount);
  const bottomY = useRef<number>(0);

  useEffect(() => {
    if (forceFall && !hasFallen) {
      triggerFall();
    }
  }, [forceFall, hasFallen]);

  useEffect(() => {
    // Jika sudah jatuh dan bounceCount bertambah, buat terpental
    if (hasFallen && bounceCount > lastBounceCount.current) {
      triggerBounce();
    }
    lastBounceCount.current = bounceCount;
  }, [bounceCount, hasFallen]);

  const triggerFall = () => {
    if (!hasFallen && wordRef.current && constraintsRef.current) {
      setHasFallen(true);
      
      const containerHeight = constraintsRef.current.offsetHeight;
      const currentY = wordRef.current.offsetTop;
      const elementHeight = wordRef.current.offsetHeight;
      bottomY.current = containerHeight - currentY - elementHeight - 40; 

      const randomX = Math.random() * 100 - 50; 
      const randomRotate = Math.random() * 40 - 20;

      controls.start({
        y: bottomY.current + (Math.random() * 15),
        x: randomX,
        rotate: randomRotate,
        transition: {
          type: "spring",
          stiffness: 200, // Lebih kaku agar jatuh lebih mantap
          damping: 12,    // Pantulan lebih 'bouncy'
          mass: 1.5,
          bounce: 0.6
        }
      });
    }
  };

  const triggerBounce = async () => {
    // Lompat ke atas dari posisi bawah (bukan ke y: negatif dari posisi asli, tapi lompat dari bottom)
    const jumpY = bottomY.current - (Math.random() * 80 + 120); 
    const jumpX = Math.random() * 100 - 50;
    const jumpRotate = Math.random() * 180 - 90;

    // Tahap 1: Melompat ke atas (menggunakan easeOut)
    await controls.start({
      y: jumpY,
      x: jumpX,
      rotate: jumpRotate,
      transition: { duration: 0.3, ease: "easeOut" }
    });

    // Tahap 2: Jatuh kembali ke posisi awal di bawah (menggunakan spring agar ada pantulan)
    controls.start({
      y: bottomY.current + (Math.random() * 15),
      transition: { 
        type: "spring", 
        stiffness: 400, 
        damping: 15,
        mass: 1 
      }
    });
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasFallen) {
      triggerFall();
    }
  };

  return (
    <motion.span
      ref={wordRef}
      animate={controls}
      drag={hasFallen}
      // dragConstraints dilepas agar posisi tidak locked/stuck karena offset jarak yang jauh
      dragElastic={0.2}
      onDragStart={() => controls.stop()} // Stop physics saat di-drag agar lancar
      whileDrag={{ scale: 1.1, cursor: 'grabbing', zIndex: 10 }}
      whileHover={hasFallen ? { scale: 1.05 } : {}}
      onClick={handleClick}
      style={{
        display: 'inline-block',
        marginRight: '1rem',
        cursor: hasFallen ? 'grab' : 'pointer',
        userSelect: 'none',
        position: 'relative',
        zIndex: hasFallen ? 2 : 1,
        transition: hasFallen ? 'none' : 'color 0.2s',
      }}
    >
      {word}
    </motion.span>
  );
}
