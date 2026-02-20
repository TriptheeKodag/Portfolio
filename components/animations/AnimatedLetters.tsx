'use client';

import { motion, Variants } from 'framer-motion';

interface AnimatedLettersProps {
  text: string;
  className?: string;
  animationType?: 'drop' | 'scatter' | 'glitch' | 'fade';
  delay?: number;
}

export default function AnimatedLetters({
  text,
  className = '',
  animationType = 'drop',
  delay = 0,
}: AnimatedLettersProps) {
  const letters = text.split('');

  const getVariants = (): Variants => {
    switch (animationType) {
      case 'drop':
        return {
          hidden: { y: -100, opacity: 0, rotateX: -90 },
          visible: (i: number) => ({
            y: 0,
            opacity: 1,
            rotateX: 0,
            transition: {
              delay: delay + i * 0.05,
              duration: 0.5,
              type: 'spring' as const,
              stiffness: 100,
            },
          }),
        };

      case 'scatter':
        return {
          hidden: (i: number) => ({
            x: (Math.random() - 0.5) * 200,
            y: (Math.random() - 0.5) * 200,
            opacity: 0,
            rotate: Math.random() * 180 - 90,
            scale: 0,
          }),
          visible: (i: number) => ({
            x: 0,
            y: 0,
            opacity: 1,
            rotate: 0,
            scale: 1,
            transition: {
              delay: delay + i * 0.03,
              duration: 0.8,
              type: 'spring' as const,
              stiffness: 120,
            },
          }),
        };

      case 'glitch':
        return {
          hidden: { opacity: 0, x: -20 },
          visible: (i: number) => ({
            opacity: 1,
            x: 0,
            transition: {
              delay: delay + i * 0.03,
              duration: 0.3,
            },
          }),
        };

      case 'fade':
      default:
        return {
          hidden: { opacity: 0, y: 20 },
          visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
              delay: delay + i * 0.05,
              duration: 0.5,
            },
          }),
        };
    }
  };

  const variants = getVariants();

  return (
    <span className={className}>
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          custom={index}
          initial="hidden"
          animate="visible"
          variants={variants}
          className="inline-block"
          style={{ whiteSpace: letter === ' ' ? 'pre' : 'normal' }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </span>
  );
}
