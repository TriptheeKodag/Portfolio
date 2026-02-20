'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
              Tripthee Kodag
            </h3>
            <p className="text-slate-400">
              Python Developer seeking internship opportunities to build my career.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <motion.a
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-400 hover:text-white transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex flex-col gap-2">
              <motion.a
                href="https://github.com/TriptheeKodag"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
                whileHover={{ x: 4 }}
              >
                GitHub
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/tripthee-kodag-253165238"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
                whileHover={{ x: 4 }}
              >
                LinkedIn
              </motion.a>
              <motion.a
                href="mailto:tripthee.k.dev@gmail.com"
                className="text-slate-400 hover:text-white transition-colors"
                whileHover={{ x: 4 }}
              >
                Email
              </motion.a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="text-red-500" size={16} fill="currentColor" /> by Tripthee Kodag
          </p>
          <p className="mt-2 text-sm">© {currentYear} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
