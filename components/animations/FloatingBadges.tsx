'use client';

import { motion } from 'framer-motion';
import { Code2, Briefcase, Award, Zap } from 'lucide-react';

const badges = [
  {
    icon: Code2,
    text: 'Python Expert',
    color: 'from-blue-500 to-cyan-500',
    position: { top: '20%', left: '10%' },
    delay: 0,
  },
  {
    icon: Briefcase,
    text: 'Open to Work',
    color: 'from-green-500 to-emerald-500',
    position: { top: '15%', right: '15%' },
    delay: 0.2,
  },
  {
    icon: Award,
    text: 'Avodha Certified',
    color: 'from-purple-500 to-pink-500',
    position: { bottom: '25%', left: '8%' },
    delay: 0.4,
  },
  {
    icon: Zap,
    text: 'Quick Learner',
    color: 'from-orange-500 to-red-500',
    position: { bottom: '30%', right: '10%' },
    delay: 0.6,
  },
];

export default function FloatingBadges() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block">
      {badges.map((badge, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={badge.position}
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{
            scale: 1,
            rotate: 0,
            opacity: 1,
          }}
          transition={{
            delay: badge.delay + 1.5,
            duration: 0.6,
            type: 'spring',
            stiffness: 200,
          }}
        >
          <motion.div
            className={`bg-gradient-to-br ${badge.color} p-[2px] rounded-full shadow-lg`}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4 + index,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={{ scale: 1.1, rotate: 360 }}
          >
            <div className="bg-slate-900 rounded-full px-4 py-2 flex items-center gap-2">
              <badge.icon className="text-white" size={18} />
              <span className="text-white text-sm font-semibold whitespace-nowrap">
                {badge.text}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
