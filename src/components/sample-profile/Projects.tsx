import React from 'react';
import { motion } from 'framer-motion';
import ThreeDGallery from './ThreeDGallery';

const Projects: React.FC = () => {
  const highlights = [
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop", // Book cover placeholder
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&auto=format&fit=crop", // Robot/AI hardware
    "https://images.unsplash.com/photo-1551288049-bbbda536339a?w=500&auto=format&fit=crop", // Data viz
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&auto=format&fit=crop", // Lab work
    "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=500&auto=format&fit=crop", // Deep learning viz
    "https://images.unsplash.com/photo-1620712943543-bcc462824100?w=500&auto=format&fit=crop", // Neural net
  ];

  return (
    <section id="projects" className="py-24 bg-slate-800 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-black text-center text-white mb-4"
        >
          Books & Research Outputs
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-center max-w-2xl mx-auto mb-16 leading-relaxed"
        >
          Highlighting the published book <strong>"Social Media and the Indian Mind: Psychology of the Connected Generation" (Sage India, 2024)</strong> and key research contributions on mental health in urban India.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative h-[450px] w-full max-w-5xl mx-auto"
        >
          <ThreeDGallery images={highlights} />
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;