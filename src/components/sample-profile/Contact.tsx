import React from 'react';
import { motion } from 'framer-motion';

const SocialLink: React.FC<{ href: string; icon: React.ReactNode; label: string; subtext?: string }> = ({ href, icon, label, subtext }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center space-x-4 bg-slate-800/50 p-5 rounded-xl hover:bg-teal-500/10 hover:border-teal-500/50 border border-slate-700 transition-all group"
    >
        <div className="bg-slate-900 p-3 rounded-lg text-teal-400 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <div>
          <span className="block font-bold text-white text-sm">{label}</span>
          {subtext && <span className="block text-slate-500 text-[10px] uppercase font-bold tracking-widest">{subtext}</span>}
        </div>
    </a>
);

const Contact: React.FC = () => {
    const container = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
      }
    };

    const item = {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="contact" className="py-24 bg-slate-900">
            <div className="container mx-auto px-6">
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="max-w-4xl mx-auto text-center mb-16"
                >
                  <motion.h2 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl font-black text-white mb-6"
                  >
                    Connect for Collaboration
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg text-slate-400 leading-relaxed"
                  >
                      I am actively looking for Ph.D. students and collaborators interested in social psychology, mental health, and technology research. 
                      Reach out for research opportunities, speaking engagements, or professional inquiries.
                  </motion.p>
                </motion.div>
                
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={container}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
                >
                    <motion.div variants={item}>
                      <SocialLink
                        href="mailto:ananya.rao.research@du.ac.in"
                        label="Email Me"
                        subtext="University of Delhi"
                        icon={
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        }
                      />
                    </motion.div>
                    <motion.div variants={item}>
                      <SocialLink
                        href="https://scholar.google.com/citations?user=ananyarao"
                        label="Google Scholar"
                        subtext="Research Citations"
                        icon={
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
                            </svg>
                        }
                      />
                    </motion.div>
                    <motion.div variants={item}>
                      <SocialLink
                        href="https://linkedin.com/in/dr-ananya-rao"
                        label="LinkedIn"
                        subtext="Network"
                        icon={
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                            </svg>
                        }
                      />
                    </motion.div>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="mt-16 text-center text-slate-500 text-sm"
                >
                  <p>University of Delhi, New Delhi, India</p>
                  <p className="mt-1">+91-98765-12340</p>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;