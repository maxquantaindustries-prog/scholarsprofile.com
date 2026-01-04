import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="min-h-[80vh] flex items-center justify-center bg-slate-900 relative overflow-hidden">
      <motion.div 
        style={{ opacity }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.1),transparent_50%)]"
      />
      <motion.div 
        style={{ y }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center container mx-auto px-6 relative z-10"
      >
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-teal-400 font-mono tracking-widest mb-4 uppercase text-sm animate-pulse"
        >
          Assistant Professor of Psychology & Social Science Researcher
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-5xl md:text-8xl font-black text-white leading-tight mb-6"
        >
          Understanding <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Social Minds</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Dr. Ananya Rao explores how social environments, online platforms, and gender norms shape psychological well-being and behavior in Indian urban and semi-urban communities.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#publications" 
            className="bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold py-4 px-10 rounded-lg transition-all shadow-lg shadow-teal-500/20"
          >
            Research Publications
          </a>
          <a 
            href="#contact" 
            className="border border-slate-700 hover:border-teal-500 text-white font-bold py-4 px-10 rounded-lg transition-all"
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;