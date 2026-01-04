import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="py-24 bg-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="lg:w-2/5 relative"
          >
            <div className="absolute -inset-4 bg-teal-500/20 rounded-2xl blur-2xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=800&auto=format&fit=crop" 
              alt="Dr. Arjun Mehta"
              className="relative rounded-2xl w-full aspect-4/5 object-cover shadow-2xl border border-slate-700"
            />
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <span className="px-3 py-1 bg-teal-500/10 text-teal-400 text-xs font-bold uppercase tracking-wider rounded-full border border-teal-500/20">Univ. of Delhi</span>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider rounded-full border border-emerald-500/20">PhD (DU)</span>
              <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider rounded-full border border-blue-500/20">TISS Alumni</span>
            </div>
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-3/5"
          >
            <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-4">
              <span className="w-12 h-1 bg-teal-500"></span>
              About the Researcher
            </h2>
            <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
              <p>
                I am <span className="text-white font-semibold underline decoration-teal-500/50 decoration-2">Dr. Ananya Rao</span>, an Assistant Professor in the Department of Psychology at the <strong>University of Delhi</strong>. My research journey explores the intersection of social psychology, mental health, and digital technology in contemporary Indian society.
              </p>
              <p>
                With a Ph.D. from <strong>University of Delhi</strong> and a Master's from <strong>TISS Mumbai</strong>, I specialize in social cognition, mental health in urban youth, and technology's impact on well-being. My work aims to understand and improve psychological health in Indian urban and semi-urban communities.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-700">
                <div>
                  <h4 className="text-teal-400 font-bold mb-3 uppercase text-sm">Research Interests</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Social Cognition & Behavior</li>
                    <li>• Mental Health in Urban Youth</li>
                    <li>• Technology & Well-being</li>
                    <li>• Gender and Work Psychology</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-teal-400 font-bold mb-3 uppercase text-sm">Active Research Projects</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Digital Well-Being in Adolescents</li>
                    <li>• School Mental Health Interventions</li>
                    <li>• Social Media & Depression Studies</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;