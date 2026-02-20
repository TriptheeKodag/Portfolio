'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import MagneticButton from '../animations/MagneticButton';
import TypewriterText from '../animations/TypewriterText';
import GlowingParticles from '../animations/GlowingParticles';
import AnimatedLetters from '../animations/AnimatedLetters';
import ScrollIndicator from '../animations/ScrollIndicator';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 2.5, // Delay after door reveal
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98] as const,
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        type: 'spring' as const,
        stiffness: 200,
        bounce: 0.4,
      },
    },
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <GlowingParticles count={20} interactive={true} />

        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0 opacity-50"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <motion.span
            className="inline-block text-lg md:text-xl font-semibold text-white/90"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
          >
            Backend Developer
          </motion.span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white leading-tight"
        >
          <span className="block mb-2">Hi, I&apos;m</span>
          <AnimatedLetters
            text="Tripthee Kodag"
            className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 text-transparent bg-clip-text"
            animationType="drop"
            delay={3.5}
          />
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          <TypewriterText
            texts={[
              'A passionate Python Developer seeking internship opportunities',
              'Building beautiful web applications with Django',
              'Creating responsive designs with modern technologies',
              'Eager to learn and grow as a developer'
            ]}
            className="text-purple-300 font-semibold"
          />
        </motion.p>

        <motion.div
          variants={buttonVariants}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <MagneticButton
            href="#projects"
            onClick={scrollToProjects}
            className="px-8 py-4 bg-white text-slate-900 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
            magneticStrength={0.4}
          >
            View My Work
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="px-8 py-4 bg-transparent text-white rounded-full font-semibold border-2 border-white/30 hover:border-white/50 transition-colors backdrop-blur-sm shadow-lg"
            magneticStrength={0.4}
          >
            Get In Touch
          </MagneticButton>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex gap-6 justify-center"
        >
          {[
            { icon: Github, href: 'https://github.com/TriptheeKodag', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com/in/tripthee-kodag-253165238', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:tripthee.k.dev@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <MagneticButton
              key={label}
              href={href}
              className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors"
              magneticStrength={0.5}
            >
              <Icon size={24} />
            </MagneticButton>
          ))}
        </motion.div>
      </motion.div>

      <ScrollIndicator />
    </section>
  );
}
