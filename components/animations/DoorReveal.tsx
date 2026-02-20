'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function DoorReveal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Start opening doors after 2 seconds
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isOpen && (
        <div className="fixed inset-0 z-[150] pointer-events-none">
          {/* Left Door - Black */}
          <motion.div
            className="absolute top-0 left-0 h-full w-1/2 bg-black"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? '-100%' : 0 }}
            exit={{ x: '-100%' }}
            transition={{
              duration: 1.5,
              ease: [0.76, 0, 0.24, 1], // Custom easing for smooth door slide
            }}
          >
            {/* Shine effect on door */}
            <motion.div
              className="absolute right-0 top-0 h-full w-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.div>

          {/* Right Door - White */}
          <motion.div
            className="absolute top-0 right-0 h-full w-1/2 bg-white"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? '100%' : 0 }}
            exit={{ x: '100%' }}
            transition={{
              duration: 1.5,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            {/* Shine effect on door */}
            <motion.div
              className="absolute left-0 top-0 h-full w-1 bg-gradient-to-r from-transparent via-black/30 to-transparent"
              animate={{
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.div>

          {/* Center Line Glow */}
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-purple-500 via-pink-500 to-blue-500"
            initial={{ opacity: 0.5, scaleY: 0 }}
            animate={{ opacity: [0.5, 1, 0], scaleY: 1 }}
            transition={{
              duration: 2,
            }}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
