'use client';

import { motion } from 'framer-motion';
import FadeIn from '../animations/FadeIn';
import SkillBar from '../animations/SkillBar';
import { Code2, Palette, Rocket, Users } from 'lucide-react';

const skills = [
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'Bootstrap', 'Flutter (Basic)'],
  },
  {
    category: 'Backend & Languages',
    items: ['Python', 'Django', 'MySQL', 'Java', 'C++', 'C'],
  },
  {
    category: 'Tools & Others',
    items: ['Git', 'GitHub', 'VS Code', 'Avodha Certified'],
  },
];

const skillLevels = [
  { name: 'Python & Django', level: 85 },
  { name: 'HTML & CSS', level: 90 },
  { name: 'MySQL & Database', level: 80 },
  { name: 'Bootstrap', level: 85 },
  { name: 'Git & GitHub', level: 75 },
  { name: 'Java & C++', level: 70 },
];

const highlights = [
  {
    icon: Code2,
    title: 'Python & Django',
    description: 'Building robust web applications with Python and Django framework',
  },
  {
    icon: Palette,
    title: 'Front-End',
    description: 'Creating responsive UIs with HTML, CSS, and Bootstrap',
  },
  {
    icon: Rocket,
    title: 'Quick Learner',
    description: 'Eager to learn and adapt to new technologies and frameworks',
  },
  {
    icon: Users,
    title: 'Career Growth',
    description: 'Seeking internship to build professional experience',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            22-year-old Python developer trained at Avodha, seeking internship opportunities
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <FadeIn direction="left">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
                Building My Development Journey
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I&apos;m a Python developer who completed comprehensive skills training at{' '}
                <a
                  href="https://www.avodha.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-600 dark:text-purple-400 hover:underline font-semibold"
                >
                  Avodha - India&apos;s Largest Skills Training Platform
                </a>
                . I create functional web applications using Python, Django, and modern front-end technologies.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Currently seeking internship opportunities to apply my skills in real-world projects
                and grow as a developer. I&apos;m passionate about learning new technologies and
                building solutions that make a difference.
              </p>
              <motion.a
                href="/resume.pdf"
                className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg transition-shadow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Resume
              </motion.a>
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <highlight.icon className="text-purple-600 dark:text-purple-400 mb-3" size={32} />
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                    {highlight.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {highlight.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Skills & Technologies
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {skills.map((skillGroup, index) => (
                <motion.div
                  key={skillGroup.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-4">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <motion.span
                        key={skill}
                        className="px-4 py-2 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium shadow-sm"
                        whileHover={{ scale: 1.05, y: -2 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Skill Proficiency
            </h3>
            <div className="max-w-3xl mx-auto">
              {skillLevels.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  skill={skill.name}
                  percentage={skill.level}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
