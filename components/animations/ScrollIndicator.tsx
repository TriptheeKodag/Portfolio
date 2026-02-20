'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
      onClick={() => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      <motion.div
        className="text-white/70 text-sm font-medium"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Scroll to explore
      </motion.div>

      <motion.div
        className="relative"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="text-white/70" size={32} />
      </motion.div>

      {/* Animated scroll line */}
      <motion.div
        className="w-[2px] h-16 bg-gradient-to-b from-white/50 to-transparent"
        initial={{ height: 0 }}
        animate={{ height: 64 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <motion.div
          className="w-full h-8 bg-gradient-to-b from-purple-500 to-blue-500"
          animate={{ y: [0, 32, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  );
}
