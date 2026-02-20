'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  intensity?: 'subtle' | 'medium' | 'strong';
  speed?: 'slow' | 'medium' | 'fast';
}

export default function FloatingElement({
  children,
  className = '',
  intensity = 'medium',
  speed = 'medium',
}: FloatingElementProps) {
  const getFloatDistance = () => {
    switch (intensity) {
      case 'subtle':
        return 5;
      case 'strong':
        return 20;
      case 'medium':
      default:
        return 10;
    }
  };

  const getDuration = () => {
    switch (speed) {
      case 'slow':
        return 6;
      case 'fast':
        return 2;
      case 'medium':
      default:
        return 4;
    }
  };

  const distance = getFloatDistance();
  const duration = getDuration();

  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -distance, 0],
        rotate: [0, 2, 0, -2, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      whileHover={{
        scale: 1.05,
        rotate: 5,
        transition: { duration: 0.3 },
      }}
    >
      {children}
    </motion.div>
  );
}
