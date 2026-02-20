'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import FadeIn from '../animations/FadeIn';
import SectionReveal from '../animations/SectionReveal';
import TiltCard from '../animations/TiltCard';
import FloatingElement from '../animations/FloatingElement';

const projects = [
  {
    id: 1,
    title: 'Jobly - Job Portal',
    description:
      'A comprehensive job portal platform built with Django, enabling users to browse job listings, apply for positions, and manage their applications with an intuitive interface.',
    tags: ['Python', 'Django', 'MySQL', 'Bootstrap', 'HTML', 'CSS'],
    image: '/images/jobly.jpg',
    github: 'https://github.com/TriptheeMK/Jobly---Job_Portal',
    demo: '#',
    featured: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Featured <span className="gradient-text">Project</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            My latest work showcasing full-stack development skills
          </p>
        </FadeIn>

        <div className="flex justify-center">
          <div className="w-full max-w-3xl">
          {projects.map((project, index) => (
            <SectionReveal
              key={project.id}
              direction="up"
              delay={0.2}
            >
              <TiltCard
                className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500"
                tiltStrength={8}
              >
                {/* Project Image */}
                <div className="relative h-80 md:h-96 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                    <motion.div
                      className="text-white text-7xl md:text-8xl font-bold opacity-20 group-hover:opacity-30 transition-opacity"
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      💼
                    </motion.div>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <motion.div
                      className="absolute top-4 right-4 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold rounded-full shadow-lg"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                    >
                      ⭐ Featured
                    </motion.div>
                  )}

                  {/* Overlay on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-8 gap-4"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors flex items-center gap-2 text-white font-semibold"
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={20} />
                      <span>View Code</span>
                    </motion.a>
                  </motion.div>
                </div>

                {/* Project Info */}
                <div className="p-8 md:p-10">
                  <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 text-purple-700 dark:text-purple-300 rounded-full border border-purple-200 dark:border-purple-800"
                        whileHover={{ scale: 1.05, y: -2 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Project Stats */}
                  <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-2">
                      <span className="text-green-500">●</span>
                      <span>Full-Stack</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-blue-500">●</span>
                      <span>Django Backend</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-purple-500">●</span>
                      <span>MySQL Database</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
          </SectionReveal>
          ))}
          </div>
        </div>

        {/* Coming Soon Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-slate-500 dark:text-slate-400 mb-4">More exciting projects coming soon!</p>
          <div className="flex justify-center gap-3">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              >
                <span className="text-2xl opacity-50">🚀</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
