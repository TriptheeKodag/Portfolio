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
            className="absolute top-0 left-0 h-full w-1/2 bg-black flex items-center justify-center"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? '-100%' : 0 }}
            exit={{ x: '-100%' }}
            transition={{
              duration: 1.5,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            {/* Text on Black Door */}
            <motion.div
              className="text-white text-right pr-4 md:pr-8 lg:pr-12"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div className="mb-4 text-3xl md:text-5xl lg:text-6xl font-light tracking-wide">
                Hi, I&apos;m
              </div>
              <div className="text-6xl md:text-8xl lg:text-9xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 text-transparent bg-clip-text drop-shadow-[0_0_30px_rgba(192,132,252,0.5)]">
                Tripthee
              </div>
            </motion.div>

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
            className="absolute top-0 right-0 h-full w-1/2 bg-white flex items-center justify-center"
            initial={{ x: 0 }}
            animate={{ x: isOpen ? '100%' : 0 }}
            exit={{ x: '100%' }}
            transition={{
              duration: 1.5,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            {/* Text on White Door */}
            <motion.div
              className="text-slate-900 text-left pl-4 md:pl-8 lg:pl-12"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div className="text-6xl md:text-8xl lg:text-9xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-transparent bg-clip-text drop-shadow-[0_0_30px_rgba(147,51,234,0.4)]">
                Kodag
              </div>
              <div className="mt-4 text-2xl md:text-4xl lg:text-5xl font-light text-slate-700 tracking-wider">
                Backend Developer
              </div>
            </motion.div>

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
